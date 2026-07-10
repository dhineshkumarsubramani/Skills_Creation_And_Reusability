# Sample Queries & Mutations

All examples assume the server is running at `http://localhost:4000/graphql`.
Include the JWT token in the `Authorization` header for protected operations:

```
Authorization: Bearer <token>
```

## 1. Register

```graphql
mutation Register {
  register(
    input: {
      email: "alice@example.com"
      password: "SecurePass123"
      firstName: "Alice"
      lastName: "Smith"
    }
  ) {
    token
    user {
      id
      email
      firstName
      lastName
      role
    }
  }
}
```

## 2. Login

```graphql
mutation Login {
  login(input: { email: "alice@example.com", password: "SecurePass123" }) {
    token
    user {
      id
      email
      firstName
      lastName
    }
  }
}
```

## 3. Create Account

```graphql
mutation CreateAccount {
  createAccount(input: { type: CHECKING, currency: "USD" }) {
    id
    accountNumber
    type
    balance
    currency
  }
}
```

## 4. Deposit Money

```graphql
mutation Deposit {
  deposit(
    input: { accountId: "<ACCOUNT_ID>", amount: "500.00", description: "Payroll" }
  ) {
    id
    type
    amount
    balanceAfter
    description
    createdAt
  }
}
```

## 5. Withdraw Money

```graphql
mutation Withdraw {
  withdraw(
    input: { accountId: "<ACCOUNT_ID>", amount: "100.00", description: "ATM" }
  ) {
    id
    type
    amount
    balanceAfter
    description
  }
}
```

## 6. Transfer Money

```graphql
mutation Transfer {
  transfer(
    input: {
      fromAccountId: "<SOURCE_ACCOUNT_ID>"
      toAccountId: "<DESTINATION_ACCOUNT_ID>"
      amount: "50.00"
      description: "Rent split"
    }
  ) {
    id
    type
    amount
    balanceAfter
    relatedAccountId
    description
  }
}
```

## 7. Fetch My Accounts

```graphql
query MyAccounts {
  myAccounts {
    id
    accountNumber
    type
    balance
    currency
  }
}
```

## 8. Paginated Transactions

```graphql
query Transactions {
  transactions(
    filter: { limit: 10, offset: 0, orderBy: "desc", type: DEPOSIT }
  ) {
    items {
      id
      type
      amount
      balanceAfter
      description
      createdAt
    }
    pageInfo {
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
}
```
