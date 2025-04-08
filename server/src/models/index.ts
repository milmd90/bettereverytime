import sequelize from '../config/connection.js';
import { UserFactory } from './user.js';
import { ChordFactory } from './chord.js';

const User = UserFactory(sequelize);
const Chord = ChordFactory(sequelize);

User.hasMany(Chord, { foreignKey: 'userId'});
Chord.belongsTo(User, { foreignKey: 'userId', as: 'user'});

export { User, Chord };
