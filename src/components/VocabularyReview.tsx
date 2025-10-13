import { useState, useEffect } from 'react';
import { useSpacedRepetition } from '../hooks/useSpacedRepetition';
import { useLearningSession } from '../hooks/useLearningSession';
import { Volume2, Check, X, RotateCcw, Sparkles } from 'lucide-react';

export function VocabularyReview({ userId }: { userId: string | undefined }) {
  const { dueItems, loading, reviewItem, refreshDueItems } = useSpacedRepetition(userId);
  const { sessionActive, startSession, endSession, recordActivity } = useLearningSession(userId);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [sessionStats, setSessionStats] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    if (dueItems.length > 0 && !sessionActive) {
      startSession('review');
    }
  }, [dueItems]);

  const currentItem = dueItems[currentIndex];

  const handleQualityRating = async (quality: 0 | 1 | 2 | 3 | 4 | 5) => {
    if (!currentItem) return;

    const wasCorrect = quality >= 3;
    const wasMastered = quality === 5;

    await reviewItem(currentItem.id, currentItem.vocabulary_id, quality, currentItem);
    recordActivity(wasCorrect, wasMastered);

    setSessionStats((prev) => ({
      correct: prev.correct + (wasCorrect ? 1 : 0),
      total: prev.total + 1,
    }));

    if (currentIndex < dueItems.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
    } else {
      await endSession();
      setCurrentIndex(0);
      setShowAnswer(false);
      await refreshDueItems();
    }
  };

  const speakFrench = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'fr-FR';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (dueItems.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
          <Check className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">All Caught Up!</h3>
        <p className="text-gray-600 mb-6">
          No vocabulary items due for review right now. Come back later!
        </p>
        <button
          onClick={refreshDueItems}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Check Again
        </button>
      </div>
    );
  }

  if (!currentItem?.vocabulary) return null;

  const vocab = currentItem.vocabulary;
  const progress = ((currentIndex + 1) / dueItems.length) * 100;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-600">
            {currentIndex + 1} of {dueItems.length}
          </span>
          <span className="text-sm font-medium text-blue-600">
            {sessionStats.total > 0
              ? `${Math.round((sessionStats.correct / sessionStats.total) * 100)}% accuracy`
              : 'Starting session...'}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 border border-blue-100 shadow-lg mb-6">
        <div className="flex items-center justify-between mb-6">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200">
            {vocab.category}
          </span>
          <div className="flex items-center space-x-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i < currentItem.mastery_level ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">{vocab.french_term}</h2>
          <button
            onClick={() => speakFrench(vocab.french_term)}
            className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
          >
            <Volume2 className="w-4 h-4 mr-2" />
            Pronounce
          </button>
          {vocab.pronunciation_guide && (
            <p className="text-gray-600 mt-3 text-sm">/{vocab.pronunciation_guide}/</p>
          )}
        </div>

        {!showAnswer ? (
          <button
            onClick={() => setShowAnswer(true)}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-xl font-medium hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-[1.02] shadow-lg"
          >
            Show Answer
          </button>
        ) : (
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                {vocab.english_translation}
              </h3>
              {vocab.word_type && (
                <span className="inline-block text-sm text-gray-500 italic mb-4">
                  {vocab.word_type}
                </span>
              )}
              {vocab.usage_example_french && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-gray-700 mb-1">
                    <Sparkles className="w-4 h-4 inline mr-2 text-blue-500" />
                    <strong>Example:</strong> {vocab.usage_example_french}
                  </p>
                  {vocab.usage_example_english && (
                    <p className="text-gray-500 text-sm ml-6">{vocab.usage_example_english}</p>
                  )}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <p className="text-sm text-gray-600 mb-3 font-medium">How well did you know this?</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleQualityRating(1)}
                  className="flex items-center justify-center px-4 py-3 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors border border-red-200"
                >
                  <X className="w-4 h-4 mr-2" />
                  Didn't Know
                </button>
                <button
                  onClick={() => handleQualityRating(3)}
                  className="flex items-center justify-center px-4 py-3 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition-colors border border-orange-200"
                >
                  Hard
                </button>
                <button
                  onClick={() => handleQualityRating(4)}
                  className="flex items-center justify-center px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200"
                >
                  Good
                </button>
                <button
                  onClick={() => handleQualityRating(5)}
                  className="flex items-center justify-center px-4 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors border border-green-200"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Easy
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="text-center text-sm text-gray-500">
        Next review in {currentItem.current_interval} day{currentItem.current_interval !== 1 ? 's' : ''}
      </div>
    </div>
  );
}
