# Project Structure

This banking application is split into a GraphQL API server and a React single-page application.

```
banking-app/
├── client/                  # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── apollo/
│   │   │   └── client.js        # Apollo Client configuration with auth link
│   │   ├── components/
│   │   │   ├── AccountCard.js
│   │   │   ├── Layout.js
│   │   │   ├── PrivateRoute.js
│   │   │   ├── TransactionForm.js
│   │   │   └── TransactionList.js
│   │   ├── context/
│   │   │   └── AuthContext.js   # Authentication state and user profile
│   │   ├── pages/
│   │   │   ├── AccountDetails.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Transactions.js
│   │   ├── App.js
│   │   ├── index.css
│   │   └── index.js
│   ├── package.json
│   ├── postcss.config.js
│   └── tailwind.config.js
├── server/                  # Apollo Server + Prisma backend
│   ├── prisma/
│   │   ├── schema.prisma    # Database models (User, Account, Transaction)
│   │   └── seed.js          # Seed admin user
│   ├── src/
│   │   ├── graphql/
│   │   │   ├── resolvers.js # GraphQL resolvers and business logic
│   │   │   └── typeDefs.js  # GraphQL schema
│   │   ├── utils/
│   │   │   ├── auth.js      # JWT and password helpers
│   │   │   └── prisma.js    # Prisma client singleton
│   │   └── index.js         # Server entry point
│   ├── .env.example
│   └── package.json
└── docs/
    ├── API_FLOW.md
    ├── PROJECT_STRUCTURE.md
    └── QUERIES.md
```
