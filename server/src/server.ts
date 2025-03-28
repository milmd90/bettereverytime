import express from 'express';
import path from 'path';

import sequelize from './config/connection.js';

import { ApolloServer } from 'apollo-server-express';
import { typeDefs, resolvers } from './schema/index.js';

import { authenticateToken } from './services/auth-service.js';

const PORT = process.env.PORT || 3001;
const app = express();
const server = new ApolloServer({
  typeDefs,
  resolvers,
  persistedQueries: false,
  context: authenticateToken,
});

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
}

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

// Create a new instance of an Apollo server with the GraphQL schema
const startApolloServer = async () => {
  await server.start();

  sequelize.sync({force: true}).then(() => {
    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  });
};

// Call the async function to start the server
startApolloServer();