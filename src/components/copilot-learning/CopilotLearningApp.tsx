import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  MessageSquare,
  LayoutDashboard,
  ChevronLeft,
  Play,
  Menu,
  X,
  User,
  Shield
} from 'lucide-react';
import { COPILOT_CURRICULUM, LessonModule, RealWorldExample } from '../../data/copilotCurriculum';
import AITutor from './AITutor';
import LessonViewer from './LessonViewer';
import BankingSimulator from './BankingSimulator';
import QuizSystem from './QuizSystem';
import ProgressDashboard from './ProgressDashboard';

type View = 'dashboard' | 'lesson' | 'quiz' | 'simulator' | 'tutor';

interface ModuleProgress {
  moduleId: string;
  completed: boolean;
  quizScore?: number;
  quizTotal?: number;
  completedObjectives: string[];
  timeSpent: number;
  lastAccessed?: Date;
}

interface UserProfile {
  name: string;
  email: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  department: string;
}

const CopilotLearningApp: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedModule, setSelectedModule] = useState<LessonModule | null>(null);
  const [selectedExample, setSelectedExample] = useState<RealWorldExample | null>(null);
  const [showTutor, setShowTutor] = useState(false);
  const [tutorExpanded, setTutorExpanded] = useState(false);
  const [sidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [progress, setProgress] = useState<ModuleProgress[]>(() => {
    const saved = localStorage.getItem('copilot-learning-progress');
    if (saved) {
      return JSON.parse(saved);
    }
    return COPILOT_CURRICULUM.map(m => ({
      moduleId: m.id,
      completed: false,
      completedObjectives: [],
      timeSpent: 0
    }));
  });

  const [userProfile] = useState<UserProfile>({
    name: 'Banking Professional',
    email: 'user@bank.com',
    level: 'intermediate',
    department: 'Operations'
  });

  // Persist progress
  useEffect(() => {
    localStorage.setItem('copilot-learning-progress', JSON.stringify(progress));
  }, [progress]);

  const handleModuleSelect = (module: LessonModule) => {
    setSelectedModule(module);
    setCurrentView('lesson');
    updateModuleAccess(module.id);
  };

  const updateModuleAccess = (moduleId: string) => {
    setProgress(prev => prev.map(p =>
      p.moduleId === moduleId
        ? { ...p, lastAccessed: new Date() }
        : p
    ));
  };

  const handleObjectiveComplete = (objectiveId: string) => {
    if (!selectedModule) return;
    setProgress(prev => prev.map(p =>
      p.moduleId === selectedModule.id
        ? {
            ...p,
            completedObjectives: [...new Set([...p.completedObjectives, objectiveId])],
            timeSpent: p.timeSpent + 2 // Add 2 minutes per objective
          }
        : p
    ));
  };

  const handleModuleComplete = (moduleId: string) => {
    setProgress(prev => prev.map(p =>
      p.moduleId === moduleId
        ? { ...p, completed: true }
        : p
    ));
  };

  const handleQuizComplete = (score: number, total: number) => {
    if (!selectedModule) return;
    setProgress(prev => prev.map(p =>
      p.moduleId === selectedModule.id
        ? {
            ...p,
            quizScore: score,
            quizTotal: total,
            completed: score / total >= 0.6,
            timeSpent: p.timeSpent + 5
          }
        : p
    ));
  };

  const handleStartQuiz = () => {
    setCurrentView('quiz');
  };

  const handleOpenExample = (example: RealWorldExample) => {
    setSelectedExample(example);
    setCurrentView('simulator');
  };

  const handleContinueLearning = () => {
    // Find next incomplete module
    const completedIds = progress.filter(p => p.completed).map(p => p.moduleId);
    const nextModule = COPILOT_CURRICULUM.find(m => !completedIds.includes(m.id));
    if (nextModule) {
      handleModuleSelect(nextModule);
    }
  };

  const getCurrentModuleProgress = () => {
    if (!selectedModule) return null;
    return progress.find(p => p.moduleId === selectedModule.id);
  };

  const renderMainContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <ProgressDashboard
            progress={progress}
            onModuleSelect={handleModuleSelect}
            onContinueLearning={handleContinueLearning}
          />
        );

      case 'lesson':
        if (!selectedModule) return null;
        const moduleProgress = getCurrentModuleProgress();
        return (
          <LessonViewer
            module={selectedModule}
            onComplete={handleModuleComplete}
            onStartQuiz={handleStartQuiz}
            onOpenExample={handleOpenExample}
            completedObjectives={moduleProgress?.completedObjectives || []}
            onObjectiveComplete={handleObjectiveComplete}
          />
        );

      case 'quiz':
        if (!selectedModule) return null;
        return (
          <QuizSystem
            module={selectedModule}
            onComplete={handleQuizComplete}
            onRetry={() => {}}
            onBackToLesson={() => setCurrentView('lesson')}
          />
        );

      case 'simulator':
        return (
          <BankingSimulator
            selectedExample={selectedExample}
            onClose={() => {
              setSelectedExample(null);
              setCurrentView('lesson');
            }}
          />
        );

      case 'tutor':
        return (
          <div className="max-w-3xl mx-auto h-[calc(100vh-200px)]">
            <AITutor
              currentModule={selectedModule}
              isExpanded={false}
            />
          </div>
        );

      default:
        return null;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'lesson', label: 'Lessons', icon: BookOpen },
    { id: 'simulator', label: 'Simulator', icon: Play },
    { id: 'tutor', label: 'AI Tutor', icon: MessageSquare }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="font-bold text-gray-800">Copilot Banking Academy</h1>
                <p className="text-xs text-gray-500">Learn Microsoft Copilot for Regulated Banking</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* AI Tutor toggle */}
            <button
              onClick={() => setShowTutor(!showTutor)}
              className={`p-2 rounded-lg transition-colors ${
                showTutor
                  ? 'bg-purple-100 text-purple-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              title="Toggle AI Tutor"
            >
              <MessageSquare className="w-5 h-5" />
            </button>

            {/* User menu */}
            <div className="flex items-center space-x-2 pl-3 border-l border-gray-200">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-purple-600" />
              </div>
              <span className="hidden sm:block text-sm text-gray-700">{userProfile.name}</span>
            </div>
          </div>
        </div>

        {/* Breadcrumb */}
        {currentView !== 'dashboard' && (
          <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex items-center space-x-2 text-sm">
            <button
              onClick={() => setCurrentView('dashboard')}
              className="text-purple-600 hover:underline"
            >
              Dashboard
            </button>
            {selectedModule && (
              <>
                <ChevronLeft className="w-4 h-4 text-gray-400 rotate-180" />
                <span className="text-gray-600">{selectedModule.shortTitle}</span>
              </>
            )}
            {currentView === 'quiz' && (
              <>
                <ChevronLeft className="w-4 h-4 text-gray-400 rotate-180" />
                <span className="text-gray-600">Quiz</span>
              </>
            )}
          </div>
        )}
      </header>

      <div className="flex">
        {/* Sidebar - Desktop */}
        <aside className={`hidden md:block ${sidebarOpen ? 'w-64' : 'w-16'} bg-white border-r border-gray-200 min-h-[calc(100vh-65px)] transition-all duration-300`}>
          <nav className="p-4 space-y-2">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = currentView === item.id ||
                (item.id === 'lesson' && currentView === 'quiz');

              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id as View)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-purple-100 text-purple-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                </button>
              );
            })}
          </nav>

          {sidebarOpen && (
            <div className="p-4 border-t border-gray-100">
              <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">Quick Access</h3>
              <div className="space-y-1">
                {COPILOT_CURRICULUM.slice(0, 4).map(module => {
                  const moduleProgress = progress.find(p => p.moduleId === module.id);
                  return (
                    <button
                      key={module.id}
                      onClick={() => handleModuleSelect(module)}
                      className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg flex items-center justify-between group"
                    >
                      <span className="truncate">{module.shortTitle}</span>
                      {moduleProgress?.completed && (
                        <span className="w-2 h-2 bg-green-500 rounded-full" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </aside>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setMobileMenuOpen(false)}>
            <div className="w-64 bg-white h-full" onClick={e => e.stopPropagation()}>
              <div className="p-4 border-b border-gray-200">
                <h2 className="font-bold text-gray-800">Menu</h2>
              </div>
              <nav className="p-4 space-y-2">
                {navItems.map(item => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentView(item.id as View);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                        currentView === item.id
                          ? 'bg-purple-100 text-purple-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className={`flex-1 p-6 ${showTutor ? 'mr-80' : ''} transition-all duration-300`}>
          {renderMainContent()}
        </main>

        {/* AI Tutor Sidebar */}
        {showTutor && (
          <aside className="fixed right-0 top-[65px] w-80 h-[calc(100vh-65px)] bg-white border-l border-gray-200 shadow-lg z-30">
            <AITutor
              currentModule={selectedModule}
              isExpanded={tutorExpanded}
              onToggleExpand={() => setTutorExpanded(!tutorExpanded)}
              onClose={() => setShowTutor(false)}
            />
          </aside>
        )}
      </div>

      {/* Floating Tutor Button (mobile) */}
      {!showTutor && (
        <button
          onClick={() => setShowTutor(true)}
          className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full shadow-lg flex items-center justify-center text-white z-40"
        >
          <MessageSquare className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default CopilotLearningApp;
