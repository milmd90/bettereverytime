import { gql } from 'apollo-server-express';

const typeDefs = gql`
  type Chord {
    id: ID
    type: String
    shape: String
    first: Int
    second: Int
    third: Int
    fourth: Int
    fifth: Int
    sixth: Int
    user_id: ID
  }
  type User {
    id: ID
    username: String
    email: String
    password: String
  }
  type Auth {
    token: ID
    user: User
  }
  type Query {
    chords(shape: String, type: String): [Chord]
    user(username: String!): User
  }
  type Mutation {
    createUser(username: String!, email: String!, password: String!): Auth
    login(username: String!, password: String!): Auth
  }
`;

export default typeDefs;