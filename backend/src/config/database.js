const { Sequelize } = require('sequelize');
require('dotenv').config();

// Windows路径处理
const path = require('path');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    dialectOptions: {
      // Windows特定配置
      connectTimeout: 60000
    }
  }
);

// 测试数据库连接
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('数据库连接成功');
    return true;
  } catch (error) {
    console.error('数据库连接失败:', error.message);
    
    // Windows特有的错误处理
    if (error.original && error.original.code === 'ECONNREFUSED') {
      console.log('请确保PostgreSQL服务已启动');
      console.log('如果是使用Docker，请运行: docker start postgres');
      console.log('如果是本地安装，请检查PostgreSQL服务状态');
    }
    
    return false;
  }
};

module.exports = { sequelize, testConnection };