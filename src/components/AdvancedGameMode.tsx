import React, { useState } from 'react';
import { ArrowRight, Trophy, Target, Clock, Zap } from 'lucide-react';
import { analyzeSentiment } from '../utils/sentiment';
import { Mood, GameResult } from '../types';
import { soundManager } from '../utils/soundEffects';
import { getRandomSentences, getBalancedSentences } from '../data/sentences';
import { DifficultySelector } from './DifficultySelector';

interface AdvancedGameModeProps {
  onNext: (score: number, stats: GameStats) => void;
}

interface GameStats {
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number;
  difficulty: string;
  streakRecord: number;
}

export const AdvancedGameMode: React.FC<AdvancedGameModeProps> = ({ onNext }) => {
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [gameSentences, setGameSentences] = useState<any[]>([]);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [results, setResults] = useState<GameResult[]>([]);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timedMode, setTimedMode] = useState(false);

  const startGame = () => {
    const sentences = getBalancedSentences(12);
    setGameSentences(sentences);
    setGameStarted(true);
    setStartTime(Date.now());
    
    if (timedMode) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            completeGame();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  const completeGame = () => {
    const endTime = Date.now();
    const timeSpent = Math.round((endTime - startTime) / 1000);
    const correctAnswers = results.filter(r => r.correct).length;
    
    const stats: GameStats = {
      totalQuestions: results.length,
      correctAnswers,
      timeSpent,
      difficulty,
      streakRecord: maxStreak
    };
    
    setGameComplete(true);
    
    if ((window as any).soundEnabled !== false) {
      soundManager.playSound('success');
    }
  };

  const handleMoodSelect = (mood: Mood) => {
    setSelectedMood(mood);
    if ((window as any).soundEnabled !== false) {
      soundManager.playSound('click');
    }
  };

  const handleSubmit = () => {
    if (selectedMood && gameSentences[currentSentenceIndex]) {
      const currentSentence = gameSentences[currentSentenceIndex];
      const botAnalysis = analyzeSentiment(currentSentence.text);
      const isCorrect = selectedMood === currentSentence.mood;
      
      const newResult: GameResult = {
        sentence: currentSentence.text,
        userGuess: selectedMood,
        botGuess: botAnalysis.mood,
        correct: isCorrect
      };

      setResults([...results, newResult]);
      setShowResult(true);
      
      // Update streak
      if (isCorrect) {
        const newStreak = currentStreak + 1;
        setCurrentStreak(newStreak);
        setMaxStreak(Math.max(maxStreak, newStreak));
      } else {
        setCurrentStreak(0);
      }
      
      // Play sound
      if ((window as any).soundEnabled !== false) {
        soundManager.playSound(isCorrect ? 'success' : 'sad');
      }
    }
  };

  const handleNext = () => {
    if (currentSentenceIndex < gameSentences.length - 1) {
      setCurrentSentenceIndex(currentSentenceIndex + 1);
      setSelectedMood(null);
      setShowResult(false);
    } else {
      completeGame();
    }
  };

  const correctAnswers = results.filter(r => r.correct).length;
  const score = results.length > 0 ? Math.round((correctAnswers / results.length) * 100) : 0;

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-400 to-green-500 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              🎮 Advanced Training Mode
            </h2>
            <p className="text-xl text-white">
              Choose your settings and challenge EmotiBot!
            </p>
          </div>

          <DifficultySelector 
            selectedDifficulty={difficulty}
            onSelect={setDifficulty}
          />

          <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
            <h3 className="text-xl font-bold text-blue-800 mb-4 text-center">
              Game Mode:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => setTimedMode(false)}
                className={`p-4 rounded-xl transition-all duration-200 ${
                  !timedMode ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                <Target size={32} className="mx-auto mb-2" />
                <div className="font-bold">Practice Mode</div>
                <div className="text-sm opacity-80">Take your time</div>
              </button>
              <button
                onClick={() => setTimedMode(true)}
                className={`p-4 rounded-xl transition-all duration-200 ${
                  timedMode ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                <Clock size={32} className="mx-auto mb-2" />
                <div className="font-bold">Timed Challenge</div>
                <div className="text-sm opacity-80">30 seconds!</div>
              </button>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={startGame}
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-800 font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center mx-auto space-x-3"
            >
              <Zap size={24} />
              <span>Start Advanced Training!</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameComplete) {
    const stats: GameStats = {
      totalQuestions: results.length,
      correctAnswers,
      timeSpent: Math.round((Date.now() - startTime) / 1000),
      difficulty,
      streakRecord: maxStreak
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 to-blue-500 p-4 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-2xl w-full text-center">
          <div className="text-6xl mb-6">🏆</div>
          <h2 className="text-3xl font-bold text-blue-800 mb-4">
            Advanced Training Complete!
          </h2>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-blue-100 p-4 rounded-xl">
              <div className="text-2xl font-bold text-blue-800">{score}%</div>
              <div className="text-blue-600">Accuracy</div>
            </div>
            <div className="bg-green-100 p-4 rounded-xl">
              <div className="text-2xl font-bold text-green-800">{maxStreak}</div>
              <div className="text-green-600">Best Streak</div>
            </div>
          </div>

          <button
            onClick={() => onNext(score, stats)}
            className="bg-green-500 hover:bg-green-600 text-white font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            See Final Results
          </button>
        </div>
      </div>
    );
  }

  const currentSentence = gameSentences[currentSentenceIndex];
  if (!currentSentence) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-400 to-green-500 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header with stats */}
        <div className="bg-white/20 rounded-xl p-4 mb-6 flex justify-between items-center">
          <div className="text-white">
            Question {currentSentenceIndex + 1} of {gameSentences.length}
          </div>
          <div className="flex space-x-4 text-white">
            <div>Score: {score}%</div>
            <div>Streak: {currentStreak}</div>
            {timedMode && <div>Time: {timeLeft}s</div>}
          </div>
        </div>

        {/* Rest of the game interface */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl">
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
                {[
                  { mood: 'happy' as Mood, emoji: '😊', color: 'bg-green-200', label: 'HAPPY' },
                  { mood: 'sad' as Mood, emoji: '😢', color: 'bg-blue-200', label: 'SAD' },
                  { mood: 'angry' as Mood, emoji: '😡', color: 'bg-red-200', label: 'ANGRY' }
                ].map((option) => (
                  <button
                    key={option.mood}
                    onClick={() => handleMoodSelect(option.mood)}
                    className={`p-4 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 ${
                      selectedMood === option.mood ? `${option.color} scale-105` : 'bg-white hover:bg-gray-50'
                    }`}
                  >
                    <div className="text-4xl mb-2">{option.emoji}</div>
                    <div className="font-bold text-lg">{option.label}</div>
                  </button>
                ))}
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
                <div className="text-xl mb-2">
                  You guessed: <span className="font-bold">{selectedMood?.toUpperCase()}</span>
                </div>
                <div className="text-xl mb-4">
                  Correct answer: <span className="font-bold">{currentSentence.mood.toUpperCase()}</span>
                </div>
                
                {results[results.length - 1]?.correct ? (
                  <div className="text-2xl text-green-600 font-bold flex items-center justify-center space-x-2">
                    <Trophy size={28} />
                    <span>Correct! Streak: {currentStreak}</span>
                  </div>
                ) : (
                  <div className="text-xl text-red-600">
                    Not quite right. Keep learning!
                  </div>
                )}
              </div>

              <button
                onClick={handleNext}
                className="bg-yellow-400 hover:bg-yellow-500 text-blue-800 font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                {currentSentenceIndex < gameSentences.length - 1 ? 'Next Question' : 'Finish Training'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};