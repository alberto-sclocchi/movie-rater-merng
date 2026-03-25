const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../../models/User.model');

const authResolvers = {
  Query: {
    me: (_, __, { user }) => {
      if (!user) return null;
      return User.findById(user._id);
    },
  },

  Mutation: {
    signup: async (_, { name, username, email, password }) => {
      const existing = await User.findOne({ email });
      if (existing) throw new Error('User already exists with that email.');

      const hashed = await bcrypt.hash(password, 10);
      const newUser = await User.create({ name, username, email, password: hashed });

      const token = jwt.sign({ _id: newUser._id }, process.env.JWT_SECRET, {
        expiresIn: '6h',
      });

      return { token, user: newUser };
    },

    login: async (_, { email, password }) => {
      const found = await User.findOne({ email });
      if (!found) throw new Error('No user found with that email.');

      const valid = await bcrypt.compare(password, found.password);
      if (!valid) throw new Error('Incorrect password.');

      const token = jwt.sign({ _id: found._id }, process.env.JWT_SECRET, {
        expiresIn: '6h',
      });

      return { token, user: found };
    },
  },
};

module.exports = authResolvers;
