import { ApolloError, AuthenticationError } from 'apollo-server-express';
import { Chord, User } from '../models/index.js';
import { signToken } from '../services/auth-service.js';

const resolvers = {
  Query: {
    chords: async (_parent, { shape, type }) => {
      let params = {};
      if (shape) params.shape = shape;
      if (type) params.type = type;
      return [];
      // return Chord.find(params);
    },
    user: async (_parent, _args, _context) => {
      // if (context.user) {
      //   const user = await User.findById(context.user._id);
      //   return user;
      // }

      throw new AuthenticationError('Not logged in');
    },
  },
  Mutation: {
    createUser: async (_parent, _args, _context) => {
      throw new AuthenticationError('Not logged in'); 
      // const user = await User.find({ username: args.username });
      // if (user.length > 0) {
      //   throw new ApolloError('Username taken')
      // }

      // const newUser = await User.create(args);
      // const token = signToken(newUser);

      // return { token, user: newUser };
    },
    updateUser: async (_parent, _args, _context) => {
      // if (context.user) {
      //   return await User.findByIdAndUpdate(context.user._id, args, { new: true });
      // }

      throw new ApolloError('Not logged in');
    },
    login: async (_parent, _args) => {
      throw new AuthenticationError('Not logged in');
      // const { username, password } = args;
      // const user = await User.findOne({ username });

      // if (!user) {
      //   throw new AuthenticationError('Incorrect credentials');
      // }

      // const correctPw = await user.isCorrectPassword(password);

      // if (!correctPw) {
      //   throw new AuthenticationError('Incorrect credentials');
      // }

      // const token = signToken(user);

      // return { token, user };
    }
  }
};

export default resolvers;