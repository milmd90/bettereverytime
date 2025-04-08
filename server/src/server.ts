import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import {
  ApolloServer,
} from '@apollo/server';
import {
  expressMiddleware
} from '@apollo/server/express4';
import { typeDefs, resolvers } from './schema/index.js';

import sequelize from './config/connection.js';
// import { authenticateToken } from './services/auth-service.js';
import { seedAll } from './seeds/index.js';

const PORT = process.env.PORT || 3001;
const app = express();
const server = new ApolloServer({
  typeDefs,
  resolvers
});

// Create a new instance of an Apollo server with the GraphQL schema
const startApolloServer = async () => {
  await server.start();

  app.use(express.urlencoded({ extended: false }));
  app.use(express.json());
  console.log("hit")

  app.use('/graphql', expressMiddleware(server));

  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../../client/dist')));

    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, '../../client/dist/index.html'));
    });
  }

  // TODO BUG
  const RECREATE_DATABASE = false;
  const SEED_DATABASE = false;
  sequelize.sync({force: RECREATE_DATABASE}).then(async () => {
    if (SEED_DATABASE) {
      console.log("SEEDIN IN PROGRESS")
      await seedAll();
      console.log("SEEDED DATABASE")
    }
  }).then(async () => {
    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
      console.log(`Use GraphQL at http://localhost:${PORT}/graphql`);
    });
  });
};

// Call the async function to start the server
startApolloServer();