'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Crown, TrendingUp, Target, Zap, Ghost, Home } from 'lucide-react';
import Link from 'next/link';
import { soundManager } from '@/lib/sounds';

interface LeaderboardEntry {
  rank: number;
  username: string;
  total_score: number;
  games_played: number;
  accuracy_percentage: number;
  created_at: string;
}

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState<'all' | 'week' | 'month'>('all');

  useEffect(() => {
    fetchLeaderboard();
    soundManager.playWhooshSound();
  }, [timeframe]);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch(`http://localhost:3001/api/leaderboard?limit=10`);
      const data = await response.json();
      setLeaderboard(data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="text-yellow-400" size={24} />;
      case 2:
        return <Medal className="text-gray-300" size={24} />;
      case 3:
        return <Medal className="text-orange-400" size={24} />;
      default:
        return <span className="text-gray-400 font-bold text-lg">#{rank}</span>;
    }
  };

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return 'from-yellow-500/20 to-orange-500/20 border-yellow-500/50';
      case 2:
        return 'from-gray-400/20 to-gray-500/20 border-gray-400/50';
      case 3:
        return 'from-orange-400/20 to-orange-500/20 border-orange-400/50';
      default:
        return 'from-purple-500/10 to-purple-600/10 border-purple-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl opacity-10"
            initial={{ y: -100, x: Math.random() * window.innerWidth }}
            animate={{
              y: window.innerHeight + 100,
              x: Math.random() * window.innerWidth,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            👻
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl"
            >
              🏆
            </motion.div>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent mb-4">
            Leaderboard
          </h1>
          <p className="text-gray-300 text-lg">
            Top Phantom Hunters Worldwide
          </p>

          {/* Back button */}
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold flex items-center gap-2 mx-auto transition-colors"
            >
              <Home size={20} />
              Back to Game
            </motion.button>
          </Link>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-4 mb-8"
        >
          <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-lg p-4 text-center">
            <TrendingUp className="mx-auto mb-2 text-blue-400" size={24} />
            <p className="text-2xl font-bold text-white">{leaderboard.length}</p>
            <p className="text-sm text-gray-300">Players</p>
          </div>
          <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 rounded-lg p-4 text-center">
            <Target className="mx-auto mb-2 text-green-400" size={24} />
            <p className="text-2xl font-bold text-white">
              {leaderboard.length > 0 ? Math.round(leaderboard[0]?.accuracy_percentage || 0) : 0}%
            </p>
            <p className="text-sm text-gray-300">Top Accuracy</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30 rounded-lg p-4 text-center">
            <Zap className="mx-auto mb-2 text-purple-400" size={24} />
            <p className="text-2xl font-bold text-white">
              {leaderboard.reduce((sum, entry) => sum + entry.games_played, 0)}
            </p>
            <p className="text-sm text-gray-300">Total Games</p>
          </div>
        </motion.div>

        {/* Leaderboard entries */}
        <div className="space-y-3">
          {loading ? (
            <div className="text-center py-12">
              <Ghost className="mx-auto mb-4 text-purple-400 animate-bounce" size={48} />
              <p className="text-gray-300">Loading leaderboard...</p>
            </div>
          ) : leaderboard.length === 0 ? (
            <div className="text-center py-12">
              <Ghost className="mx-auto mb-4 text-gray-500" size={48} />
              <p className="text-gray-400">No players yet. Be the first!</p>
            </div>
          ) : (
            leaderboard.map((entry, index) => (
              <motion.div
                key={entry.username}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className={`bg-gradient-to-r ${getRankBg(entry.rank)} border rounded-lg p-4 backdrop-blur-sm transition-all`}
              >
                <div className="flex items-center gap-4">
                  {/* Rank */}
                  <div className="w-12 flex justify-center">
                    {getRankIcon(entry.rank)}
                  </div>

                  {/* Username */}
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-lg">{entry.username}</h3>
                    <p className="text-sm text-gray-400">
                      {entry.games_played} game{entry.games_played !== 1 ? 's' : ''} played
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-6 text-center">
                    <div>
                      <p className="text-2xl font-bold text-yellow-400">
                        {entry.total_score}
                      </p>
                      <p className="text-xs text-gray-400">Points</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-400">
                        {Math.round(entry.accuracy_percentage)}%
                      </p>
                      <p className="text-xs text-gray-400">Accuracy</p>
                    </div>
                  </div>
                </div>

                {/* Top 3 special effects */}
                {entry.rank <= 3 && (
                  <motion.div
                    className="absolute inset-0 rounded-lg pointer-events-none"
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(234, 179, 8, 0)',
                        `0 0 20px ${entry.rank === 1 ? 'rgba(234, 179, 8, 0.5)' : entry.rank === 2 ? 'rgba(156, 163, 175, 0.5)' : 'rgba(251, 146, 60, 0.5)'}`,
                        '0 0 20px rgba(234, 179, 8, 0)',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
            ))
          )}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-center text-gray-400 text-sm"
        >
          <p>🎃 Built for BUILD Halloween Hacks 2025 👻</p>
          <p className="mt-2">Keep hunting those phishing ghosts!</p>
        </motion.div>
      </div>
    </div>
  );
}
