import { gql } from 'apollo-server-express';

const typeDefs = gql`
  type Health {
    status: String
    message: String
  }
  type Chord {
    id: ID
    quality: String
    shape: String
    first: Int
    second: Int
    third: Int
    fourth: Int
    fifth: Int
    sixth: Int
    missing: [Int]
    userId: ID
  }
  type User {
    id: ID
    username: String
    email: String
    password: String
    type: String
  }
  type Auth {
    token: ID
    user: User
  }
  type CheckoutResponse {
    clientSecret: String
  }
  type CheckoutStatusResponse {
    status: String
    customerEmail: String
  }
  type Query {
    health: Health
    chords(shape: String, quality: String, missing: [Int]): [Chord]
    user(username: String!): User
    profile: User
  }
  type Mutation {
    createUser(username: String!, email: String!, password: String!): Auth
    login(username: String!, password: String!): Auth
    checkout: CheckoutResponse
    checkoutStatus: CheckoutStatusResponse
  }
`;

export default typeDefs;