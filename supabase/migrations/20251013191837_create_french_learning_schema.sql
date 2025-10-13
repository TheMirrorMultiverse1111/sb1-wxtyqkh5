/*
  # French Tutoring App Database Schema

  ## Overview
  This migration creates a comprehensive database structure for an adaptive French learning platform
  with advanced memory retention tracking and personalized learning paths.

  ## New Tables
  
  ### 1. `user_profiles`
  - Stores extended user information and preferences
  - Tracks region (APAC, NA, LATAM), native language, proficiency level
  - Links to auth.users via user_id
  
  ### 2. `learning_patterns`
  - Captures individual user learning behavior and preferences
  - Tracks optimal study times, session duration preferences, learning style
  - Stores spaced repetition intervals and retention rates
  
  ### 3. `vocabulary_items`
  - Master vocabulary database with French words/phrases
  - Includes English translations, difficulty levels, categories
  - Contains pronunciation guides and usage examples
  
  ### 4. `user_vocabulary_progress`
  - Tracks individual user's mastery of vocabulary items
  - Implements spaced repetition algorithm data (next review date, interval)
  - Records success rates, last review date, mastery level
  
  ### 5. `lessons`
  - Structured French lessons with adaptive difficulty
  - Categorized by topic, proficiency level, and lesson type
  - Contains lesson content and estimated duration
  
  ### 6. `user_lesson_progress`
  - Tracks completion and performance on lessons
  - Records time spent, accuracy scores, and completion status
  
  ### 7. `learning_sessions`
  - Logs every learning session for pattern analysis
  - Captures session duration, items studied, performance metrics
  - Enables AI-driven learning pattern recognition
  
  ### 8. `personalized_recommendations`
  - AI-generated personalized study recommendations
  - Based on learning patterns, weak areas, and optimal timing
  - Tracks recommendation effectiveness

  ## Security
  - RLS enabled on all tables
  - Users can only access their own data
  - Authenticated access required for all operations
  - Policies enforce data isolation per user
*/

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  full_name text NOT NULL,
  region text NOT NULL CHECK (region IN ('APAC', 'NA', 'LATAM')),
  native_language text NOT NULL DEFAULT 'English',
  proficiency_level text NOT NULL DEFAULT 'beginner' CHECK (proficiency_level IN ('beginner', 'elementary', 'intermediate', 'advanced', 'fluent')),
  timezone text NOT NULL DEFAULT 'UTC',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create learning_patterns table
CREATE TABLE IF NOT EXISTS learning_patterns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  optimal_study_time text DEFAULT '18:00',
  average_session_duration integer DEFAULT 30,
  preferred_learning_style text DEFAULT 'mixed' CHECK (preferred_learning_style IN ('visual', 'auditory', 'kinesthetic', 'mixed')),
  retention_rate numeric(5,2) DEFAULT 0.00,
  total_study_time integer DEFAULT 0,
  current_streak integer DEFAULT 0,
  longest_streak integer DEFAULT 0,
  spaced_repetition_multiplier numeric(3,2) DEFAULT 2.50,
  updated_at timestamptz DEFAULT now()
);

-- Create vocabulary_items table
CREATE TABLE IF NOT EXISTS vocabulary_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  french_term text NOT NULL,
  english_translation text NOT NULL,
  pronunciation_guide text,
  difficulty_level integer NOT NULL DEFAULT 1 CHECK (difficulty_level BETWEEN 1 AND 5),
  category text NOT NULL,
  usage_example_french text,
  usage_example_english text,
  word_type text CHECK (word_type IN ('noun', 'verb', 'adjective', 'adverb', 'phrase', 'expression')),
  created_at timestamptz DEFAULT now()
);

-- Create user_vocabulary_progress table
CREATE TABLE IF NOT EXISTS user_vocabulary_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  vocabulary_id uuid REFERENCES vocabulary_items(id) ON DELETE CASCADE NOT NULL,
  mastery_level integer DEFAULT 0 CHECK (mastery_level BETWEEN 0 AND 5),
  times_reviewed integer DEFAULT 0,
  times_correct integer DEFAULT 0,
  current_interval integer DEFAULT 1,
  next_review_date timestamptz DEFAULT now(),
  last_reviewed_at timestamptz,
  ease_factor numeric(3,2) DEFAULT 2.50,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, vocabulary_id)
);

-- Create lessons table
CREATE TABLE IF NOT EXISTS lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  proficiency_level text NOT NULL CHECK (proficiency_level IN ('beginner', 'elementary', 'intermediate', 'advanced', 'fluent')),
  category text NOT NULL,
  lesson_type text NOT NULL CHECK (lesson_type IN ('vocabulary', 'grammar', 'conversation', 'listening', 'mixed')),
  content jsonb NOT NULL,
  estimated_duration integer DEFAULT 15,
  difficulty_score integer DEFAULT 1 CHECK (difficulty_score BETWEEN 1 AND 10),
  created_at timestamptz DEFAULT now()
);

-- Create user_lesson_progress table
CREATE TABLE IF NOT EXISTS user_lesson_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  lesson_id uuid REFERENCES lessons(id) ON DELETE CASCADE NOT NULL,
  status text DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed')),
  completion_percentage integer DEFAULT 0 CHECK (completion_percentage BETWEEN 0 AND 100),
  accuracy_score numeric(5,2) DEFAULT 0.00,
  time_spent integer DEFAULT 0,
  last_accessed_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, lesson_id)
);

-- Create learning_sessions table
CREATE TABLE IF NOT EXISTS learning_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  session_start timestamptz DEFAULT now(),
  session_end timestamptz,
  duration integer,
  items_studied integer DEFAULT 0,
  items_mastered integer DEFAULT 0,
  accuracy_rate numeric(5,2) DEFAULT 0.00,
  session_type text CHECK (session_type IN ('lesson', 'review', 'practice', 'mixed')),
  focus_areas text[],
  created_at timestamptz DEFAULT now()
);

-- Create personalized_recommendations table
CREATE TABLE IF NOT EXISTS personalized_recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  recommendation_type text NOT NULL CHECK (recommendation_type IN ('vocabulary_review', 'new_lesson', 'weak_area_practice', 'conversation_practice')),
  content jsonb NOT NULL,
  priority integer DEFAULT 1 CHECK (priority BETWEEN 1 AND 5),
  reason text,
  is_active boolean DEFAULT true,
  scheduled_for timestamptz,
  completed_at timestamptz,
  effectiveness_score numeric(3,2),
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id ON user_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_learning_patterns_user_id ON learning_patterns(user_id);
CREATE INDEX IF NOT EXISTS idx_user_vocabulary_progress_user_id ON user_vocabulary_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_vocabulary_progress_next_review ON user_vocabulary_progress(user_id, next_review_date);
CREATE INDEX IF NOT EXISTS idx_user_lesson_progress_user_id ON user_lesson_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_learning_sessions_user_id ON learning_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_personalized_recommendations_user_id ON personalized_recommendations(user_id, is_active);

-- Enable Row Level Security
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_patterns ENABLE ROW LEVEL SECURITY;
ALTER TABLE vocabulary_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_vocabulary_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE personalized_recommendations ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_profiles
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for learning_patterns
CREATE POLICY "Users can view own learning patterns"
  ON learning_patterns FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own learning patterns"
  ON learning_patterns FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own learning patterns"
  ON learning_patterns FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for vocabulary_items (public read)
CREATE POLICY "Anyone authenticated can view vocabulary"
  ON vocabulary_items FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for user_vocabulary_progress
CREATE POLICY "Users can view own vocabulary progress"
  ON user_vocabulary_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own vocabulary progress"
  ON user_vocabulary_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own vocabulary progress"
  ON user_vocabulary_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own vocabulary progress"
  ON user_vocabulary_progress FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for lessons (public read)
CREATE POLICY "Anyone authenticated can view lessons"
  ON lessons FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for user_lesson_progress
CREATE POLICY "Users can view own lesson progress"
  ON user_lesson_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own lesson progress"
  ON user_lesson_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own lesson progress"
  ON user_lesson_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for learning_sessions
CREATE POLICY "Users can view own learning sessions"
  ON learning_sessions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own learning sessions"
  ON learning_sessions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own learning sessions"
  ON learning_sessions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for personalized_recommendations
CREATE POLICY "Users can view own recommendations"
  ON personalized_recommendations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own recommendations"
  ON personalized_recommendations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own recommendations"
  ON personalized_recommendations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own recommendations"
  ON personalized_recommendations FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);