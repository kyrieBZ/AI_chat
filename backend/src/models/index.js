const User = require('./User');
const Character = require('./Character');
const Conversation = require('./Conversation');

// 用户和对话的一对多关系
User.hasMany(Conversation, {
  foreignKey: 'user_id',
  as: 'conversations'
});
Conversation.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
});

// 角色和对话的一对多关系
Character.hasMany(Conversation, {
  foreignKey: 'character_id',
  as: 'conversations'
});
Conversation.belongsTo(Character, {
  foreignKey: 'character_id',
  as: 'character'
});

module.exports = {
  User,
  Character,
  Conversation
};