import { gql } from '@apollo/client';

export const SIGNUP = gql`
  mutation Signup(
    $name: String!
    $username: String!
    $email: String!
    $password: String!
  ) {
    signup(name: $name, username: $username, email: $email, password: $password) {
      token
      user {
        id
        name
        username
        email
      }
    }
  }
`;

export const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        name
        username
        email
      }
    }
  }
`;

export const ADD_MOVIE = gql`
  mutation AddMovie(
    $movieId: String
    $title: String!
    $releaseYear: Int
    $overview: String
    $verticalPoster: String
    $cast: [String]
    $directors: [String]
  ) {
    addMovie(
      movieId: $movieId
      title: $title
      releaseYear: $releaseYear
      overview: $overview
      verticalPoster: $verticalPoster
      cast: $cast
      directors: $directors
    ) {
      id
      title
      rating
      verticalPoster
      releaseYear
      cast
      directors
    }
  }
`;

export const REMOVE_MOVIE = gql`
  mutation RemoveMovie($id: ID!) {
    removeMovie(id: $id) {
      id
      title
    }
  }
`;

export const UPDATE_RATING = gql`
  mutation UpdateRating($id: ID!, $rating: Float!) {
    updateRating(id: $id, rating: $rating) {
      id
      rating
    }
  }
`;

export const ADD_REVIEW = gql`
  mutation AddReview($movieId: ID!, $body: String!, $rating: Float!) {
    addReview(movieId: $movieId, body: $body, rating: $rating) {
      id
      body
      rating
      createdAt
      user {
        id
        username
      }
    }
  }
`;
