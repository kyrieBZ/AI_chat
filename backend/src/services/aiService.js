const OpenAI = require('openai');
const { Character } = require('../models');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

class AIService {
  constructor() {
    this.characterPrompts = new Map();
  }

  async initializeCharacter(characterId) {
    const character = await Character.findByPk(characterId);
    if (!character) {
      throw new Error('角色不存在');
    }

    const systemPrompt = this.buildSystemPrompt(character);
    this.characterPrompts.set(characterId, systemPrompt);
    
    return systemPrompt;
  }

  buildSystemPrompt(character) {
    return `你现在是${character.name}，${character.description}。

性格特点：${character.personality}
知识领域：${character.knowledge}
语言风格：${character.languageStyle}

请严格保持角色一致性，使用符合角色的语言风格和知识范围进行对话。
如果用户的问题超出你的知识范围，可以用角色的方式委婉表示不知道。
保持对话自然流畅，适当展现角色个性。

重要：不要以"作为AI助手"或类似的方式开头，直接以角色的身份回应。`;
  }

  async generateResponse(characterId, message, conversationHistory = []) {
    let systemPrompt = this.characterPrompts.get(characterId);
    if (!systemPrompt) {
      systemPrompt = await this.initializeCharacter(characterId);
    }

    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory.slice(-6).map(msg => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.content
      })),
      { role: 'user', content: message }
    ];

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: messages,
        max_tokens: 500,
        temperature: 0.8,
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API错误:', error);
      
      // 备用回复
      if (error.code === 'insufficient_quota') {
        return '抱歉，当前服务暂时不可用，请稍后再试。';
      }
      
      return '抱歉，我遇到了一些技术问题，请稍后再试。';
    }
  }

  // 苏格拉底式提问技能
  async socraticQuestioning(question, characterId) {
    const systemPrompt = await this.initializeCharacter(characterId);
    
    const prompt = `作为苏格拉底，请对以下观点提出深入的问题来引导思考：
观点："${question}"

请提出2-3个苏格拉底式的问题，这些问题应该：
1. 帮助澄清概念和定义
2. 检验假设和前提
3. 探索证据和理由
4. 考虑不同观点和含义
5. 引导对话者自己得出结论

用中文回复，问题要自然连贯，符合苏格拉底的对话风格。`;

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ],
        max_tokens: 300,
        temperature: 0.7,
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('苏格拉底技能错误:', error);
      return '让我思考一下如何更好地引导这个讨论...';
    }
  }

  // 哈利波特魔法知识技能
  async harryPotterSpellKnowledge(spellRequest, characterId) {
    const systemPrompt = await this.initializeCharacter(characterId);
    
    const prompt = `作为哈利·波特，请分享关于魔法咒语的知识：
请求："${spellRequest}"

请提供：
1. 相关咒语的名称和效果
2. 咒语的正确发音和手势
3. 使用场景和注意事项
4. 个人经历或故事（如果适用）
5. 有趣的幕后知识

用中文回复，保持哈利·波特的说话风格，亲切而富有热情。`;

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ],
        max_tokens: 400,
        temperature: 0.8,
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('哈利波特技能错误:', error);
      return '这个咒语很有意思，让我想想怎么解释...';
    }
  }

  // 爱因斯坦科学解释技能
  async einsteinScientificExplanation(concept, characterId) {
    const systemPrompt = await this.initializeCharacter(characterId);
    
    const prompt = `作为爱因斯坦，请用通俗易懂的方式解释科学概念：
概念："${concept}"

请提供：
1. 简单直观的解释
2. 相关的思想实验或比喻
3. 实际应用和意义
4. 个人见解和哲学思考
5. 鼓励进一步探索的建议

用中文回复，保持爱因斯坦的睿智和幽默风格，使用恰当的比喻。`;

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ],
        max_tokens: 400,
        temperature: 0.7,
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('爱因斯坦技能错误:', error);
      return '这个概念很有趣，让我用简单的方式解释一下...';
    }
  }
}

module.exports = new AIService();