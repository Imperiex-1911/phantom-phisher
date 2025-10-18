'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Achievement } from '@/lib/achievements';
import { Trophy, X, Sparkles } from 'lucide-react';
import { soundManager } from '@/lib/sounds';

interface AchievementToastProps {
  achievement: Achievement | null;
  onClose: () => void;
}

export default function AchievementToast({ achievement, onClose }: AchievementToastProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (achievement) {
      setShow(true);
      soundManager.playAchievementSound();
      
      // Auto-close after 5 seconds
      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(onClose, 300); // Wait for animation
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [achievement, onClose]);

  if (!achievement) return null;

  const rarityColors = {
    common: 'from-gray-500 to-gray-600',
    rare: 'from-blue-500 to-blue-600',
    epic: 'from-purple-500 to-purple-600',
    legendary: 'from-yellow-500 to-orange-600',
  };

  const rarityGlow = {
    common: 'shadow-gray-500/50',
    rare: 'shadow-blue-500/50',
    epic: 'shadow-purple-500/50',
    legendary: 'shadow-yellow-500/50',
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -100, scale: 0.8 }}
          className="fixed top-4 right-4 z-50"
        >
          <div className={`relative bg-gradient-to-br ${rarityColors[achievement.rarity]} p-1 rounded-lg shadow-2xl ${rarityGlow[achievement.rarity]}`}>
            {/* Sparkle effects */}
            <div className="absolute -top-2 -right-2 text-yellow-300 animate-pulse">
              <Sparkles size={24} />
            </div>
            <div className="absolute -bottom-2 -left-2 text-yellow-300 animate-pulse delay-150">
              <Sparkles size={20} />
            </div>

            <div className="bg-gray-900 rounded-md p-4 min-w-[320px]">
              {/* Close button */}
              <button
                onClick={() => {
                  setShow(false);
                  setTimeout(onClose, 300);
                }}
                className="absolute top-2 right-2 text-gray-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>

              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                <Trophy className={`text-${achievement.rarity === 'legendary' ? 'yellow' : achievement.rarity === 'epic' ? 'purple' : achievement.rarity === 'rare' ? 'blue' : 'gray'}-400`} size={24} />
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold">
                    Achievement Unlocked!
                  </p>
                  <p className={`text-xs uppercase tracking-wider font-bold text-${achievement.rarity === 'legendary' ? 'yellow' : achievement.rarity === 'epic' ? 'purple' : achievement.rarity === 'rare' ? 'blue' : 'gray'}-400`}>
                    {achievement.rarity}
                  </p>
                </div>
              </div>

              {/* Achievement content */}
              <div className="flex items-start gap-3">
                <div className="text-4xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-white mb-1">{achievement.name}</h3>
                  <p className="text-sm text-gray-300 mb-2">{achievement.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-yellow-400 font-semibold">
                      +{achievement.points} points
                    </span>
                  </div>
                </div>
              </div>

              {/* Animated progress bar */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 5, ease: 'linear' }}
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-50"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
