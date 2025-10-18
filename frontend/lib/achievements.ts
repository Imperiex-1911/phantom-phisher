/**
 * Achievement System
 * Tracks player achievements and unlockables
 */

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: (stats: GameStats) => boolean;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  points: number;
  unlocked?: boolean;
  unlockedAt?: Date;
}

export interface GameStats {
  totalGames: number;
  correctGuesses: number;
  wrongGuesses: number;
  phishingCaught: number;
  phishingMissed: number;
  safeIdentified: number;
  safeFlagged: number;
  totalPoints: number;
  highestStreak: number;
  currentStreak: number;
  perfectGames: number;
}

export const ACHIEVEMENTS: Achievement[] = [
  // Beginner Achievements
  {
    id: 'first_game',
    name: '👻 First Encounter',
    description: 'Complete your first game',
    icon: '🎮',
    rarity: 'common',
    points: 10,
    condition: (stats) => stats.totalGames >= 1,
  },
  {
    id: 'first_correct',
    name: '✅ Eagle Eye',
    description: 'Get your first correct answer',
    icon: '👁️',
    rarity: 'common',
    points: 10,
    condition: (stats) => stats.correctGuesses >= 1,
  },
  {
    id: 'novice_hunter',
    name: '🎯 Novice Hunter',
    description: 'Complete 10 games',
    icon: '🏹',
    rarity: 'common',
    points: 25,
    condition: (stats) => stats.totalGames >= 10,
  },

  // Phishing Detection
  {
    id: 'phishing_detector',
    name: '🚨 Phishing Detector',
    description: 'Correctly identify 5 phishing emails',
    icon: '🔍',
    rarity: 'common',
    points: 30,
    condition: (stats) => stats.phishingCaught >= 5,
  },
  {
    id: 'ghost_buster',
    name: '👻 Ghost Buster',
    description: 'Catch 25 phishing emails',
    icon: '⚡',
    rarity: 'rare',
    points: 75,
    condition: (stats) => stats.phishingCaught >= 25,
  },
  {
    id: 'phantom_hunter',
    name: '🎃 Phantom Hunter',
    description: 'Catch 100 phishing emails',
    icon: '🏆',
    rarity: 'epic',
    points: 200,
    condition: (stats) => stats.phishingCaught >= 100,
  },

  // Accuracy Achievements
  {
    id: 'perfect_game',
    name: '💯 Perfect Game',
    description: 'Complete a game with 100% accuracy',
    icon: '⭐',
    rarity: 'rare',
    points: 50,
    condition: (stats) => stats.perfectGames >= 1,
  },
  {
    id: 'perfectionist',
    name: '🌟 Perfectionist',
    description: 'Complete 5 perfect games',
    icon: '✨',
    rarity: 'epic',
    points: 150,
    condition: (stats) => stats.perfectGames >= 5,
  },

  // Streak Achievements
  {
    id: 'streak_5',
    name: '🔥 On Fire',
    description: 'Get 5 correct answers in a row',
    icon: '🔥',
    rarity: 'rare',
    points: 50,
    condition: (stats) => stats.highestStreak >= 5,
  },
  {
    id: 'streak_10',
    name: '💥 Unstoppable',
    description: 'Get 10 correct answers in a row',
    icon: '💥',
    rarity: 'epic',
    points: 125,
    condition: (stats) => stats.highestStreak >= 10,
  },
  {
    id: 'streak_20',
    name: '👑 Legendary',
    description: 'Get 20 correct answers in a row',
    icon: '👑',
    rarity: 'legendary',
    points: 300,
    condition: (stats) => stats.highestStreak >= 20,
  },

  // Point Milestones
  {
    id: 'points_100',
    name: '💰 Point Collector',
    description: 'Earn 100 total points',
    icon: '💎',
    rarity: 'common',
    points: 20,
    condition: (stats) => stats.totalPoints >= 100,
  },
  {
    id: 'points_500',
    name: '💎 Point Master',
    description: 'Earn 500 total points',
    icon: '💍',
    rarity: 'rare',
    points: 75,
    condition: (stats) => stats.totalPoints >= 500,
  },
  {
    id: 'points_1000',
    name: '👑 Point Legend',
    description: 'Earn 1000 total points',
    icon: '🏅',
    rarity: 'epic',
    points: 150,
    condition: (stats) => stats.totalPoints >= 1000,
  },

  // Special Achievements
  {
    id: 'safe_guardian',
    name: '🛡️ Safe Guardian',
    description: 'Correctly identify 25 safe emails',
    icon: '🛡️',
    rarity: 'rare',
    points: 60,
    condition: (stats) => stats.safeIdentified >= 25,
  },
  {
    id: 'veteran_hunter',
    name: '🎖️ Veteran Hunter',
    description: 'Complete 50 games',
    icon: '🎖️',
    rarity: 'epic',
    points: 100,
    condition: (stats) => stats.totalGames >= 50,
  },
  {
    id: 'master_detective',
    name: '🕵️ Master Detective',
    description: 'Complete 100 games',
    icon: '🕵️',
    rarity: 'legendary',
    points: 250,
    condition: (stats) => stats.totalGames >= 100,
  },
];

/**
 * Check which achievements are unlocked based on stats
 */
export function checkAchievements(stats: GameStats, previousUnlocked: string[] = []): Achievement[] {
  const newlyUnlocked: Achievement[] = [];

  ACHIEVEMENTS.forEach(achievement => {
    if (!previousUnlocked.includes(achievement.id) && achievement.condition(stats)) {
      newlyUnlocked.push({
        ...achievement,
        unlocked: true,
        unlockedAt: new Date(),
      });
    }
  });

  return newlyUnlocked;
}

/**
 * Get all achievements with unlock status
 */
export function getAchievementsWithStatus(stats: GameStats, unlockedIds: string[]): Achievement[] {
  return ACHIEVEMENTS.map(achievement => ({
    ...achievement,
    unlocked: unlockedIds.includes(achievement.id),
  }));
}

/**
 * Calculate achievement progress
 */
export function getAchievementProgress(achievement: Achievement, stats: GameStats): number {
  // This is a simplified version - would need more complex logic for each achievement
  if (achievement.unlocked) return 100;
  
  // Example: For streak achievements
  if (achievement.id.startsWith('streak_')) {
    const target = parseInt(achievement.id.split('_')[1]);
    return Math.min(100, (stats.highestStreak / target) * 100);
  }
  
  // Example: For game count achievements
  if (achievement.id === 'novice_hunter') {
    return Math.min(100, (stats.totalGames / 10) * 100);
  }
  
  return 0;
}

/**
 * Get rarity color
 */
export function getRarityColor(rarity: Achievement['rarity']): string {
  switch (rarity) {
    case 'common': return '#9ca3af';
    case 'rare': return '#3b82f6';
    case 'epic': return '#8b5cf6';
    case 'legendary': return '#f59e0b';
    default: return '#9ca3af';
  }
}
