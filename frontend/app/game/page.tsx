'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import EmailCard from '@/components/EmailCard';
import GameHeader from '@/components/GameHeader';
import ResultModal from '@/components/ResultModal';
import AchievementToast from '@/components/AchievementToast';
import SoundToggle from '@/components/SoundToggle';
import { soundManager } from '@/lib/sounds';
import { checkAchievements, Achievement, GameStats } from '@/lib/achievements';

interface Challenge {
  id: string;
  email_subject: string;
  email_body: string;
  sender_email: string;
  sender_name: string;
  is_phishing: boolean;
}

export default function Game() {
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [loading, setLoading] = useState(true);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [gamesPlayed, setGamesPlayed] = useState(0);
  const [showResultModal, setShowResultModal] = useState(false);
  const [lastResult, setLastResult] = useState<any>(null);
  const [newAchievement, setNewAchievement] = useState<Achievement | null>(null);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const initialize = async () => {
      await checkAuth();
      await saveUsernameIfPending(); // Wait for username to save first
      fetchUserStats();
      fetchNewChallenge();
      loadAchievements();
      soundManager.playGhostSound(); // Welcome sound!
    };
    
    initialize();
  }, []);

  const saveUsernameIfPending = async () => {
    if (typeof window === 'undefined') return;
    
    const pendingUsername = localStorage.getItem('pendingUsername');
    console.log('🔍 Checking for pending username:', pendingUsername);
    
    if (!pendingUsername) {
      console.log('❌ No pending username found in localStorage');
      return;
    }

    console.log('💾 Saving username to Supabase:', pendingUsername);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        console.error('❌ No authenticated user found');
        return;
      }

      console.log('👤 User ID:', user.id);

      // Update user metadata with username
      const { error } = await supabase.auth.updateUser({
        data: { username: pendingUsername }
      });

      if (error) {
        console.error('❌ Error updating username:', error);
        return;
      }

      console.log('✅ Username saved to Supabase:', pendingUsername);

      // Clear pending username
      localStorage.removeItem('pendingUsername');
      console.log('🗑️ Cleared pendingUsername from localStorage');

      // Verify it was saved
      const { data: { user: updatedUser } } = await supabase.auth.getUser();
      console.log('✅ Verification - Username in metadata:', updatedUser?.user_metadata?.username);
    } catch (error) {
      console.error('❌ Error saving username:', error);
    }
  };

  const loadAchievements = () => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('unlockedAchievements');
      if (stored) {
        setUnlockedAchievements(JSON.parse(stored));
      }
    }
  };

  const saveAchievement = (achievementId: string) => {
    const updated = [...unlockedAchievements, achievementId];
    setUnlockedAchievements(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('unlockedAchievements', JSON.stringify(updated));
    }
  };

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.push('/');
    }
  };

  const fetchUserStats = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from('user_stats')
      .select('total_score, current_streak, total_games')
      .eq('user_id', user.id)
      .single();

    if (data) {
      setScore(data.total_score);
      setStreak(data.current_streak);
      setGamesPlayed(data.total_games);
    }
  };

  const fetchNewChallenge = async () => {
    setLoading(true);
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
      const response = await fetch(`${backendUrl}/api/challenge`);
      const data = await response.json();
      setChallenge(data);
    } catch (error) {
      console.error('Error fetching challenge:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = async (userGuess: boolean) => {
    if (!challenge) return;

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
      const { data: { user } } = await supabase.auth.getUser();

      const response = await fetch(`${backendUrl}/api/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          challengeId: challenge.id,
          userGuess,
          userId: user?.id,
        }),
      });

      const result = await response.json();

      // Store result for modal
      setLastResult(result);

      // Play sound effects (Phase 4!)
      if (result.correct) {
        soundManager.playCorrectSound();
        setCorrectCount(prev => prev + 1);
      } else {
        soundManager.playWrongSound();
        setWrongCount(prev => prev + 1);
      }

      // Update UI
      if (result.correct) {
        setScore(prev => prev + result.points);
        setStreak(prev => prev + 1);
      } else {
        setStreak(0);
      }
      setGamesPlayed(prev => prev + 1);

      // Check for achievements (Phase 4!)
      const stats: GameStats = {
        totalGames: gamesPlayed + 1,
        correctGuesses: correctCount + (result.correct ? 1 : 0),
        wrongGuesses: wrongCount + (result.correct ? 0 : 1),
        phishingCaught: correctCount, // Simplified
        phishingMissed: wrongCount,
        safeIdentified: correctCount,
        safeFlagged: wrongCount,
        totalPoints: score + (result.correct ? result.points : 0),
        highestStreak: Math.max(streak + (result.correct ? 1 : 0), 0),
        currentStreak: result.correct ? streak + 1 : 0,
        perfectGames: 0, // Would need session tracking
      };

      const newlyUnlocked = checkAchievements(stats, unlockedAchievements);
      if (newlyUnlocked.length > 0) {
        const achievement = newlyUnlocked[0];
        setNewAchievement(achievement);
        saveAchievement(achievement.id);
      }

      // Show result modal (Phase 2 feature!)
      setShowResultModal(true);
    } catch (error) {
      console.error('Error submitting answer:', error);
    }
  };

  const handleCloseModal = () => {
    setShowResultModal(false);
    // Fetch next challenge after modal closes
    setTimeout(fetchNewChallenge, 300);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (loading && !challenge) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="text-6xl"
        >
          👻
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Sound toggle (Phase 4!) */}
      <div className="fixed top-4 right-4 z-40">
        <SoundToggle />
      </div>

      <div className="max-w-4xl mx-auto">
        <GameHeader
          score={score}
          streak={streak}
          gamesPlayed={gamesPlayed}
          onLogout={handleLogout}
        />

        {challenge && (
          <motion.div
            key={challenge.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <EmailCard challenge={challenge} onAnswer={handleAnswer} />
          </motion.div>
        )}
      </div>

      {/* Result Modal (Phase 2 Feature!) */}
      {lastResult && (
        <ResultModal
          isOpen={showResultModal}
          onClose={handleCloseModal}
          result={lastResult}
        />
      )}

      {/* Achievement Toast (Phase 4 Feature!) */}
      <AchievementToast
        achievement={newAchievement}
        onClose={() => setNewAchievement(null)}
      />
    </div>
  );
}
