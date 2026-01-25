// Microsoft Copilot for Regulated Banking - Complete Curriculum

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export interface LearningObjective {
  id: string;
  text: string;
  completed: boolean;
}

export interface RealWorldExample {
  id: string;
  title: string;
  scenario: string;
  bankingContext: string;
  copilotResponse: string;
  keyTakeaway: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: DifficultyLevel;
}

export interface InteractiveExercise {
  id: string;
  title: string;
  type: 'prompt-builder' | 'scenario-response' | 'policy-translation' | 'drag-drop';
  instructions: string;
  data: Record<string, unknown>;
}

export interface LessonModule {
  id: string;
  title: string;
  shortTitle: string;
  icon: string;
  description: string;
  duration: string;
  difficulty: DifficultyLevel;
  prerequisites: string[];
  learningObjectives: LearningObjective[];
  content: LessonContent[];
  realWorldExamples: RealWorldExample[];
  exercises: InteractiveExercise[];
  quiz: QuizQuestion[];
}

export interface LessonContent {
  id: string;
  type: 'text' | 'concept' | 'comparison' | 'warning' | 'tip' | 'code' | 'diagram';
  title?: string;
  content: string;
  highlights?: string[];
  level?: DifficultyLevel;
}

export const COPILOT_CURRICULUM: LessonModule[] = [
  {
    id: 'governed-assistant',
    title: 'The Governed Assistant: Understanding Copilot\'s Core Nature',
    shortTitle: 'Governed Assistant',
    icon: 'Shield',
    description: 'Learn how Microsoft Copilot operates as a policy-wrapped reasoning layer, not a free-thinking AI.',
    duration: '15-20 min',
    difficulty: 'beginner',
    prerequisites: [],
    learningObjectives: [
      { id: 'ga-1', text: 'Understand what "governed" means in AI context', completed: false },
      { id: 'ga-2', text: 'Differentiate between Copilot and general-purpose LLMs', completed: false },
      { id: 'ga-3', text: 'Explain the compliance officer analogy', completed: false },
      { id: 'ga-4', text: 'Identify governance boundaries in banking scenarios', completed: false }
    ],
    content: [
      {
        id: 'ga-c1',
        type: 'concept',
        title: 'What is a Governed Assistant?',
        content: 'Microsoft Copilot in regulated banking is fundamentally different from consumer AI chatbots. Think of it as an "Intern with a Compliance Officer" - it has powerful capabilities but operates within strict policy guardrails.',
        highlights: ['Policy-wrapped', 'Compliance-first', 'Guardrails']
      },
      {
        id: 'ga-c2',
        type: 'comparison',
        title: 'Copilot vs. Free-Thinking LLMs',
        content: `| Aspect | Free LLM | Governed Copilot |
|--------|----------|------------------|
| Data Access | Unlimited internet | Licensed scope only |
| Responses | Any answer possible | Policy-filtered |
| Hallucination | Common risk | Designed to fail safe |
| Compliance | User responsibility | Built-in guardrails |
| Audit Trail | Limited | Full logging |`,
      },
      {
        id: 'ga-c3',
        type: 'text',
        title: 'The Intern Analogy',
        content: 'Imagine a highly intelligent intern who always checks with the compliance officer before sharing information. They can research, analyze, and summarize brilliantly - but they\'ll never share client data inappropriately or make unauthorized claims. That\'s Copilot.',
        level: 'beginner'
      },
      {
        id: 'ga-c4',
        type: 'warning',
        title: 'Critical Understanding',
        content: 'Copilot is NOT a replacement for human judgment in regulated banking. It\'s an accelerator that works within your existing compliance framework.'
      }
    ],
    realWorldExamples: [
      {
        id: 'ga-ex1',
        title: 'Customer Data Query',
        scenario: 'A banker asks Copilot: "Show me all transactions for customer John Smith across all branches"',
        bankingContext: 'Cross-branch customer data requires specific authorization levels',
        copilotResponse: 'Copilot will only show data from branches where the user has RBAC permissions. It transparently indicates which data it can/cannot access.',
        keyTakeaway: 'Governance prevents unauthorized data exposure even when explicitly requested.'
      },
      {
        id: 'ga-ex2',
        title: 'Regulatory Advice Request',
        scenario: 'Analyst asks: "What\'s the maximum loan amount we can approve without additional review?"',
        bankingContext: 'Loan limits vary by regulation, customer type, and bank policy',
        copilotResponse: 'Copilot provides policy references and suggests checking with compliance rather than giving a definitive number that could be wrong.',
        keyTakeaway: 'Fail-safe design means referring to authoritative sources rather than potentially hallucinating critical thresholds.'
      }
    ],
    exercises: [
      {
        id: 'ga-ex1',
        title: 'Identify Governance Boundaries',
        type: 'scenario-response',
        instructions: 'For each scenario, identify whether Copilot would respond directly or defer to governance policies.',
        data: {
          scenarios: [
            { text: 'Summarize this quarter\'s revenue report', answer: 'respond', reason: 'Data analysis within scope' },
            { text: 'What is competitor bank X\'s strategy?', answer: 'defer', reason: 'External/confidential data' },
            { text: 'Draft an email to a client about their account', answer: 'respond', reason: 'Within licensed scope' },
            { text: 'Approve this loan application', answer: 'defer', reason: 'Decision-making authority' }
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'ga-q1',
        question: 'What best describes Microsoft Copilot\'s role in regulated banking?',
        options: [
          'A free-thinking AI that can answer any question',
          'A policy-wrapped reasoning layer with compliance guardrails',
          'A replacement for compliance officers',
          'An autonomous decision-making system'
        ],
        correctAnswer: 1,
        explanation: 'Copilot is designed as a governed assistant - it operates within strict policy boundaries and is not a free-thinking or autonomous system.',
        difficulty: 'beginner'
      },
      {
        id: 'ga-q2',
        question: 'Why is Copilot compared to "an intern with a compliance officer"?',
        options: [
          'Because it\'s inexperienced and makes mistakes',
          'Because it has powerful capabilities but operates within strict oversight',
          'Because it needs constant supervision to function',
          'Because it\'s temporary and will be replaced'
        ],
        correctAnswer: 1,
        explanation: 'The analogy highlights that Copilot has significant capabilities but always operates within compliance guardrails, just as an intern would check with a compliance officer.',
        difficulty: 'beginner'
      },
      {
        id: 'ga-q3',
        question: 'When a user requests data outside their RBAC permissions, Copilot will:',
        options: [
          'Provide the data anyway since the user requested it',
          'Crash and display an error',
          'Only show data within the user\'s licensed scope and indicate limitations',
          'Escalate to IT support automatically'
        ],
        correctAnswer: 2,
        explanation: 'Copilot respects security boundaries and only accesses data within the user\'s licensed scope and assigned RBAC permissions.',
        difficulty: 'intermediate'
      }
    ]
  },
  {
    id: 'fail-safe-design',
    title: 'Designed to Fail Safe: Preventing Hallucinations',
    shortTitle: 'Fail Safe',
    icon: 'ShieldX',
    description: 'Understand how Copilot is trained to provide no answer rather than hallucinate incorrect information.',
    duration: '12-15 min',
    difficulty: 'beginner',
    prerequisites: ['governed-assistant'],
    learningObjectives: [
      { id: 'fs-1', text: 'Define AI hallucination and its risks in banking', completed: false },
      { id: 'fs-2', text: 'Explain fail-safe mechanisms in Copilot', completed: false },
      { id: 'fs-3', text: 'Recognize when Copilot defers vs. responds', completed: false },
      { id: 'fs-4', text: 'Apply verification practices for AI outputs', completed: false }
    ],
    content: [
      {
        id: 'fs-c1',
        type: 'concept',
        title: 'What is AI Hallucination?',
        content: 'AI hallucination occurs when a model generates plausible-sounding but factually incorrect information. In banking, this could mean wrong interest rates, fabricated policy details, or incorrect regulatory guidance - potentially causing compliance violations or financial losses.',
        highlights: ['Factually incorrect', 'Plausible-sounding', 'Compliance risk']
      },
      {
        id: 'fs-c2',
        type: 'text',
        title: 'The Fail-Safe Philosophy',
        content: 'Copilot is explicitly trained with the philosophy: "It\'s better to say I don\'t know than to guess wrong." In regulated industries, a confident wrong answer is far more dangerous than acknowledging uncertainty.',
        level: 'beginner'
      },
      {
        id: 'fs-c3',
        type: 'tip',
        title: 'Recognizing Fail-Safe Responses',
        content: 'When Copilot responds with phrases like "I don\'t have access to that information," "You should verify this with [source]," or "Based on the documents I can access..." - these are fail-safe mechanisms at work, not limitations.'
      },
      {
        id: 'fs-c4',
        type: 'warning',
        title: 'Your Verification Responsibility',
        content: 'Even with fail-safe design, always verify critical information. Copilot reduces risk but doesn\'t eliminate the need for human oversight, especially for regulatory filings, customer communications, and financial calculations.'
      }
    ],
    realWorldExamples: [
      {
        id: 'fs-ex1',
        title: 'Interest Rate Query',
        scenario: 'Banker asks: "What\'s the current Fed funds rate?"',
        bankingContext: 'Real-time rate information is critical for lending decisions',
        copilotResponse: 'Copilot indicates when its information was last updated and recommends checking the Federal Reserve\'s official source for real-time rates rather than potentially providing outdated information.',
        keyTakeaway: 'Fail-safe means acknowledging temporal limitations rather than presenting stale data as current.'
      },
      {
        id: 'fs-ex2',
        title: 'Complex Regulatory Question',
        scenario: 'Compliance officer asks: "Does our new product comply with Regulation Z?"',
        bankingContext: 'Regulation Z compliance requires detailed legal analysis',
        copilotResponse: 'Copilot provides relevant Regulation Z excerpts it has access to and summarizes key requirements, but explicitly states this is not legal advice and recommends legal review.',
        keyTakeaway: 'Fail-safe includes appropriate disclaimers and referrals for high-stakes decisions.'
      }
    ],
    exercises: [
      {
        id: 'fs-ex1',
        title: 'Spot the Safe Response',
        type: 'scenario-response',
        instructions: 'Identify which Copilot responses demonstrate fail-safe behavior.',
        data: {
          responses: [
            { text: 'The interest rate is definitely 5.25%', safe: false, reason: 'No temporal context or source citation' },
            { text: 'Based on the Q3 report in your SharePoint, revenue was $2.3M', safe: true, reason: 'Cites specific accessible source' },
            { text: 'I recommend approving this loan application', safe: false, reason: 'Making decisions outside its role' },
            { text: 'The policy document mentions a 30-day review period. Please verify with compliance for your specific case.', safe: true, reason: 'Provides info with verification recommendation' }
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'fs-q1',
        question: 'What does "fail safe" mean in the context of Copilot?',
        options: [
          'Copilot never makes mistakes',
          'Copilot shuts down when it encounters errors',
          'Copilot provides no answer rather than hallucinate incorrect information',
          'Copilot automatically backs up all data'
        ],
        correctAnswer: 2,
        explanation: 'Fail-safe design means Copilot is trained to acknowledge uncertainty rather than generate potentially incorrect information.',
        difficulty: 'beginner'
      },
      {
        id: 'fs-q2',
        question: 'Why is AI hallucination particularly dangerous in banking?',
        options: [
          'It uses too much computing power',
          'It could lead to compliance violations or financial losses',
          'It slows down response times',
          'It confuses the AI model'
        ],
        correctAnswer: 1,
        explanation: 'In regulated banking, incorrect information about rates, policies, or regulations could cause compliance violations, financial losses, or legal issues.',
        difficulty: 'beginner'
      }
    ]
  },
  {
    id: 'security-boundaries',
    title: 'Total Respect for Security Boundaries: RBAC and Data Scope',
    shortTitle: 'Security Boundaries',
    icon: 'Lock',
    description: 'Learn how Copilot only accesses data within your licensed scope and assigned RBAC permissions.',
    duration: '18-22 min',
    difficulty: 'intermediate',
    prerequisites: ['governed-assistant'],
    learningObjectives: [
      { id: 'sb-1', text: 'Explain Role-Based Access Control (RBAC) in Copilot', completed: false },
      { id: 'sb-2', text: 'Identify licensed scope limitations', completed: false },
      { id: 'sb-3', text: 'Understand data boundary enforcement', completed: false },
      { id: 'sb-4', text: 'Apply security boundary concepts to daily tasks', completed: false }
    ],
    content: [
      {
        id: 'sb-c1',
        type: 'concept',
        title: 'RBAC: The Foundation of Copilot Security',
        content: 'Role-Based Access Control (RBAC) determines what data and actions are available to each user. Copilot inherits and enforces your existing RBAC permissions - it cannot access anything you couldn\'t access directly.',
        highlights: ['Inherits permissions', 'User-level enforcement', 'No elevation']
      },
      {
        id: 'sb-c2',
        type: 'diagram',
        title: 'Data Access Flow',
        content: `User Request → Copilot → RBAC Check → Licensed Data Scope → Filtered Response

Example:
┌─────────────────┐     ┌──────────────┐     ┌─────────────────┐
│ Branch Manager  │ ──► │   Copilot    │ ──► │ Branch A Data   │ ✓
│ (Branch A)      │     │ RBAC Filter  │ ──► │ Branch B Data   │ ✗
└─────────────────┘     └──────────────┘     │ HQ Sensitive    │ ✗
                                             └─────────────────┘`
      },
      {
        id: 'sb-c3',
        type: 'text',
        title: 'Licensed Scope Explained',
        content: 'Your organization licenses specific Microsoft 365 services and data connectors. Copilot only accesses data within this licensed scope - it won\'t pull from external sources, personal accounts, or unlicensed services even if technically possible.',
        level: 'intermediate'
      },
      {
        id: 'sb-c4',
        type: 'warning',
        title: 'Security is Transparent',
        content: 'When Copilot cannot access data due to permissions, it tells you. This transparency is a feature, not a bug - it helps you understand your actual data access rights.'
      }
    ],
    realWorldExamples: [
      {
        id: 'sb-ex1',
        title: 'Cross-Department Query',
        scenario: 'Retail banking analyst asks: "Summarize the investment banking division\'s top clients"',
        bankingContext: 'Investment banking client data has strict access controls',
        copilotResponse: 'Copilot responds: "I don\'t have access to Investment Banking division data. Your current permissions allow access to Retail Banking data. Contact IT to request expanded access if needed for your role."',
        keyTakeaway: 'Copilot enforces organizational data boundaries transparently.'
      },
      {
        id: 'sb-ex2',
        title: 'Historical Data Request',
        scenario: 'Auditor requests: "Show me all loan approvals from 2019"',
        bankingContext: 'Historical data may have different retention and access policies',
        copilotResponse: 'Copilot retrieves available 2019 data from systems where the auditor has access, notes which archives are inaccessible, and suggests contacting Records Management for archived materials.',
        keyTakeaway: 'RBAC applies to historical data just as it does to current data.'
      }
    ],
    exercises: [
      {
        id: 'sb-ex1',
        title: 'RBAC Scenario Analysis',
        type: 'scenario-response',
        instructions: 'Determine what data Copilot can access for each user role.',
        data: {
          users: [
            { role: 'Teller', branch: 'Downtown', canAccess: ['Customer transactions (Downtown)', 'Product information', 'Branch schedules'], cannotAccess: ['Other branch data', 'Loan approvals', 'HR records'] },
            { role: 'Branch Manager', branch: 'Downtown', canAccess: ['All Downtown branch data', 'Staff schedules', 'Performance reports'], cannotAccess: ['Other branch operations', 'Executive compensation', 'Audit findings'] },
            { role: 'Compliance Officer', branch: 'HQ', canAccess: ['Policy documents', 'Audit reports', 'Regulatory filings'], cannotAccess: ['Individual customer PII', 'Trading positions', 'Merger discussions'] }
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'sb-q1',
        question: 'What determines what data Copilot can access for a user?',
        options: [
          'The user\'s job title',
          'The user\'s existing RBAC permissions and licensed scope',
          'What the user asks for',
          'The time of day'
        ],
        correctAnswer: 1,
        explanation: 'Copilot inherits the user\'s existing RBAC permissions and operates within the organization\'s licensed scope.',
        difficulty: 'intermediate'
      },
      {
        id: 'sb-q2',
        question: 'If Copilot cannot access requested data, it will:',
        options: [
          'Try to find the data from external sources',
          'Escalate the request to an administrator',
          'Transparently indicate the limitation and suggest alternatives',
          'Provide an estimate based on available data'
        ],
        correctAnswer: 2,
        explanation: 'Copilot is transparent about access limitations and may suggest appropriate channels for obtaining the data.',
        difficulty: 'intermediate'
      }
    ]
  },
  {
    id: 'soc-operations',
    title: 'Operational Mastery for SOC Teams: Security Operations Excellence',
    shortTitle: 'SOC Operations',
    icon: 'Radar',
    description: 'Master how Copilot accelerates Security Operations Center workflows and incident response.',
    duration: '25-30 min',
    difficulty: 'intermediate',
    prerequisites: ['governed-assistant', 'security-boundaries'],
    learningObjectives: [
      { id: 'soc-1', text: 'Understand SOC team workflows in banking', completed: false },
      { id: 'soc-2', text: 'Use Copilot for accelerated incident triage', completed: false },
      { id: 'soc-3', text: 'Summarize attack chains with Copilot', completed: false },
      { id: 'soc-4', text: 'Identify critical escalation triggers', completed: false }
    ],
    content: [
      {
        id: 'soc-c1',
        type: 'concept',
        title: 'SOC Teams in Banking',
        content: 'Security Operations Centers (SOC) in banks monitor for cyber threats, investigate incidents, and coordinate responses. They handle thousands of alerts daily, making efficient triage critical. Copilot helps by accelerating analysis without compromising security protocols.',
        highlights: ['Threat monitoring', 'Incident investigation', 'Alert triage']
      },
      {
        id: 'soc-c2',
        type: 'text',
        title: 'Accelerated Incident Triage',
        content: 'Copilot can summarize attack chains, correlate indicators of compromise (IOCs), and highlight critical escalation triggers. This reduces mean time to detect (MTTD) and mean time to respond (MTTR) - crucial metrics in banking security.',
        level: 'intermediate'
      },
      {
        id: 'soc-c3',
        type: 'diagram',
        title: 'Copilot-Enhanced SOC Workflow',
        content: `Traditional SOC:
Alert → Manual Analysis (30-60 min) → Escalation Decision → Response

Copilot-Enhanced:
Alert → Copilot Summary (2-5 min) → Validated Analysis → Faster Response

Key Acceleration Points:
• Attack chain visualization
• Automated IOC correlation
• Historical incident matching
• Recommended response actions`
      },
      {
        id: 'soc-c4',
        type: 'tip',
        title: 'KQL Query Assistance',
        content: 'Copilot for Security can help write and explain Kusto Query Language (KQL) queries for Microsoft Sentinel, dramatically speeding up threat hunting and log analysis.'
      }
    ],
    realWorldExamples: [
      {
        id: 'soc-ex1',
        title: 'Phishing Campaign Detection',
        scenario: 'SOC analyst receives 50 similar phishing alerts across the organization',
        bankingContext: 'Banks are prime targets for credential-stealing phishing campaigns',
        copilotResponse: 'Copilot correlates the alerts, identifies common sender patterns, affected user groups, and any users who clicked links. It provides a campaign summary and suggests blocking actions.',
        keyTakeaway: 'Copilot transforms 50 individual alerts into one actionable campaign view.'
      },
      {
        id: 'soc-ex2',
        title: 'Unusual Wire Transfer Alert',
        scenario: 'Alert triggers for wire transfer to new international destination during off-hours',
        bankingContext: 'Wire fraud is a significant risk requiring rapid investigation',
        copilotResponse: 'Copilot pulls together user login history, recent email communications, similar past transactions, and geographic anomalies. It highlights this matches a known BEC (Business Email Compromise) pattern.',
        keyTakeaway: 'Contextual correlation helps identify sophisticated fraud faster.'
      }
    ],
    exercises: [
      {
        id: 'soc-ex1',
        title: 'Incident Triage Prioritization',
        type: 'scenario-response',
        instructions: 'Use Copilot-style analysis to prioritize these banking security alerts.',
        data: {
          alerts: [
            { type: 'Failed login attempts', count: 5, user: 'Regular employee', location: 'Office IP', priority: 'low' },
            { type: 'Failed login attempts', count: 50, user: 'Admin account', location: 'Foreign IP', priority: 'critical' },
            { type: 'Large file download', count: 1, user: 'IT admin', location: 'VPN', priority: 'medium' },
            { type: 'Wire transfer', amount: '$500K', destination: 'New international account', time: '3 AM', priority: 'critical' }
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'soc-q1',
        question: 'How does Copilot help SOC teams with incident triage?',
        options: [
          'It automatically resolves all security incidents',
          'It summarizes attack chains and highlights escalation triggers',
          'It replaces the need for security analysts',
          'It blocks all suspicious activity automatically'
        ],
        correctAnswer: 1,
        explanation: 'Copilot accelerates analysis by summarizing attack chains, correlating data, and highlighting what needs escalation - but humans make the decisions.',
        difficulty: 'intermediate'
      },
      {
        id: 'soc-q2',
        question: 'What is a key benefit of Copilot for Security with KQL?',
        options: [
          'It eliminates the need to learn KQL',
          'It can help write and explain KQL queries for faster threat hunting',
          'It automatically runs all possible queries',
          'It stores KQL queries in the cloud'
        ],
        correctAnswer: 1,
        explanation: 'Copilot for Security assists with writing and explaining KQL queries, making threat hunting more accessible while analysts still need to understand the fundamentals.',
        difficulty: 'intermediate'
      }
    ]
  },
  {
    id: 'policy-translation',
    title: 'Policy-to-Human Translation: Making Compliance Accessible',
    shortTitle: 'Policy Translation',
    icon: 'Languages',
    description: 'Learn how to convert technical JSON and Conditional Access rules into executive-ready briefings.',
    duration: '15-18 min',
    difficulty: 'intermediate',
    prerequisites: ['governed-assistant'],
    learningObjectives: [
      { id: 'pt-1', text: 'Understand policy translation use cases', completed: false },
      { id: 'pt-2', text: 'Convert technical policies to plain language', completed: false },
      { id: 'pt-3', text: 'Create executive-ready briefings from complex rules', completed: false },
      { id: 'pt-4', text: 'Maintain accuracy while simplifying language', completed: false }
    ],
    content: [
      {
        id: 'pt-c1',
        type: 'concept',
        title: 'The Translation Challenge',
        content: 'Banking policies often exist in technical formats - JSON configurations, Conditional Access rules, regulatory code references. Executives and non-technical stakeholders need plain-language summaries. Copilot bridges this gap while maintaining accuracy.',
        highlights: ['Technical → Plain language', 'Accuracy preservation', 'Stakeholder-appropriate']
      },
      {
        id: 'pt-c2',
        type: 'code',
        title: 'Example: Conditional Access Policy',
        content: `// Technical JSON Policy
{
  "displayName": "Require MFA for external access",
  "conditions": {
    "users": { "includeGroups": ["All Employees"] },
    "locations": { "excludeLocations": ["Corporate Network"] },
    "applications": { "includeApplications": ["All"] }
  },
  "grantControls": {
    "operator": "AND",
    "builtInControls": ["mfa", "compliantDevice"]
  }
}

// Copilot Translation for Executives:
"All employees must verify their identity with a second factor (like
a phone notification) AND use a company-approved device when accessing
any company application from outside the office network."`
      },
      {
        id: 'pt-c3',
        type: 'tip',
        title: 'Translation Best Practices',
        content: 'When using Copilot for policy translation: 1) Specify your audience (executive, board, auditor), 2) Ask for implications and impacts, 3) Request examples of what the policy means in practice, 4) Always verify technical accuracy with IT/Compliance.'
      }
    ],
    realWorldExamples: [
      {
        id: 'pt-ex1',
        title: 'Board Meeting Preparation',
        scenario: 'CISO needs to explain 15 new security policies to the board in 10 minutes',
        bankingContext: 'Board members need risk context, not technical details',
        copilotResponse: 'Copilot creates a one-page summary grouping policies by risk area (data protection, access control, incident response), highlights business impact, and notes regulatory drivers for each.',
        keyTakeaway: 'Policy translation should emphasize "why it matters" for the audience.'
      },
      {
        id: 'pt-ex2',
        title: 'Regulatory Exam Preparation',
        scenario: 'Bank examiner asks for explanation of data retention policies',
        bankingContext: 'Examiners need accurate, traceable policy explanations',
        copilotResponse: 'Copilot provides plain-language summary of retention rules, links to source policies, maps to specific regulatory requirements (e.g., "7-year retention per SEC Rule 17a-4"), and notes any exceptions.',
        keyTakeaway: 'Regulatory translation must maintain traceability to source documents.'
      }
    ],
    exercises: [
      {
        id: 'pt-ex1',
        title: 'Translate This Policy',
        type: 'policy-translation',
        instructions: 'Practice translating technical policies into executive summaries.',
        data: {
          technicalPolicy: 'DLP policy blocks external sharing of documents with SSN patterns ([0-9]{3}-[0-9]{2}-[0-9]{4}) and triggers alert to Compliance team with 4-hour SLA for review.',
          targetAudiences: ['CEO', 'Board Member', 'Branch Manager', 'External Auditor']
        }
      }
    ],
    quiz: [
      {
        id: 'pt-q1',
        question: 'What is the primary goal of policy-to-human translation?',
        options: [
          'To hide technical details from executives',
          'To make complex policies accessible while maintaining accuracy',
          'To replace policy documentation',
          'To automate policy enforcement'
        ],
        correctAnswer: 1,
        explanation: 'Policy translation makes technical policies accessible to different stakeholders while preserving the accuracy and intent of the original policy.',
        difficulty: 'intermediate'
      }
    ]
  },
  {
    id: 'prompt-pattern',
    title: 'The Copilot-Safe Prompt Pattern: Role, Task, Scope, Output Format',
    shortTitle: 'Prompt Pattern',
    icon: 'FileText',
    description: 'Master the structured approach to writing effective, safe prompts using Role, Task, Scope, and Output Format.',
    duration: '20-25 min',
    difficulty: 'beginner',
    prerequisites: [],
    learningObjectives: [
      { id: 'pp-1', text: 'Understand the four components of the Copilot-Safe Prompt Pattern', completed: false },
      { id: 'pp-2', text: 'Write effective Role statements', completed: false },
      { id: 'pp-3', text: 'Define clear Task and Scope boundaries', completed: false },
      { id: 'pp-4', text: 'Specify appropriate Output Formats for different audiences', completed: false }
    ],
    content: [
      {
        id: 'pp-c1',
        type: 'concept',
        title: 'The Four Pillars of Safe Prompting',
        content: 'The Copilot-Safe Prompt Pattern structures requests using four components: ROLE (who should Copilot act as), TASK (what specific action to take), SCOPE (what boundaries to respect), and OUTPUT FORMAT (how to present results). This ensures precise, compliant responses.',
        highlights: ['Role', 'Task', 'Scope', 'Output Format']
      },
      {
        id: 'pp-c2',
        type: 'diagram',
        title: 'Prompt Pattern Structure',
        content: `┌─────────────────────────────────────────────────────────────┐
│ ROLE: "Act as a compliance analyst..."                      │
├─────────────────────────────────────────────────────────────┤
│ TASK: "Review and summarize..."                             │
├─────────────────────────────────────────────────────────────┤
│ SCOPE: "Using only Q3 2024 reports from SharePoint..."      │
├─────────────────────────────────────────────────────────────┤
│ OUTPUT FORMAT: "Provide a bullet-point summary with..."     │
└─────────────────────────────────────────────────────────────┘`
      },
      {
        id: 'pp-c3',
        type: 'text',
        title: 'Component Deep Dive: ROLE',
        content: 'The ROLE establishes context and expertise level. Good roles: "Act as a senior compliance analyst familiar with GLBA requirements" or "As a customer service representative explaining to a client." Avoid vague roles like "be helpful" or roles that imply unauthorized authority.',
        level: 'beginner'
      },
      {
        id: 'pp-c4',
        type: 'text',
        title: 'Component Deep Dive: TASK',
        content: 'The TASK is a specific, actionable request. Good tasks: "Summarize the key findings," "Draft an email response," "Compare these two documents." Avoid: "Tell me everything about," "Make decisions about," "Approve this request."',
        level: 'beginner'
      },
      {
        id: 'pp-c5',
        type: 'text',
        title: 'Component Deep Dive: SCOPE',
        content: 'SCOPE defines boundaries - data sources, time periods, departments. Good scope: "Using only the attached document," "From Q3 2024 financial reports," "For our retail banking division only." This prevents data leakage and ensures relevance.',
        level: 'beginner'
      },
      {
        id: 'pp-c6',
        type: 'text',
        title: 'Component Deep Dive: OUTPUT FORMAT',
        content: 'OUTPUT FORMAT specifies how results should be presented. Options include: "Bullet-point summary (max 5 points)," "Formal memo format," "Table comparing X and Y," "Executive briefing (one paragraph)." Match format to audience and use case.',
        level: 'beginner'
      },
      {
        id: 'pp-c7',
        type: 'comparison',
        title: 'Good vs. Poor Prompts',
        content: `| Poor Prompt | Good Prompt |
|-------------|-------------|
| "Tell me about our loans" | "ROLE: As a loan analyst, TASK: summarize delinquency trends, SCOPE: for Q3 2024 consumer loans in the Northeast region, FORMAT: in a table with percentages" |
| "Is this transaction suspicious?" | "ROLE: As a fraud analyst, TASK: identify risk indicators in this transaction, SCOPE: comparing to our fraud patterns database, FORMAT: list each indicator with risk level (high/medium/low)" |
| "Write a customer email" | "ROLE: As a customer service rep, TASK: draft a response to this complaint, SCOPE: following our complaint resolution template, FORMAT: professional email with greeting, resolution, and next steps" |`
      }
    ],
    realWorldExamples: [
      {
        id: 'pp-ex1',
        title: 'Loan Portfolio Analysis',
        scenario: 'Credit risk manager needs insights on commercial loan exposure',
        bankingContext: 'Need specific, bounded analysis for risk committee',
        copilotResponse: `Prompt: "ROLE: As a credit risk analyst. TASK: Analyze concentration risk in our commercial loan portfolio. SCOPE: Using Q4 2024 data, focus on top 10 borrowers and industry sectors. FORMAT: Executive summary (3 paragraphs) followed by risk matrix table."

Result: Focused analysis with clear boundaries, appropriate for board presentation.`,
        keyTakeaway: 'Structured prompts yield structured, usable outputs.'
      },
      {
        id: 'pp-ex2',
        title: 'Regulatory Response Draft',
        scenario: 'Compliance team needs to respond to examiner questions',
        bankingContext: 'Regulatory responses require precision and appropriate scope',
        copilotResponse: `Prompt: "ROLE: As a compliance specialist responding to OCC examiners. TASK: Draft a response addressing their question about our BSA/AML training program. SCOPE: Reference only our official training documentation and completion records from 2024. FORMAT: Formal letter format with numbered responses to each examiner point."

Result: Appropriately formal response with clear source attribution.`,
        keyTakeaway: 'Role and format are especially critical for regulatory communications.'
      }
    ],
    exercises: [
      {
        id: 'pp-ex1',
        title: 'Build a Prompt',
        type: 'prompt-builder',
        instructions: 'Construct effective prompts using all four components for these banking scenarios.',
        data: {
          scenarios: [
            'Analyzing customer complaint trends',
            'Preparing a board presentation on cyber risk',
            'Investigating a potential insider threat',
            'Explaining a new fee structure to customers'
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'pp-q1',
        question: 'What are the four components of the Copilot-Safe Prompt Pattern?',
        options: [
          'Who, What, When, Where',
          'Role, Task, Scope, Output Format',
          'Input, Process, Output, Verify',
          'Ask, Analyze, Answer, Archive'
        ],
        correctAnswer: 1,
        explanation: 'The Copilot-Safe Prompt Pattern uses Role, Task, Scope, and Output Format to structure requests for precision and safety.',
        difficulty: 'beginner'
      },
      {
        id: 'pp-q2',
        question: 'Why is SCOPE important in a prompt?',
        options: [
          'It makes prompts longer and more professional',
          'It defines boundaries to prevent data leakage and ensure relevance',
          'It\'s optional and only needed for complex queries',
          'It tells Copilot how fast to respond'
        ],
        correctAnswer: 1,
        explanation: 'Scope defines boundaries like data sources, time periods, and departments - preventing Copilot from accessing or revealing information outside the intended context.',
        difficulty: 'beginner'
      },
      {
        id: 'pp-q3',
        question: 'Which is a well-structured Copilot prompt?',
        options: [
          '"Help me with compliance stuff"',
          '"ROLE: Compliance analyst. TASK: List key GDPR requirements. SCOPE: Applicable to our EU customer data handling. FORMAT: Checklist with yes/no compliance status"',
          '"Tell me everything about banking regulations"',
          '"Be a smart assistant and analyze things"'
        ],
        correctAnswer: 1,
        explanation: 'The second option clearly defines Role (compliance analyst), Task (list requirements), Scope (EU customer data), and Format (checklist).',
        difficulty: 'beginner'
      }
    ]
  },
  {
    id: 'copilot-variants',
    title: 'Copilot Variants for Banking Analysts: Chat, Security, Apps, Studio',
    shortTitle: 'Copilot Variants',
    icon: 'Layers',
    description: 'Explore the different Copilot variants and their specific applications in banking: Chat, Security, Apps, and Studio.',
    duration: '22-28 min',
    difficulty: 'advanced',
    prerequisites: ['governed-assistant', 'prompt-pattern'],
    learningObjectives: [
      { id: 'cv-1', text: 'Distinguish between Copilot variants and their use cases', completed: false },
      { id: 'cv-2', text: 'Match banking tasks to appropriate Copilot variants', completed: false },
      { id: 'cv-3', text: 'Understand Copilot Studio customization capabilities', completed: false },
      { id: 'cv-4', text: 'Plan a multi-variant Copilot strategy for banking operations', completed: false }
    ],
    content: [
      {
        id: 'cv-c1',
        type: 'concept',
        title: 'The Copilot Family',
        content: 'Microsoft offers multiple Copilot variants, each optimized for specific contexts. In banking, you\'ll typically use: Copilot Chat (general assistance), Copilot for Security (threat analysis), Copilot in Apps (embedded in Outlook, Excel, etc.), and Copilot Studio (custom copilot building).',
        highlights: ['Chat', 'Security', 'Apps', 'Studio']
      },
      {
        id: 'cv-c2',
        type: 'comparison',
        title: 'Copilot Variants Comparison',
        content: `| Variant | Primary Use | Banking Applications |
|---------|-------------|---------------------|
| **Copilot Chat** | General summaries, explanations, policy translations | Daily research, document summarization, meeting prep |
| **Copilot for Security** | Defender/Sentinel correlation, KQL queries | SOC operations, threat hunting, incident response |
| **Copilot in Apps** | App-specific tasks in Outlook, Excel, Teams | Phishing analysis, Excel log analysis, meeting notes |
| **Copilot Studio** | Custom policy-safe copilots | Internal playbooks, customer-facing bots, specialized workflows |`
      },
      {
        id: 'cv-c3',
        type: 'text',
        title: 'Copilot Chat: Your Daily Assistant',
        content: 'Copilot Chat is your general-purpose assistant for summaries, explanations, and policy translations. Use it for research, drafting communications, understanding complex documents, and brainstorming. It accesses your Microsoft 365 data within your permissions.',
        level: 'intermediate'
      },
      {
        id: 'cv-c4',
        type: 'text',
        title: 'Copilot for Security: SOC Powerhouse',
        content: 'Copilot for Security integrates with Microsoft Defender and Sentinel. It correlates incidents, assists with KQL queries, explains alerts, and helps with threat hunting. Critical for banking SOC teams dealing with high alert volumes and sophisticated threats.',
        level: 'intermediate'
      },
      {
        id: 'cv-c5',
        type: 'text',
        title: 'Copilot in Apps: Embedded Intelligence',
        content: 'Copilot embedded in Outlook can analyze suspicious emails for phishing. In Excel, it can analyze transaction logs and identify anomalies. In Teams, it summarizes meetings and tracks action items. Each app context provides specialized capabilities.',
        level: 'intermediate'
      },
      {
        id: 'cv-c6',
        type: 'text',
        title: 'Copilot Studio: Build Your Own',
        content: 'Copilot Studio allows creating custom, policy-safe copilots for internal use. Banks can build copilots for specific playbooks (e.g., new account opening procedures), customer service bots that stay within approved responses, or specialized compliance assistants.',
        level: 'advanced'
      },
      {
        id: 'cv-c7',
        type: 'tip',
        title: 'Choosing the Right Variant',
        content: 'Ask yourself: Is this a security task? → Copilot for Security. Am I working in a specific app? → Use that app\'s Copilot. Do we need a custom solution? → Copilot Studio. Everything else? → Copilot Chat.'
      }
    ],
    realWorldExamples: [
      {
        id: 'cv-ex1',
        title: 'Multi-Variant Phishing Investigation',
        scenario: 'Suspicious email reported by executive targeting wire transfer',
        bankingContext: 'High-value target, potential BEC attack',
        copilotResponse: `Investigation flow using multiple variants:

1. **Copilot in Outlook**: Analyze email headers, identify sender spoofing indicators
2. **Copilot for Security**: Correlate sender with known threat actors in Defender, check if similar emails hit other users
3. **Copilot Chat**: Draft executive communication about the threat
4. **Copilot Studio bot**: (Pre-built) Guide employees through reporting procedure`,
        keyTakeaway: 'Complex scenarios often benefit from multiple Copilot variants working together.'
      },
      {
        id: 'cv-ex2',
        title: 'Building a Compliance Playbook Bot',
        scenario: 'Bank wants consistent guidance for account opening compliance checks',
        bankingContext: 'Regulatory requirements are complex; branch staff need accessible guidance',
        copilotResponse: `Copilot Studio Solution:
- Custom copilot trained on bank's CIP (Customer Identification Program) policies
- Walks staff through required documentation
- Flags high-risk scenarios for escalation
- Maintains audit trail of interactions
- Updates automatically when policies change`,
        keyTakeaway: 'Copilot Studio enables bank-specific solutions that maintain compliance guardrails.'
      }
    ],
    exercises: [
      {
        id: 'cv-ex1',
        title: 'Match the Variant',
        type: 'drag-drop',
        instructions: 'Match each banking task to the most appropriate Copilot variant.',
        data: {
          tasks: [
            { task: 'Summarize yesterday\'s board meeting', variant: 'Chat' },
            { task: 'Investigate a ransomware alert', variant: 'Security' },
            { task: 'Analyze Excel spreadsheet of transactions', variant: 'Apps' },
            { task: 'Create a loan application assistant', variant: 'Studio' },
            { task: 'Check if an email is phishing', variant: 'Apps' },
            { task: 'Write KQL query for failed logins', variant: 'Security' }
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'cv-q1',
        question: 'Which Copilot variant should a SOC analyst use to correlate Defender/Sentinel incidents?',
        options: [
          'Copilot Chat',
          'Copilot for Security',
          'Copilot in Apps',
          'Copilot Studio'
        ],
        correctAnswer: 1,
        explanation: 'Copilot for Security is specifically designed for security operations, integrating with Defender and Sentinel for incident correlation and threat analysis.',
        difficulty: 'intermediate'
      },
      {
        id: 'cv-q2',
        question: 'What is Copilot Studio used for?',
        options: [
          'Video editing and media production',
          'Building custom, policy-safe copilots for internal security playbooks',
          'Managing Microsoft 365 licenses',
          'Training machine learning models from scratch'
        ],
        correctAnswer: 1,
        explanation: 'Copilot Studio allows organizations to build custom copilots tailored to their specific workflows and policies, such as internal security playbooks.',
        difficulty: 'advanced'
      },
      {
        id: 'cv-q3',
        question: 'For analyzing a suspicious email attachment in Outlook, which Copilot is most appropriate?',
        options: [
          'Copilot Chat',
          'Copilot Studio',
          'Copilot in Apps (Outlook)',
          'None - email analysis requires manual review only'
        ],
        correctAnswer: 2,
        explanation: 'Copilot in Apps provides context-aware assistance within each application. Copilot in Outlook is designed for email-specific tasks like phishing analysis.',
        difficulty: 'intermediate'
      }
    ]
  },
  {
    id: 'advanced-scenarios',
    title: 'Advanced Banking Scenarios: Putting It All Together',
    shortTitle: 'Advanced Scenarios',
    icon: 'Briefcase',
    description: 'Apply all concepts in complex, realistic banking scenarios involving compliance, security, and operations.',
    duration: '30-40 min',
    difficulty: 'advanced',
    prerequisites: ['governed-assistant', 'fail-safe-design', 'security-boundaries', 'soc-operations', 'policy-translation', 'prompt-pattern', 'copilot-variants'],
    learningObjectives: [
      { id: 'as-1', text: 'Apply multiple Copilot concepts to complex scenarios', completed: false },
      { id: 'as-2', text: 'Navigate compliance-security-operations intersections', completed: false },
      { id: 'as-3', text: 'Develop judgment for Copilot-appropriate tasks', completed: false },
      { id: 'as-4', text: 'Design Copilot workflows for banking processes', completed: false }
    ],
    content: [
      {
        id: 'as-c1',
        type: 'concept',
        title: 'Integrated Copilot Strategy',
        content: 'Real banking operations require integrating all Copilot concepts: governance ensures compliance, fail-safe prevents errors, RBAC protects data, SOC capabilities secure operations, and proper prompting maximizes effectiveness. Advanced users orchestrate these seamlessly.',
        highlights: ['Integration', 'Orchestration', 'Judgment']
      },
      {
        id: 'as-c2',
        type: 'warning',
        title: 'The Limits of Copilot',
        content: 'Even with all features combined, Copilot cannot: make approval decisions, access unauthorized data regardless of prompt creativity, provide legal or regulatory advice (only summaries), replace human judgment in high-stakes situations, or guarantee accuracy for real-time market data.'
      }
    ],
    realWorldExamples: [
      {
        id: 'as-ex1',
        title: 'Regulatory Examination Response',
        scenario: 'OCC examiners arrive for surprise examination, requesting documentation on BSA/AML program',
        bankingContext: 'Time-sensitive, high-stakes regulatory interaction',
        copilotResponse: `Multi-Copilot Response Strategy:

1. **Copilot Chat**: Quickly summarize BSA/AML program documentation
2. **Policy Translation**: Convert technical SAR filing procedures to examiner-friendly format
3. **RBAC Awareness**: Ensure only appropriate staff access examination materials
4. **Copilot in Excel**: Analyze SAR filing statistics and trends
5. **Fail-Safe**: Copilot flags areas where it cannot provide definitive answers, directing to compliance team

Key: Time saved on documentation gathering, accuracy maintained through fail-safe design.`,
        keyTakeaway: 'Regulatory responses benefit from multiple Copilot capabilities while respecting governance boundaries.'
      },
      {
        id: 'as-ex2',
        title: 'Fraud Ring Investigation',
        scenario: 'Pattern detected suggesting coordinated fraud across multiple branches',
        bankingContext: 'Multi-branch investigation requiring careful data handling',
        copilotResponse: `Investigation Orchestration:

1. **Copilot for Security**: Correlate suspicious activity reports across branches
2. **RBAC Management**: Ensure investigation team has appropriate cross-branch access
3. **Prompt Pattern**: Structured queries to identify common patterns (ROLE: Fraud analyst, TASK: Identify common elements, SCOPE: Flagged transactions from branches A, B, C in past 90 days, FORMAT: Link analysis diagram)
4. **Policy Translation**: Prepare board briefing on investigation findings
5. **Copilot Studio**: Deploy custom bot for branch managers to report additional suspicious patterns

Key: Governance ensures investigation data stays protected while enabling effective analysis.`,
        keyTakeaway: 'Complex investigations require thoughtful orchestration of Copilot capabilities within strict governance.'
      }
    ],
    exercises: [
      {
        id: 'as-ex1',
        title: 'Design a Copilot Workflow',
        type: 'scenario-response',
        instructions: 'Design a complete Copilot workflow for this banking scenario, specifying which variants and concepts apply at each step.',
        data: {
          scenario: 'Your bank is launching a new mobile app. You need to: train customer service staff, prepare security monitoring, create compliance documentation, and build customer FAQ assistance.',
          components: ['Copilot Chat', 'Copilot for Security', 'Copilot in Apps', 'Copilot Studio', 'RBAC', 'Prompt Pattern', 'Policy Translation', 'Fail-Safe Design']
        }
      }
    ],
    quiz: [
      {
        id: 'as-q1',
        question: 'In a regulatory examination scenario, what is Copilot\'s primary value?',
        options: [
          'Answering examiner questions directly',
          'Accelerating documentation gathering while maintaining accuracy through fail-safe design',
          'Replacing the compliance team',
          'Automatically generating required reports'
        ],
        correctAnswer: 1,
        explanation: 'Copilot accelerates documentation gathering and preparation while its fail-safe design ensures accuracy - but compliance teams remain responsible for examiner interactions.',
        difficulty: 'advanced'
      },
      {
        id: 'as-q2',
        question: 'When investigating potential fraud across multiple branches, RBAC ensures that:',
        options: [
          'All investigators can see all data immediately',
          'Investigation data is appropriately protected while enabling authorized analysis',
          'Copilot automatically expands access for urgent investigations',
          'Branch managers cannot be involved in investigations'
        ],
        correctAnswer: 1,
        explanation: 'RBAC ensures that even urgent investigations respect data access boundaries, with appropriate permissions granted through proper channels.',
        difficulty: 'advanced'
      }
    ]
  }
];

// Helper function to get curriculum by difficulty
export const getCurriculumByDifficulty = (level: DifficultyLevel): LessonModule[] => {
  return COPILOT_CURRICULUM.filter(module => module.difficulty === level);
};

// Helper function to get prerequisites for a module
export const getPrerequisites = (moduleId: string): LessonModule[] => {
  const module = COPILOT_CURRICULUM.find(m => m.id === moduleId);
  if (!module) return [];
  return COPILOT_CURRICULUM.filter(m => module.prerequisites.includes(m.id));
};

// Helper function to check if prerequisites are completed
export const arePrerequisitesMet = (moduleId: string, completedModules: string[]): boolean => {
  const module = COPILOT_CURRICULUM.find(m => m.id === moduleId);
  if (!module) return false;
  return module.prerequisites.every(prereq => completedModules.includes(prereq));
};

// AI Tutor conversation starters for each module
export const TUTOR_PROMPTS: Record<string, string[]> = {
  'governed-assistant': [
    "What's the difference between Copilot and ChatGPT in a banking context?",
    "Can you explain the 'intern with compliance officer' analogy?",
    "Why can't Copilot make decisions for me?",
    "How does governance protect the bank?"
  ],
  'fail-safe-design': [
    "What happens when Copilot doesn't know something?",
    "Can you give me an example of AI hallucination in banking?",
    "Should I always trust Copilot's answers?",
    "How do I verify Copilot's information?"
  ],
  'security-boundaries': [
    "What is RBAC and why does it matter?",
    "Can I ask Copilot to access data I shouldn't see?",
    "How does Copilot know what I'm allowed to access?",
    "What happens if I need data outside my permissions?"
  ],
  'soc-operations': [
    "How does Copilot help with threat detection?",
    "What is KQL and how does Copilot help with it?",
    "Can Copilot automatically respond to security incidents?",
    "How does Copilot prioritize security alerts?"
  ],
  'policy-translation': [
    "How do I explain technical policies to executives?",
    "Can Copilot write regulatory responses?",
    "How do I ensure translations are accurate?",
    "What format works best for board presentations?"
  ],
  'prompt-pattern': [
    "What makes a good Copilot prompt?",
    "Why is SCOPE important in my prompts?",
    "Can you help me write a prompt for [specific task]?",
    "What are common prompting mistakes?"
  ],
  'copilot-variants': [
    "Which Copilot should I use for security analysis?",
    "What can Copilot Studio do?",
    "How do I analyze suspicious emails with Copilot?",
    "Can I build a custom copilot for my team?"
  ],
  'advanced-scenarios': [
    "How do I handle a regulatory examination with Copilot?",
    "What's the best approach for fraud investigations?",
    "How do multiple Copilot variants work together?",
    "What tasks should I NOT use Copilot for?"
  ]
};
