import { DataTypes } from 'sequelize';
import sequelize from '../database/config.js';

const Post = sequelize.define(
  'Post',
  {
    body: { type: DataTypes.STRING, allowNull: false },
    user_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'users', key: 'id' } },
  },
  {
    tableName: 'posts',
    timestamps: true,
    underscored: true,
  },
);

export default Post;
