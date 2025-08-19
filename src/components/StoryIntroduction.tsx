import React, { useState } from 'react';
import { Bot, ArrowRight } from 'lucide-react';

interface StoryIntroductionProps {
  onNext: () => void;
}

export const StoryIntroduction: React.FC<StoryIntroductionProps> = ({ onNext }) => {
  const [currentDialog, setCurrentDialog] = useState(0);

  const dialogs = [
    {
      character: 'Alex',
      emoji: '👦',
      text: "Hi! This is my friend EmotiBot. He can read messages and tell if they're HAPPY 😊, SAD 😢, or ANGRY 😡.",
      bgColor: 'bg-yellow-300'
    },
    {
      character: 'EmotiBot',
      emoji: '🤖',
      text: "But I still need practice! Can you help me learn about emotions?",
      bgColor: 'bg-blue-500'
    },
    {
      character: 'Alex',
      emoji: '👦', 
      text: "That would be awesome! EmotiBot is really smart, but he needs to understand feelings better.",
      bgColor: 'bg-yellow-300'
    }
  ];

  const handleNext = () => {
    if (currentDialog < dialogs.length - 1) {
      setCurrentDialog(currentDialog + 1);
    } else {
      onNext();
    }
  };

  const currentDialogData = dialogs[currentDialog];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Comic-style dialog */}
        <div className="relative">
          <div className={`${currentDialogData.bgColor} rounded-3xl p-8 shadow-2xl mb-8`}>
            <div className="flex items-start space-x-6">
              <div className="text-6xl">{currentDialogData.emoji}</div>
              <div>
                <div className="text-2xl font-bold text-blue-800 mb-4">
                  {currentDialogData.character}:
                </div>
                <div className="text-xl text-blue-900 leading-relaxed">
                  {currentDialogData.text}
                </div>
              </div>
            </div>
          </div>

          {/* Dialog progress dots */}
          <div className="flex justify-center space-x-2 mb-8">
            {dialogs.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentDialog ? 'bg-yellow-400 scale-150' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center">
          {currentDialog < dialogs.length - 1 ? (
            <button
              onClick={handleNext}
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-800 font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center mx-auto space-x-3"
            >
              <span>Continue</span>
              <ArrowRight size={24} />
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="bg-green-500 hover:bg-green-600 text-white font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center mx-auto space-x-3"
            >
              <span>Yes, let's help!</span>
              <Bot size={24} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};