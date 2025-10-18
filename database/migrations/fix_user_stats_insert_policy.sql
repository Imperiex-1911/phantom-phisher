-- Migration: Fix user_stats INSERT policy
-- Issue: New users couldn't play because the trigger couldn't insert their stats row
-- Root cause: Missing INSERT policy on user_stats table

-- Add INSERT policy for user_stats so the trigger can create rows for new users
DROP POLICY IF EXISTS "Users can insert own stats" ON user_stats;
CREATE POLICY "Users can insert own stats" ON user_stats
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Verification: After running this, new users should be able to sign up and play
COMMENT ON TABLE user_stats IS 'User statistics with RLS. Trigger auto-creates row on signup.';
