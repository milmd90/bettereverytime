import Sequelize from 'sequelize';
import { ApolloError, AuthenticationError } from 'apollo-server-express';
import { Chord, User } from '../models/index.js';
import type IUserContext from '../interfaces/UserContext.js';
import { signToken } from '../services/auth-service.js';

const resolvers = {
  Query: {
    health: () => {
      return {
        status: 'OK',
        message: 'Server is running'
      };
    },
    chords: async (_parent, { shape, type }) => {
      let params: Sequelize.WhereOptions<typeof Chord> = {};
      //@ts-ignore
      if (shape) params.shape = shape;
      //@ts-ignore
      if (type) params.type = type;
      return Chord.findAll({
        where: params
      });
    },
    user: async (_parent, args) => {
      if (args.username) {
        const user = await User.findOne({
          where: {username: args.username}
        });
        return user;
      }
      throw new ApolloError('No username provided');
    },
    profile: async (_parent, _args, context: IUserContext) => {
      if (context.user?.username) {
        const user = await User.findOne({
          where: {username: context.user.username}
        });
        return user;
      }

      throw new AuthenticationError('Not logged in');
    },
  },
  Mutation: {
    createUser: async (_parent, args, _context) => {
      const usersWithUsername = await User.findAll({ 
        where:{username: args.username }
      });
      if (usersWithUsername.length > 0) {
        throw new ApolloError('Username taken')
      }

      const usersWithEmail = await User.findAll({ 
        where:{email: args.email }
      });
      if (usersWithEmail.length > 0) {
        throw new ApolloError('Email taken')
      }

      const newUser = await User.create(args);
      const token = signToken(newUser.username);

      return { token, user: newUser };
    },
    login: async (_parent, args) => {
      const { username, password } = args;
      const user = await User.findOne({
        where: { username }
      });

      if (!user) {
        throw new AuthenticationError('Incorrect credentials');
      }

      const correctPw = await user.isCorrectPassword(password);

      if (!correctPw) {
        throw new AuthenticationError('Incorrect credentials');
      }

      const token = signToken(username);

      return { token, user };
    }
  }
};

export default resolvers;