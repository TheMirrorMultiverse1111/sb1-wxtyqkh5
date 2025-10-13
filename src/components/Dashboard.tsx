import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Brain, TrendingUp, Target, Clock, Award, Flame } from 'lucide-react';
import { VocabularyReview } from './VocabularyReview';
import { LearningStats } from './LearningStats';
import { ProfileSettings } from './ProfileSettings';

interface UserProfile {
  full_name: string;
  region: string;
  proficiency_level: string;
}

interface LearningPattern {
  current_streak: number;
  longest_streak: number;
  retention_rate: number;
  total_study_time: number;
}

export function Dashboard() {
  const { user, signOut } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [learningPattern, setLearningPattern] = useState<LearningPattern | null>(null);
  const [activeView, setActiveView] = useState<'review' | 'stats' | 'settings'>('review');
  const [dueCount, setDueCount] = useState(0);

  useEffect(() => {
    if (user) {
      fetchUserData();
      fetchDueCount();
    }
  }, [user]);

  const fetchUserData = async () => {
    if (!user) return;

    const { data: profileData } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    if (profileData) {
      setProfile(profileData);
    }

    const { data: patternData } = await supabase
      .from('learning_patterns')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    if (patternData) {
      setLearningPattern(patternData);
    }
  };

  const fetchDueCount = async () => {
    if (!user) return;

    const { count } = await supabase
      .from('user_vocabulary_progress')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .lte('next_review_date', new Date().toISOString());

    setDueCount(count || 0);
  };

  const getLevelColor = (level: string) => {
    const colors = {
      beginner: 'bg-green-100 text-green-700 border-green-200',
      elementary: 'bg-blue-100 text-blue-700 border-blue-200',
      intermediate: 'bg-orange-100 text-orange-700 border-orange-200',
      advanced: 'bg-red-100 text-red-700 border-red-200',
      fluent: 'bg-purple-100 text-purple-700 border-purple-200',
    };
    return colors[level as keyof typeof colors] || colors.beginner;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2 rounded-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Parlez Français</h1>
                <p className="text-xs text-gray-500">Adaptive Learning Platform</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {profile && (
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">{profile.full_name}</p>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${getLevelColor(
                      profile.proficiency_level
                    )}`}
                  >
                    {profile.proficiency_level}
                  </span>
                </div>
              )}
              <button
                onClick={() => signOut()}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors font-medium"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<Target className="w-5 h-5" />}
            label="Due Today"
            value={dueCount}
            color="blue"
          />
          <StatCard
            icon={<Flame className="w-5 h-5" />}
            label="Current Streak"
            value={`${learningPattern?.current_streak || 0} days`}
            color="orange"
          />
          <StatCard
            icon={<Award className="w-5 h-5" />}
            label="Retention Rate"
            value={`${Math.round(learningPattern?.retention_rate || 0)}%`}
            color="green"
          />
          <StatCard
            icon={<Clock className="w-5 h-5" />}
            label="Study Time"
            value={`${learningPattern?.total_study_time || 0}m`}
            color="purple"
          />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveView('review')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeView === 'review'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <TrendingUp className="w-4 h-4 inline mr-2" />
                Vocabulary Review
              </button>
              <button
                onClick={() => setActiveView('stats')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeView === 'stats'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Brain className="w-4 h-4 inline mr-2" />
                Learning Analytics
              </button>
              <button
                onClick={() => setActiveView('settings')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeView === 'settings'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Profile Settings
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeView === 'review' && <VocabularyReview userId={user?.id} />}
            {activeView === 'stats' && <LearningStats userId={user?.id} />}
            {activeView === 'settings' && (
              <ProfileSettings
                userId={user?.id}
                profile={profile}
                onUpdate={fetchUserData}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
}) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    orange: 'bg-orange-50 text-orange-600 border-orange-100',
    green: 'bg-green-50 text-green-600 border-green-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-3 rounded-lg border ${colorClasses[color as keyof typeof colorClasses]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
