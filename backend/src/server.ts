import dotenv from 'dotenv';

// Load environment variables FIRST before any other imports
dotenv.config();

import express, { Request, Response } from 'express';
import cors from 'cors';
import { supabase } from './config/supabase';
import { generateEmail, generateExplanation } from './services/emailGenerator';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Phantom Phisher backend is running!' });
});

// Get a new email challenge
app.get('/api/challenge', async (req: Request, res: Response) => {
  try {
    const difficulty = Math.floor(Math.random() * 5) + 1;
    const isPhishing = Math.random() > 0.5;

    console.log(`Generating ${isPhishing ? 'phishing' : 'safe'} email (difficulty: ${difficulty})`);

    // Generate email using AI (Phase 2) or use hardcoded for now
    const email = await generateEmail(isPhishing, difficulty);

    // Store in database
    const { data, error } = await supabase
      .from('email_challenges')
      .insert([{
        email_subject: email.subject,
        email_body: email.body,
        sender_email: email.sender_email,
        sender_name: email.sender_name,
        is_phishing: isPhishing,
        difficulty_level: difficulty,
        phishing_indicators: email.indicators || null,
      }])
      .select()
      .single();

    if (error) throw error;

    res.json(data);
  } catch (error: any) {
    console.error('Error generating challenge:', error);
    res.status(500).json({ error: error.message });
  }
});

// Submit answer
app.post('/api/submit', async (req: Request, res: Response) => {
  try {
    const { challengeId, userGuess, userId } = req.body;

    if (!challengeId || typeof userGuess !== 'boolean') {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Get the challenge
    const { data: challenge, error: challengeError } = await supabase
      .from('email_challenges')
      .select('*')
      .eq('id', challengeId)
      .single();

    if (challengeError || !challenge) {
      return res.status(404).json({ error: 'Challenge not found' });
    }

    // Get ML prediction (Phase 2 feature!)
    let mlPrediction: any = null;
    try {
      const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000';
      const mlResponse = await fetch(`${mlServiceUrl}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: challenge.email_subject,
          body: challenge.email_body,
          sender: challenge.sender_email,
        }),
      });
      mlPrediction = await mlResponse.json();
    } catch (mlError) {
      console.log('ML service not available, using basic scoring');
    }

    const isCorrect = userGuess === challenge.is_phishing;
    const basePoints = 10;
    const difficultyBonus = challenge.difficulty_level * 2;
    
    // Bonus points if ML agrees with you (Phase 2 feature!)
    let mlBonus = 0;
    if (mlPrediction && mlPrediction.is_phishing === userGuess) {
      mlBonus = 5;
    }
    
    const points = isCorrect ? basePoints + difficultyBonus + mlBonus : 0;

    // Record game session
    if (userId) {
      await supabase
        .from('game_sessions')
        .insert([{
          user_id: userId,
          challenge_id: challengeId,
          user_guess: userGuess,
          is_correct: isCorrect,
          points_earned: points,
          time_taken_seconds: 0, // Will add timing in Phase 4
        }]);

      // Update user stats
      const { data: stats } = await supabase
        .from('user_stats')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (stats) {
        const newStreak = isCorrect ? stats.current_streak + 1 : 0;
        await supabase
          .from('user_stats')
          .update({
            total_games: stats.total_games + 1,
            correct_guesses: isCorrect ? stats.correct_guesses + 1 : stats.correct_guesses,
            total_score: stats.total_score + points,
            current_streak: newStreak,
            highest_streak: Math.max(newStreak, stats.highest_streak),
          })
          .eq('user_id', userId);
      }
    }

    // Generate explanation using AI and ML indicators
    let explanation = await generateExplanation(challenge, isCorrect);
    
    // Add ML insights to explanation (Phase 2 feature!)
    if (mlPrediction && mlPrediction.indicators && mlPrediction.indicators.length > 0) {
      const mlIndicators = mlPrediction.indicators.join(', ');
      if (challenge.is_phishing) {
        explanation += `\n\n🤖 AI Detection: ${mlIndicators}`;
      }
    }

    res.json({
      correct: isCorrect,
      points,
      explanation,
      actualAnswer: challenge.is_phishing,
      indicators: mlPrediction?.indicators || challenge.phishing_indicators,
      mlProbability: mlPrediction?.phishing_probability,
      mlConfidence: mlPrediction?.confidence,
    });
  } catch (error: any) {
    console.error('Error submitting answer:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get leaderboard
app.get('/api/leaderboard', async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from('leaderboard')
      .select('*')
      .limit(10);

    if (error) throw error;

    res.json(data);
  } catch (error: any) {
    console.error('Error fetching leaderboard:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get user stats
app.get('/api/user/stats/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const { data, error } = await supabase
      .from('user_stats')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) throw error;

    res.json(data);
  } catch (error: any) {
    console.error('Error fetching user stats:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🎃 Phantom Phisher backend running on port ${PORT}`);
  console.log(`👻 Health check: http://localhost:${PORT}/api/health`);
});
