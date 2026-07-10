import 'dotenv/config';
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './graphql/typeDefs.js';
import { resolvers } from './graphql/resolvers.js';
import { getUserFromRequest } from './utils/auth.js';

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

const server = new ApolloServer({
  typeDefs,
  resolvers,
  formatError: (error) => {
    console.error('[GraphQL Error]', error);
    return {
      message: error.message,
      code: error.extensions?.code || 'INTERNAL_SERVER_ERROR',
      locations: error.locations,
      path: error.path,
    };
  },
});

const { url } = await startStandaloneServer(server, {
  listen: { port: PORT },
  context: async ({ req }) => {
    const token = req.headers.authorization?.replace(/^Bearer\s/, '') || '';
    const user = await getUserFromRequest(token);
    return { user };
  },
});

console.log(`🚀 Banking server ready at: ${url}`);
