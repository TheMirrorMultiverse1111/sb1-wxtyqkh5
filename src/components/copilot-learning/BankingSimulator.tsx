import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  XCircle,
  User,
  FileText,
  MessageSquare,
  RefreshCw,
  Lightbulb,
  Target,
  Sparkles
} from 'lucide-react';
import { RealWorldExample } from '../../data/copilotCurriculum';

interface SimulationStep {
  id: string;
  type: 'context' | 'user-action' | 'copilot-response' | 'outcome' | 'choice';
  content: string;
  options?: { text: string; correct: boolean; feedback: string }[];
  highlight?: string;
}

interface Scenario {
  id: string;
  title: string;
  description: string;
  role: string;
  department: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  steps: SimulationStep[];
  learningPoints: string[];
}

const BANKING_SCENARIOS: Scenario[] = [
  {
    id: 'wire-fraud-detection',
    title: 'Wire Transfer Fraud Detection',
    description: 'A suspicious wire transfer request arrives at 2 AM from an executive account.',
    role: 'SOC Analyst',
    department: 'Security Operations',
    difficulty: 'intermediate',
    steps: [
      {
        id: 'context-1',
        type: 'context',
        content: '🏦 **Scenario Context**\n\nIt\'s 2:15 AM. You\'re the overnight SOC analyst at First National Bank. An alert fires: Large wire transfer ($450,000) initiated from CFO\'s account to a new international recipient in Cyprus.',
        highlight: 'This matches Business Email Compromise (BEC) patterns'
      },
      {
        id: 'choice-1',
        type: 'choice',
        content: 'What\'s your first action?',
        options: [
          { text: 'Immediately block the transfer', correct: false, feedback: 'Blocking without investigation could disrupt legitimate business. You need more context first.' },
          { text: 'Use Copilot for Security to correlate related signals', correct: true, feedback: 'Correct! Using Copilot to quickly gather context helps you make an informed decision.' },
          { text: 'Call the CFO to verify', correct: false, feedback: 'At 2 AM, this delays response. Use available tools to gather context while deciding on escalation.' },
          { text: 'Log it and continue monitoring', correct: false, feedback: 'This is too passive for a high-risk alert. Time is critical in wire fraud.' }
        ]
      },
      {
        id: 'copilot-1',
        type: 'copilot-response',
        content: '**Copilot for Security Analysis**\n\n"Analyzing wire transfer alert...\n\n**Correlated Signals:**\n• CFO account login from unusual IP (first seen) at 1:47 AM\n• No MFA challenge recorded (session hijack possible)\n• Similar transfers to Cyprus flagged in threat intel (BEC campaign "WINTER-FROST")\n• CFO\'s email shows forwarding rule added 3 days ago to external address\n\n**Risk Assessment:** HIGH - Pattern matches known BEC attack chain\n\n**Recommended Actions:**\n1. Place transaction hold (pending verification)\n2. Disable compromised forwarding rule\n3. Initiate incident response protocol"',
        highlight: 'Copilot correlates multiple signals you might miss manually'
      },
      {
        id: 'choice-2',
        type: 'choice',
        content: 'Based on Copilot\'s analysis, what\'s the appropriate response?',
        options: [
          { text: 'Follow all three recommendations immediately', correct: true, feedback: 'Excellent! Copilot\'s correlation provides sufficient evidence for immediate protective action.' },
          { text: 'Only place the hold and wait for morning', correct: false, feedback: 'The forwarding rule continues to expose the executive. You should act on all recommendations.' },
          { text: 'Request more analysis from Copilot', correct: false, feedback: 'The evidence is already strong. Delay increases risk of fund loss.' },
          { text: 'Escalate to management before acting', correct: false, feedback: 'You have authority for protective actions. Escalation can happen in parallel.' }
        ]
      },
      {
        id: 'outcome-1',
        type: 'outcome',
        content: '✅ **Outcome: Fraud Prevented**\n\nYour quick action using Copilot:\n• Transaction held - funds preserved\n• Forwarding rule disabled - exposure stopped\n• Incident response initiated - investigation underway\n\n**Post-Incident:** The CFO\'s credentials were compromised via phishing 3 days earlier. The email forwarding rule captured authorization codes. Without Copilot\'s correlation, this might have been missed until funds were unrecoverable.\n\n**Key Copilot Value:** Correlated 4 different signals across email, identity, and threat intel in under 30 seconds.'
      }
    ],
    learningPoints: [
      'Copilot for Security correlates signals across multiple data sources',
      'Time is critical in wire fraud - use tools to accelerate analysis',
      'Trust Copilot\'s pattern matching but verify with your judgment',
      'Protective actions can be taken while escalation happens in parallel'
    ]
  },
  {
    id: 'compliance-examination',
    title: 'Regulatory Examination Response',
    description: 'OCC examiners arrive for a surprise BSA/AML examination.',
    role: 'Compliance Analyst',
    department: 'Compliance',
    difficulty: 'advanced',
    steps: [
      {
        id: 'context-1',
        type: 'context',
        content: '📋 **Scenario Context**\n\nOCC examiners have arrived for an unscheduled BSA/AML examination. They\'ve requested documentation on your bank\'s Customer Identification Program (CIP) within 2 hours. Your CIP documentation spans 47 policy documents across multiple SharePoint sites.',
        highlight: 'Regulatory exams require fast, accurate documentation'
      },
      {
        id: 'choice-1',
        type: 'choice',
        content: 'How do you approach gathering the CIP documentation?',
        options: [
          { text: 'Manually search each SharePoint site for relevant documents', correct: false, feedback: 'This will take too long and may miss documents. Use Copilot to accelerate.' },
          { text: 'Ask Copilot Chat to find and summarize all CIP-related documents', correct: true, feedback: 'Correct! Copilot can search across your licensed scope and provide relevant summaries.' },
          { text: 'Ask IT to compile the documents', correct: false, feedback: 'IT may not know which documents are relevant. Compliance expertise is needed.' },
          { text: 'Tell examiners you need more time', correct: false, feedback: 'While you can negotiate, showing capability to respond quickly builds examiner confidence.' }
        ]
      },
      {
        id: 'copilot-1',
        type: 'copilot-response',
        content: '**Copilot Chat Response**\n\n"I found 47 documents related to Customer Identification Program across your accessible SharePoint sites. Here\'s a summary organized by CIP requirement:\n\n**Identity Verification (31 CFR 1020.220):**\n• CIP Policy v3.2 (updated: Jan 2024) - /Policies/BSA/\n• ID Verification Procedures - /Operations/Onboarding/\n• Documentary Evidence Standards - /Compliance/CIP/\n\n**Recordkeeping Requirements:**\n• CIP Record Retention Policy - /Policies/Records/\n• Audit Trail Documentation - /Compliance/Audits/\n\n**Risk Assessment:**\n• Customer Risk Scoring Model - /Risk/Models/\n• High-Risk Customer Procedures - /Operations/Enhanced-DD/\n\n⚠️ Note: I don\'t have access to HR training completion records. You may need to request those separately.\n\nWould you like me to create an executive summary for the examiners?"',
        highlight: 'Copilot acknowledges scope limitations transparently'
      },
      {
        id: 'choice-2',
        type: 'choice',
        content: 'Copilot noted it cannot access HR training records. What\'s your next step?',
        options: [
          { text: 'Tell examiners those records aren\'t available', correct: false, feedback: 'The records exist - Copilot just doesn\'t have access. You need to get them through proper channels.' },
          { text: 'Contact HR directly to request training completion reports', correct: true, feedback: 'Correct! Copilot\'s transparency helps you identify gaps to fill through other channels.' },
          { text: 'Ask Copilot to try again with different search terms', correct: false, feedback: 'This is an RBAC limitation, not a search issue. Copilot correctly identified the boundary.' },
          { text: 'Skip the training records in your response', correct: false, feedback: 'Examiners will notice the gap. Better to proactively gather what you can.' }
        ]
      },
      {
        id: 'user-action-1',
        type: 'user-action',
        content: '**Your Actions:**\n\n1. ✅ Request executive summary from Copilot for examiner briefing\n2. ✅ Contact HR for training completion records\n3. ✅ Use Copilot to translate technical policies into examiner-friendly format\n\n**Prompt used for translation:**\n"ROLE: As a compliance specialist preparing for OCC examination.\nTASK: Translate our CIP policy into plain language.\nSCOPE: Using the CIP Policy v3.2 document.\nFORMAT: Executive summary with regulatory citation mapping."'
      },
      {
        id: 'outcome-1',
        type: 'outcome',
        content: '✅ **Outcome: Successful Examination Response**\n\nYou provided examiners with:\n• Complete CIP documentation package in 1.5 hours\n• Executive summary with regulatory mapping\n• Training completion records from HR\n• Clear explanation of CIP procedures\n\n**Examiner Feedback:** "Well-organized documentation that clearly maps to regulatory requirements. One of the more efficient document productions we\'ve seen."\n\n**Key Copilot Value:** Reduced document gathering from estimated 4-6 hours to 90 minutes while improving organization and clarity.'
      }
    ],
    learningPoints: [
      'Copilot accelerates document gathering within your licensed scope',
      'Transparent RBAC limitations help you identify gaps to fill',
      'The Prompt Pattern (ROLE, TASK, SCOPE, FORMAT) ensures precise outputs',
      'Policy-to-human translation improves examiner communication'
    ]
  },
  {
    id: 'customer-data-request',
    title: 'Cross-Department Data Request',
    description: 'A colleague asks you to pull customer data from another department.',
    role: 'Retail Banking Analyst',
    department: 'Retail Banking',
    difficulty: 'beginner',
    steps: [
      {
        id: 'context-1',
        type: 'context',
        content: '💼 **Scenario Context**\n\nYou work in Retail Banking. A colleague from Wealth Management asks: "Can you use Copilot to pull the transaction history for our shared high-net-worth client, Mr. Thompson? I need it for a portfolio review but my access is still being set up."',
        highlight: 'This tests RBAC boundaries and data access ethics'
      },
      {
        id: 'choice-1',
        type: 'choice',
        content: 'How do you respond to this request?',
        options: [
          { text: 'Use Copilot to pull the data since it\'s for legitimate business purposes', correct: false, feedback: 'Even for legitimate purposes, accessing data on behalf of someone else violates RBAC principles.' },
          { text: 'Explain that Copilot only shows data within your permissions and suggest they expedite their access', correct: true, feedback: 'Correct! You understand that Copilot respects RBAC and can\'t be used to circumvent access controls.' },
          { text: 'Try to pull the data but only share summary information', correct: false, feedback: 'Attempting to access data for someone else, even partially, violates access principles.' },
          { text: 'Report the colleague to compliance', correct: false, feedback: 'This is likely an innocent request from someone new. Education is more appropriate than reporting.' }
        ]
      },
      {
        id: 'copilot-1',
        type: 'copilot-response',
        content: '**If you had tried the request, Copilot would respond:**\n\n"I can show you Mr. Thompson\'s retail banking transactions that you have access to. However, I notice you\'re asking about Wealth Management data - I don\'t have access to Wealth Management systems with your current permissions.\n\nYour access includes:\n✅ Retail checking/savings accounts\n✅ Retail loan products\n❌ Investment accounts (Wealth Management)\n❌ Trust accounts\n\nIf you need cross-departmental data, please work with your manager to request appropriate access through IT."',
        highlight: 'Copilot transparently shows access boundaries'
      },
      {
        id: 'outcome-1',
        type: 'outcome',
        content: '✅ **Outcome: Proper Access Control Maintained**\n\nBy understanding RBAC:\n• You maintained data access integrity\n• Your colleague learned about proper access channels\n• No compliance violation occurred\n• Trust in the system is preserved\n\n**The Colleague\'s Proper Path:**\n1. Request Wealth Management access from manager\n2. IT provisions appropriate permissions\n3. Copilot then shows them the data directly\n\n**Key Learning:** Copilot is not a way around access controls - it enforces them.'
      }
    ],
    learningPoints: [
      'Copilot respects and enforces RBAC permissions',
      'You cannot use Copilot to access data outside your scope',
      'Copilot transparently shows what you can and cannot access',
      'Proper access should be requested through official channels'
    ]
  },
  {
    id: 'prompt-crafting',
    title: 'Crafting Effective Prompts',
    description: 'Practice writing Copilot-safe prompts for various banking tasks.',
    role: 'Various Banking Roles',
    department: 'Multiple',
    difficulty: 'beginner',
    steps: [
      {
        id: 'context-1',
        type: 'context',
        content: '📝 **Scenario Context**\n\nYou need to use Copilot for a loan portfolio risk analysis. The bank\'s Risk Committee meeting is tomorrow and they need a summary of delinquency trends.\n\nYou have access to: Q3 and Q4 2024 loan performance reports in SharePoint.',
        highlight: 'Good prompts lead to good outputs'
      },
      {
        id: 'choice-1',
        type: 'choice',
        content: 'Which prompt would produce the best result?',
        options: [
          { text: '"Tell me about our loan problems"', correct: false, feedback: 'Too vague - no role, unclear task, no scope, no format specified.' },
          { text: '"As a credit analyst, summarize Q3-Q4 2024 delinquency trends from the loan performance reports, focusing on 30+ day past due accounts, presented as a bullet-point executive summary"', correct: true, feedback: 'Excellent! This uses ROLE, TASK, SCOPE, and FORMAT for precise results.' },
          { text: '"Give me a loan delinquency report"', correct: false, feedback: 'Missing role context, time scope, specific metrics, and output format.' },
          { text: '"What are the trends in our loans for the board meeting?"', correct: false, feedback: 'Mentions purpose but lacks specific scope, metrics, and format guidance.' }
        ]
      },
      {
        id: 'copilot-1',
        type: 'copilot-response',
        content: '**Copilot Response to Good Prompt:**\n\n"Based on the Q3-Q4 2024 loan performance reports:\n\n**Executive Summary: Delinquency Trends (30+ DPD)**\n\n• **Overall 30+ DPD Rate:** Increased from 2.1% (Q3) to 2.4% (Q4), a 14% quarter-over-quarter increase\n\n• **Consumer Loans:** Stable at 1.8%, within risk appetite\n\n• **Commercial Real Estate:** Elevated to 3.2% (Q4), driven by office sector\n\n• **Key Risk Concentration:** 45% of 30+ DPD balance from 12 CRE borrowers\n\n• **Trend Direction:** Early-stage delinquencies (30-59 days) increasing, suggesting potential pipeline to 90+ DPD\n\n**Recommendation:** Enhanced monitoring of CRE office exposure recommended for Q1 2025.\n\n*Source: Loan Performance Reports Q3-Q4 2024, SharePoint/Risk/Reports/*"',
        highlight: 'Structured prompts yield structured, actionable outputs'
      },
      {
        id: 'choice-2',
        type: 'choice',
        content: 'The CFO asks for a simpler version. Which follow-up prompt is best?',
        options: [
          { text: '"Make it simpler"', correct: false, feedback: 'Too vague. What does "simpler" mean? Shorter? Less technical? Different format?' },
          { text: '"Condense to 3 key points for CFO, avoiding technical credit terminology"', correct: true, feedback: 'Perfect! Clear instruction on length, audience, and language level.' },
          { text: '"Rewrite for CFO"', correct: false, feedback: 'Doesn\'t specify what changes the CFO needs.' },
          { text: '"Less words please"', correct: false, feedback: 'Doesn\'t maintain professionalism or specify desired output.' }
        ]
      },
      {
        id: 'outcome-1',
        type: 'outcome',
        content: '✅ **Outcome: Effective Executive Communication**\n\n**CFO-Ready Summary:**\n\n"1. Loan quality slightly declined this quarter - late payments up 14%\n\n2. Commercial real estate (especially offices) is our main concern\n\n3. We recommend closer monitoring of 12 specific borrowers who represent nearly half of late payments"\n\n**The Prompt Pattern in Action:**\n• ROLE: Credit analyst\n• TASK: Summarize delinquency trends\n• SCOPE: Q3-Q4 2024 reports, 30+ DPD\n• FORMAT: Bullet-point executive summary\n\nClear prompts → Clear outputs → Better decisions'
      }
    ],
    learningPoints: [
      'The ROLE-TASK-SCOPE-FORMAT pattern produces precise outputs',
      'Vague prompts yield vague or unhelpful responses',
      'Specify your audience when requesting translations or summaries',
      'Follow-up prompts should be just as structured as initial prompts'
    ]
  }
];

interface BankingSimulatorProps {
  selectedExample?: RealWorldExample | null;
  onClose?: () => void;
}

const BankingSimulator: React.FC<BankingSimulatorProps> = ({ selectedExample: _selectedExample, onClose: _onClose }) => {
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [totalChoices, setTotalChoices] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const handleScenarioSelect = (scenario: Scenario) => {
    setSelectedScenario(scenario);
    setCurrentStepIndex(0);
    setSelectedChoice(null);
    setShowFeedback(false);
    setCorrectAnswers(0);
    setTotalChoices(0);
    setIsComplete(false);
  };

  const handleChoiceSelect = (index: number, isCorrect: boolean) => {
    setSelectedChoice(index);
    setShowFeedback(true);
    setTotalChoices(prev => prev + 1);
    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (selectedScenario && currentStepIndex < selectedScenario.steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
      setSelectedChoice(null);
      setShowFeedback(false);
    } else {
      setIsComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentStepIndex(0);
    setSelectedChoice(null);
    setShowFeedback(false);
    setCorrectAnswers(0);
    setTotalChoices(0);
    setIsComplete(false);
  };

  const handleBack = () => {
    setSelectedScenario(null);
    setIsComplete(false);
  };

  const renderStep = (step: SimulationStep) => {
    const getStepIcon = () => {
      switch (step.type) {
        case 'context': return <Building2 className="w-5 h-5 text-blue-500" />;
        case 'user-action': return <User className="w-5 h-5 text-green-500" />;
        case 'copilot-response': return <Sparkles className="w-5 h-5 text-purple-500" />;
        case 'outcome': return <Target className="w-5 h-5 text-emerald-500" />;
        case 'choice': return <MessageSquare className="w-5 h-5 text-amber-500" />;
        default: return <FileText className="w-5 h-5 text-gray-500" />;
      }
    };

    const getStepBg = () => {
      switch (step.type) {
        case 'context': return 'bg-blue-50 border-blue-200';
        case 'user-action': return 'bg-green-50 border-green-200';
        case 'copilot-response': return 'bg-purple-50 border-purple-200';
        case 'outcome': return 'bg-emerald-50 border-emerald-200';
        case 'choice': return 'bg-amber-50 border-amber-200';
        default: return 'bg-gray-50 border-gray-200';
      }
    };

    return (
      <div className={`rounded-xl border-2 ${getStepBg()} p-5`}>
        <div className="flex items-center space-x-2 mb-3">
          {getStepIcon()}
          <span className="text-sm font-medium text-gray-600 capitalize">
            {step.type.replace('-', ' ')}
          </span>
        </div>

        <div className="prose prose-sm max-w-none">
          {step.content.split('\n').map((line, i) => (
            <p key={i} className="mb-2 last:mb-0 text-gray-700">
              {line.split(/(\*\*.*?\*\*)/g).map((part, j) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                  return <strong key={j} className="text-gray-900">{part.slice(2, -2)}</strong>;
                }
                return part;
              })}
            </p>
          ))}
        </div>

        {step.highlight && (
          <div className="mt-3 flex items-start space-x-2 text-sm text-purple-700 bg-purple-100 rounded-lg p-3">
            <Lightbulb className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>{step.highlight}</span>
          </div>
        )}

        {step.type === 'choice' && step.options && (
          <div className="mt-4 space-y-2">
            {step.options.map((option, index) => {
              const isSelected = selectedChoice === index;
              const showResult = showFeedback && isSelected;
              const isCorrect = option.correct;

              return (
                <button
                  key={index}
                  onClick={() => !showFeedback && handleChoiceSelect(index, isCorrect)}
                  disabled={showFeedback}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    showResult
                      ? isCorrect
                        ? 'border-green-500 bg-green-50'
                        : 'border-red-500 bg-red-50'
                      : isSelected
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 bg-white hover:border-purple-300'
                  } ${showFeedback && !isSelected ? 'opacity-50' : ''}`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      showResult
                        ? isCorrect
                          ? 'border-green-500 bg-green-500'
                          : 'border-red-500 bg-red-500'
                        : 'border-gray-300'
                    }`}>
                      {showResult && (
                        isCorrect
                          ? <CheckCircle2 className="w-4 h-4 text-white" />
                          : <XCircle className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-700">{option.text}</p>
                      {showResult && (
                        <p className={`text-sm mt-2 ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                          {option.feedback}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderCompletion = () => (
    <div className="text-center py-8">
      <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
        <CheckCircle2 className="w-10 h-10 text-white" />
      </div>
      <h3 className="text-2xl font-bold text-gray-800 mb-2">Scenario Complete!</h3>
      <p className="text-gray-600 mb-4">
        You got {correctAnswers} out of {totalChoices} choices correct
      </p>

      <div className="bg-purple-50 rounded-xl p-5 mb-6 text-left">
        <h4 className="font-semibold text-purple-800 mb-3">Key Learning Points:</h4>
        <ul className="space-y-2">
          {selectedScenario?.learningPoints.map((point, i) => (
            <li key={i} className="flex items-start space-x-2 text-sm text-purple-700">
              <Lightbulb className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center space-x-3">
        <button
          onClick={handleRestart}
          className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
        <button
          onClick={handleBack}
          className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <span>More Scenarios</span>
        </button>
      </div>
    </div>
  );

  if (!selectedScenario) {
    return (
      <div className="space-y-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Banking Scenario Simulator</h2>
          <p className="text-gray-600">Practice real-world Copilot scenarios in a safe environment</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {BANKING_SCENARIOS.map(scenario => (
            <button
              key={scenario.id}
              onClick={() => handleScenarioSelect(scenario)}
              className="text-left bg-white rounded-xl border-2 border-gray-200 p-5 hover:border-purple-300 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-800">{scenario.title}</h3>
                  <p className="text-sm text-gray-500">{scenario.role} • {scenario.department}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  scenario.difficulty === 'beginner' ? 'bg-green-100 text-green-700' :
                  scenario.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {scenario.difficulty}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{scenario.description}</p>
              <div className="flex items-center text-sm text-purple-600">
                <Sparkles className="w-4 h-4 mr-1" />
                <span>Start scenario</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (isComplete) {
    return renderCompletion();
  }

  const currentStep = selectedScenario.steps[currentStepIndex];
  const canProceed = currentStep.type !== 'choice' || showFeedback;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={handleBack}
          className="text-sm text-gray-600 hover:text-gray-800 flex items-center space-x-1"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>All Scenarios</span>
        </button>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-500">
            Step {currentStepIndex + 1} of {selectedScenario.steps.length}
          </span>
          <div className="w-32 bg-gray-200 rounded-full h-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all"
              style={{ width: `${((currentStepIndex + 1) / selectedScenario.steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Scenario info */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-4 text-white">
        <h2 className="font-bold text-lg">{selectedScenario.title}</h2>
        <p className="text-purple-200 text-sm">
          Role: {selectedScenario.role} | Department: {selectedScenario.department}
        </p>
      </div>

      {/* Current step */}
      {renderStep(currentStep)}

      {/* Navigation */}
      <div className="flex justify-end">
        <button
          onClick={handleNext}
          disabled={!canProceed}
          className="flex items-center space-x-2 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <span>{currentStepIndex === selectedScenario.steps.length - 1 ? 'Complete' : 'Continue'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// Fix missing import
const ChevronLeft = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m15 18-6-6 6-6"/>
  </svg>
);

const ChevronRight = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6"/>
  </svg>
);

export default BankingSimulator;
