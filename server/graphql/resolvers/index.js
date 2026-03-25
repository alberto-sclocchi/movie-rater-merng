const authResolvers = require('./auth.resolvers');
const movieResolvers = require('./movie.resolvers');
const reviewResolvers = require('./review.resolvers');

const resolvers = {
  Query: {
    ...authResolvers.Query,
    ...movieResolvers.Query,
    ...reviewResolvers.Query,
  },
  Mutation: {
    ...authResolvers.Mutation,
    ...movieResolvers.Mutation,
    ...reviewResolvers.Mutation,
  },
  Movie: movieResolvers.Movie,
  Review: reviewResolvers.Review,
};

module.exports = resolvers;
