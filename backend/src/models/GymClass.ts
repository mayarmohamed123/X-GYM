import {
  DataTypes,
  Model,
  type InferAttributes,
  type InferCreationAttributes,
  type CreationOptional,
} from 'sequelize';
import { sequelize } from '../config/database.js';

export class GymClass extends Model<InferAttributes<GymClass>, InferCreationAttributes<GymClass>> {
  declare id: CreationOptional<number>;
  declare name: string;
  declare trainerId: number;
  declare schedule: string;
  declare capacity: number;
  declare readonly createdAt: CreationOptional<Date>;
  declare readonly updatedAt: CreationOptional<Date>;
  declare readonly deletedAt: CreationOptional<Date | null>;
}

GymClass.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(160), allowNull: false },
    trainerId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    schedule: { type: DataTypes.TEXT, allowNull: false },
    capacity: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 20 },
    createdAt: { type: DataTypes.DATE, allowNull: false },
    updatedAt: { type: DataTypes.DATE, allowNull: false },
    deletedAt: { type: DataTypes.DATE, allowNull: true },
  },
  {
    sequelize,
    tableName: 'classes',
    modelName: 'GymClass',
    timestamps: true,
    paranoid: true,
  }
);

