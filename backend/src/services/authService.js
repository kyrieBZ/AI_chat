const jwt = require('jsonwebtoken');
const { User } = require('../models');

class AuthService {
  generateToken(userId) {
    return jwt.sign(
      { userId },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );
  }

  verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      throw new Error('无效的Token');
    }
  }

  async register(userData) {
    const { username, email, password } = userData;
    
    // 检查用户是否已存在
    const existingUser = await User.findOne({
      where: {
        [Op.or]: [{ email }, { username }]
      }
    });

    if (existingUser) {
      throw new Error('用户名或邮箱已存在');
    }

    const user = await User.create({
      username,
      email,
      passwordHash: password
    });

    const token = this.generateToken(user.id);

    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        avatar: user.avatar
      },
      token
    };
  }

  async login(credentials) {
    const { email, password } = credentials;
    
    const user = await User.findOne({
      where: { email, isActive: true }
    });

    if (!user) {
      throw new Error('用户不存在');
    }

    const isValidPassword = await user.validatePassword(password);
    if (!isValidPassword) {
      throw new Error('密码错误');
    }

    const token = this.generateToken(user.id);

    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        avatar: user.avatar
      },
      token
    };
  }

  async getUserFromToken(token) {
    const decoded = this.verifyToken(token);
    const user = await User.findByPk(decoded.userId, {
      attributes: { exclude: ['passwordHash'] }
    });

    if (!user || !user.isActive) {
      throw new Error('用户不存在或已被禁用');
    }

    return user;
  }
}

module.exports = new AuthService();