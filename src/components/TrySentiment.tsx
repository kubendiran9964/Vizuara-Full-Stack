import React, { useState } from 'react';
import { Bot, ArrowRight, Sparkles } from 'lucide-react';
import { analyzeSentiment } from '../utils/sentiment';
import { soundManager } from '../utils/soundEffects';

interface TrySentimentProps {
  onNext: () => void;
}

export const TrySentiment: React.FC<TrySentimentProps> = ({ onNext }) => {
  const [inputText, setInputText] = useState('');
  const [analysis, setAnalysis] = useState<{mood: string, confidence: number} | null>(null);
  const [hasTriedOnce, setHasTriedOnce] = useState(false);

  const handleAnalyze = () => {
    if (inputText.trim()) {
      const result = analyzeSentiment(inputText);
      setAnalysis({ mood: result.mood, confidence: result.confidence });
      setHasTriedOnce(true);
      
      // Play emotion sound
      if ((window as any).soundEnabled !== false) {
        setTimeout(() => {
          soundManager.playSound(result.mood);
        }, 500);
      }
    }
  };

  const getMoodEmoji = (mood: string) => {
    switch (mood) {
      case 'happy': return '😊';
      case 'sad': return '😢';
      case 'angry': return '😡';
      default: return '😊';
    }
  };

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'happy': return 'text-green-600';
      case 'sad': return 'text-blue-600';
      case 'angry': return 'text-red-600';
      default: return 'text-green-600';
    }
  };

  const exampleSentences = [
    "Today is the best day ever!",
    "I'm so excited for my birthday!",
    "I lost my favorite book.",
    "This homework is really annoying!",
    "I love playing with my friends."
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-400 to-purple-500 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-white mb-4">
            🤖 Try Sentiment Analysis!
          </h2>
          <p className="text-xl text-white">
            Type a sentence and watch EmotiBot guess the emotion
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">🤖</div>
            <div className="text-2xl font-bold text-blue-800">
              EmotiBot is ready to read your message!
            </div>
          </div>

          <div className="space-y-4">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your sentence here... (e.g., 'I love sunny days!')"
              className="w-full p-4 text-lg border-2 border-blue-300 rounded-xl focus:border-blue-500 focus:outline-none resize-none"
              rows={3}
            />
            
            <button
              onClick={handleAnalyze}
              disabled={!inputText.trim()}
              className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white font-bold text-xl py-4 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-3"
            >
              <Bot size={24} />
              <span>Let EmotiBot Analyze!</span>
              <Sparkles size={24} />
            </button>
          </div>
        </div>

        {/* Results */}
        {analysis && (
          <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
            <div className="text-center">
              <div className="text-8xl mb-4 animate-bounce">
                {getMoodEmoji(analysis.mood)}
              </div>
              <div className="text-3xl font-bold mb-4">
                <span className="text-blue-800">EmotiBot says: </span>
                <span className={getMoodColor(analysis.mood)}>
                  This sounds {analysis.mood.toUpperCase()}!
                </span>
              </div>
              <div className="text-lg text-gray-600">
                Confidence: {Math.round(analysis.confidence)}%
              </div>
            </div>
          </div>
        )}

        {/* Example Sentences */}
        <div className="bg-white/20 rounded-3xl p-6 mb-8">
          <h3 className="text-2xl font-bold text-white mb-4 text-center">
            💡 Try these example sentences:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {exampleSentences.map((sentence, index) => (
              <button
                key={index}
                onClick={() => setInputText(sentence)}
                className="bg-white/30 hover:bg-white/50 text-white p-3 rounded-xl transition-all duration-200 text-left"
              >
                "{sentence}"
              </button>
            ))}
          </div>
        </div>

        {/* Next Button */}
        {hasTriedOnce && (
          <div className="text-center">
            <button
              onClick={onNext}
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-800 font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center mx-auto space-x-3"
            >
              <span>Learn How It Works</span>
              <ArrowRight size={24} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};