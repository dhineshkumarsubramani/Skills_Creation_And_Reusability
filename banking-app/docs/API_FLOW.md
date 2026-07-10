# API Flow Explanation

## Fund Transfer Flow

1. **Authentication check**
   - The client sends the JWT in the `Authorization` header.
   - The server verifies the token and loads the authenticated user into the GraphQL context.

2. **Input validation**
   - The `transfer` resolver validates the amount is a positive number.
   - It checks that the source and destination accounts are not the same.

3. **Authorization & existence checks**
   - The source account must exist and belong to the authenticated user.
   - The destination account must exist.

4. **Balance check**
   - The source account balance is compared against the transfer amount using `Decimal.js` to avoid floating-point errors.
   - If the balance is insufficient, an error is thrown before any database write occurs.

5. **ACID transaction**
   - A Prisma `$transaction` block wraps the following operations:
     - Decrement the source account balance.
     - Increment the destination account balance.
     - Create a `TRANSFER` transaction record on the source account with the resulting balance and `relatedAccountId`.
   - If any step fails, the entire operation is rolled back, preserving data integrity.

6. **Response**
   - The resolver serializes the transaction and returns it to the client.

## Account Creation Flow

1. **Authentication check**
   - The `createAccount` mutation requires an authenticated user.

2. **Generate unique account number**
   - A 10-digit account number is generated and checked against the database for uniqueness in a loop.

3. **Create account record**
   - Prisma inserts a new `Account` row linked to the authenticated user with a default zero balance.

4. **Response**
   - The new account is returned with formatted balance and currency fields.
