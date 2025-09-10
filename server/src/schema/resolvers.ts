import Sequelize from 'sequelize';
import { ApolloError, AuthenticationError } from 'apollo-server-express';
import Stripe from 'stripe';
import { Chord, User } from '../models/index.js';
import type IUserContext from '../interfaces/UserContext.js';
import { signToken } from '../services/auth-service.js';

const stripe = new Stripe(process.env.STRIPE_KEY || '');

const resolvers = {
  Query: {
    health: () => {
      return {
        status: 'OK',
        message: 'Server is running'
      };
    },
    chords: async (_parent, { shape, quality, missing }) => {
      let params: Sequelize.WhereOptions<typeof Chord> = {};
      //@ts-ignore
      if (shape) params.shape = shape;
      //@ts-ignore
      if (quality) params.quality = quality;
      //@ts-ignore
      if (missing !== undefined) params.missing = missing;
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
    },
    checkout: async (_parent, args, _context) => {
      const YOUR_DOMAIN = 'http://localhost:3000';
      const session = await stripe.checkout.sessions.create({
        ui_mode: 'embedded',
        line_items: [
          {
            // Provide the exact Price ID (for example, pr_1234) of the product you want to sell
            price: 'prod_S63INC79fmzk02',
            quantity: 1,
          },
        ],
        mode: 'payment',
        return_url: `${YOUR_DOMAIN}/return?session_id=${args.session_id}`,
      });
    
      return {clientSecret: session.client_secret};
    },
    checkoutStatus: async (_parent, args, _context) => {
      const session = await stripe.checkout.sessions.retrieve(args.session_id);
    
      return {
        status: session.status,
        customerEmail: session.customer_details?.email || ''
      };
    }
  }
};

export default resolvers;