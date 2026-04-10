import {
  DataTypes,
  Model,
  type InferAttributes,
  type InferCreationAttributes,
  type CreationOptional,
} from 'sequelize';
import { sequelize } from '../config/database.js';

export class AuditLog extends Model<InferAttributes<AuditLog>, InferCreationAttributes<AuditLog>> {
  declare id: CreationOptional<number>;
  declare userId: number | null;
  declare action: string; // e.g., 'CREATE', 'UPDATE', 'DELETE'
  declare resource: string; // e.g., 'MEMBER', 'PAYMENT', 'USER'
  declare resourceId: string | null;
  declare details: string | null; // JSON string of changes or extra info
  declare ipAddress: string | null;
  declare readonly createdAt: CreationOptional<Date>;
}

AuditLog.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
    action: { type: DataTypes.STRING(32), allowNull: false },
    resource: { type: DataTypes.STRING(64), allowNull: false },
    resourceId: { type: DataTypes.STRING(128), allowNull: true },
    details: { type: DataTypes.TEXT, allowNull: true },
    ipAddress: { type: DataTypes.STRING(45), allowNull: true },
    createdAt: { type: DataTypes.DATE, allowNull: false },
  },
  {
    sequelize,
    tableName: 'audit_logs',
    modelName: 'AuditLog',
    timestamps: true,
    updatedAt: false, // Audit logs are append-only
  }
);
