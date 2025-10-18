-- Migration: Add username support to leaderboard view
-- This updates the leaderboard view to fetch username from user metadata

-- Drop existing view (required to change column structure)
DROP VIEW IF EXISTS leaderboard CASCADE;

-- Recreate view with username support (use CREATE not CREATE OR REPLACE after DROP)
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
  END DESC,
  us.updated_at DESC;

-- Grant permissions
GRANT SELECT ON leaderboard TO anon, authenticated;

-- Add comment
COMMENT ON VIEW leaderboard IS 'Leaderboard view with username from user metadata. Falls back to email prefix if username not set.';
