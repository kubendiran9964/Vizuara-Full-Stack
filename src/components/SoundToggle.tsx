import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

export const SoundToggle: React.FC = () => {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [audioInitialized, setAudioInitialized] = useState(false);

  useEffect(() => {
    const initAudio = async () => {
      if (!audioInitialized) {
        await soundManager.enableAudio();
        setAudioInitialized(true);
      }
    };

    // Initialize audio on first user interaction
    const handleFirstInteraction = () => {
      initAudio();
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
    };

    document.addEventListener('click', handleFirstInteraction);
    document.addEventListener('touchstart', handleFirstInteraction);

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, [audioInitialized]);

  const toggleSound = async () => {
    setSoundEnabled(!soundEnabled);
    if (!audioInitialized) {
      await soundManager.enableAudio();
      setAudioInitialized(true);
    }
    if (!soundEnabled) {
      soundManager.playSound('click');
    }
  };

  // Store sound preference globally
  (window as any).soundEnabled = soundEnabled;

  return (
    <button
      onClick={toggleSound}
      className="fixed top-4 right-4 z-50 bg-white/90 hover:bg-white text-blue-600 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
      title={soundEnabled ? 'Turn off sound' : 'Turn on sound'}
    >
      {soundEnabled ? <Volume2 size={24} /> : <VolumeX size={24} />}
    </button>
  );
};