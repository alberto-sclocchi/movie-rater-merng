const Review = require('../../models/Review.model');
const Movie = require('../../models/Movie.model');

const reviewResolvers = {
  Query: {
    getReviews: (_, { movieId }) =>
      Review.find({ movie: movieId }).populate('user').populate('movie'),
  },

  Review: {
    movie: (parent) => Movie.findById(parent.movie),
    user: (parent) => parent.user,
    createdAt: (parent) => parent.createdAt.toISOString(),
  },

  Mutation: {
    addReview: async (_, { movieId, body, rating }, { user }) => {
      if (!user) throw new Error('Not authenticated.');
      const movie = await Movie.findById(movieId);
      if (!movie) throw new Error('Movie not found.');
      const review = await Review.create({ body, rating, movie: movieId, user: user._id });
      return review.populate('user');
    },
  },
};

module.exports = reviewResolvers;
