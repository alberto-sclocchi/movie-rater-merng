import { gql } from '@apollo/client';

export const GET_ME = gql`
  query GetMe {
    me {
      id
      name
      username
      email
    }
  }
`;

export const GET_MOVIES = gql`
  query GetMovies($userId: ID!) {
    getMovies(userId: $userId) {
      id
      movieId
      title
      releaseYear
      verticalPoster
      rating
    }
  }
`;

export const GET_MOVIE = gql`
  query GetMovie($id: ID!) {
    getMovie(id: $id) {
      id
      movieId
      title
      releaseYear
      overview
      verticalPoster
      rating
      cast
      directors
    }
  }
`;


