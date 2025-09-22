const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Character = sequelize.define('Character', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  category: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  personality: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  knowledge: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  language_style: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: '' // 添加默认值
  },
  image_url: {
    type: DataTypes.STRING(500),
    allowNull: false,
    defaultValue: '' // 添加默认值
  },
  system_prompt: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: '' // 添加默认值
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  updated_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'characters',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Character;