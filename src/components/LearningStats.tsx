import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { TrendingUp, Calendar, Award, Brain } from 'lucide-react';

interface Session {
  id: string;
  session_start: string;
  duration: number;
  items_studied: number;
  items_mastered: number;
  accuracy_rate: number;
  session_type: string;
}

export function LearningStats({ userId }: { userId: string | undefined }) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [stats, setStats] = useState({
    totalSessions: 0,
    averageAccuracy: 0,
    totalItems: 0,
    totalMinutes: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      fetchStats();
    }
  }, [userId]);

  const fetchStats = async () => {
    if (!userId) return;

    setLoading(true);

    const { data: sessionsData } = await supabase
      .from('learning_sessions')
      .select('*')
      .eq('user_id', userId)
      .order('session_start', { ascending: false })
      .limit(10);

    if (sessionsData) {
      setSessions(sessionsData);

      const totalAccuracy = sessionsData.reduce((sum, s) => sum + (s.accuracy_rate || 0), 0);
      const totalItems = sessionsData.reduce((sum, s) => sum + (s.items_studied || 0), 0);
      const totalMinutes = sessionsData.reduce((sum, s) => sum + (s.duration || 0), 0);

      setStats({
        totalSessions: sessionsData.length,
        averageAccuracy: sessionsData.length > 0 ? totalAccuracy / sessionsData.length : 0,
        totalItems,
        totalMinutes,
      });
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          icon={<Calendar className="w-5 h-5" />}
          label="Total Sessions"
          value={stats.totalSessions}
          color="blue"
        />
        <StatsCard
          icon={<TrendingUp className="w-5 h-5" />}
          label="Avg Accuracy"
          value={`${Math.round(stats.averageAccuracy)}%`}
          color="green"
        />
        <StatsCard
          icon={<Brain className="w-5 h-5" />}
          label="Items Studied"
          value={stats.totalItems}
          color="purple"
        />
        <StatsCard
          icon={<Award className="w-5 h-5" />}
          label="Study Time"
          value={`${stats.totalMinutes}m`}
          color="orange"
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Learning Sessions</h3>
        {sessions.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Brain className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No learning sessions yet. Start your first review!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sessions.map((session) => (
              <div
                key={session.id}
                className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200">
                      {session.session_type}
                    </span>
                    <span className="text-sm text-gray-600">
                      {new Date(session.session_start).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-gray-600">
                      <strong className="text-gray-900">{session.items_studied}</strong> items
                    </span>
                    <span className="text-gray-600">
                      <strong className="text-gray-900">{session.duration}</strong>m
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-400 to-green-500 h-2 rounded-full transition-all"
                      style={{ width: `${session.accuracy_rate}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {Math.round(session.accuracy_rate)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatsCard({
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
    green: 'bg-green-50 text-green-600 border-green-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    orange: 'bg-orange-50 text-orange-600 border-orange-100',
  };

  return (
    <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-600 mb-1">{label}</p>
          <p className="text-xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-2 rounded-lg border ${colorClasses[color as keyof typeof colorClasses]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
