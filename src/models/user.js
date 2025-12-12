import { DataTypes } from 'sequelize';
import sequelize from '../database/config.js';

const User = sequelize.define(
  'User',
  {
    name: { type: DataTypes.STRING, allowNull: false },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: { type: DataTypes.STRING, allowNull: false },
  },
  {
    tableName: 'users',
    timestamps: true,
    underscored: true,
  },
);

export default User;
