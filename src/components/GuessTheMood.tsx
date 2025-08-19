import React, { useState } from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Mood } from '../types';
import { soundManager } from '../utils/soundEffects';
import { getRandomSentences } from '../data/sentences';

interface GuessTheMoodProps {
  onNext: () => void;
}

const moodBins = [
  { mood: 'happy' as Mood, emoji: '😊', color: 'bg-green-400', label: 'HAPPY' },
  { mood: 'sad' as Mood, emoji: '😢', color: 'bg-blue-400', label: 'SAD' },
  { mood: 'angry' as Mood, emoji: '😡', color: 'bg-red-400', label: 'ANGRY' }
];

export const GuessTheMood: React.FC<GuessTheMoodProps> = ({ onNext }) => {
  const [sentences] = useState(() => getRandomSentences(5, 'easy').slice(0, 3));
  const [draggedSentence, setDraggedSentence] = useState<string | null>(null);
  const [assignments, setAssignments] = useState<{[key: string]: Mood}>({});
  const [showResults, setShowResults] = useState(false);

  const handleDragStart = (sentence: string) => {
    setDraggedSentence(sentence);
  };

  const handleDrop = (mood: Mood) => {
    if (draggedSentence) {
      setAssignments(prev => ({
        ...prev,
        [draggedSentence]: mood
      }));
      setDraggedSentence(null);
      
      // Play click sound
      if ((window as any).soundEnabled !== false) {
        soundManager.playSound('click');
      }
    }
  };

  const handleSubmit = () => {
    if (Object.keys(assignments).length === sentences.length) {
      setShowResults(true);
      
      // Play success sound
      if ((window as any).soundEnabled !== false) {
        soundManager.playSound('success');
      }
    }
  };

  const getCorrectCount = () => {
    return sentences.filter(sentence => assignments[sentence.text] === sentence.mood).length;
  };

  const allAssigned = Object.keys(assignments).length === sentences.length;
  const correctCount = getCorrectCount();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 to-pink-400 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-white mb-4">
            🎯 Guess the Mood!
          </h2>
          <p className="text-xl text-white">
            Drag each sentence to the right emotion bin
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Sentences to drag */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white mb-4">📝 Sentences:</h3>
            {sentences.map((sentence, index) => (
              <div
                key={index}
                draggable={!assignments[sentence.text]}
                onDragStart={() => handleDragStart(sentence.text)}
                className={`p-4 rounded-xl shadow-lg cursor-move transition-all duration-200 ${
                  assignments[sentence.text] 
                    ? 'bg-gray-300 opacity-50 cursor-not-allowed' 
                    : 'bg-white hover:shadow-xl hover:scale-105'
                }`}
              >
                <div className="text-lg font-medium text-gray-800">
                  "{sentence.text}"
                </div>
                {assignments[sentence.text] && (
                  <div className="mt-2 flex items-center space-x-2 text-green-600">
                    <CheckCircle size={20} />
                    <span>Assigned!</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mood bins */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white mb-4">🎭 Emotion Bins:</h3>
            {moodBins.map((bin) => (
              <div
                key={bin.mood}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(bin.mood)}
                className={`${bin.color} p-6 rounded-xl shadow-lg min-h-[100px] flex flex-col items-center justify-center border-4 border-dashed border-white/50 transition-all duration-200 hover:border-white hover:scale-105`}
              >
                <div className="text-4xl mb-2">{bin.emoji}</div>
                <div className="text-xl font-bold text-white">{bin.label}</div>
                <div className="text-sm text-white/80 mt-1">
                  Drop sentences here
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        {allAssigned && !showResults && (
          <div className="text-center mt-8">
            <button
              onClick={handleSubmit}
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-800 font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Check My Answers! ✨
            </button>
          </div>
        )}

        {/* Results */}
        {showResults && (
          <div className="mt-8 text-center">
            <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-md mx-auto">
              <div className="text-6xl mb-4">🤖</div>
              <div className="text-2xl font-bold text-blue-800 mb-4">
                EmotiBot says:
              </div>
              <div className="text-xl text-blue-900 mb-6">
                "Yay! You got {correctCount} out of {sentences.length} right! 🎉"
              </div>
              <button
                onClick={onNext}
                className="bg-green-500 hover:bg-green-600 text-white font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center mx-auto space-x-3"
              >
                <span>Continue Adventure</span>
                <ArrowRight size={24} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};