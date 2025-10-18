'use client';

import { Volume2, VolumeX } from 'lucide-react';
import { useState, useEffect } from 'react';
import { soundManager } from '@/lib/sounds';

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    setEnabled(soundManager.isEnabled());
  }, []);

  const toggleSound = () => {
    const newState = !enabled;
    setEnabled(newState);
    soundManager.setEnabled(newState);
    
    if (newState) {
      soundManager.playClickSound();
    }
  };

  return (
    <button
      onClick={toggleSound}
      className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors border border-gray-700"
      title={enabled ? 'Disable sound' : 'Enable sound'}
    >
      {enabled ? (
        <Volume2 className="text-purple-400" size={20} />
      ) : (
        <VolumeX className="text-gray-500" size={20} />
      )}
    </button>
  );
}
