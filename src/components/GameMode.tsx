import React, { useState, useEffect } from 'react';
import { ArrowRight, Trophy, Target } from 'lucide-react';
import { analyzeSentiment } from '../utils/sentiment';
import { Mood, GameResult } from '../types';
import { soundManager } from '../utils/soundEffects';
import { getBalancedSentences } from '../data/sentences';

interface GameModeProps {
  onNext: (score: number) => void;
}

export const GameMode: React.FC<GameModeProps> = ({ onNext }) => {
  const [gameSentences] = useState(() => getBalancedSentences(10));
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [results, setResults] = useState<GameResult[]>([]);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);

  const currentSentence = gameSentences[currentSentenceIndex];
  const botAnalysis = analyzeSentiment(currentSentence.text);

  const handleMoodSelect = (mood: Mood) => {
    setSelectedMood(mood);
    
    // Play click sound
    if ((window as any).soundEnabled !== false) {
      soundManager.playSound('click');
    }
  };

  const handleSubmit = () => {
    if (selectedMood) {
      const isCorrect = selectedMood === currentSentence.mood;
      const newResult: GameResult = {
        sentence: currentSentence.text,
        userGuess: selectedMood,
        botGuess: botAnalysis.mood,
        correct: isCorrect
      };

      setResults([...results, newResult]);
      setShowResult(true);
      
      // Play result sound
      if ((window as any).soundEnabled !== false) {
        if (isCorrect) {
          soundManager.playSound('success');
        } else {
          soundManager.playSound('sad');
        }
      }
    }
  };

  const handleNext = () => {
    if (currentSentenceIndex < gameSentences.length - 1) {
      setCurrentSentenceIndex(currentSentenceIndex + 1);
      setSelectedMood(null);
      setShowResult(false);
    } else {
      setGameComplete(true);
    }
  };

  const correctAnswers = results.filter(r => r.correct).length;
  const score = Math.round((correctAnswers / results.length) * 100);

  const getMoodButton = (mood: Mood, emoji: string, color: string, label: string) => (
    <button
      onClick={() => handleMoodSelect(mood)}
      className={`p-4 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 ${
        selectedMood === mood ? `${color} scale-105` : 'bg-white hover:bg-gray-50'
      }`}
    >
      <div className="text-4xl mb-2">{emoji}</div>
      <div className="font-bold text-lg">{label}</div>
    </button>
  );

  if (gameComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 to-blue-500 p-4 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-2xl w-full text-center">
          <div className="text-6xl mb-6">🏆</div>
          <h2 className="text-3xl font-bold text-blue-800 mb-4">
            Training Complete!
          </h2>
          <div className="text-xl text-blue-900 mb-6">
            You trained EmotiBot on {gameSentences.length} sentences and got {correctAnswers} right!
          </div>
          
          {/* Score Display */}
          <div className="bg-gradient-to-r from-yellow-400 to-orange-400 p-6 rounded-xl mb-6">
            <div className="text-2xl font-bold text-white">
              Training Score: {score}%
            </div>
            <div className="text-lg text-white/90">
              {"⭐".repeat(Math.ceil(score / 25))}
            </div>
          </div>

          <button
            onClick={() => onNext(score)}
            className="bg-green-500 hover:bg-green-600 text-white font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center mx-auto space-x-3"
          >
            <span>See Final Results</span>
            <ArrowRight size={24} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-400 to-green-500 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-white mb-4 flex items-center justify-center space-x-3">
            <Target size={40} />
            <span>Train EmotiBot!</span>
          </h2>
          <div className="text-xl text-white">
            Sentence {currentSentenceIndex + 1} of {gameSentences.length}
          </div>
          <div className="w-full bg-white/30 rounded-full h-4 mt-4">
            <div 
              className="bg-yellow-400 h-4 rounded-full transition-all duration-500"
              style={{ width: `${((currentSentenceIndex + 1) / gameSentences.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Current Score */}
        <div className="text-center mb-8">
          <div className="bg-white/20 rounded-xl p-4 inline-block">
            <div className="text-white text-lg">
              Current Score: {results.length > 0 ? correctAnswers : 0}/{results.length} correct
            </div>
          </div>
        </div>

        {/* Sentence */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
          <div className="text-center mb-6">
            <div className="text-2xl font-bold text-blue-800 mb-4">
              How does this sentence sound?
            </div>
            <div className="bg-gray-100 p-6 rounded-xl">
              <div className="text-2xl text-gray-800 font-medium">
                "{currentSentence.text}"
              </div>
            </div>
          </div>

          {!showResult ? (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {getMoodButton('happy', '😊', 'bg-green-200', 'HAPPY')}
                {getMoodButton('sad', '😢', 'bg-blue-200', 'SAD')}
                {getMoodButton('angry', '😡', 'bg-red-200', 'ANGRY')}
              </div>

              <div className="text-center">
                <button
                  onClick={handleSubmit}
                  disabled={!selectedMood}
                  className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  Submit My Guess
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="mb-6">
                <div className="text-xl mb-4">
                  You guessed: <span className="font-bold">{selectedMood?.toUpperCase()}</span>
                </div>
                <div className="text-xl mb-4">
                  EmotiBot guessed: <span className="font-bold">{botAnalysis.mood.toUpperCase()}</span>
                </div>
                <div className="text-xl mb-4">
                  Correct answer: <span className="font-bold">{currentSentence.mood.toUpperCase()}</span>
                </div>
                
                {results[results.length - 1]?.correct ? (
                  <div className="text-2xl text-green-600 font-bold flex items-center justify-center space-x-2">
                    <Trophy size={28} />
                    <span>Great job! You both got it right!</span>
                  </div>
                ) : (
                  <div className="text-xl text-blue-600">
                    Keep learning! This one was tricky.
                  </div>
                )}
              </div>

              <button
                onClick={handleNext}
                className="bg-yellow-400 hover:bg-yellow-500 text-blue-800 font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                {currentSentenceIndex < gameSentences.length - 1 ? 'Next Sentence' : 'Finish Training'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};