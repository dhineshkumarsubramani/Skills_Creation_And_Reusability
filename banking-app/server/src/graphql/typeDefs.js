export const typeDefs = `#graphql
  enum Role {
    USER
    ADMIN
  }

  enum AccountType {
    CHECKING
    SAVINGS
  }

  enum TransactionType {
    DEPOSIT
    WITHDRAWAL
    TRANSFER
  }

  type User {
    id: ID!
    email: String!
    firstName: String!
    lastName: String!
    role: Role!
    createdAt: String!
    accounts: [Account!]!
  }

  type Account {
    id: ID!
    userId: String!
    accountNumber: String!
    type: AccountType!
    balance: String!
    currency: String!
    createdAt: String!
    user: User!
    transactions(
      limit: Int
      offset: Int
      orderBy: String
      type: TransactionType
    ): [Transaction!]!
    transactionCount: Int!
  }

  type Transaction {
    id: ID!
    accountId: String!
    type: TransactionType!
    amount: String!
    balanceAfter: String!
    description: String
    relatedAccountId: String
    createdAt: String!
    account: Account!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type PageInfo {
    totalCount: Int!
    hasNextPage: Boolean!
    hasPreviousPage: Boolean!
  }

  type TransactionPage {
    items: [Transaction!]!
    pageInfo: PageInfo!
  }

  input RegisterInput {
    email: String!
    password: String!
    firstName: String!
    lastName: String!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input CreateAccountInput {
    type: AccountType!
    currency: String
  }

  input TransactionInput {
    accountId: ID!
    amount: String!
    description: String
  }

  input TransferInput {
    fromAccountId: ID!
    toAccountId: ID!
    amount: String!
    description: String
  }

  input TransactionFilterInput {
    accountId: ID
    type: TransactionType
    startDate: String
    endDate: String
    limit: Int
    offset: Int
    orderBy: String
  }

  type Query {
    me: User
    users: [User!]!
    user(id: ID!): User
    account(id: ID!): Account
    accounts: [Account!]!
    myAccounts: [Account!]!
    transaction(id: ID!): Transaction
    transactions(filter: TransactionFilterInput): TransactionPage!
  }

  type Mutation {
    register(input: RegisterInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!
    createAccount(input: CreateAccountInput!): Account!
    deposit(input: TransactionInput!): Transaction!
    withdraw(input: TransactionInput!): Transaction!
    transfer(input: TransferInput!): Transaction!
  }
`;
