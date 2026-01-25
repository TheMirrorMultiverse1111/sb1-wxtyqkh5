import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface VocabularyItem {
  id: string;
  french_term: string;
  english_translation: string;
  pronunciation_guide: string | null;
  difficulty_level: number;
  category: string;
  usage_example_french: string | null;
  usage_example_english: string | null;
  word_type: string | null;
}

export interface UserVocabProgress {
  id: string;
  vocabulary_id: string;
  mastery_level: number;
  times_reviewed: number;
  times_correct: number;
  current_interval: number;
  next_review_date: string;
  ease_factor: number;
  vocabulary?: VocabularyItem;
}

export function useSpacedRepetition(userId: string | undefined) {
  const [dueItems, setDueItems] = useState<UserVocabProgress[]>([]);
  const [loading, setLoading] = useState(true);

  const calculateNextReview = (
    quality: number,
    currentInterval: number,
    easeFactor: number
  ): { interval: number; easeFactor: number } => {
    let newEaseFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));

    if (newEaseFactor < 1.3) newEaseFactor = 1.3;

    let newInterval: number;
    if (quality < 3) {
      newInterval = 1;
    } else {
      if (currentInterval === 0) {
        newInterval = 1;
      } else if (currentInterval === 1) {
        newInterval = 6;
      } else {
        newInterval = Math.round(currentInterval * newEaseFactor);
      }
    }

    return { interval: newInterval, easeFactor: newEaseFactor };
  };

  const fetchDueItems = async () => {
    if (!userId) return;

    setLoading(true);
    const { data, error } = await supabase
      .from('user_vocabulary_progress')
      .select(`
        *,
        vocabulary:vocabulary_items(*)
      `)
      .eq('user_id', userId)
      .lte('next_review_date', new Date().toISOString())
      .order('next_review_date', { ascending: true })
      .limit(10);

    if (!error && data) {
      setDueItems(data as any);
    }
    setLoading(false);
  };

  const reviewItem = async (
    progressId: string,
    _vocabularyId: string,
    quality: 0 | 1 | 2 | 3 | 4 | 5,
    currentProgress: UserVocabProgress
  ) => {
    const { interval, easeFactor } = calculateNextReview(
      quality,
      currentProgress.current_interval,
      currentProgress.ease_factor
    );

    const nextReviewDate = new Date();
    nextReviewDate.setDate(nextReviewDate.getDate() + interval);

    const isCorrect = quality >= 3;
    const newMasteryLevel = Math.min(
      5,
      Math.max(0, currentProgress.mastery_level + (isCorrect ? 1 : -1))
    );

    await supabase
      .from('user_vocabulary_progress')
      .update({
        mastery_level: newMasteryLevel,
        times_reviewed: currentProgress.times_reviewed + 1,
        times_correct: currentProgress.times_correct + (isCorrect ? 1 : 0),
        current_interval: interval,
        next_review_date: nextReviewDate.toISOString(),
        last_reviewed_at: new Date().toISOString(),
        ease_factor: easeFactor,
      })
      .eq('id', progressId);

    await fetchDueItems();
  };

  const addNewVocabulary = async (vocabularyId: string) => {
    if (!userId) return;

    const { data } = await supabase
      .from('user_vocabulary_progress')
      .select('id')
      .eq('user_id', userId)
      .eq('vocabulary_id', vocabularyId)
      .maybeSingle();

    if (data) return;

    await supabase
      .from('user_vocabulary_progress')
      .insert({
        user_id: userId,
        vocabulary_id: vocabularyId,
        next_review_date: new Date().toISOString(),
      });

    await fetchDueItems();
  };

  useEffect(() => {
    fetchDueItems();
  }, [userId]);

  return {
    dueItems,
    loading,
    reviewItem,
    addNewVocabulary,
    refreshDueItems: fetchDueItems,
  };
}
