import React from 'react';
import {
  Trophy,
  Target,
  Clock,
  Flame,
  BookOpen,
  CheckCircle2,
  Lock,
  ArrowRight,
  TrendingUp,
  Award,
  Star
} from 'lucide-react';
import { COPILOT_CURRICULUM, LessonModule, arePrerequisitesMet } from '../../data/copilotCurriculum';

interface ModuleProgress {
  moduleId: string;
  completed: boolean;
  quizScore?: number;
  quizTotal?: number;
  completedObjectives: string[];
  timeSpent: number; // in minutes
  lastAccessed?: Date;
}

interface ProgressDashboardProps {
  progress: ModuleProgress[];
  onModuleSelect: (module: LessonModule) => void;
  onContinueLearning: () => void;
}

const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  progress,
  onModuleSelect,
  onContinueLearning
}) => {
  const completedModules = progress.filter(p => p.completed).length;
  const totalModules = COPILOT_CURRICULUM.length;
  const overallProgress = Math.round((completedModules / totalModules) * 100);

  const totalTimeSpent = progress.reduce((acc, p) => acc + p.timeSpent, 0);
  const averageQuizScore = progress
    .filter(p => p.quizScore !== undefined && p.quizTotal !== undefined)
    .reduce((acc, p, _, arr) => {
      const score = ((p.quizScore || 0) / (p.quizTotal || 1)) * 100;
      return acc + score / arr.length;
    }, 0);

  const completedModuleIds = progress.filter(p => p.completed).map(p => p.moduleId);

  const getModuleStatus = (module: LessonModule) => {
    const moduleProgress = progress.find(p => p.moduleId === module.id);
    const prereqsMet = arePrerequisitesMet(module.id, completedModuleIds);

    if (moduleProgress?.completed) return 'completed';
    if (!prereqsMet) return 'locked';
    if (moduleProgress && moduleProgress.completedObjectives.length > 0) return 'in-progress';
    return 'available';
  };

  const getNextModule = (): LessonModule | null => {
    for (const module of COPILOT_CURRICULUM) {
      const status = getModuleStatus(module);
      if (status === 'available' || status === 'in-progress') {
        return module;
      }
    }
    return null;
  };

  const nextModule = getNextModule();

  const getStreak = () => {
    // Simulate streak calculation
    const recentProgress = progress.filter(p => {
      if (!p.lastAccessed) return false;
      const daysSince = (Date.now() - new Date(p.lastAccessed).getTime()) / (1000 * 60 * 60 * 24);
      return daysSince <= 7;
    });
    return Math.min(recentProgress.length, 7);
  };

  const streak = getStreak();

  return (
    <div className="space-y-6">
      {/* Hero Stats */}
      <div className="bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-1">Your Learning Journey</h1>
            <p className="text-purple-200">Microsoft Copilot for Regulated Banking</p>
          </div>
          {nextModule && (
            <button
              onClick={onContinueLearning}
              className="mt-4 md:mt-0 bg-white text-purple-600 px-6 py-2 rounded-full font-medium hover:bg-purple-50 transition-colors flex items-center space-x-2"
            >
              <span>Continue Learning</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-purple-200">Overall Progress</span>
            <span className="text-sm font-medium">{overallProgress}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3">
            <div
              className="bg-white h-3 rounded-full transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-1">
              <BookOpen className="w-5 h-5 text-purple-200" />
              <span className="text-sm text-purple-200">Completed</span>
            </div>
            <p className="text-2xl font-bold">{completedModules}/{totalModules}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-1">
              <Target className="w-5 h-5 text-purple-200" />
              <span className="text-sm text-purple-200">Avg Score</span>
            </div>
            <p className="text-2xl font-bold">{Math.round(averageQuizScore) || 0}%</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-1">
              <Clock className="w-5 h-5 text-purple-200" />
              <span className="text-sm text-purple-200">Time Spent</span>
            </div>
            <p className="text-2xl font-bold">{totalTimeSpent}m</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-1">
              <Flame className="w-5 h-5 text-orange-300" />
              <span className="text-sm text-purple-200">Streak</span>
            </div>
            <p className="text-2xl font-bold">{streak} days</p>
          </div>
        </div>
      </div>

      {/* Module Grid */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Learning Modules</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {COPILOT_CURRICULUM.map((module, index) => {
            const status = getModuleStatus(module);
            const moduleProgress = progress.find(p => p.moduleId === module.id);
            const objectiveProgress = moduleProgress
              ? (moduleProgress.completedObjectives.length / module.learningObjectives.length) * 100
              : 0;

            return (
              <button
                key={module.id}
                onClick={() => status !== 'locked' && onModuleSelect(module)}
                disabled={status === 'locked'}
                className={`text-left p-5 rounded-xl border-2 transition-all ${
                  status === 'completed'
                    ? 'bg-green-50 border-green-200 hover:border-green-300'
                    : status === 'locked'
                      ? 'bg-gray-50 border-gray-200 opacity-60 cursor-not-allowed'
                      : status === 'in-progress'
                        ? 'bg-purple-50 border-purple-200 hover:border-purple-400 hover:shadow-md'
                        : 'bg-white border-gray-200 hover:border-purple-300 hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    status === 'completed'
                      ? 'bg-green-500'
                      : status === 'locked'
                        ? 'bg-gray-300'
                        : status === 'in-progress'
                          ? 'bg-purple-500'
                          : 'bg-gray-200'
                  }`}>
                    {status === 'completed' ? (
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    ) : status === 'locked' ? (
                      <Lock className="w-5 h-5 text-gray-500" />
                    ) : status === 'in-progress' ? (
                      <TrendingUp className="w-5 h-5 text-white" />
                    ) : (
                      <span className="text-sm font-medium text-gray-600">{index + 1}</span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      module.difficulty === 'beginner' ? 'bg-green-100 text-green-700' :
                      module.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {module.difficulty}
                    </span>
                  </div>
                </div>

                <h3 className={`font-semibold mb-1 ${
                  status === 'locked' ? 'text-gray-400' : 'text-gray-800'
                }`}>
                  {module.shortTitle}
                </h3>
                <p className={`text-sm mb-3 line-clamp-2 ${
                  status === 'locked' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {module.description}
                </p>

                {status !== 'locked' && (
                  <div className="space-y-2">
                    {/* Progress bar */}
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-gray-500">Progress</span>
                        <span className="text-gray-700">{Math.round(objectiveProgress)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full transition-all ${
                            status === 'completed' ? 'bg-green-500' : 'bg-purple-500'
                          }`}
                          style={{ width: `${objectiveProgress}%` }}
                        />
                      </div>
                    </div>

                    {/* Quiz score if completed */}
                    {moduleProgress?.quizScore !== undefined && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">Quiz Score</span>
                        <span className={`font-medium ${
                          (moduleProgress.quizScore / (moduleProgress.quizTotal || 1)) >= 0.8
                            ? 'text-green-600'
                            : 'text-yellow-600'
                        }`}>
                          {moduleProgress.quizScore}/{moduleProgress.quizTotal}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {status === 'locked' && (
                  <p className="text-xs text-gray-400">
                    Complete: {module.prerequisites.join(', ')}
                  </p>
                )}

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-500 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {module.duration}
                  </span>
                  {status !== 'locked' && (
                    <span className="text-xs text-purple-600 flex items-center">
                      {status === 'completed' ? 'Review' : status === 'in-progress' ? 'Continue' : 'Start'}
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
          Achievements
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className={`p-4 rounded-xl border-2 text-center ${
            completedModules >= 1 ? 'bg-yellow-50 border-yellow-200' : 'bg-gray-50 border-gray-200 opacity-50'
          }`}>
            <Award className={`w-8 h-8 mx-auto mb-2 ${
              completedModules >= 1 ? 'text-yellow-500' : 'text-gray-400'
            }`} />
            <p className="text-sm font-medium text-gray-800">First Steps</p>
            <p className="text-xs text-gray-500">Complete 1 module</p>
          </div>
          <div className={`p-4 rounded-xl border-2 text-center ${
            completedModules >= 4 ? 'bg-purple-50 border-purple-200' : 'bg-gray-50 border-gray-200 opacity-50'
          }`}>
            <Star className={`w-8 h-8 mx-auto mb-2 ${
              completedModules >= 4 ? 'text-purple-500' : 'text-gray-400'
            }`} />
            <p className="text-sm font-medium text-gray-800">Half Way</p>
            <p className="text-xs text-gray-500">Complete 4 modules</p>
          </div>
          <div className={`p-4 rounded-xl border-2 text-center ${
            averageQuizScore >= 80 ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200 opacity-50'
          }`}>
            <Target className={`w-8 h-8 mx-auto mb-2 ${
              averageQuizScore >= 80 ? 'text-green-500' : 'text-gray-400'
            }`} />
            <p className="text-sm font-medium text-gray-800">Sharp Shooter</p>
            <p className="text-xs text-gray-500">80%+ quiz average</p>
          </div>
          <div className={`p-4 rounded-xl border-2 text-center ${
            completedModules === totalModules ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200 opacity-50'
          }`}>
            <Trophy className={`w-8 h-8 mx-auto mb-2 ${
              completedModules === totalModules ? 'text-blue-500' : 'text-gray-400'
            }`} />
            <p className="text-sm font-medium text-gray-800">Master</p>
            <p className="text-xs text-gray-500">Complete all modules</p>
          </div>
        </div>
      </div>

      {/* Learning Path */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Recommended Learning Path</h2>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
          <div className="space-y-4">
            {COPILOT_CURRICULUM.slice(0, 4).map((module, index) => {
              const status = getModuleStatus(module);
              return (
                <div key={module.id} className="flex items-center space-x-4 relative">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${
                    status === 'completed'
                      ? 'bg-green-500'
                      : status === 'in-progress'
                        ? 'bg-purple-500'
                        : 'bg-white border-2 border-gray-300'
                  }`}>
                    {status === 'completed' ? (
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    ) : (
                      <span className={`text-sm font-medium ${
                        status === 'in-progress' ? 'text-white' : 'text-gray-500'
                      }`}>{index + 1}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${
                      status === 'completed' ? 'text-green-700' :
                      status === 'in-progress' ? 'text-purple-700' :
                      'text-gray-700'
                    }`}>{module.shortTitle}</p>
                    <p className="text-xs text-gray-500">{module.duration}</p>
                  </div>
                  {status === 'in-progress' && (
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                      In Progress
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressDashboard;
