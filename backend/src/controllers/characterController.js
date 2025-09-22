const Character = require('../models/Character');

// 获取所有角色
exports.getAllCharacters = async (req, res) => {
  try {
    const characters = await Character.findAll({
      where: {
        is_active: true // 使用下划线命名而不是驼峰命名
      },
      order: [['name', 'ASC']]
    });
    
    res.json({
      success: true,
      data: characters
    });
  } catch (error) {
    console.error('获取角色列表错误:', error);
    res.status(500).json({
      success: false,
      message: '获取角色列表失败',
      error: error.message
    });
  }
};

// 根据ID获取角色
exports.getCharacterById = async (req, res) => {
  try {
    const character = await Character.findOne({
      where: {
        id: req.params.id,
        is_active: true // 使用下划线命名
      }
    });
    
    if (!character) {
      return res.status(404).json({
        success: false,
        message: '角色未找到'
      });
    }
    
    res.json({
      success: true,
      data: character
    });
  } catch (error) {
    console.error('获取角色详情错误:', error);
    res.status(500).json({
      success: false,
      message: '获取角色详情失败',
      error: error.message
    });
  }
};