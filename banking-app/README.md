# Basic Banking System

A secure, production-ready banking web application built with React, Apollo, Tailwind CSS, Node.js, Apollo Server, Prisma, and PostgreSQL.

## Features

- JWT-based authentication with secure password hashing
- User registration and login
- Multiple bank accounts per user
- Deposit, withdraw, and transfer operations
- Insufficient balance validation (no overdrafts)
- Transaction history with pagination and filtering
- Responsive banking-style UI
- Role-based access (USER / ADMIN)

## Quick Start

### 1. Start PostgreSQL

Create a database named `banking_db` and update the connection string in `server/.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/banking_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=4000
```

### 2. Install and run the server

```bash
cd server
npm install
npx prisma migrate dev --name init
npx prisma generate
npm run db:seed
npm run dev
```

The GraphQL API will be available at `http://localhost:4000/graphql`.

### 3. Install and run the client

```bash
cd client
npm install
npm start
```

The React app will open at `http://localhost:3000`.

## Documentation

- [Project Structure](./docs/PROJECT_STRUCTURE.md)
- [Sample Queries & Mutations](./docs/QUERIES.md)
- [API Flow Explanation](./docs/API_FLOW.md)

## Security Notes

- JWT secret should be rotated in production.
- Passwords are hashed with bcrypt using 12 rounds.
- Database operations use Prisma transactions to guarantee ACID compliance.
- Use HTTPS in production to protect tokens in transit.
