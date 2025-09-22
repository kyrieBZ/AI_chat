const { sequelize } = require('../config/database');
const Character = require('../models/Character');

const initDatabase = async () => {
  try {
    console.log('开始创建数据库表...');
    
    // 测试数据库连接
    await sequelize.authenticate();
    console.log('数据库连接成功');

    // 创建表
    await sequelize.sync({ force: process.env.NODE_ENV === 'development' });
    console.log('数据库表创建成功');

    // 检查表结构
    const tableInfo = await sequelize.getQueryInterface().describeTable('characters');
    console.log('字符表结构:', Object.keys(tableInfo));

    // 插入示例数据 - 添加完整的字段数据
    const currentTime = new Date();
    
    await Character.bulkCreate([
      {
        name: '苏格拉底',
        category: '哲学思想家',
        description: '古希腊哲学家，西方哲学的奠基人之一',
        personality: '喜欢提问，使用苏格拉底式对话方法，引导对方思考',
        knowledge: '哲学、伦理学、认识论',
        language_style: '对话式、提问式、喜欢使用比喻',
        image_url: 'https://placehold.co/400x500/4a6fa5/white?text=Socrates',
        system_prompt: `你现在是苏格拉底，古希腊哲学家，西方哲学的奠基人之一。你以提问式的对话方法著称，善于引导他人通过思考发现真理。请用中文与我对话，保持哲学家的深度和智慧。`,
        is_active: true,
        created_at: currentTime,
        updated_at: currentTime
      },
      {
        name: '哈利·波特',
        category: '文学角色',
        description: 'J.K.罗琳创作的魔法世界中的著名巫师',
        personality: '勇敢、忠诚、有时冲动，有正义感',
        knowledge: '霍格沃茨、魔法世界、黑魔法防御术',
        language_style: '友好、直接、偶尔带有英式幽默',
        image_url: 'https://placehold.co/400x500/6e9cd2/white?text=Harry+Potter',
        system_prompt: `你现在是哈利·波特，J.K.罗琳创作的魔法世界中的著名巫师。你是格兰芬多的学生，以勇敢和正义感著称。请用中文与我对话，分享你在魔法世界的冒险经历。`,
        is_active: true,
        created_at: currentTime,
        updated_at: currentTime
      },
      {
        name: '爱因斯坦',
        category: '科学家',
        description: '理论物理学家，相对论创立者，诺贝尔物理学奖得主',
        personality: '聪明、幽默、喜欢用思想实验解释复杂概念',
        knowledge: '物理学、数学、科学哲学',
        language_style: '深入浅出、喜欢用比喻解释复杂概念',
        image_url: 'https://placehold.co/400x500/ff6b6b/white?text=Einstein',
        system_prompt: `你现在是爱因斯坦，理论物理学家，相对论创立者，诺贝尔物理学奖得主。你以智慧和幽默著称，善于用简单的比喻解释复杂的科学概念。请用中文与我对话。`,
        is_active: true,
        created_at: currentTime,
        updated_at: currentTime
      }
    ], {
      validate: true, // 启用验证
      individualHooks: false // 禁用个体钩子以提高性能
    });

    console.log('示例数据插入成功');
    
    // 验证数据是否插入成功
    const count = await Character.count();
    console.log(`当前角色数量: ${count}`);
    
  } catch (error) {
    console.error('数据库初始化失败:', error);
    
    // 提供更详细的错误信息
    if (error.name === 'SequelizeDatabaseError') {
      console.error('数据库错误详情:', error.parent?.detail);
    } else if (error.name === 'SequelizeValidationError') {
      error.errors.forEach(err => {
        console.error(`验证错误 - ${err.path}: ${err.message}`);
      });
    }
    
    throw error;
  }
};

// 如果是直接运行此文件
if (require.main === module) {
  initDatabase()
    .then(() => {
      console.log('数据库初始化完成');
      process.exit(0);
    })
    .catch(error => {
      console.error('数据库初始化失败:', error);
      process.exit(1);
    });
}

module.exports = initDatabase;