import React, { useState } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Clock,
  Target,
  CheckCircle2,
  Circle,
  AlertTriangle,
  Lightbulb,
  Code,
  FileText,
  BookOpen,
  Play,
  Sparkles,
  Award
} from 'lucide-react';
import { LessonModule, LessonContent, RealWorldExample } from '../../data/copilotCurriculum';

interface LessonViewerProps {
  module: LessonModule;
  onComplete: (moduleId: string) => void;
  onStartQuiz: () => void;
  onOpenExample: (example: RealWorldExample) => void;
  completedObjectives: string[];
  onObjectiveComplete: (objectiveId: string) => void;
}

const LessonViewer: React.FC<LessonViewerProps> = ({
  module,
  onComplete: _onComplete,
  onStartQuiz,
  onOpenExample,
  completedObjectives,
  onObjectiveComplete
}) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [expandedContent, setExpandedContent] = useState<string[]>([]);

  const allSections: { type: string; title: string; id?: string }[] = [
    { type: 'intro', title: 'Introduction' },
    ...module.content.map((c, i) => ({ type: 'content', title: c.title || `Section ${i + 1}`, id: c.id })),
    { type: 'examples', title: 'Real-World Examples' },
    { type: 'objectives', title: 'Learning Objectives' }
  ];

  const toggleContentExpand = (id: string) => {
    setExpandedContent(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const renderContentBlock = (content: LessonContent) => {
    const getIcon = () => {
      switch (content.type) {
        case 'concept': return <Sparkles className="w-5 h-5 text-purple-500" />;
        case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
        case 'tip': return <Lightbulb className="w-5 h-5 text-green-500" />;
        case 'code': return <Code className="w-5 h-5 text-blue-500" />;
        case 'diagram': return <FileText className="w-5 h-5 text-indigo-500" />;
        default: return <BookOpen className="w-5 h-5 text-gray-500" />;
      }
    };

    const getBackgroundColor = () => {
      switch (content.type) {
        case 'concept': return 'bg-purple-50 border-purple-200';
        case 'warning': return 'bg-amber-50 border-amber-200';
        case 'tip': return 'bg-green-50 border-green-200';
        case 'code': return 'bg-gray-900 border-gray-700';
        case 'diagram': return 'bg-indigo-50 border-indigo-200';
        case 'comparison': return 'bg-blue-50 border-blue-200';
        default: return 'bg-white border-gray-200';
      }
    };

    const isExpanded = expandedContent.includes(content.id);

    return (
      <div
        key={content.id}
        className={`rounded-xl border-2 ${getBackgroundColor()} overflow-hidden transition-all duration-300 mb-4`}
      >
        <button
          onClick={() => toggleContentExpand(content.id)}
          className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/50 transition-colors"
        >
          <div className="flex items-center space-x-3">
            {getIcon()}
            <span className={`font-medium ${content.type === 'code' ? 'text-white' : 'text-gray-800'}`}>
              {content.title || content.type.charAt(0).toUpperCase() + content.type.slice(1)}
            </span>
            {content.level && (
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                content.level === 'beginner' ? 'bg-green-100 text-green-700' :
                content.level === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {content.level}
              </span>
            )}
          </div>
          <ChevronRight className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-90' : ''} ${
            content.type === 'code' ? 'text-white' : 'text-gray-500'
          }`} />
        </button>

        {isExpanded && (
          <div className={`px-4 pb-4 ${content.type === 'code' ? 'text-gray-100' : 'text-gray-700'}`}>
            {content.type === 'comparison' ? (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <tbody>
                    {content.content.split('\n').filter(row => row.trim()).map((row, i) => {
                      const cells = row.split('|').filter(cell => cell.trim());
                      const isHeader = i === 0;
                      const isDivider = row.includes('---');
                      if (isDivider) return null;
                      return (
                        <tr key={i} className={isHeader ? 'bg-blue-100' : i % 2 === 0 ? 'bg-white' : 'bg-blue-50/50'}>
                          {cells.map((cell, j) => (
                            <td key={j} className={`px-3 py-2 border border-blue-200 ${isHeader ? 'font-semibold' : ''}`}>
                              {cell.trim().replace(/\*\*/g, '')}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : content.type === 'code' || content.type === 'diagram' ? (
              <pre className={`text-sm overflow-x-auto p-4 rounded-lg ${
                content.type === 'code' ? 'bg-gray-800' : 'bg-white/80 text-gray-800'
              }`}>
                {content.content}
              </pre>
            ) : (
              <div className="prose prose-sm max-w-none">
                {content.content.split('\n').map((paragraph, i) => (
                  <p key={i} className="mb-2 last:mb-0">
                    {paragraph.split(/(\*\*.*?\*\*)/g).map((part, j) => {
                      if (part.startsWith('**') && part.endsWith('**')) {
                        return <strong key={j} className="text-gray-900">{part.slice(2, -2)}</strong>;
                      }
                      return part;
                    })}
                  </p>
                ))}
              </div>
            )}

            {content.highlights && content.highlights.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {content.highlights.map((highlight, i) => (
                  <span key={i} className="text-xs bg-white/80 text-gray-700 px-2 py-1 rounded-full border">
                    {highlight}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderIntroSection = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">{module.title}</h2>
        <p className="text-purple-100 mb-4">{module.description}</p>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>{module.duration}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Target className="w-4 h-4" />
            <span>{module.learningObjectives.length} objectives</span>
          </div>
          <div className={`px-3 py-1 rounded-full ${
            module.difficulty === 'beginner' ? 'bg-green-500/30' :
            module.difficulty === 'intermediate' ? 'bg-yellow-500/30' :
            'bg-red-500/30'
          }`}>
            {module.difficulty.charAt(0).toUpperCase() + module.difficulty.slice(1)}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
          <Target className="w-5 h-5 mr-2 text-purple-500" />
          What You'll Learn
        </h3>
        <ul className="space-y-2">
          {module.learningObjectives.map(obj => (
            <li key={obj.id} className="flex items-start space-x-2 text-sm text-gray-600">
              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              <span>{obj.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {module.prerequisites.length > 0 && (
        <div className="bg-amber-50 rounded-xl border border-amber-200 p-5">
          <h3 className="font-semibold text-amber-800 mb-2 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Prerequisites
          </h3>
          <p className="text-sm text-amber-700">
            Complete these modules first: {module.prerequisites.join(', ')}
          </p>
        </div>
      )}
    </div>
  );

  const renderExamplesSection = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Real-World Banking Examples</h3>
      {module.realWorldExamples.map(example => (
        <div
          key={example.id}
          className="bg-white rounded-xl border border-gray-200 p-5 hover:border-purple-300 hover:shadow-md transition-all cursor-pointer"
          onClick={() => onOpenExample(example)}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className="font-medium text-gray-800 mb-2">{example.title}</h4>
              <p className="text-sm text-gray-600 line-clamp-2">{example.scenario}</p>
            </div>
            <Play className="w-8 h-8 text-purple-500 bg-purple-50 rounded-full p-1.5 ml-4" />
          </div>
          <div className="mt-3 flex items-center text-xs text-purple-600">
            <Sparkles className="w-3 h-3 mr-1" />
            Click to explore this scenario
          </div>
        </div>
      ))}
    </div>
  );

  const renderObjectivesSection = () => {
    const completedCount = module.learningObjectives.filter(obj =>
      completedObjectives.includes(obj.id)
    ).length;
    const totalCount = module.learningObjectives.length;
    const progress = (completedCount / totalCount) * 100;

    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Your Progress</h3>
            <span className="text-sm font-medium text-purple-600">{completedCount}/{totalCount}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div
              className="bg-gradient-to-r from-purple-500 to-indigo-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <ul className="space-y-3">
            {module.learningObjectives.map(obj => {
              const isCompleted = completedObjectives.includes(obj.id);
              return (
                <li
                  key={obj.id}
                  onClick={() => !isCompleted && onObjectiveComplete(obj.id)}
                  className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all ${
                    isCompleted
                      ? 'bg-green-50 border border-green-200'
                      : 'bg-gray-50 border border-gray-200 hover:border-purple-300'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-400" />
                  )}
                  <span className={`text-sm ${isCompleted ? 'text-green-700' : 'text-gray-600'}`}>
                    {obj.text}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {completedCount === totalCount && (
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-6 text-white text-center">
            <Award className="w-12 h-12 mx-auto mb-3" />
            <h3 className="text-xl font-bold mb-2">Module Complete!</h3>
            <p className="text-green-100 mb-4">You've achieved all learning objectives.</p>
            <button
              onClick={onStartQuiz}
              className="bg-white text-green-600 px-6 py-2 rounded-full font-medium hover:bg-green-50 transition-colors"
            >
              Take the Quiz
            </button>
          </div>
        )}

        {completedCount < totalCount && (
          <button
            onClick={onStartQuiz}
            className="w-full bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>Test Your Knowledge</span>
          </button>
        )}
      </div>
    );
  };

  const renderCurrentSection = () => {
    const section = allSections[currentSection];

    if (section.type === 'intro') {
      return renderIntroSection();
    }

    if (section.type === 'examples') {
      return renderExamplesSection();
    }

    if (section.type === 'objectives') {
      return renderObjectivesSection();
    }

    // Content section
    const contentItem = module.content.find(c => c.id === section.id);
    if (contentItem) {
      return (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">{contentItem.title}</h3>
          {renderContentBlock(contentItem)}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Section navigation */}
      <div className="mb-6 bg-white rounded-xl border border-gray-200 p-2 overflow-x-auto">
        <div className="flex space-x-1 min-w-max">
          {allSections.map((section, index) => (
            <button
              key={index}
              onClick={() => setCurrentSection(index)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                currentSection === index
                  ? 'bg-purple-100 text-purple-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {section.title}
            </button>
          ))}
        </div>
      </div>

      {/* Content area */}
      <div className="mb-6">
        {renderCurrentSection()}
      </div>

      {/* Navigation buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
          disabled={currentSection === 0}
          className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Previous</span>
        </button>

        <div className="flex space-x-1">
          {allSections.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSection(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                currentSection === index ? 'bg-purple-600' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => setCurrentSection(Math.min(allSections.length - 1, currentSection + 1))}
          disabled={currentSection === allSections.length - 1}
          className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <span>Next</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default LessonViewer;
