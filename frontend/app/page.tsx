'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Ghost, Mail, Sparkles } from 'lucide-react';

export default function Home() {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    // Check if user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.push('/game');
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        router.push('/game');
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // Store username in localStorage temporarily
      if (username.trim()) {
        localStorage.setItem('pendingUsername', username.trim());
      }

      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/game`,
        },
      });

      if (error) throw error;

      setMessage('✅ Check your email for the magic link!');
      setEmail('');
      setUsername('');
    } catch (error: any) {
      setMessage(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating ghosts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-6xl opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            👻
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="ghost-card max-w-md w-full relative z-10"
      >
        <div className="text-center mb-8">
          <motion.div
            animate={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            className="text-8xl mb-4"
          >
            👻
          </motion.div>
          <h1 className="text-5xl font-bold text-orange-500 mb-2 flex items-center justify-center gap-2">
            Phantom Phisher
          </h1>
          <p className="text-gray-300 text-lg">
            Hunt malicious ghosts hiding in your inbox!
          </p>
        </div>

        <div className="mb-6 p-4 bg-purple-900/30 rounded-lg border border-purple-500/30">
          <h3 className="font-semibold mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            How to Play:
          </h3>
          <ul className="text-sm text-gray-300 space-y-1">
            <li>🎯 Read suspicious emails</li>
            <li>👻 Catch phishing ghosts</li>
            <li>⭐ Earn points and badges</li>
            <li>🏆 Climb the leaderboard</li>
          </ul>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
              Choose your hunter name
            </label>
            <div className="relative">
              <Ghost className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                id="username"
                type="text"
                placeholder="GhostBuster2025"
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-800 border-2 border-gray-700 focus:border-purple-500 focus:outline-none text-white placeholder-gray-500 transition-colors"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                minLength={3}
                maxLength={20}
                disabled={loading}
              />
            </div>
            <p className="text-xs text-gray-400 mt-1">3-20 characters, will appear on leaderboard</p>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
              Enter your email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                id="email"
                type="email"
                placeholder="ghost.hunter@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-800 border-2 border-gray-700 focus:border-orange-500 focus:outline-none text-white placeholder-gray-500 transition-colors"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="spooky-button w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  ⚡
                </motion.div>
                Summoning Magic Link...
              </>
            ) : (
              <>
                <Ghost className="w-5 h-5" />
                Enter the Haunted Realm
              </>
            )}
          </motion.button>
        </form>

        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 p-3 rounded-lg text-center text-sm ${
              message.startsWith('✅')
                ? 'bg-green-900/50 border border-green-500/50 text-green-200'
                : 'bg-red-900/50 border border-red-500/50 text-red-200'
            }`}
          >
            {message}
          </motion.div>
        )}

        <div className="mt-6 text-center text-sm text-gray-400">
          <p>🎃 Built for BUILD Halloween Hacks 2025</p>
        </div>
      </motion.div>
    </div>
  );
}
