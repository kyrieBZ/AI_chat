const { authenticateSocket } = require('../middleware/auth');
const { Conversation } = require('../models');
const aiService = require('../services/aiService');

module.exports = (io) => {
  // Socket中间件认证
  io.use(authenticateSocket);

  io.on('connection', (socket) => {
    console.log('用户连接:', socket.user.id, socket.id);

    // 加入角色房间
    socket.on('join-character', async (characterId) => {
      try {
        socket.characterId = characterId;
        socket.join(`character-${characterId}`);
        
        // 获取对话历史
        const conversation = await Conversation.findOne({
          where: { 
            userId: socket.user.id, 
            characterId: parseInt(characterId),
            isActive: true 
          }
        });
        
        if (conversation && conversation.messages.length > 0) {
          socket.emit('conversation-history', conversation.messages);
        }
      } catch (error) {
        console.error('获取对话历史错误:', error);
        socket.emit('error', { message: '获取对话历史失败' });
      }
    });

    // 处理消息
    socket.on('send-message', async (data) => {
      try {
        const { message, characterId } = data;
        const userId = socket.user.id;
        
        if (!message || !characterId) {
          throw new Error('无效的消息数据');
        }

        // 查找或创建对话
        let conversation = await Conversation.findOne({
          where: { userId, characterId: parseInt(characterId) }
        });

        if (!conversation) {
          conversation = await Conversation.create({
            userId,
            characterId: parseInt(characterId),
            messages: [],
            title: `与${socket.character?.name}的对话` || '新对话'
          });
        }

        // 添加用户消息
        const userMessage = { 
          role: 'user', 
          content: message, 
          timestamp: new Date() 
        };
        
        conversation.messages.push(userMessage);
        await conversation.save();

        // 广播用户消息
        socket.to(`character-${characterId}`).emit('receive-message', userMessage);
        socket.emit('receive-message', userMessage);

        // 生成AI回复
        const aiResponse = await aiService.generateResponse(
          parseInt(characterId), 
          message, 
          conversation.messages
        );

        const aiMessage = { 
          role: 'assistant', 
          content: aiResponse, 
          timestamp: new Date() 
        };

        // 保存AI回复
        conversation.messages.push(aiMessage);
        conversation.updatedAt = new Date();
        await conversation.save();

        // 发送AI回复
        socket.emit('receive-message', aiMessage);
        socket.to(`character-${characterId}`).emit('receive-message', aiMessage);

      } catch (error) {
        console.error('处理消息错误:', error);
        socket.emit('error', { 
          message: error.message || '发送消息失败' 
        });
      }
    });

    // 处理特殊技能请求
    socket.on('special-skill', async (data) => {
      try {
        const { skillType, input, characterId } = data;
        
        if (!skillType || !input || !characterId) {
          throw new Error('无效的技能请求');
        }

        let response;
        switch (skillType) {
          case 'socratic_questioning':
            response = await aiService.socraticQuestioning(input, parseInt(characterId));
            break;
          case 'magic_knowledge':
            response = await aiService.harryPotterSpellKnowledge(input, parseInt(characterId));
            break;
          case 'scientific_explanation':
            response = await aiService.einsteinScientificExplanation(input, parseInt(characterId));
            break;
          default:
            throw new Error('未知的技能类型');
        }

        socket.emit('skill-response', {
          skillType,
          response,
          timestamp: new Date()
        });

      } catch (error) {
        console.error('技能处理错误:', error);
        socket.emit('error', { 
          message: error.message || '技能执行失败' 
        });
      }
    });

    // 断开连接处理
    socket.on('disconnect', (reason) => {
      console.log('用户断开连接:', socket.user.id, socket.id, reason);
    });

    // 错误处理
    socket.on('error', (error) => {
      console.error('Socket错误:', error);
    });
  });
};