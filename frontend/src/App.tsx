import React, { useState } from 'react';
import type { Character } from './types';
import { Home } from './pages/Home';
import { Chat } from './pages/Chat';
import { useTheme } from './hooks/useTheme';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'chat'>('home');
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  
  useTheme(); // 初始化主题

  const handleSelectCharacter = (character: Character) => {
    setSelectedCharacter(character);
    setCurrentView('chat');
  };

  const handleBackToHome = () => {
    setSelectedCharacter(null);
    setCurrentView('home');
  };

  return (
    <div className="App">
      {currentView === 'home' ? (
        <Home onSelectCharacter={handleSelectCharacter} />
      ) : (
        selectedCharacter && (
          <Chat character={selectedCharacter} onBack={handleBackToHome} />
        )
      )}
    </div>
  );
}

export default App;