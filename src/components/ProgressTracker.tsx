import React from 'react';
import { CheckCircle, Circle } from 'lucide-react';
import { Step } from '../types';

interface ProgressTrackerProps {
  currentStep: Step;
}

const steps = [
  { key: 'home', label: 'Start', emoji: '🏠' },
  { key: 'story', label: 'Story', emoji: '📖' },
  { key: 'guess-mood', label: 'Practice', emoji: '🎯' },
  { key: 'try-sentiment', label: 'Try It', emoji: '🤖' },
  { key: 'behind-scenes', label: 'Learn', emoji: '🔍' },
  { key: 'game-mode', label: 'Game', emoji: '🎮' },
  { key: 'final', label: 'Finish', emoji: '🏆' }
];

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({ currentStep }) => {
  const currentIndex = steps.findIndex(step => step.key === currentStep);

  return (
    <div className="fixed top-4 left-4 z-50 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
      <div className="flex items-center space-x-2">
        <div className="text-sm font-bold text-blue-800 mb-2">Progress:</div>
      </div>
      <div className="flex items-center space-x-1">
        {steps.map((step, index) => (
          <div key={step.key} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-all duration-300 ${
                  index < currentIndex
                    ? 'bg-green-500 text-white'
                    : index === currentIndex
                    ? 'bg-blue-500 text-white animate-pulse'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {index < currentIndex ? (
                  <CheckCircle size={16} />
                ) : (
                  <span>{step.emoji}</span>
                )}
              </div>
              <div className="text-xs text-gray-600 mt-1 hidden sm:block">
                {step.label}
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-4 h-0.5 mx-1 transition-all duration-300 ${
                  index < currentIndex ? 'bg-green-500' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};