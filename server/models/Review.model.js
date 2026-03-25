const { Schema, model } = require('mongoose');

const reviewSchema = new Schema(
  {
    body:   { type: String, required: true },
    rating: { type: Number, required: true, min: 0, max: 10 },
    movie:  { type: Schema.Types.ObjectId, ref: 'Movie', required: true },
    user:   { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

module.exports = model('Review', reviewSchema);
