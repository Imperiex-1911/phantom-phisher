'use client';

import { motion } from 'framer-motion';
import { Trophy, Flame, Target, LogOut, Brain, Award } from 'lucide-react';
import Link from 'next/link';

interface GameHeaderProps {
  score: number;
  streak: number;
  gamesPlayed: number;
  onLogout: () => void;
}

export default function GameHeader({ score, streak, gamesPlayed, onLogout }: GameHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-6">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-5xl font-bold text-orange-500 flex items-center gap-3"
        >
          <span className="animate-float">👻</span>
          Ghost Hunt
        </motion.h1>

        <div className="flex items-center gap-3">
          {/* ML Active Indicator (Phase 2) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-purple-900/50 border border-purple-500/50 px-3 py-2 rounded-lg flex items-center gap-2"
            title="AI-powered phishing detection active"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <Brain className="w-4 h-4 text-purple-400" />
            </motion.div>
            <span className="text-sm text-purple-300 font-medium">AI Active</span>
          </motion.div>

          {/* Leaderboard Button (Phase 4) */}
          <Link href="/leaderboard">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 border border-yellow-500 transition-colors"
            >
              <Trophy className="w-4 h-4" />
              <span className="hidden md:inline">Leaderboard</span>
            </motion.button>
          </Link>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLogout}
            className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 border border-gray-600 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden md:inline">Logout</span>
          </motion.button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 border-2 border-yellow-500/50 rounded-lg p-4 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300 mb-1">Total Score</p>
              <p className="text-3xl font-bold text-yellow-400">{score}</p>
            </div>
            <Trophy className="w-10 h-10 text-yellow-400" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-red-600/20 to-orange-600/20 border-2 border-red-500/50 rounded-lg p-4 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300 mb-1">Current Streak</p>
              <p className="text-3xl font-bold text-red-400">{streak} 🔥</p>
            </div>
            <Flame className="w-10 h-10 text-red-400" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 border-2 border-purple-500/50 rounded-lg p-4 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300 mb-1">Games Played</p>
              <p className="text-3xl font-bold text-purple-400">{gamesPlayed}</p>
            </div>
            <Target className="w-10 h-10 text-purple-400" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
