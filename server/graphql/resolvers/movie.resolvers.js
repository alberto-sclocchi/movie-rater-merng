const Movie = require('../../models/Movie.model');
const Review = require('../../models/Review.model');

const movieResolvers = {
  Query: {
    getMovies: (_, { userId }) =>
      Movie.find({ user: userId }).populate('user'),

    getMovie: (_, { id }) =>
      Movie.findById(id).populate('user'),
  },

  Movie: {
    reviews: (parent) => Review.find({ movie: parent.id }).populate('user'),
  },

  Mutation: {
    addMovie: (_, args, { user }) => {
      if (!user) throw new Error('Not authenticated.');
      return Movie.create({ ...args, user: user._id });
    },

    removeMovie: async (_, { id }, { user }) => {
      if (!user) throw new Error('Not authenticated.');
      const movie = await Movie.findByIdAndDelete(id);
      if (!movie) throw new Error('Movie not found.');
      return movie;
    },

    updateRating: (_, { id, rating }, { user }) => {
      if (!user) throw new Error('Not authenticated.');
      return Movie.findByIdAndUpdate(id, { rating }, { new: true }).populate('user');
    },
  },
};

module.exports = movieResolvers;
