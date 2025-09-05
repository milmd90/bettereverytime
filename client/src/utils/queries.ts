import { gql } from '@apollo/client';

export const QUERY_CHORDS = gql`
  query chords($quality: String!, $shape: String, $missing: [Int]) {
    chords(quality: $quality, shape: $shape, missing: $missing) {
      quality
      shape
      first
      second
      third
      fourth
      fifth
      sixth
      missing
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