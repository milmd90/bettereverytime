import { gql } from '@apollo/client';

export const LOGIN = gql`
  mutation login($username: String!, $password: String!) {
    login(username: $username, password: $password) {
      token
      user {
        username
      }
    }
  }
`;

export const CREATE_USER = gql`
  mutation createUser(
    $username: String!
    $email: String!
    $password: String!
  ) {
    createUser(
      username: $username
      email: $email
      password: $password
    ) {
      token
      user {
        username
      }
    }
  }
`;

// export const CHECKOUT = gql`
//   mutation checkout(
//     $sessionId: String!
//   ) {
//     checkout {
//   }
//   }
// `;

// export const CHECKOUT_STATUS = gql`
//   mutation checkoutStatus(
//     $sessionId: String!
//   ) {
//     checkout {
//   }
//   }
// `;