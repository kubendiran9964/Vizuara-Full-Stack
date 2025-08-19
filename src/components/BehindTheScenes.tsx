import React, { useState } from 'react';
import { ArrowRight, Search, Brain } from 'lucide-react';

interface BehindTheScenesProps {
  onNext: () => void;
}

export const BehindTheScenes: React.FC<BehindTheScenesProps> = ({ onNext }) => {
  const [showExample, setShowExample] = useState(false);

  const exampleText = "I love this amazing day!";
  const positiveWords = ['love', 'amazing'];
  const negativeWords: string[] = [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 to-red-400 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-white mb-4">
            🔍 Behind the Scenes
          </h2>
          <p className="text-xl text-white">
            Let's see how EmotiBot's brain works!
          </p>
        </div>

        {/* EmotiBot Explanation */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">🤖</div>
            <div className="text-2xl font-bold text-blue-800 mb-4">
              EmotiBot explains:
            </div>
            <div className="text-xl text-blue-900 leading-relaxed">
              "I look at words in your sentence. Some words feel good (like 'love', 'great', 'happy'), 
              and some words feel bad (like 'hate', 'sad', 'boring'). I count the good and bad words, 
              and that's how I decide the emotion!"
            </div>
          </div>
        </div>

        {/* Visual Example */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-blue-800 mb-4 flex items-center justify-center space-x-2">
              <Brain size={28} />
              <span>Let's see an example:</span>
            </h3>
            
            <div className="bg-gray-100 p-4 rounded-xl mb-6">
              <div className="text-xl font-mono text-gray-800">
                "{exampleText}"
              </div>
            </div>

            {!showExample ? (
              <button
                onClick={() => setShowExample(true)}
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg px-6 py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center mx-auto space-x-2"
              >
                <Search size={20} />
                <span>Analyze This Sentence</span>
              </button>
            ) : (
              <div className="space-y-6">
                {/* Word Analysis */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-green-100 p-4 rounded-xl">
                    <h4 className="text-lg font-bold text-green-800 mb-3">
                      😊 Happy Words Found:
                    </h4>
                    <div className="space-y-2">
                      {positiveWords.map((word, index) => (
                        <div key={index} className="bg-green-200 px-3 py-1 rounded-full inline-block mr-2">
                          <span className="text-green-800 font-medium">"{word}"</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 text-green-700">
                      Count: {positiveWords.length}
                    </div>
                  </div>

                  <div className="bg-red-100 p-4 rounded-xl">
                    <h4 className="text-lg font-bold text-red-800 mb-3">
                      😢 Sad/Angry Words Found:
                    </h4>
                    <div className="space-y-2">
                      {negativeWords.length === 0 ? (
                        <div className="text-gray-500 italic">None found!</div>
                      ) : (
                        negativeWords.map((word, index) => (
                          <div key={index} className="bg-red-200 px-3 py-1 rounded-full inline-block mr-2">
                            <span className="text-red-800 font-medium">"{word}"</span>
                          </div>
                        ))
                      )}
                    </div>
                    <div className="mt-2 text-red-700">
                      Count: {negativeWords.length}
                    </div>
                  </div>
                </div>

                {/* Result */}
                <div className="bg-blue-100 p-6 rounded-xl">
                  <h4 className="text-xl font-bold text-blue-800 mb-3">
                    🧮 EmotiBot's Math:
                  </h4>
                  <div className="text-lg text-blue-900">
                    Happy words ({positiveWords.length}) - Sad words ({negativeWords.length}) = 
                    <span className="font-bold text-green-600"> +{positiveWords.length - negativeWords.length}</span>
                  </div>
                  <div className="mt-3 text-xl font-bold text-green-600">
                    Result: This sentence is HAPPY! 😊
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Continue Button */}
        {showExample && (
          <div className="text-center">
            <button
              onClick={onNext}
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-800 font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center mx-auto space-x-3"
            >
              <span>Let's Train EmotiBot!</span>
              <ArrowRight size={24} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};