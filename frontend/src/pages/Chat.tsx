import React from 'react';
import type { Character } from '../types';
import { ChatInterface } from '../components/ChatInterface';

interface ChatProps {
  character: Character;
  onBack: () => void;
}

export const Chat: React.FC<ChatProps> = ({ character, onBack }) => {
  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <ChatInterface character={character} onBack={onBack} />
    </div>
  );
};