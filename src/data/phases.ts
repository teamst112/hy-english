import type { DailyScheduleBlock, PhaseInfo } from '../types/curriculum';

export const DAILY_SCHEDULE: DailyScheduleBlock[] = [
  {
    id: 'review',
    activity: 'Review previous lesson & vocabulary',
    vietnameseLabel: 'Ôn tập bài cũ và từ vựng',
    minutes: 5,
    description: 'Recall 5–8 key words from yesterday and say 2 summary sentences aloud.',
  },
  {
    id: 'listening_dictation',
    activity: 'Listening + Dictation',
    vietnameseLabel: 'Nghe hiểu và Chép chính tả',
    minutes: 15,
    description: 'Listen without transcript first, identify main ideas, then dictate target sentences.',
  },
  {
    id: 'shadowing',
    activity: 'Shadowing (American English)',
    vietnameseLabel: 'Nhại giọng theo audio Mỹ',
    minutes: 15,
    description: 'Imitate rhythm, linking sounds, and intonation sentence by sentence.',
  },
  {
    id: 'grammar_vocab',
    activity: 'Grammar + Vocabulary',
    vietnameseLabel: 'Ngữ pháp và Từ vựng trọng tâm',
    minutes: 10,
    description: 'Study practical sentence structures and workplace expressions in context.',
  },
  {
    id: 'speaking',
    activity: 'Speaking & Reflex Practice',
    vietnameseLabel: 'Phản xạ nói câu hoàn chỉnh',
    minutes: 15,
    description: 'Answer workplace questions aloud in full sentences and complete role-play tasks.',
  },
];

export const PHASES: PhaseInfo[] = [
  {
    id: 1,
    title: 'Phase 1: Daily Office English',
    dayStart: 1,
    dayEnd: 30,
    levelRange: 'A1+ → A2 Foundation',
    goal: 'Understand simple daily conversations and communicate basic information at work.',
    description:
      'Build daily listening confidence with short, clear American English sentences (3–6 words). Cover introductions, routines, time, requests, meetings, tasks, priorities, and deadlines.',
    objectives: [
      'Introduce yourself, your role as an IT Manager, and your department clearly',
      'Ask and answer basic office questions using Present Simple, be, have, and can',
      'Understand 30–60 second slow, clear workplace dialogues without translating word-by-word',
      'Report completed tasks, pending work, priorities, and deadlines in short sentences',
    ],
    sentenceProfile: '3–6 words/sentence · Present Simple, be, have, can',
    dialogueLength: '30–60 sec · Slow & clear American English',
  },
  {
    id: 2,
    title: 'Phase 2: Workplace Communication',
    dayStart: 31,
    dayEnd: 60,
    levelRange: 'A2 Core',
    goal: 'Understand workplace conversations and communicate more naturally across teams.',
    description:
      'Expand to 5–10 word sentences using Present Continuous and Past Simple. Practice daily stand-ups, explaining delays, online calls, confirming details, and giving feedback.',
    objectives: [
      'Participate comfortably in daily stand-up updates and cross-team check-ins',
      'Explain schedule changes, delays, and workload balance politely',
      'Handle phone and online meetings: confirm, clarify, and summarize information',
      'Give and receive constructive workplace feedback naturally',
    ],
    sentenceProfile: '5–10 words/sentence · Present Simple, Continuous, Past Simple',
    dialogueLength: '60–90 sec · Natural clear speaking pace',
  },
  {
    id: 3,
    title: 'Phase 3: IT & Technical English',
    dayStart: 61,
    dayEnd: 90,
    levelRange: 'A2 → A2+',
    goal: 'Understand and explain common IT systems, incidents, and technical situations.',
    description:
      'Master practical IT infrastructure, servers, deployments, bug reports, troubleshooting, APIs, UAT, and production performance in clear spoken English.',
    objectives: [
      'Describe infrastructure, networks, servers, databases, and access permissions',
      'Report bugs, investigate system errors, and explain troubleshooting steps',
      'Communicate clearly during incidents, deployments, and UAT testing cycles',
      'Translate technical issues into clear updates for non-technical stakeholders',
    ],
    sentenceProfile: 'Technical explanations · Common IT collocations & modals',
    dialogueLength: '90–120 sec · Normal conversational speed',
  },
  {
    id: 4,
    title: 'Phase 4: IT Project Management',
    dayStart: 91,
    dayEnd: 120,
    levelRange: 'A2+ → B1 Transition',
    goal: 'Communicate confidently in project planning, tracking, and stakeholder meetings.',
    description:
      'Practice project scope, milestones, resource allocation, risk management, UAT coordination, and executive status reporting in 2–3 minute dialogues.',
    objectives: [
      'Present project objectives, scope, milestones, and team task assignments',
      'Run daily and weekly project meetings and ask sharp follow-up questions',
      'Explain project delays, risk mitigation plans, and priority trade-offs',
      'Coordinate deliverables, UAT sign-off, and go-live readiness with confidence',
    ],
    sentenceProfile: 'Structured updates · Future forms, conditionals, passive basics',
    dialogueLength: '2–3 min · Connected speech & follow-up Q&A',
  },
  {
    id: 5,
    title: 'Phase 5: Problem Solving & Professional Discussion',
    dayStart: 121,
    dayEnd: 150,
    levelRange: 'Strong A2 → B1',
    goal: 'Explain root causes, compare solutions, and handle longer workplace discussions.',
    description:
      'Develop analytical speaking skills: root-cause explanations, comparing options, business impact, deadline negotiation, automation, AI adoption, and conflict resolution.',
    objectives: [
      'Explain root causes and business impact clearly under pressure',
      'Compare technical alternatives and justify practical recommendations',
      'Negotiate realistic deadlines, scope, and resource constraints professionally',
      'Discuss process automation, AI workflows, and data insights with clarity',
    ],
    sentenceProfile: 'Complex sentences · Cause/effect, comparisons, recommendations',
    dialogueLength: '2–4 min · Multi-turn workplace discussions',
  },
  {
    id: 6,
    title: 'Phase 6: Professional Communication',
    dayStart: 151,
    dayEnd: 180,
    levelRange: 'B1 Operational Readiness',
    goal: 'Lead meetings, present solutions, and communicate naturally with global teams and clients.',
    description:
      'Integrate listening and speaking fluency in realistic 3–5 minute IT leadership scenarios: leading meetings, presenting architecture and AI transformation, and handling tough client Q&A.',
    objectives: [
      'Lead daily stand-ups, weekly project syncs, and executive status reviews',
      'Present IT architecture, automation proposals, and KPI outcomes clearly',
      'Communicate smoothly with foreign managers and international customers',
      'Respond spontaneously to unexpected questions in a full workplace simulation',
    ],
    sentenceProfile: 'Spontaneous fluency · Leadership & executive communication',
    dialogueLength: '3–5 min · Authentic meetings & presentations',
  },
];
