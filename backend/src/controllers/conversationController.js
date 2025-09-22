const { Conversation, Character } = require('../models');

exports.getConversationHistory = async (req, res, next) => {
  try {
    const { characterId } = req.query;
    const userId = req.user.id;

    if (!characterId) {
      return res.status(400).json({ error: '需要角色ID' });
    }

    let conversation = await Conversation.findOne({
      where: { userId, characterId, isActive: true },
      include: [{
        model: Character,
        as: 'character',
        attributes: ['id', 'name', 'imageUrl']
      }]
    });

    if (!conversation) {
      // 如果没有对话历史，返回空数组
      return res.json({
        data: {
          id: null,
          messages: [],
          character: await Character.findByPk(characterId, {
            attributes: ['id', 'name', 'imageUrl']
          })
        }
      });
    }

    res.json({
      data: conversation
    });
  } catch (error) {
    next(error);
  }
};

exports.clearConversation = async (req, res, next) => {
  try {
    const { characterId } = req.query;
    const userId = req.user.id;

    if (!characterId) {
      return res.status(400).json({ error: '需要角色ID' });
    }

    await Conversation.destroy({
      where: { userId, characterId }
    });

    res.json({
      message: '对话历史已清除'
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllUserConversations = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const conversations = await Conversation.findAll({
      where: { userId, isActive: true },
      include: [{
        model: Character,
        as: 'character',
        attributes: ['id', 'name', 'imageUrl', 'category']
      }],
      order: [['updatedAt', 'DESC']],
      limit: 50
    });

    res.json({
      data: conversations
    });
  } catch (error) {
    next(error);
  }
};