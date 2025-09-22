import axios from 'axios';
import type { Character, Conversation } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

// 字符相关API
export const characterApi = {
  getAll: () => api.get<Character[]>('/characters'),
  getById: (id: number) => api.get<Character>(`/characters/${id}`),
  search: (query: string) => api.get<Character[]>(`/characters/search?query=${query}`),
};

// 对话相关API
export const conversationApi = {
  getHistory: (characterId: number) => 
    api.get<Conversation>(`/conversations?characterId=${characterId}`),
  clearHistory: (characterId: number) => 
    api.delete(`/conversations?characterId=${characterId}`),
};