import sequelize from '../config/connection.js';
import { UserFactory } from './user.js';
import { ChordFactory } from './chord.js';

const User = UserFactory(sequelize);
const Chord = ChordFactory(sequelize);

export { User, Chord };
