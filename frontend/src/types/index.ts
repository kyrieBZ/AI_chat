export interface Character {
    id: number;
    name: string;
    category: string;
    description: string;
    personality: string;
    knowledge: string;
    languageStyle: string;
    imageUrl: string;
    systemPrompt: string;
    isActive: boolean;
  }
  
  export interface Message {
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
  }
  
  export interface Conversation {
    id: number;
    userId: number;
    characterId: number;
    messages: Message[];
    createdAt: Date;
    updatedAt: Date;
  }
  
  export type Theme = 'light' | 'dark';