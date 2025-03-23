import { DataTypes, Sequelize, Model, Optional } from 'sequelize';

interface ChordAttributes {
  id: number;
}

interface ChordCreationAttributes extends Optional<ChordAttributes, 'id'> {}

export class Chord extends Model<ChordAttributes, ChordCreationAttributes> implements ChordAttributes {
  public id!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

export function ChordFactory(sequelize: Sequelize): typeof Chord {
  Chord.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
    },
    {
      tableName: 'chords',
      sequelize,
    }
  );

  return Chord;
}
