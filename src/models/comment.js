import { DataTypes } from 'sequelize';
import sequelize from '../database/config.js';

const Comment = sequelize.define(
  'Comment',
  {
    body: { type: DataTypes.STRING, allowNull: false },
    user_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'users', key: 'id' } },
    post_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'posts', key: 'id' } },
  },
  {
    tableName: 'comments',
    timestamps: true,
    underscored: true,
  },
);

export default Comment;
