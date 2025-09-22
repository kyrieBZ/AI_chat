import React, { useState, useEffect } from 'react';
import type { Character } from '../types';
import { CharacterCard } from '../components/CharacterCard';
import { Header } from '../components/Header';
import { characterApi } from '../services/api';

interface HomeProps {
  onSelectCharacter: (character: Character) => void;
}

export const Home: React.FC<HomeProps> = ({ onSelectCharacter }) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [filteredCharacters, setFilteredCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCharacters();
  }, []);

  const loadCharacters = async () => {
    try {
      setIsLoading(true);
      const response = await characterApi.getAll();
      setCharacters(response.data);
      setFilteredCharacters(response.data);
    } catch (error) {
      console.error('加载角色失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setFilteredCharacters(characters);
      return;
    }

    const filtered = characters.filter(
      (character) =>
        character.name.toLowerCase().includes(query.toLowerCase()) ||
        character.description.toLowerCase().includes(query.toLowerCase()) ||
        character.category.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredCharacters(filtered);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header onSearch={handleSearch} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 animate-pulse"
              >
                <div className="h-48 bg-gray-300 dark:bg-gray-700 rounded mb-4" />
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-2" />
                <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded mb-3" />
                <div className="flex justify-between">
                  <div className="h-6 w-16 bg-gray-300 dark:bg-gray-700 rounded-full" />
                  <div className="h-8 w-20 bg-gray-300 dark:bg-gray-700 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header onSearch={handleSearch} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 分类筛选 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            选择角色开始对话
          </h2>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {['全部', '哲学思想家', '文学角色', '科学家', '历史人物'].map((category) => (
              <button
                key={category}
                onClick={() => handleSearch(category === '全部' ? '' : category)}
                className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* 角色网格 */}
        {filteredCharacters.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCharacters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                onSelect={onSelectCharacter}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">😢</div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              没有找到匹配的角色
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              尝试使用不同的关键词搜索
            </p>
          </div>
        )}
      </main>
    </div>
  );
};