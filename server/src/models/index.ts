import sequelize from '../config/connection.js';
import { UserFactory } from './user.js';
import { ChordFactory } from './chord.js';

const User = UserFactory(sequelize);
const Chord = ChordFactory(sequelize);

User.hasMany(Chord, { foreignKey: 'user_id'});
Chord.belongsTo(User, { foreignKey: 'user_id', as: 'user'});

export { User, Chord };
