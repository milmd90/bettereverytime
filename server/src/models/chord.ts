import { DataTypes, Sequelize, Model, Optional } from 'sequelize';

export interface ChordAttributes {
  id?: number;
  shape: string;
  quality: string;
  first: number;
  second: number;
  third: number;
  fourth: number;
  fifth: number;
  sixth: number;
  missing: number[];
  userId?: number;
}

interface ChordCreationAttributes extends Optional<ChordAttributes, 'id'|'userId'> {}

export class Chord extends Model<ChordAttributes, ChordCreationAttributes> implements ChordAttributes {
  public id!: number;
  public shape!: string;
  public quality!: string;
  public first!: number;
  public second!: number;
  public third!: number;
  public fourth!: number;
  public fifth!: number;
  public sixth!: number;
  public missing!: number[];
  public userId?: number;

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
      shape: {
        type: DataTypes.STRING,
      },
      quality: {
        type: DataTypes.STRING,
      },
      first: {
        type: DataTypes.INTEGER,
      },
      second: {
        type: DataTypes.INTEGER,
      },
      third: {
        type: DataTypes.INTEGER,
      },
      fourth: {
        type: DataTypes.INTEGER,
      },
      fifth: {
        type: DataTypes.INTEGER,
      },
      sixth: {
        type: DataTypes.INTEGER,
      },
      missing: {
        type: DataTypes.ARRAY(DataTypes.INTEGER),
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: null,
      },
    },
    {
      tableName: 'chords',
      sequelize,
    }
  );

  return Chord;
}
