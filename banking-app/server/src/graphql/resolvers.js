import validator from 'validator';
import Decimal from 'decimal.js';
import { prisma } from '../utils/prisma.js';
import {
  hashPassword,
  comparePassword,
  signToken,
  requireAuth,
} from '../utils/auth.js';

function toDecimal(value) {
  if (value === null || value === undefined) return new Decimal(0);
  return new Decimal(value.toString ? value.toString() : value);
}

function formatMoney(value) {
  return value.toFixed(2);
}

function generateAccountNumber() {
  return '10' + Array.from({ length: 8 }, () => Math.floor(Math.random() * 10)).join('');
}

function assertPositiveAmount(amount) {
  const value = toDecimal(amount);
  if (value.isNaN() || value.lessThanOrEqualTo(0)) {
    throw new Error('Amount must be a positive number');
  }
  return value;
}

function serializeUser(user) {
  return {
    ...user,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

function serializeAccount(account) {
  return {
    ...account,
    balance: formatMoney(toDecimal(account.balance)),
    createdAt: account.createdAt.toISOString(),
    updatedAt: account.updatedAt.toISOString(),
  };
}

function serializeTransaction(tx) {
  return {
    ...tx,
    amount: formatMoney(toDecimal(tx.amount)),
    balanceAfter: formatMoney(toDecimal(tx.balanceAfter)),
    createdAt: tx.createdAt.toISOString(),
  };
}

export const resolvers = {
  Query: {
    me: async (_, __, { user }) => {
      requireAuth(user);
      return serializeUser(user);
    },

    users: async (_, __, { user }) => {
      requireAuth(user);
      if (user.role !== 'ADMIN') {
        throw new Error('Admin access required');
      }
      const users = await prisma.user.findMany();
      return users.map(serializeUser);
    },

    user: async (_, { id }, { user }) => {
      requireAuth(user);
      if (user.id !== id && user.role !== 'ADMIN') {
        throw new Error('Unauthorized');
      }
      const found = await prisma.user.findUnique({ where: { id } });
      if (!found) throw new Error('User not found');
      return serializeUser(found);
    },

    myAccounts: async (_, __, { user }) => {
      requireAuth(user);
      const accounts = await prisma.account.findMany({
        where: { userId: user.id },
      });
      return accounts.map(serializeAccount);
    },

    account: async (_, { id }, { user }) => {
      requireAuth(user);
      const account = await prisma.account.findUnique({ where: { id } });
      if (!account) throw new Error('Account not found');
      if (account.userId !== user.id && user.role !== 'ADMIN') {
        throw new Error('Unauthorized');
      }
      return serializeAccount(account);
    },

    accounts: async (_, __, { user }) => {
      requireAuth(user);
      if (user.role !== 'ADMIN') {
        throw new Error('Admin access required');
      }
      const accounts = await prisma.account.findMany();
      return accounts.map(serializeAccount);
    },

    transaction: async (_, { id }, { user }) => {
      requireAuth(user);
      const tx = await prisma.transaction.findUnique({
        where: { id },
        include: { account: true },
      });
      if (!tx) throw new Error('Transaction not found');
      if (tx.account.userId !== user.id && user.role !== 'ADMIN') {
        throw new Error('Unauthorized');
      }
      return serializeTransaction(tx);
    },

    transactions: async (_, { filter = {} }, { user }) => {
      requireAuth(user);
      const {
        accountId,
        type,
        startDate,
        endDate,
        limit = 20,
        offset = 0,
        orderBy = 'desc',
      } = filter;

      const where = {
        account: { userId: user.id },
      };

      if (accountId) where.accountId = accountId;
      if (type) where.type = type;
      if (startDate || endDate) {
        where.createdAt = {};
        if (startDate) where.createdAt.gte = new Date(startDate);
        if (endDate) where.createdAt.lte = new Date(endDate);
      }

      const order = orderBy.toLowerCase() === 'asc' ? 'asc' : 'desc';

      const [items, totalCount] = await prisma.$transaction([
        prisma.transaction.findMany({
          where,
          orderBy: { createdAt: order },
          take: limit,
          skip: offset,
          include: { account: true },
        }),
        prisma.transaction.count({ where }),
      ]);

      return {
        items: items.map(serializeTransaction),
        pageInfo: {
          totalCount,
          hasNextPage: offset + limit < totalCount,
          hasPreviousPage: offset > 0,
        },
      };
    },
  },

  Mutation: {
    register: async (_, { input }) => {
      const { email, password, firstName, lastName } = input;

      if (!validator.isEmail(email)) {
        throw new Error('Invalid email address');
      }
      if (!validator.isLength(password, { min: 8 })) {
        throw new Error('Password must be at least 8 characters');
      }
      if (!validator.isLength(firstName, { min: 1 }) || !validator.isLength(lastName, { min: 1 })) {
        throw new Error('First and last name are required');
      }

      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) throw new Error('Email already registered');

      const passwordHash = await hashPassword(password);
      const user = await prisma.user.create({
        data: {
          email: validator.normalizeEmail(email),
          password: passwordHash,
          firstName: validator.escape(firstName.trim()),
          lastName: validator.escape(lastName.trim()),
        },
      });

      const token = signToken({ userId: user.id, role: user.role });
      return { token, user: serializeUser(user) };
    },

    login: async (_, { input }) => {
      const { email, password } = input;
      const user = await prisma.user.findUnique({
        where: { email: validator.normalizeEmail(email) },
      });
      if (!user) throw new Error('Invalid credentials');

      const valid = await comparePassword(password, user.password);
      if (!valid) throw new Error('Invalid credentials');

      const token = signToken({ userId: user.id, role: user.role });
      return { token, user: serializeUser(user) };
    },

    createAccount: async (_, { input }, { user }) => {
      requireAuth(user);
      const { type = 'CHECKING', currency = 'USD' } = input;

      let accountNumber;
      let exists = true;
      while (exists) {
        accountNumber = generateAccountNumber();
        exists = await prisma.account.findUnique({
          where: { accountNumber },
        });
      }

      const account = await prisma.account.create({
        data: {
          userId: user.id,
          accountNumber,
          type,
          currency: currency.toUpperCase(),
          balance: 0,
        },
      });

      return serializeAccount(account);
    },

    deposit: async (_, { input }, { user }) => {
      requireAuth(user);
      const { accountId, amount, description } = input;
      const value = assertPositiveAmount(amount);

      const account = await prisma.account.findUnique({
        where: { id: accountId },
      });
      if (!account || account.userId !== user.id) {
        throw new Error('Account not found');
      }

      const result = await prisma.$transaction(async (tx) => {
        const updated = await tx.account.update({
          where: { id: accountId },
          data: { balance: { increment: value.toString() } },
        });

        const transaction = await tx.transaction.create({
          data: {
            accountId,
            type: 'DEPOSIT',
            amount: value.toString(),
            balanceAfter: updated.balance.toString(),
            description: description || 'Deposit',
          },
        });

        return { account: updated, transaction };
      });

      return serializeTransaction(result.transaction);
    },

    withdraw: async (_, { input }, { user }) => {
      requireAuth(user);
      const { accountId, amount, description } = input;
      const value = assertPositiveAmount(amount);

      const account = await prisma.account.findUnique({
        where: { id: accountId },
      });
      if (!account || account.userId !== user.id) {
        throw new Error('Account not found');
      }

      const currentBalance = toDecimal(account.balance);
      if (currentBalance.lessThan(value)) {
        throw new Error('Insufficient funds');
      }

      const result = await prisma.$transaction(async (tx) => {
        const updated = await tx.account.update({
          where: { id: accountId },
          data: { balance: { decrement: value.toString() } },
        });

        const transaction = await tx.transaction.create({
          data: {
            accountId,
            type: 'WITHDRAWAL',
            amount: value.toString(),
            balanceAfter: updated.balance.toString(),
            description: description || 'Withdrawal',
          },
        });

        return { transaction };
      });

      return serializeTransaction(result.transaction);
    },

    transfer: async (_, { input }, { user }) => {
      requireAuth(user);
      const { fromAccountId, toAccountId, amount, description } = input;
      const value = assertPositiveAmount(amount);

      if (fromAccountId === toAccountId) {
        throw new Error('Cannot transfer to the same account');
      }

      const fromAccount = await prisma.account.findUnique({
        where: { id: fromAccountId },
      });
      if (!fromAccount || fromAccount.userId !== user.id) {
        throw new Error('Source account not found');
      }

      const toAccount = await prisma.account.findUnique({
        where: { id: toAccountId },
      });
      if (!toAccount) throw new Error('Destination account not found');

      const fromBalance = toDecimal(fromAccount.balance);
      if (fromBalance.lessThan(value)) {
        throw new Error('Insufficient funds');
      }

      const result = await prisma.$transaction(async (tx) => {
        const updatedFrom = await tx.account.update({
          where: { id: fromAccountId },
          data: { balance: { decrement: value.toString() } },
        });

        await tx.account.update({
          where: { id: toAccountId },
          data: { balance: { increment: value.toString() } },
        });

        const transaction = await tx.transaction.create({
          data: {
            accountId: fromAccountId,
            type: 'TRANSFER',
            amount: value.toString(),
            balanceAfter: updatedFrom.balance.toString(),
            description: description || 'Transfer',
            relatedAccountId: toAccountId,
          },
        });

        return { transaction };
      });

      return serializeTransaction(result.transaction);
    },
  },

  User: {
    accounts: async (parent) => {
      const accounts = await prisma.account.findMany({
        where: { userId: parent.id },
      });
      return accounts.map(serializeAccount);
    },
  },

  Account: {
    user: async (parent) => {
      const user = await prisma.user.findUnique({
        where: { id: parent.userId },
      });
      return serializeUser(user);
    },

    transactions: async (parent, { limit = 10, offset = 0, orderBy = 'desc', type }) => {
      const order = orderBy.toLowerCase() === 'asc' ? 'asc' : 'desc';
      const where = { accountId: parent.id };
      if (type) where.type = type;

      const transactions = await prisma.transaction.findMany({
        where,
        orderBy: { createdAt: order },
        take: limit,
        skip: offset,
      });

      return transactions.map(serializeTransaction);
    },

    transactionCount: async (parent) => {
      return prisma.transaction.count({ where: { accountId: parent.id } });
    },
  },

  Transaction: {
    account: async (parent) => {
      const account = await prisma.account.findUnique({
        where: { id: parent.accountId },
      });
      return serializeAccount(account);
    },
  },
};
