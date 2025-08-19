import React from 'react';
import { Bot, Heart, Star } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface HomePageProps {
  onStart: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onStart }) => {
  const handleStart = async () => {
    if ((window as any).soundEnabled !== false) {
      await soundManager.enableAudio();
      soundManager.playSound('click');
    }
    onStart();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-300 to-pink-300 flex items-center justify-center p-4">
      <div className="text-center max-w-2xl">
        {/* Characters */}
        <div className="mb-8 flex justify-center items-center space-x-8">
          <div className="text-center">
            <div className="w-24 h-24 bg-yellow-300 rounded-full flex items-center justify-center mb-2 shadow-lg">
              <span className="text-4xl">👦</span>
            </div>
            <div className="text-blue-800 font-bold">Alex</div>
          </div>
          
          <Heart className="text-red-500 animate-pulse" size={32} />
          
          <div className="text-center">
            <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center mb-2 shadow-lg">
              <Bot className="text-white" size={40} />
            </div>
            <div className="text-blue-800 font-bold">EmotiBot</div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
          Let's Teach EmotiBot About Emotions!
        </h1>
        
        <p className="text-xl text-white mb-8 drop-shadow">
          Help Alex train his robot friend to understand happy, sad, and angry feelings!
        </p>

        {/* Start Button */}
        <button
          onClick={handleStart}
          className="bg-yellow-400 hover:bg-yellow-500 text-blue-800 font-bold text-2xl px-12 py-6 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center mx-auto space-x-3"
        >
          <span>Start the Adventure</span>
          <Star className="animate-spin" size={28} />
        </button>

        {/* Floating Elements */}
        <div className="absolute top-10 left-10 text-4xl animate-bounce">🌟</div>
        <div className="absolute top-20 right-20 text-4xl animate-bounce delay-100">🎈</div>
        <div className="absolute bottom-20 left-20 text-4xl animate-bounce delay-200">🚀</div>
        <div className="absolute bottom-10 right-10 text-4xl animate-bounce delay-300">✨</div>
      </div>
    </div>
  );
};