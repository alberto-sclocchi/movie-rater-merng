const { gql } = require('graphql-tag');

const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    username: String!
    email: String!
  }

  type Movie {
    id: ID!
    movieId: String
    title: String!
    releaseYear: Int
    overview: String
    verticalPoster: String
    rating: Float
    cast: [String]
    directors: [String]
    reviews: [Review]
    user: User!
  }

  type Review {
    id: ID!
    body: String!
    rating: Float!
    movie: Movie!
    user: User!
    createdAt: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Query {
    me: User
    getMovies(userId: ID!): [Movie!]!
    getMovie(id: ID!): Movie
    getReviews(movieId: ID!): [Review!]!
  }

  type Mutation {
    signup(
      name: String!
      username: String!
      email: String!
      password: String!
    ): AuthPayload!

    login(
      email: String!
      password: String!
    ): AuthPayload!

    addMovie(
      movieId: String
      title: String!
      releaseYear: Int
      overview: String
      verticalPoster: String
      cast: [String]
      directors: [String]
    ): Movie!

    removeMovie(id: ID!): Movie!

    updateRating(id: ID!, rating: Float!): Movie!

    addReview(movieId: ID!, body: String!, rating: Float!): Review!
  }
`;

module.exports = typeDefs;
