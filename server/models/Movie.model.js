const { Schema, model } = require('mongoose');

const movieSchema = new Schema(
  {
    movieId:       { type: String },
    title:         { type: String, required: true },
    releaseYear:   { type: Number },
    overview:      { type: String },
    verticalPoster:{ type: String },
    rating:        { type: Number, default: 0 },
    cast:          [{ type: String }],
    directors:     [{ type: String }],
    user:          { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

module.exports = model('Movie', movieSchema);
