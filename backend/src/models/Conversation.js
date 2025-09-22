const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Conversation = sequelize.define('Conversation', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'user_id',
    references: {
      model: 'users',
      key: 'id'
    }
  },
  characterId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'character_id',
    references: {
      model: 'characters',
      key: 'id'
    }
  },
  messages: {
    type: DataTypes.JSONB,
    allowNull: false,
    defaultValue: []
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'is_active'
  }
}, {
  tableName: 'conversations',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['user_id', 'character_id']
    }
  ]
});

module.exports = Conversation;