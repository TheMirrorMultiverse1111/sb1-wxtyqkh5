import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { User, Globe2, Languages, Save } from 'lucide-react';

interface Profile {
  full_name: string;
  region: string;
  proficiency_level: string;
}

export function ProfileSettings({
  userId,
  profile,
  onUpdate,
}: {
  userId: string | undefined;
  profile: Profile | null;
  onUpdate: () => void;
}) {
  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [region, setRegion] = useState(profile?.region || 'NA');
  const [proficiencyLevel, setProficiencyLevel] = useState(profile?.proficiency_level || 'beginner');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;

    setSaving(true);
    setMessage('');

    const { error } = await supabase
      .from('user_profiles')
      .update({
        full_name: fullName,
        region,
        proficiency_level: proficiencyLevel,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', userId);

    if (error) {
      setMessage('Error saving profile');
    } else {
      setMessage('Profile updated successfully!');
      onUpdate();
    }

    setSaving(false);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="max-w-2xl">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Profile Settings</h3>

      {message && (
        <div
          className={`mb-4 px-4 py-3 rounded-lg ${
            message.includes('Error')
              ? 'bg-red-50 text-red-700 border border-red-200'
              : 'bg-green-50 text-green-700 border border-green-200'
          }`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <User className="w-4 h-4 inline mr-2" />
            Full Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Jean Dupont"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Globe2 className="w-4 h-4 inline mr-2" />
            Region
          </label>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value="NA">North America</option>
            <option value="LATAM">Latin America</option>
            <option value="APAC">Asia Pacific</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Languages className="w-4 h-4 inline mr-2" />
            Proficiency Level
          </label>
          <select
            value={proficiencyLevel}
            onChange={(e) => setProficiencyLevel(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value="beginner">Beginner</option>
            <option value="elementary">Elementary</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
            <option value="fluent">Fluent</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          {saving ? (
            'Saving...'
          ) : (
            <>
              <Save className="w-4 h-4 inline mr-2" />
              Save Changes
            </>
          )}
        </button>
      </form>

      <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="font-semibold text-gray-900 mb-2">About Adaptive Learning</h4>
        <p className="text-sm text-gray-700 leading-relaxed">
          Our AI-powered platform tracks your learning patterns and adapts to your individual needs.
          The spaced repetition algorithm ensures optimal memory retention by scheduling reviews at
          scientifically-proven intervals. Your proficiency level and performance metrics continuously
          inform personalized recommendations.
        </p>
      </div>
    </div>
  );
}
