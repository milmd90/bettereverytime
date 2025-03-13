import { User } from '../models/user.js';
import users from './user-seeds.json';

export const seedUsers = async () => {
  await User.bulkCreate(users, { individualHooks: true})
}