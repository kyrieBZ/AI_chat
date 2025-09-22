const errorHandler = (err, req, res, next) => {
    console.error('错误详情:', err);
  
    // Sequelize验证错误
    if (err.name === 'SequelizeValidationError') {
      const errors = err.errors.map(error => ({
        field: error.path,
        message: error.message
      }));
      return res.status(400).json({ error: '验证失败', details: errors });
    }
  
    // Sequelize唯一约束错误
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: '数据已存在' });
    }
  
    // JWT错误
    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: '无效的Token' });
    }
  
    // OpenAI API错误
    if (err.name === 'APIError') {
      return res.status(503).json({ error: 'AI服务暂时不可用' });
    }
  
    // 默认错误处理
    const statusCode = err.statusCode || 500;
    const message = err.message || '服务器内部错误';
  
    res.status(statusCode).json({
      error: message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
  };
  
  module.exports = errorHandler;