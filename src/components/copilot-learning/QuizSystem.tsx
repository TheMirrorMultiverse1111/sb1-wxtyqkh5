import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Award,
  RotateCcw,
  ChevronRight,
  Sparkles,
  TrendingUp,
  BookOpen
} from 'lucide-react';
import { LessonModule, DifficultyLevel } from '../../data/copilotCurriculum';

interface QuizSystemProps {
  module: LessonModule;
  onComplete: (score: number, total: number) => void;
  onRetry: () => void;
  onBackToLesson: () => void;
}

interface QuizResult {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
  timeSpent: number;
}

const QuizSystem: React.FC<QuizSystemProps> = ({
  module,
  onComplete,
  onRetry,
  onBackToLesson
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [results, setResults] = useState<QuizResult[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [totalTime, setTotalTime] = useState(0);

  const questions = module.quiz;
  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    setQuestionStartTime(Date.now());
  }, [currentQuestionIndex]);

  const handleAnswerSelect = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    const timeSpent = (Date.now() - questionStartTime) / 1000;
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

    const result: QuizResult = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect,
      timeSpent
    };

    setResults(prev => [...prev, result]);
    setShowResult(true);
    setTotalTime(prev => prev + timeSpent);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsComplete(true);
      const correctCount = results.filter(r => r.isCorrect).length + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0);
      onComplete(correctCount, questions.length);
    }
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setResults([]);
    setIsComplete(false);
    setTotalTime(0);
    onRetry();
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = (percentage: number) => {
    if (percentage === 100) return 'Perfect! You\'ve mastered this topic!';
    if (percentage >= 80) return 'Excellent work! You have a strong understanding.';
    if (percentage >= 60) return 'Good effort! Review the explanations to improve.';
    return 'Keep learning! Consider reviewing the lesson material.';
  };

  const getDifficultyColor = (difficulty: DifficultyLevel) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'advanced': return 'bg-red-100 text-red-700';
    }
  };

  if (isComplete) {
    const correctCount = results.filter(r => r.isCorrect).length;
    const percentage = Math.round((correctCount / questions.length) * 100);
    const avgTimePerQuestion = totalTime / questions.length;

    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          {/* Header */}
          <div className={`p-6 ${percentage >= 60 ? 'bg-gradient-to-br from-green-500 to-emerald-600' : 'bg-gradient-to-br from-amber-500 to-orange-600'} text-white text-center`}>
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              {percentage >= 60 ? (
                <Award className="w-10 h-10 text-white" />
              ) : (
                <BookOpen className="w-10 h-10 text-white" />
              )}
            </div>
            <h2 className="text-2xl font-bold mb-2">Quiz Complete!</h2>
            <p className="text-white/90">{module.shortTitle}</p>
          </div>

          {/* Score */}
          <div className="p-6 text-center border-b border-gray-100">
            <div className={`text-5xl font-bold mb-2 ${getScoreColor(percentage)}`}>
              {percentage}%
            </div>
            <p className="text-gray-600 mb-4">{getScoreMessage(percentage)}</p>
            <div className="flex justify-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">{correctCount} correct</span>
              </div>
              <div className="flex items-center space-x-2">
                <XCircle className="w-5 h-5 text-red-500" />
                <span className="text-gray-700">{questions.length - correctCount} incorrect</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-blue-500" />
                <span className="text-gray-700">{Math.round(avgTimePerQuestion)}s avg</span>
              </div>
            </div>
          </div>

          {/* Question breakdown */}
          <div className="p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Question Breakdown</h3>
            <div className="space-y-3">
              {results.map((result, index) => {
                const question = questions.find(q => q.id === result.questionId);
                return (
                  <div
                    key={result.questionId}
                    className={`p-4 rounded-lg border ${
                      result.isCorrect
                        ? 'bg-green-50 border-green-200'
                        : 'bg-red-50 border-red-200'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      {result.isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm text-gray-700 font-medium">
                          Q{index + 1}: {question?.question.substring(0, 80)}...
                        </p>
                        {!result.isCorrect && question && (
                          <p className="text-xs text-red-600 mt-1">
                            Correct answer: {question.options[question.correctAnswer]}
                          </p>
                        )}
                      </div>
                      <span className="text-xs text-gray-500">{Math.round(result.timeSpent)}s</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="p-6 bg-gray-50 flex justify-between">
            <button
              onClick={onBackToLesson}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 flex items-center space-x-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>Review Lesson</span>
            </button>
            <button
              onClick={handleRetry}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center space-x-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Try Again</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(currentQuestion.difficulty)}`}>
            {currentQuestion.difficulty}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
        {/* Question */}
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 leading-relaxed">
            {currentQuestion.question}
          </h2>
        </div>

        {/* Options */}
        <div className="p-6 space-y-3">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === currentQuestion.correctAnswer;

            let bgColor = 'bg-white border-gray-200 hover:border-purple-300';
            if (isSelected && !showResult) {
              bgColor = 'bg-purple-50 border-purple-500';
            }
            if (showResult) {
              if (isCorrect) {
                bgColor = 'bg-green-50 border-green-500';
              } else if (isSelected && !isCorrect) {
                bgColor = 'bg-red-50 border-red-500';
              } else {
                bgColor = 'bg-gray-50 border-gray-200 opacity-60';
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showResult}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${bgColor}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    showResult
                      ? isCorrect
                        ? 'border-green-500 bg-green-500'
                        : isSelected
                          ? 'border-red-500 bg-red-500'
                          : 'border-gray-300'
                      : isSelected
                        ? 'border-purple-500 bg-purple-500'
                        : 'border-gray-300'
                  }`}>
                    {showResult ? (
                      isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : isSelected ? (
                        <XCircle className="w-5 h-5 text-white" />
                      ) : (
                        <span className="text-sm text-gray-500">{String.fromCharCode(65 + index)}</span>
                      )
                    ) : isSelected ? (
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    ) : (
                      <span className="text-sm text-gray-500">{String.fromCharCode(65 + index)}</span>
                    )}
                  </div>
                  <span className={`text-sm ${
                    showResult && isCorrect ? 'text-green-700 font-medium' :
                    showResult && isSelected && !isCorrect ? 'text-red-700' :
                    'text-gray-700'
                  }`}>
                    {option}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Explanation (shown after answer) */}
        {showResult && (
          <div className={`mx-6 mb-6 p-4 rounded-xl ${
            selectedAnswer === currentQuestion.correctAnswer
              ? 'bg-green-50 border border-green-200'
              : 'bg-amber-50 border border-amber-200'
          }`}>
            <div className="flex items-start space-x-2">
              <Sparkles className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                selectedAnswer === currentQuestion.correctAnswer ? 'text-green-500' : 'text-amber-500'
              }`} />
              <div>
                <p className={`text-sm font-medium mb-1 ${
                  selectedAnswer === currentQuestion.correctAnswer ? 'text-green-800' : 'text-amber-800'
                }`}>
                  {selectedAnswer === currentQuestion.correctAnswer ? 'Correct!' : 'Explanation'}
                </p>
                <p className={`text-sm ${
                  selectedAnswer === currentQuestion.correctAnswer ? 'text-green-700' : 'text-amber-700'
                }`}>
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="p-6 bg-gray-50 flex justify-between items-center">
          <div className="text-sm text-gray-500">
            {showResult ? (
              selectedAnswer === currentQuestion.correctAnswer ? (
                <span className="text-green-600 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  Great job!
                </span>
              ) : (
                <span className="text-amber-600">Review the explanation above</span>
              )
            ) : (
              <span>Select an answer</span>
            )}
          </div>

          {!showResult ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={selectedAnswer === null}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
            >
              <span>Submit</span>
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
            >
              <span>{currentQuestionIndex === questions.length - 1 ? 'See Results' : 'Next Question'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizSystem;
