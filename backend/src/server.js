const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
// 正确引入 dotenv 模块
const dotenv = require('dotenv');
const errorHandler = require('./middleware/errorHandler');
const logger = require('./utils/logger');
const path = require('path');

// 环境变量配置，使用 dotenv 模块的 config 方法
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const { testConnection } = require('./config/database');
const initDatabase = require('./utils/databaseInit');

const app = express();
const server = http.createServer(app);

// Socket.IO配置
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true
  }
});

// 中间件
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// 请求日志
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.url}`, {
    ip: req.ip,
    userAgent: req.get('User-Agent')
  });
  next();
});

// 路由
app.use('/api/auth', require('./routes/auth'));
app.use('/api/characters', require('./routes/characters'));
app.use('/api/conversations', require('./routes/conversations'));
app.use('/api/health', require('./routes/health'));

// Socket.IO处理
require('./sockets/chatSocket')(io);

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({ error: '接口不存在' });
});

// 错误处理中间件
app.use(errorHandler);

// Windows启动处理
const startServer = async () => {
  try {
    console.log('正在启动服务器...');
    console.log('环境:', process.env.NODE_ENV);
    
    // 测试数据库连接
    const dbConnected = await testConnection();
    if (!dbConnected) {
      throw new Error('数据库连接失败');
    }

    // 初始化数据库
    if (process.env.NODE_ENV === 'development') {
      await initDatabase();
    }

    const PORT = process.env.PORT || 5000;
    server.listen(PORT, () => {
      console.log(`🚀 服务器运行在端口 ${PORT}`);
      console.log(`📱 前端地址: ${process.env.FRONTEND_URL}`);
      console.log(`💾 数据库: ${process.env.DB_NAME}@${process.env.DB_HOST}`);
    });

    // Windows优雅关闭
    process.on('SIGINT', () => {
      console.log('正在关闭服务器...');
      server.close(() => {
        console.log('服务器已关闭');
        process.exit(0);
      });
    });

  } catch (error) {
    console.error('服务器启动失败:', error);
    process.exit(1);
  }
};

startServer();