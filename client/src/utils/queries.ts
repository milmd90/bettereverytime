import { gql } from '@apollo/client';

export const QUERY_CHORDS = gql`
  query chords($type: String!, $shape: String) {
    chords(type: $type, shape: $shape) {
      type
      shape
      first
      second
      third
      fourth
      fifth
      sixth
      userId 
    }
  }
`;

export const GET_PROFILE= gql`
  query getProfile {
    profile {
      username
      email
      type
    }
  }
`;

export const GET_USER_BY_USERNAME = gql`
  query getUserByUsername($username: String!) {
    user(username: $username) {
      username
      email
    }
  }
`;