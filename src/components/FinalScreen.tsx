import React from 'react';
import { Trophy, RotateCcw, Bot, Heart } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface FinalScreenProps {
  score: number;
  onRestart: () => void;
  stats?: {
    totalQuestions: number;
    correctAnswers: number;
    timeSpent: number;
    difficulty: string;
    streakRecord: number;
  };
}

export const FinalScreen: React.FC<FinalScreenProps> = ({ score, onRestart, stats }) => {
  React.useEffect(() => {
    // Play celebration sound when component mounts
    if ((window as any).soundEnabled !== false) {
      setTimeout(() => {
        soundManager.playSound('success');
      }, 500);
    }
  }, []);

  const getBadgeInfo = (score: number) => {
    if (score >= 90) {
      return { emoji: '🏆', title: 'Master AI Trainer', color: 'from-yellow-400 to-orange-500' };
    } else if (score >= 70) {
      return { emoji: '⭐', title: 'Senior AI Trainer', color: 'from-blue-400 to-purple-500' };
    } else if (score >= 50) {
      return { emoji: '🎯', title: 'Junior AI Trainer', color: 'from-green-400 to-blue-500' };
    } else {
      return { emoji: '🌱', title: 'AI Trainer in Training', color: 'from-pink-400 to-purple-500' };
    }
  };

  const badge = getBadgeInfo(score);

  const handleRestart = () => {
    if ((window as any).soundEnabled !== false) {
      soundManager.playSound('click');
    }
    onRestart();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-orange-300 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center">
        {/* Characters celebrating */}
        <div className="mb-8 flex justify-center items-center space-x-8">
          <div className="text-center">
            <div className="w-24 h-24 bg-yellow-300 rounded-full flex items-center justify-center mb-2 shadow-lg animate-bounce">
              <span className="text-4xl">👦</span>
            </div>
            <div className="text-blue-800 font-bold">Alex</div>
          </div>
          
          <Heart className="text-red-500 animate-pulse" size={32} />
          
          <div className="text-center">
            <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center mb-2 shadow-lg animate-bounce delay-100">
              <Bot className="text-white" size={40} />
            </div>
            <div className="text-blue-800 font-bold">EmotiBot</div>
          </div>
        </div>

        {/* Main congratulations */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
          <div className="text-6xl mb-4">{badge.emoji}</div>
          
          <h1 className="text-4xl font-bold text-blue-800 mb-4">
            🎉 Congratulations! 🎉
          </h1>

          {/* Badge */}
          <div className={`bg-gradient-to-r ${badge.color} p-6 rounded-2xl mb-6 text-white`}>
            <div className="text-2xl font-bold mb-2">You Earned:</div>
            <div className="text-3xl font-bold">{badge.title}</div>
            <div className="text-lg mt-2">Training Score: {score}%</div>
          </div>

          {/* Advanced Stats */}
          {stats && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-blue-100 p-3 rounded-xl">
                <div className="text-lg font-bold text-blue-800">{stats.correctAnswers}</div>
                <div className="text-sm text-blue-600">Correct</div>
              </div>
              <div className="bg-green-100 p-3 rounded-xl">
                <div className="text-lg font-bold text-green-800">{stats.streakRecord}</div>
                <div className="text-sm text-green-600">Best Streak</div>
              </div>
              <div className="bg-purple-100 p-3 rounded-xl">
                <div className="text-lg font-bold text-purple-800">{stats.timeSpent}s</div>
                <div className="text-sm text-purple-600">Time Spent</div>
              </div>
              <div className="bg-orange-100 p-3 rounded-xl">
                <div className="text-lg font-bold text-orange-800">{stats.difficulty}</div>
                <div className="text-sm text-orange-600">Difficulty</div>
              </div>
            </div>
          )}

          {/* Character messages */}
          <div className="space-y-4 mb-8">
            <div className="bg-yellow-100 p-4 rounded-xl">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">👦</span>
                <div>
                  <div className="font-bold text-blue-800">Alex says:</div>
                  <div className="text-blue-900">
                    "Wow! Thanks for teaching EmotiBot about emotions. You're an amazing AI trainer!"
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-100 p-4 rounded-xl">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🤖</span>
                <div>
                  <div className="font-bold text-blue-800">EmotiBot says:</div>
                  <div className="text-blue-900">
                    "Now I understand emotions so much better thanks to you! I can help people understand feelings in their messages!"
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* What you learned */}
          <div className="bg-gradient-to-r from-green-100 to-blue-100 p-6 rounded-xl mb-6">
            <h3 className="text-xl font-bold text-blue-800 mb-3">
              🧠 What You Learned:
            </h3>
            <div className="text-left space-y-2 text-blue-900">
              <div>• Computers can read text and guess emotions</div>
              <div>• AI looks for happy, sad, and angry words</div>
              <div>• Sentiment analysis helps understand feelings</div>
              <div>• Training helps AI get better at its job</div>
            </div>
          </div>

          {/* Play again button */}
          <button
            onClick={handleRestart}
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center mx-auto space-x-3"
          >
            <RotateCcw size={24} />
            <span>Play Again</span>
          </button>
        </div>

        {/* Floating celebration elements */}
        <div className="absolute top-10 left-10 text-4xl animate-bounce">🎊</div>
        <div className="absolute top-20 right-20 text-4xl animate-bounce delay-100">🎈</div>
        <div className="absolute bottom-20 left-20 text-4xl animate-bounce delay-200">⭐</div>
        <div className="absolute bottom-10 right-10 text-4xl animate-bounce delay-300">🏆</div>
      </div>
    </div>
  );
};