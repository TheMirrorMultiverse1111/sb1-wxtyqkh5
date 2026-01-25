import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  Lightbulb,
  HelpCircle,
  BookOpen,
  Minimize2,
  Maximize2,
  X,
  RefreshCw
} from 'lucide-react';
import { TUTOR_PROMPTS, LessonModule } from '../../data/copilotCurriculum';

interface Message {
  id: string;
  type: 'user' | 'tutor' | 'system';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

interface AITutorProps {
  currentModule?: LessonModule | null;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  onClose?: () => void;
}

// Simulated AI responses based on context
const generateTutorResponse = (
  userMessage: string,
  currentModule: LessonModule | null
): { response: string; suggestions: string[] } => {
  const lowerMessage = userMessage.toLowerCase();

  // Context-aware responses
  if (currentModule?.id === 'governed-assistant') {
    if (lowerMessage.includes('intern') || lowerMessage.includes('compliance officer')) {
      return {
        response: `Great question! The "Intern with a Compliance Officer" analogy helps illustrate Copilot's nature in regulated banking:

**The Intern (Copilot's capabilities):**
• Highly intelligent and can process vast amounts of information
• Can research, analyze, summarize, and draft content quickly
• Has access to your organization's documents and data

**The Compliance Officer (Governance layer):**
• Every action is filtered through compliance rules
• Prevents sharing unauthorized information
• Ensures responses stay within policy boundaries
• Blocks actions that could violate regulations

Just like a smart intern wouldn't share confidential client data without checking with compliance first, Copilot always operates within its governance guardrails. It's powerful but supervised.

Would you like me to explain how this works in a specific banking scenario?`,
        suggestions: [
          'Show me a real-world example',
          'How is this different from ChatGPT?',
          'What can the "intern" NOT do?'
        ]
      };
    }

    if (lowerMessage.includes('chatgpt') || lowerMessage.includes('difference')) {
      return {
        response: `Here's a key comparison between Copilot in regulated banking and general-purpose AI like ChatGPT:

**Data Access:**
• ChatGPT: Trained on internet data, no access to your company data
• Copilot: Accesses YOUR organization's licensed data (SharePoint, emails, etc.) within your RBAC permissions

**Governance:**
• ChatGPT: Relies on user judgment for compliance
• Copilot: Built-in policy guardrails prevent non-compliant responses

**Hallucination Handling:**
• ChatGPT: May confidently provide incorrect information
• Copilot: Designed to say "I don't know" rather than guess

**Audit Trail:**
• ChatGPT: Limited logging
• Copilot: Full enterprise logging for compliance

Think of it this way: ChatGPT is a brilliant friend you chat with. Copilot is a brilliant colleague who works within your company's rules.`,
        suggestions: [
          'Why does this matter for banking?',
          'Can Copilot access external data?',
          'How does RBAC work?'
        ]
      };
    }
  }

  if (currentModule?.id === 'fail-safe-design') {
    if (lowerMessage.includes('hallucination') || lowerMessage.includes('wrong')) {
      return {
        response: `**AI Hallucination in Banking Context**

AI hallucination is when the model generates plausible-sounding but factually incorrect information. In banking, this is particularly dangerous:

**Examples of risky hallucinations:**
• Wrong interest rates: "Your mortgage rate is 3.5%" (when it's actually 6.5%)
• Fabricated policies: "You can withdraw without penalty" (when penalties apply)
• Incorrect regulations: "This transaction doesn't require SAR filing" (when it does)

**Why Copilot's fail-safe matters:**
Instead of guessing, Copilot will say:
• "I don't have access to current rate information"
• "Please verify this policy with your compliance team"
• "Based on the documents I can access, here's what I found..."

This protects you from acting on incorrect information that could cause compliance violations, financial losses, or reputational damage.`,
        suggestions: [
          'How do I verify Copilot\'s answers?',
          'When should I NOT trust the response?',
          'Can fail-safe ever fail?'
        ]
      };
    }
  }

  if (currentModule?.id === 'prompt-pattern') {
    if (lowerMessage.includes('prompt') || lowerMessage.includes('write') || lowerMessage.includes('help')) {
      return {
        response: `Let me help you construct an effective prompt! The **Copilot-Safe Prompt Pattern** has four components:

**🎭 ROLE** - Who should Copilot act as?
Example: "Act as a credit risk analyst..."

**📋 TASK** - What specific action?
Example: "...summarize the key findings from..."

**🎯 SCOPE** - What boundaries?
Example: "...using only the Q3 2024 loan portfolio report..."

**📄 OUTPUT FORMAT** - How to present?
Example: "...in a bullet-point summary with risk ratings."

**Complete prompt:**
"Act as a credit risk analyst. Summarize the key findings from the Q3 2024 loan portfolio report. Focus on delinquency trends and concentration risks. Present as a bullet-point summary with risk ratings (High/Medium/Low) for each finding."

What banking task do you need a prompt for? I can help you structure it!`,
        suggestions: [
          'Help me write a prompt for compliance review',
          'What\'s a good prompt for customer emails?',
          'How do I scope for sensitive data?'
        ]
      };
    }
  }

  if (currentModule?.id === 'soc-operations') {
    if (lowerMessage.includes('kql') || lowerMessage.includes('query')) {
      return {
        response: `**KQL (Kusto Query Language) with Copilot for Security**

KQL is used to query Microsoft Sentinel and other security tools. Copilot for Security helps in several ways:

**Writing KQL:**
You: "Find all failed login attempts from outside the US in the last 24 hours"
Copilot generates:
\`\`\`
SigninLogs
| where TimeGenerated > ago(24h)
| where ResultType != 0
| where LocationDetails.countryOrRegion != "US"
| summarize Count=count() by UserPrincipalName, LocationDetails.countryOrRegion
\`\`\`

**Explaining KQL:**
Paste a complex query, and Copilot explains each line in plain English.

**Optimizing KQL:**
Copilot can suggest more efficient query patterns for large datasets.

This dramatically speeds up threat hunting for SOC analysts!`,
        suggestions: [
          'Show me a threat hunting example',
          'How does Copilot prioritize alerts?',
          'Can it detect fraud patterns?'
        ]
      };
    }
  }

  if (currentModule?.id === 'copilot-variants') {
    if (lowerMessage.includes('which') || lowerMessage.includes('use') || lowerMessage.includes('choose')) {
      return {
        response: `**Choosing the Right Copilot Variant**

Quick decision guide for banking tasks:

**🔐 Security-related task?**
→ Use **Copilot for Security**
• Incident investigation
• Threat hunting
• KQL queries
• Alert correlation

**📧 Working in a specific app?**
→ Use **Copilot in Apps**
• Outlook: Phishing analysis, email drafting
• Excel: Data analysis, anomaly detection
• Teams: Meeting summaries, action items

**🏗️ Need a custom solution?**
→ Use **Copilot Studio**
• Build internal playbooks
• Customer service bots
• Specialized workflows

**📝 Everything else?**
→ Use **Copilot Chat**
• General research
• Document summaries
• Policy translation
• Drafting content

What task are you trying to accomplish?`,
        suggestions: [
          'I need to analyze suspicious emails',
          'Building a compliance assistant',
          'Help with security incidents'
        ]
      };
    }
  }

  // Generic helpful responses
  if (lowerMessage.includes('help') || lowerMessage.includes('start') || lowerMessage.includes('begin')) {
    return {
      response: `I'm here to help you master Microsoft Copilot for regulated banking! 🎯

${currentModule ? `You're currently studying: **${currentModule.title}**

This module covers:
${currentModule.learningObjectives.map(obj => `• ${obj.text}`).join('\n')}

` : ''}**How I can help:**
• Explain concepts in simple terms
• Provide real banking examples
• Help you practice with scenarios
• Answer your specific questions
• Guide you through exercises

What would you like to explore?`,
      suggestions: currentModule
        ? TUTOR_PROMPTS[currentModule.id] || ['Tell me more about this topic', 'Show me an example', 'Quiz me on this']
        : ['Start with the basics', 'I\'m interested in security', 'Help with prompting']
    };
  }

  if (lowerMessage.includes('example') || lowerMessage.includes('scenario')) {
    const examples = currentModule?.realWorldExamples || [];
    if (examples.length > 0) {
      const example = examples[Math.floor(Math.random() * examples.length)];
      return {
        response: `**Real-World Example: ${example.title}**

**Scenario:**
${example.scenario}

**Banking Context:**
${example.bankingContext}

**How Copilot Helps:**
${example.copilotResponse}

**Key Takeaway:**
💡 ${example.keyTakeaway}

Would you like another example or want to practice with a similar scenario?`,
        suggestions: [
          'Show me another example',
          'Let me try a practice scenario',
          'Explain the key concept here'
        ]
      };
    }
  }

  if (lowerMessage.includes('quiz') || lowerMessage.includes('test')) {
    return {
      response: `Great idea to test your knowledge! 📝

${currentModule ? `For **${currentModule.shortTitle}**, there are ${currentModule.quiz.length} quiz questions available.

Click the "Take Quiz" button in the lesson to start the official quiz, or I can ask you a quick practice question right here!

` : 'Select a module first to access its quiz questions, or I can ask you general questions about any topic.'}

Would you like me to ask you a practice question?`,
      suggestions: [
        'Yes, ask me a question!',
        'What topics should I review first?',
        'Show me what I\'ve learned'
      ]
    };
  }

  // Default contextual response
  return {
    response: `That's a great question! ${currentModule
      ? `In the context of **${currentModule.shortTitle}**, let me share some insights:

${currentModule.content[0]?.content || 'This topic is fundamental to understanding how Copilot works in regulated banking.'}

The key principle here is that Copilot always operates within governance boundaries - it's designed to enhance your capabilities while maintaining compliance.`
      : `Let me help you understand Microsoft Copilot for regulated banking. The core concept is that Copilot is a "governed assistant" - think of it as a highly capable intern who always checks with compliance before acting.`}

Is there a specific aspect you'd like me to elaborate on?`,
    suggestions: currentModule
      ? TUTOR_PROMPTS[currentModule.id]?.slice(0, 3) || ['Tell me more', 'Show an example', 'What\'s next?']
      : ['Explain governed assistant', 'What about security?', 'How do I write prompts?']
  };
};

const AITutor: React.FC<AITutorProps> = ({
  currentModule = null,
  isExpanded = false,
  onToggleExpand,
  onClose
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize with welcome message
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        id: 'welcome',
        type: 'tutor',
        content: `👋 Hello! I'm your AI Tutor for Microsoft Copilot in Regulated Banking.

${currentModule
  ? `I see you're studying **${currentModule.title}**. I'm here to help you understand every concept, provide real-world banking examples, and answer any questions you have.`
  : `I can help you learn about:
• The Governed Assistant concept
• Fail-Safe design for banking
• Security boundaries & RBAC
• SOC operations & incident triage
• Policy-to-human translation
• The Copilot-Safe Prompt Pattern
• Different Copilot variants`}

**Ask me anything** or click a suggestion below to get started!`,
        timestamp: new Date(),
        suggestions: currentModule
          ? TUTOR_PROMPTS[currentModule.id] || ['Help me understand this topic', 'Show me an example', 'What should I learn first?']
          : ['What is a governed assistant?', 'How does Copilot prevent hallucinations?', 'Help me write better prompts']
      };
      setMessages([welcomeMessage]);
    }
  }, [currentModule]);

  // Update welcome when module changes
  useEffect(() => {
    if (currentModule && messages.length > 0) {
      const moduleUpdateMessage: Message = {
        id: `module-${currentModule.id}-${Date.now()}`,
        type: 'system',
        content: `📚 Now studying: **${currentModule.title}**`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, moduleUpdateMessage]);
    }
  }, [currentModule?.id]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (message?: string) => {
    const textToSend = message || inputValue.trim();
    if (!textToSend) return;

    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: textToSend,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1200));

    // Generate response
    const { response, suggestions } = generateTutorResponse(textToSend, currentModule);

    const tutorMessage: Message = {
      id: `tutor-${Date.now()}`,
      type: 'tutor',
      content: response,
      timestamp: new Date(),
      suggestions
    };

    setIsTyping(false);
    setMessages(prev => [...prev, tutorMessage]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSend(suggestion);
  };

  const handleReset = () => {
    setMessages([]);
    // Trigger re-initialization
    setTimeout(() => {
      const welcomeMessage: Message = {
        id: 'welcome-reset',
        type: 'tutor',
        content: `🔄 Conversation reset! I'm ready to help you learn.

${currentModule
  ? `You're studying: **${currentModule.shortTitle}**\n\nWhat would you like to know?`
  : 'What topic would you like to explore?'}`,
        timestamp: new Date(),
        suggestions: currentModule
          ? TUTOR_PROMPTS[currentModule.id] || ['Explain the basics', 'Show me an example']
          : ['Start from the beginning', 'I have a specific question']
      };
      setMessages([welcomeMessage]);
    }, 100);
  };

  const renderMessage = (message: Message) => {
    const isUser = message.type === 'user';
    const isSystem = message.type === 'system';

    if (isSystem) {
      return (
        <div key={message.id} className="flex justify-center my-2">
          <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {message.content.replace(/\*\*/g, '')}
          </span>
        </div>
      );
    }

    return (
      <div
        key={message.id}
        className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
      >
        <div className={`flex ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start max-w-[85%]`}>
          {/* Avatar */}
          <div className={`flex-shrink-0 ${isUser ? 'ml-2' : 'mr-2'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              isUser ? 'bg-blue-600' : 'bg-gradient-to-br from-purple-500 to-indigo-600'
            }`}>
              {isUser ? (
                <span className="text-white text-sm font-medium">U</span>
              ) : (
                <Bot className="w-5 h-5 text-white" />
              )}
            </div>
          </div>

          {/* Message bubble */}
          <div className={`rounded-2xl px-4 py-3 ${
            isUser
              ? 'bg-blue-600 text-white'
              : 'bg-white border border-gray-200 shadow-sm'
          }`}>
            <div className={`text-sm whitespace-pre-wrap ${isUser ? 'text-white' : 'text-gray-700'}`}>
              {message.content.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {line.split(/(\*\*.*?\*\*)/g).map((part, j) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                      return <strong key={j} className={isUser ? 'text-white' : 'text-gray-900'}>{part.slice(2, -2)}</strong>;
                    }
                    if (part.startsWith('`') && part.endsWith('`')) {
                      return <code key={j} className="bg-gray-100 px-1 rounded text-sm">{part.slice(1, -1)}</code>;
                    }
                    return part;
                  })}
                  {i < message.content.split('\n').length - 1 && <br />}
                </React.Fragment>
              ))}
            </div>

            {/* Suggestions */}
            {message.suggestions && message.suggestions.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-2 flex items-center">
                  <Lightbulb className="w-3 h-3 mr-1" />
                  Suggested questions:
                </p>
                <div className="flex flex-wrap gap-2">
                  {message.suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="text-xs bg-gray-50 hover:bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full border border-gray-200 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`flex flex-col bg-gray-50 rounded-xl border border-gray-200 shadow-lg overflow-hidden transition-all duration-300 ${
      isExpanded ? 'fixed inset-4 z-50' : 'h-[500px]'
    }`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-white font-semibold">AI Banking Tutor</h3>
            <p className="text-purple-200 text-xs">
              {currentModule ? `Helping with: ${currentModule.shortTitle}` : 'Ready to help'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleReset}
            className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            title="Reset conversation"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          {onToggleExpand && (
            <button
              onClick={onToggleExpand}
              className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              title={isExpanded ? 'Minimize' : 'Expand'}
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map(renderMessage)}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-start mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mr-2">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick action buttons */}
      <div className="px-4 py-2 border-t border-gray-200 bg-white">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          <button
            onClick={() => handleSend('Help me understand this topic')}
            className="flex items-center space-x-1 text-xs bg-purple-50 hover:bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors"
          >
            <HelpCircle className="w-3 h-3" />
            <span>Explain</span>
          </button>
          <button
            onClick={() => handleSend('Show me a real-world example')}
            className="flex items-center space-x-1 text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors"
          >
            <BookOpen className="w-3 h-3" />
            <span>Example</span>
          </button>
          <button
            onClick={() => handleSend('Quiz me on this topic')}
            className="flex items-center space-x-1 text-xs bg-green-50 hover:bg-green-100 text-green-700 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors"
          >
            <Sparkles className="w-3 h-3" />
            <span>Quiz Me</span>
          </button>
        </div>
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-gray-200 bg-white">
        <div className="flex items-center space-x-2">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask your tutor anything..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
            disabled={isTyping}
          />
          <button
            onClick={() => handleSend()}
            disabled={!inputValue.trim() || isTyping}
            className="p-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AITutor;
