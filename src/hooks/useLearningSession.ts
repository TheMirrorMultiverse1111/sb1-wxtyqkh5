import { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';

export function useLearningSession(userId: string | undefined) {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [sessionActive, setSessionActive] = useState(false);
  const sessionStartRef = useRef<Date | null>(null);
  const statsRef = useRef({
    itemsStudied: 0,
    itemsMastered: 0,
    correctAnswers: 0,
    totalAnswers: 0,
  });

  const startSession = async (type: 'lesson' | 'review' | 'practice' | 'mixed') => {
    if (!userId) return;

    const { data, error } = await supabase
      .from('learning_sessions')
      .insert({
        user_id: userId,
        session_type: type,
        session_start: new Date().toISOString(),
      })
      .select()
      .single();

    if (!error && data) {
      setSessionId(data.id);
      setSessionActive(true);
      sessionStartRef.current = new Date();
      statsRef.current = {
        itemsStudied: 0,
        itemsMastered: 0,
        correctAnswers: 0,
        totalAnswers: 0,
      };
    }
  };

  const recordActivity = (wasCorrect: boolean, wasMastered: boolean = false) => {
    statsRef.current.itemsStudied += 1;
    statsRef.current.totalAnswers += 1;
    if (wasCorrect) {
      statsRef.current.correctAnswers += 1;
    }
    if (wasMastered) {
      statsRef.current.itemsMastered += 1;
    }
  };

  const endSession = async () => {
    if (!sessionId || !sessionActive || !userId) return;

    const sessionEnd = new Date();
    const duration = sessionStartRef.current
      ? Math.floor((sessionEnd.getTime() - sessionStartRef.current.getTime()) / 1000 / 60)
      : 0;

    const accuracyRate =
      statsRef.current.totalAnswers > 0
        ? (statsRef.current.correctAnswers / statsRef.current.totalAnswers) * 100
        : 0;

    await supabase
      .from('learning_sessions')
      .update({
        session_end: sessionEnd.toISOString(),
        duration,
        items_studied: statsRef.current.itemsStudied,
        items_mastered: statsRef.current.itemsMastered,
        accuracy_rate: accuracyRate,
      })
      .eq('id', sessionId);

    const { data: pattern } = await supabase
      .from('learning_patterns')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (pattern) {
      await supabase
        .from('learning_patterns')
        .update({
          total_study_time: (pattern.total_study_time || 0) + duration,
          retention_rate: accuracyRate,
        })
        .eq('user_id', userId);
    }

    setSessionActive(false);
    setSessionId(null);
  };

  useEffect(() => {
    return () => {
      if (sessionActive) {
        endSession();
      }
    };
  }, []);

  return {
    sessionActive,
    startSession,
    endSession,
    recordActivity,
  };
}
