import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string;
          user_id: string;
          full_name: string;
          region: 'APAC' | 'NA' | 'LATAM';
          native_language: string;
          proficiency_level: 'beginner' | 'elementary' | 'intermediate' | 'advanced' | 'fluent';
          timezone: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['user_profiles']['Row'], 'id' | 'created_at' | 'updated_at'>;
      };
      learning_patterns: {
        Row: {
          id: string;
          user_id: string;
          optimal_study_time: string;
          average_session_duration: number;
          preferred_learning_style: 'visual' | 'auditory' | 'kinesthetic' | 'mixed';
          retention_rate: number;
          total_study_time: number;
          current_streak: number;
          longest_streak: number;
          spaced_repetition_multiplier: number;
          updated_at: string;
        };
      };
      vocabulary_items: {
        Row: {
          id: string;
          french_term: string;
          english_translation: string;
          pronunciation_guide: string | null;
          difficulty_level: number;
          category: string;
          usage_example_french: string | null;
          usage_example_english: string | null;
          word_type: string | null;
          created_at: string;
        };
      };
      user_vocabulary_progress: {
        Row: {
          id: string;
          user_id: string;
          vocabulary_id: string;
          mastery_level: number;
          times_reviewed: number;
          times_correct: number;
          current_interval: number;
          next_review_date: string;
          last_reviewed_at: string | null;
          ease_factor: number;
          created_at: string;
        };
      };
    };
  };
};
