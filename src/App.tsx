import React, { useState } from 'react';
import { Step, GameStats } from './types';
import { HomePage } from './components/HomePage';
import { StoryIntroduction } from './components/StoryIntroduction';
import { GuessTheMood } from './components/GuessTheMood';
import { TrySentiment } from './components/TrySentiment';
import { BehindTheScenes } from './components/BehindTheScenes';
import { GameMode } from './components/GameMode';
import { AdvancedGameMode } from './components/AdvancedGameMode';
import { FinalScreen } from './components/FinalScreen';
import { SoundToggle } from './components/SoundToggle';
import { ProgressTracker } from './components/ProgressTracker';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('home');
  const [finalScore, setFinalScore] = useState(0);
  const [gameStats, setGameStats] = useState<GameStats | undefined>();

  const handleStepChange = (step: Step) => {
    setCurrentStep(step);
  };

  const handleGameComplete = (score: number) => {
    setFinalScore(score);
    setCurrentStep('final');
  };

  const handleAdvancedGameComplete = (score: number, stats: GameStats) => {
    setFinalScore(score);
    setGameStats(stats);
    setCurrentStep('final');
  };

  const handleRestart = () => {
    setCurrentStep('home');
    setFinalScore(0);
    setGameStats(undefined);
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'home':
        return <HomePage onStart={() => handleStepChange('story')} />;
      case 'story':
        return <StoryIntroduction onNext={() => handleStepChange('guess-mood')} />;
      case 'guess-mood':
        return <GuessTheMood onNext={() => handleStepChange('try-sentiment')} />;
      case 'try-sentiment':
        return <TrySentiment onNext={() => handleStepChange('behind-scenes')} />;
      case 'behind-scenes':
        return <BehindTheScenes onNext={() => handleStepChange('game-mode')} />;
      case 'game-mode':
        return (
          <div>
            <div className="min-h-screen bg-gradient-to-br from-teal-400 to-green-500 p-4">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-bold text-white mb-8">Choose Your Training Mode</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <button
                    onClick={() => handleStepChange('advanced-game')}
                    className="bg-white rounded-3xl p-8 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-200"
                  >
                    <div className="text-6xl mb-4">🎮</div>
                    <h3 className="text-2xl font-bold text-blue-800 mb-4">Basic Training</h3>
                    <p className="text-blue-600">Simple practice with EmotiBot</p>
                  </button>
                  <button
                    onClick={() => setCurrentStep('advanced-game')}
                    className="bg-white rounded-3xl p-8 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-200"
                  >
                    <div className="text-6xl mb-4">🚀</div>
                    <h3 className="text-2xl font-bold text-blue-800 mb-4">Advanced Training</h3>
                    <p className="text-blue-600">Challenge mode with difficulty levels</p>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'advanced-game':
        return <AdvancedGameMode onNext={handleAdvancedGameComplete} />;
      case 'final':
        return <FinalScreen score={finalScore} onRestart={handleRestart} stats={gameStats} />;
      default:
        return <HomePage onStart={() => handleStepChange('story')} />;
    }
  };

  return (
    <div className="App">
      <SoundToggle />
      <ProgressTracker currentStep={currentStep} />
      {renderCurrentStep()}
    </div>
  );
}

export default App;