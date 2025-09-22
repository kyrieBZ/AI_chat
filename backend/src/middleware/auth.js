const authService = require('../services/authService');

const authenticate = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: '访问被拒绝，需要Token' });
    }

    const user = await authService.getUserFromToken(token);
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

const authenticateSocket = async (socket, next) => {
  try {
    const token = socket.handshake.auth.token;
    
    if (!token) {
      return next(new Error('认证错误：需要Token'));
    }

    const user = await authService.getUserFromToken(token);
    socket.user = user;
    next();
  } catch (error) {
    next(new Error('认证失败：' + error.message));
  }
};

module.exports = { authenticate, authenticateSocket };