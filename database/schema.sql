-- Phantom Phisher Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- User statistics table
CREATE TABLE IF NOT EXISTS user_stats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  total_games INTEGER DEFAULT 0,
  correct_guesses INTEGER DEFAULT 0,
  total_guesses INTEGER DEFAULT 0,
  current_streak INTEGER DEFAULT 0,
  highest_streak INTEGER DEFAULT 0,
  total_score INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Email challenges table
CREATE TABLE IF NOT EXISTS email_challenges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email_subject TEXT NOT NULL,
  email_body TEXT NOT NULL,
  sender_email TEXT NOT NULL,
  sender_name TEXT,
  is_phishing BOOLEAN NOT NULL,
  difficulty_level INTEGER DEFAULT 1 CHECK (difficulty_level BETWEEN 1 AND 5),
  phishing_indicators JSONB,
  explanation TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Game sessions table
CREATE TABLE IF NOT EXISTS game_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  challenge_id UUID REFERENCES email_challenges(id) ON DELETE CASCADE,
  user_guess BOOLEAN,
  is_correct BOOLEAN,
  time_taken_seconds INTEGER,
  points_earned INTEGER DEFAULT 0,
  ml_confidence NUMERIC(3, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Achievements table
CREATE TABLE IF NOT EXISTS achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  requirement_type TEXT, -- 'streak', 'score', 'accuracy', 'games_played'
  requirement_value INTEGER
);

-- User achievements junction table
CREATE TABLE IF NOT EXISTS user_achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  achievement_id UUID REFERENCES achievements(id) ON DELETE CASCADE,
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_user_stats_user_id ON user_stats(user_id);
CREATE INDEX IF NOT EXISTS idx_game_sessions_user_id ON game_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_game_sessions_created_at ON game_sessions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_email_challenges_difficulty ON email_challenges(difficulty_level);

-- Drop existing leaderboard view to avoid column name conflicts
DROP VIEW IF EXISTS leaderboard;

-- Leaderboard view
CREATE VIEW leaderboard AS
SELECT 
  ROW_NUMBER() OVER (ORDER BY us.total_score DESC, 
    CASE WHEN us.total_games > 0 
      THEN ROUND((us.correct_guesses::DECIMAL / us.total_games * 100), 1)
      ELSE 0 
    END DESC,
    us.updated_at DESC
  ) as rank,
  u.id as user_id,
  COALESCE(
    u.raw_user_meta_data->>'username',
    SPLIT_PART(u.email, '@', 1)
  ) as username,
  u.email,
  us.total_score,
  us.correct_guesses,
  us.total_games as games_played,
  us.current_streak,
  us.highest_streak,
  us.level,
  CASE 
    WHEN us.total_games > 0 
    THEN ROUND((us.correct_guesses::DECIMAL / us.total_games * 100), 1)
    ELSE 0 
  END as accuracy_percentage,
  us.updated_at,
  us.created_at
FROM user_stats us
JOIN auth.users u ON u.id = us.user_id
ORDER BY us.total_score DESC, 
  CASE WHEN us.total_games > 0 
           THEN ROUND((us.correct_guesses::DECIMAL / us.total_games * 100), 1)
           ELSE 0 
         END DESC
LIMIT 100;

-- Insert default achievements
INSERT INTO achievements (name, description, icon, requirement_type, requirement_value) VALUES
  ('First Blood', 'Complete your first challenge', '🎯', 'games_played', 1),
  ('Ghost Hunter', 'Catch 10 phishing emails', '👻', 'correct_guesses', 10),
  ('Streak Master', 'Get 5 correct answers in a row', '🔥', 'streak', 5),
  ('Eagle Eye', 'Maintain 90% accuracy over 20 games', '🦅', 'accuracy', 90),
  ('Century Club', 'Play 100 games', '💯', 'games_played', 100),
  ('Phish Slayer', 'Catch 50 phishing emails', '⚔️', 'correct_guesses', 50),
  ('Perfect Score', 'Get 10 correct answers in a row', '⭐', 'streak', 10),
  ('Guardian', 'Reach level 10', '🛡️', 'level', 10)
ON CONFLICT DO NOTHING;

-- Function to update user stats timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update updated_at
DROP TRIGGER IF EXISTS update_user_stats_updated_at ON user_stats;
CREATE TRIGGER update_user_stats_updated_at
  BEFORE UPDATE ON user_stats
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to automatically create user_stats when user signs up
CREATE OR REPLACE FUNCTION create_user_stats()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO user_stats (user_id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create user_stats on user creation
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION create_user_stats();

-- Enable Row Level Security
ALTER TABLE user_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_stats (users can only read/update their own stats)
DROP POLICY IF EXISTS "Users can view own stats" ON user_stats;
CREATE POLICY "Users can view own stats" ON user_stats
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own stats" ON user_stats;
CREATE POLICY "Users can update own stats" ON user_stats
  FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own stats" ON user_stats;
CREATE POLICY "Users can insert own stats" ON user_stats
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies for game_sessions
DROP POLICY IF EXISTS "Users can view own sessions" ON game_sessions;
CREATE POLICY "Users can view own sessions" ON game_sessions
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own sessions" ON game_sessions;
CREATE POLICY "Users can insert own sessions" ON game_sessions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies for user_achievements
DROP POLICY IF EXISTS "Users can view own achievements" ON user_achievements;
CREATE POLICY "Users can view own achievements" ON user_achievements
  FOR SELECT USING (auth.uid() = user_id);

-- Public read access to leaderboard and achievements
DROP POLICY IF EXISTS "Anyone can view achievements" ON achievements;
CREATE POLICY "Anyone can view achievements" ON achievements
  FOR SELECT USING (true);

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON leaderboard TO anon, authenticated;
GRANT SELECT ON achievements TO anon, authenticated;

-- Success message
DO $$
BEGIN
  RAISE NOTICE '✅ Database schema created successfully!';
  RAISE NOTICE '👻 Phantom Phisher is ready to hunt ghosts!';
END $$;
