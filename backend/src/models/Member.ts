import {
  DataTypes,
  Model,
  type InferAttributes,
  type InferCreationAttributes,
  type CreationOptional,
} from 'sequelize';
import { sequelize } from '../config/database.js';
import { MemberStatus } from '../types/member.js';

export class Member extends Model<InferAttributes<Member>, InferCreationAttributes<Member>> {
  declare id: CreationOptional<number>;
  declare fullName: string;
  declare phone: string;
  declare email: CreationOptional<string | null>;
  declare age: CreationOptional<number | null>;
  declare gender: CreationOptional<string | null>;
  declare status: MemberStatus;
  declare readonly createdAt: CreationOptional<Date>;
  declare readonly updatedAt: CreationOptional<Date>;
  declare readonly deletedAt: CreationOptional<Date | null>;
}

Member.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    fullName: { type: DataTypes.STRING(160), allowNull: false },
    phone: { type: DataTypes.STRING(32), allowNull: false, unique: true },
    email: { type: DataTypes.STRING(191), allowNull: true },
    age: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
    gender: { type: DataTypes.STRING(32), allowNull: true },
    status: { type: DataTypes.STRING(32), allowNull: false, defaultValue: 'ACTIVE' },
    createdAt: { type: DataTypes.DATE, allowNull: false },
    updatedAt: { type: DataTypes.DATE, allowNull: false },
    deletedAt: { type: DataTypes.DATE, allowNull: true },
  },
  {
    sequelize,
    tableName: 'members',
    modelName: 'Member',
    timestamps: true,
    paranoid: true,
  }
);

