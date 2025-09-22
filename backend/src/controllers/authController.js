const authService = require('../services/authService');

exports.register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: '请提供用户名、邮箱和密码' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: '密码长度至少6位' });
    }

    const result = await authService.register({ username, email, password });
    
    res.status(201).json({
      message: '注册成功',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: '请提供邮箱和密码' });
    }

    const result = await authService.login({ email, password });
    
    res.json({
      message: '登录成功',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

exports.getProfile = async (req, res, next) => {
  try {
    res.json({
      data: {
        user: req.user
      }
    });
  } catch (error) {
    next(error);
  }
};