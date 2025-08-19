import React from 'react';
import { Star, Zap, Flame } from 'lucide-react';

interface DifficultySelectorProps {
  selectedDifficulty: 'easy' | 'medium' | 'hard';
  onSelect: (difficulty: 'easy' | 'medium' | 'hard') => void;
}

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({ 
  selectedDifficulty, 
  onSelect 
}) => {
  const difficulties = [
    {
      level: 'easy' as const,
      label: 'Easy',
      icon: Star,
      color: 'bg-green-400',
      description: 'Simple, clear emotions'
    },
    {
      level: 'medium' as const,
      label: 'Medium',
      icon: Zap,
      color: 'bg-yellow-400',
      description: 'More complex sentences'
    },
    {
      level: 'hard' as const,
      label: 'Hard',
      icon: Flame,
      color: 'bg-red-400',
      description: 'Mixed or subtle emotions'
    }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
      <h3 className="text-xl font-bold text-blue-800 mb-4 text-center">
        Choose Your Challenge Level:
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {difficulties.map((diff) => {
          const Icon = diff.icon;
          return (
            <button
              key={diff.level}
              onClick={() => onSelect(diff.level)}
              className={`p-4 rounded-xl transition-all duration-200 transform hover:scale-105 ${
                selectedDifficulty === diff.level
                  ? `${diff.color} text-white shadow-lg scale-105`
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              <Icon size={32} className="mx-auto mb-2" />
              <div className="font-bold text-lg">{diff.label}</div>
              <div className="text-sm opacity-80">{diff.description}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};