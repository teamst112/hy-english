import type { Lesson } from '../types/curriculum';

export const PHASE_4_LESSONS: Lesson[] = [
  {
    day: 91,
    phase: 4,
    title: 'Weekly Review & Project Introduction',
    topic: 'Week 13 Review + Launching an IT project kickoff clearly',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Bridge Phase 3 technical fluency into Phase 4 project management with a clear project introduction.',
      'Explain project purpose, timeline, and key stakeholders in 2-minute dialogues.',
      'Consolidate weekly listening and dictation skills on longer project kickoff passages.',
    ],
    vocabulary: [
      { word: 'kickoff', pronunciation: '/ˈkɪkɔːf/', meaning: 'buổi khởi động dự án', example: 'Welcome to our ERP kickoff meeting.' },
      { word: 'initiative', pronunciation: '/ɪˈnɪʃətɪv/', meaning: 'sáng kiến / dự án trọng điểm', example: 'This Q3 initiative modernizes billing.' },
      { word: 'sponsor', pronunciation: '/ˈspɑːnsər/', meaning: 'lãnh đạo bảo trợ dự án', example: 'Our CFO is the project sponsor.' },
      { word: 'overview', pronunciation: '/ˈoʊvərvjuː/', meaning: 'tổng quan', example: 'Let me share a quick project overview.' },
      { word: 'phase', pronunciation: '/feɪz/', meaning: 'giai đoạn', example: 'We split delivery into three phases.' },
      { word: 'roll out', pronunciation: '/roʊl aʊt/', meaning: 'triển khai diện rộng', example: 'We will roll out the portal in June.' },
    ],
    expressions: [
      { sentence: 'Today we’re kicking off our new cloud migration project.', translation: 'Hôm nay chúng ta khởi động dự án chuyển đổi lên cloud mới.', usage: 'Mở đầu cuộc họp kickoff dự án.' },
      { sentence: 'The main purpose of this initiative is faster customer onboarding.', translation: 'Mục đích chính của dự án này là giúp tiếp nhận khách hàng nhanh hơn.', usage: 'Giới thiệu lý do tồn tại của dự án.' },
      { sentence: 'We will deliver the project in two clear phases.', translation: 'Chúng ta sẽ bàn giao dự án theo hai giai đoạn rõ ràng.', usage: 'Giới thiệu lộ trình tổng thể.' },
    ],
    grammar: {
      topic: 'Future Plans with "be going to" & "aim to + Verb"',
      explanation: 'Khi giới thiệu dự án mới đã có kế hoạch rõ ràng, dùng "We are going to + V" (sẽ làm) hoặc "This project aims to + V" (dự án hướng tới mục tiêu...).',
      examples: [
        'We are going to replace the legacy CRM.',
        'This project aims to cut manual work by 30%.',
        'Phase 1 is going to launch in eight weeks.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 13 Listening & Review)',
      audioLength: '2 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen twice without transcript to a 2-minute IT project kickoff introduction.',
        'Note: (1) Project name, (2) Business purpose, (3) Number of phases, (4) Project sponsor.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 project kickoff sentences accurately.',
      ],
      target: 'Week 13 kickoff & review dictation (5 lines)',
      sentences: [
        'Welcome to our Q3 project kickoff.',
        'This initiative aims to upgrade billing.',
        'We are going to deliver three phases.',
        'Finance and IT will partner closely.',
        'Let’s review our technical goals first.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 2-minute kickoff speech with confident, welcoming executive energy.',
      ],
      target: '2-minute IT project kickoff opening',
      connectedSpeechTip: 'In "going to", native speakers smoothly say "gonna" (/ˈɡənə/) in casual speech, while "going to" stays clear in formal kickoffs.',
    },
    speaking: {
      questions: [
        'What IT project is your team currently running or planning?',
        'Why is this project important for your company?',
      ],
      tasks: [
        'Week 13 Review & Kickoff Task: Deliver a 90-second project introduction covering project name, purpose, team members, and phases.',
      ],
    },
    parroto: {
      grammar: 'Future Intentions ("be going to" & "aim to").',
      dictation: 'Transcribe 5 project kickoff sentences.',
      shadowing: 'Shadow a 2-minute project kickoff briefing.',
      speaking: 'Deliver a 90-second project introduction speech aloud.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Understand project purpose, phases, and stakeholders in a 2-minute kickoff audio.',
      dictationTest: 'Achieve ≥ 90% accuracy on 5 project introduction lines.',
      shadowingCheck: 'Project confident leadership tone at normal speed.',
      speakingTest: 'Deliver a clear 90-second IT project introduction.',
      vocabularyGrammarReview: 'Transition smoothly from Phase 3 technical terms to Phase 4 "aim to / going to".',
      selfEvaluation: [
        'I can open a project kickoff meeting and explain why the project matters.',
      ],
    },
    outcome: 'You can kick off an IT project clearly and have completed Week 13 review.',
  },
  {
    day: 92,
    phase: 4,
    title: 'Project Objectives and Success Criteria',
    topic: 'Defining measurable goals, KPIs & expected outcomes',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'State clear, measurable project objectives using business outcomes.',
      'Distinguish between activities ("build an app") and outcomes ("cut processing time by 40%").',
      'Catch target KPIs and success metrics in 2-minute dialogues.',
    ],
    vocabulary: [
      { word: 'objective', pronunciation: '/əbˈdʒektɪv/', meaning: 'mục tiêu cụ thể', example: 'Our primary objective is higher uptime.' },
      { word: 'success criteria', pronunciation: '/səkˈses kraɪˈtɪriə/', meaning: 'tiêu chí đánh giá thành công', example: 'Let’s agree on success criteria.' },
      { word: 'measurable', pronunciation: '/ˈmeʒərəbl/', meaning: 'đo lường được', example: 'Set measurable goals for Phase 1.' },
      { word: 'streamline', pronunciation: '/ˈstriːmlaɪn/', meaning: 'tinh gọn, tối ưu quy trình', example: 'This tool streamlines invoice approvals.' },
      { word: 'reduce', pronunciation: '/rɪˈduːs/', meaning: 'cắt giảm', example: 'We aim to reduce manual errors.' },
      { word: 'target', pronunciation: '/ˈtɑːrɡɪt/', meaning: 'chỉ tiêu mục tiêu', example: 'Our target is under two seconds.' },
    ],
    expressions: [
      { sentence: 'Our key objective is to automate weekly reporting.', translation: 'Mục tiêu chính của chúng tôi là tự động hóa báo cáo tuần.', usage: 'Nêu mục tiêu dự án ngắn gọn.' },
      { sentence: 'Success means reducing support tickets by thirty percent.', translation: 'Thành công nghĩa là giảm 30% lượng ticket hỗ trợ.', usage: 'Định nghĩa tiêu chí thành công đo lường được.' },
      { sentence: 'We want to streamline how HR approves requests.', translation: 'Chúng tôi muốn tinh gọn quy trình HR phê duyệt yêu cầu.', usage: 'Nêu lợi ích vận hành.' },
      { sentence: 'How will we measure success after launch?', translation: 'Chúng ta sẽ đo lường thành công sau khi ra mắt bằng cách nào?', usage: 'Đặt câu hỏi chiến lược trong họp dự án.' },
    ],
    grammar: {
      topic: 'Infinitives of Purpose ("Our goal is to + V", "in order to + V")',
      explanation: 'Dùng "Our goal/objective is to + động từ nguyên thể" hoặc "in order to + V" để diễn đạt mục tiêu rõ ràng, trang trọng.',
      examples: [
        'Our main objective is to eliminate manual entry.',
        'We built this portal in order to speed up approvals.',
        'The target is to reach 99.9% reliability.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a PM and Director setting project objectives and note the 3 measurable targets.',
        'Listen again and catch "streamline", "measurable", and "criteria".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 project-objective sentences accurately.',
      ],
      target: '5 measurable objective lines',
      sentences: [
        'Our objective is to streamline onboarding.',
        'We aim to reduce manual errors.',
        'Success criteria must be clearly measurable.',
        'The target is fifty percent faster.',
        'How will we measure launch success?',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "criteria" (/kraɪˈtɪriə/) and "streamline" (/ˈstriːmlaɪn/) crisply.',
        'Shadow all 5 lines cleanly.',
      ],
      target: '5 outcome-focused goal statements',
      connectedSpeechTip: 'In "Our goal is to", reduce "to" to /tə/: /aʊr ɡoʊl ɪz tə/.',
    },
    speaking: {
      questions: [
        'What are the top 2 objectives of your current IT project?',
        'How do you measure if an internal software rollout succeeded?',
      ],
      tasks: [
        'State 3 measurable project objectives aloud using "Our primary objective is to...", "in order to...", and exact numbers.',
      ],
    },
    parroto: {
      grammar: 'Infinitives of Purpose ("is to + V" / "in order to").',
      dictation: 'Transcribe 5 sentences defining project objectives and KPIs.',
      shadowing: 'Shadow a 2-minute goal-alignment discussion.',
      speaking: 'Present 3 measurable project objectives for a 60-second briefing.',
    },
    outcome: 'You can articulate clear, measurable IT project objectives and success criteria.',
  },
  {
    day: 93,
    phase: 4,
    title: 'Project Scope and Boundaries',
    topic: 'In-scope vs out-of-scope & preventing scope creep',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Define clearly what is in scope and out of scope for a project phase.',
      'Push back politely on scope creep using agreed phase boundaries.',
      'Understand scope-negotiation dialogues in 2-minute calls.',
    ],
    vocabulary: [
      { word: 'in scope', pronunciation: '/ɪn skoʊp/', meaning: 'nằm trong phạm vi dự án', example: 'Mobile login is in scope for Phase 1.' },
      { word: 'out of scope', pronunciation: '/aʊt əv skoʊp/', meaning: 'ngoài phạm vi dự án', example: 'Custom analytics is out of scope now.' },
      { word: 'scope creep', pronunciation: '/skoʊp kriːp/', meaning: 'tình trạng phình to phạm vi không kiểm soát', example: 'We must avoid scope creep.' },
      { word: 'deliverable', pronunciation: '/dɪˈlɪvərəbl/', meaning: 'sản phẩm / đầu mục bàn giao', example: 'We agreed on five core deliverables.' },
      { word: 'defer', pronunciation: '/dɪˈfɜːr/', meaning: 'hoãn sang giai đoạn sau', example: 'Let’s defer that feature to Phase 2.' },
      { word: 'boundary', pronunciation: '/ˈbaʊndri/', meaning: 'ranh giới phạm vi', example: 'Clear scope boundaries protect deadlines.' },
    ],
    expressions: [
      { sentence: 'User management is in scope, while billing is out of scope.', translation: 'Quản lý người dùng nằm trong phạm vi, còn thanh toán nằm ngoài phạm vi.', usage: 'Phân định rạch ròi hạng mục.' },
      { sentence: 'To avoid scope creep, let’s keep Phase 1 focused.', translation: 'Để tránh phình phạm vi, hãy giữ Giai đoạn 1 thật tập trung.', usage: 'Bảo vệ tiến độ nhóm.' },
      { sentence: 'That’s a great idea, so let’s defer it to Phase 2.', translation: 'Ý tưởng đó rất hay, nên mình dời nó sang Giai đoạn 2 nhé.', usage: 'Từ chối khéo yêu cầu phát sinh giữa chừng.' },
      { sentence: 'Adding extra reports would expand our original scope.', translation: 'Thêm báo cáo sẽ làm phình phạm vi ban đầu của chúng ta.', usage: 'Cảnh báo tác động khi thêm việc.' },
    ],
    grammar: {
      topic: 'Contrasting Clauses with "while / whereas" & Conditional "would"',
      explanation: 'Dùng "while" (trong khi) để đặt 2 mục cạnh nhau cho rõ phạm vi: "Feature A is in scope, while Feature B is out of scope." Dùng "would + V" để nói giả định tác động nếu thêm việc.',
      examples: [
        'Phase 1 covers web, whereas mobile comes in Phase 2.',
        'Adding SSO now would delay launch by three weeks.',
        'These three deliverables are locked in scope.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a scope alignment call and divide the 4 requested features into "In Scope" vs "Phase 2 / Out of Scope".',
        'Listen again and catch "defer" and "scope creep".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 project-scope management sentences accurately.',
      ],
      target: '5 scope boundary lines',
      sentences: [
        'Single sign-on is currently out of scope.',
        'Let’s protect the team from scope creep.',
        'We locked five key project deliverables.',
        'Defer nice-to-have features to Phase 2.',
        'Expanding scope would push our deadline.',
      ],
    },
    shadowing: {
      instructions: [
        'Use a firm, polite, diplomatic tone when saying "out of scope" and "defer".',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 confident scope-control statements',
      connectedSpeechTip: '"Out of scope" reduces "of" to /ə/: /aʊɾə skoʊp/.',
    },
    speaking: {
      questions: [
        'How do you politely say no to a mid-project feature request without hurting the relationship?',
        'Why is defining "out of scope" just as important as defining "in scope"?',
      ],
      tasks: [
        'Respond to a stakeholder asking for an extra dashboard mid-sprint: praise the idea, state it is out of scope for Phase 1, explain the delay impact with "would", and propose deferring it to Phase 2.',
      ],
    },
    parroto: {
      grammar: '"While / Whereas" & Second Conditional "would" for Scope Impact.',
      dictation: 'Transcribe 5 sentences managing project scope.',
      shadowing: 'Shadow a 2-minute scope-negotiation meeting.',
      speaking: 'Politely defer an out-of-scope request to Phase 2 in 45 seconds.',
    },
    outcome: 'You can define in-scope vs out-of-scope deliverables and push back on scope creep professionally.',
  },
  {
    day: 94,
    phase: 4,
    title: 'Project Planning and Work Breakdown',
    topic: 'Breaking big goals into tasks, estimates & dependencies',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Explain how a project plan breaks down into workstreams, estimates, and dependencies.',
      'Estimate task effort in days or story points clearly.',
      'Understand planning sessions in 2–3 minute recordings.',
    ],
    vocabulary: [
      { word: 'break down', pronunciation: '/breɪk daʊn/', meaning: 'chia nhỏ (đầu việc)', example: 'Let’s break down this epic into tasks.' },
      { word: 'estimate', pronunciation: '/ˈestɪmət/', meaning: 'ước lượng (thời gian/nỗ lực)', example: 'Give a rough estimate in days.' },
      { word: 'dependency', pronunciation: '/dɪˈpendənsi/', meaning: 'mối phụ thuộc giữa các việc', example: 'Frontend has a dependency on APIs.' },
      { word: 'buffer', pronunciation: '/ˈbʌfər/', meaning: 'thời gian dự phòng rủi ro', example: 'Always add a two-day buffer.' },
      { word: 'sequence', pronunciation: '/ˈsiːkwəns/', meaning: 'trình tự thực hiện', example: 'Check the sequence of tasks.' },
      { word: 'parallel', pronunciation: '/ˈpærəlel/', meaning: 'chạy song song cùng lúc', example: 'Design and backend can run in parallel.' },
    ],
    expressions: [
      { sentence: 'Let’s break this project down into weekly tasks.', translation: 'Hãy chia nhỏ dự án này thành các đầu việc theo tuần.', usage: 'Khởi động lập kế hoạch chi tiết.' },
      { sentence: 'Design and database work can run in parallel.', translation: 'Thiết kế và làm database có thể chạy song song.', usage: 'Tối ưu hóa lịch trình dự án.' },
      { sentence: 'We added a three-day buffer before UAT for bug fixes.', translation: 'Chúng tôi đã thêm 3 ngày dự phòng trước UAT để sửa lỗi.', usage: 'Giải thích thời gian dự phòng hợp lý.' },
      { sentence: 'What’s your rough estimate for building the login API?', translation: 'Ước lượng sơ bộ của bạn để làm API đăng nhập là bao lâu?', usage: 'Hỏi kỹ sư ước lượng thời gian.' },
    ],
    grammar: {
      topic: 'Planning Expressions: "depend on", "in parallel", & "take + [time] + to + V"',
      explanation: 'Dùng "It will take [ai đó] [bao lâu] to [làm gì]" để nói thời gian ước lượng cực kỳ chuẩn xác (It will take two devs four days to finish testing).',
      examples: [
        'It takes three days to migrate the database.',
        'Frontend testing depends on API completion.',
        'We can run these two tracks in parallel.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a 2.5-minute planning session and note: (1) Which tasks run in parallel, (2) Which task has a dependency, (3) How much buffer was added.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 project-planning sentences accurately.',
      ],
      target: '5 work-breakdown & estimation lines',
      sentences: [
        'Break the milestone into smaller tasks.',
        'It takes five days to integrate.',
        'Frontend work depends on backend endpoints.',
        'Both teams can work in parallel.',
        'Include a small buffer for testing.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce noun "estimate" (/ˈestɪmət/) vs verb "estimate" (/ˈestɪmeɪt/) cleanly.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 structured planning statements',
      connectedSpeechTip: '"Break down" and "depend on" link smoothly across the word boundaries.',
    },
    speaking: {
      questions: [
        'Why do experienced IT managers always include a buffer in project plans?',
        'Which tasks in a software project can run in parallel?',
      ],
      tasks: [
        'Walk through a 5-sentence mini project plan for launching a company portal (breakdown, parallel tracks, dependency, estimate, buffer).',
      ],
    },
    parroto: {
      grammar: '"It takes [time] to [verb]" & Dependency Patterns.',
      dictation: 'Transcribe 5 project planning and estimation lines.',
      shadowing: 'Shadow a 2.5-minute sprint/project planning call.',
      speaking: 'Present a 60-second project task breakdown with estimates and buffers.',
    },
    outcome: 'You can break down projects, discuss estimates, map dependencies, and plan parallel workstreams.',
  },
  {
    day: 95,
    phase: 4,
    title: 'Task Assignment and Delegation',
    topic: 'Delegating clearly with expectations, authority & support',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Delegate technical and non-technical tasks clearly with context and deadlines.',
      'Check if a teammate has questions or needs support after delegating.',
      'Use "I’d like you to lead...", "take ownership of", and "check in with me".',
    ],
    vocabulary: [
      { word: 'delegate', pronunciation: '/ˈdelɪɡeɪt/', meaning: 'ủy quyền, giao phó việc', example: 'Learn to delegate routine tasks.' },
      { word: 'take the lead on', pronunciation: '/teɪk ðə liːd ɑːn/', meaning: 'đứng ra chủ trì việc gì', example: 'Can you take the lead on QA?' },
      { word: 'expectations', pronunciation: '/ˌekspekˈteɪʃnz/', meaning: 'kỳ vọng, yêu cầu đầu ra', example: 'Set clear expectations upfront.' },
      { word: 'pair up with', pronunciation: '/per ʌp wɪð/', meaning: 'ghép cặp làm cùng với', example: 'Pair up with Huy on deployment.' },
      { word: 'reach out', pronunciation: '/riːtʃ aʊt/', meaning: 'chủ động liên hệ', example: 'Reach out if you hit blockers.' },
      { word: 'empower', pronunciation: '/ɪmˈpaʊər/', meaning: 'trao quyền chủ động', example: 'We empower seniors to decide.' },
    ],
    expressions: [
      { sentence: 'I’d like you to take the lead on API testing.', translation: 'Tôi muốn bạn đứng ra chủ trì phần kiểm thử API.', usage: 'Giao quyền phụ trách chính cho nhân sự.' },
      { sentence: 'Please pair up with Minh so you can finish faster.', translation: 'Hãy phối hợp cùng Minh để xong nhanh hơn nhé.', usage: 'Sắp xếp ghép cặp hỗ trợ.' },
      { sentence: 'My main expectation is clean test logs by Thursday.', translation: 'Kỳ vọng chính của tôi là có log test sạch sẽ trước thứ Năm.', usage: 'Nêu rõ tiêu chuẩn đầu ra khi giao việc.' },
      { sentence: 'Reach out anytime if you need help unblocking this.', translation: 'Cứ chủ động liên hệ tôi bất cứ lúc nào nếu cần gỡ vướng nhé.', usage: 'Thể hiện sự hỗ trợ của người quản lý.' },
    ],
    grammar: {
      topic: 'Polite Delegation: "I’d like [someone] to + V" & "Would you mind + V-ing?"',
      explanation: 'Là IT Manager, thay vì ra lệnh khô khan, dùng "I’d like you to + V" (Tôi muốn bạn...) hoặc "Could you take ownership of...?" nghe vừa tôn trọng vừa rõ ràng.',
      examples: [
        'I’d like Lan to coordinate with Finance.',
        'Can you take ownership of the security checklist?',
        'Let’s check back in on Wednesday afternoon.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to an IT Manager assigning 3 tasks to team members and note each person’s task and deadline.',
        'Listen again and catch "take the lead on" and "pair up with".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 task-delegation sentences accurately.',
      ],
      target: '5 delegation & coaching lines',
      sentences: [
        'I would like you to lead.',
        'Please take ownership of UAT prep.',
        'Pair up with Tuan on security.',
        'Clear expectations prevent late surprises.',
        'Reach out early if anything blocks.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep a trusting, encouraging manager tone.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 empowering delegation lines',
      connectedSpeechTip: '"Pair up with" links smoothly as /per ʌp wɪð/, and "take the lead on" flows cleanly without stopping.',
    },
    speaking: {
      questions: [
        'What makes task delegation successful in an IT team?',
        'How do you assign a complex task to a mid-level developer?',
      ],
      tasks: [
        'Delegate a real task aloud in 45 seconds: explain the task, why you picked them, the clear deliverable/deadline, and how to reach out for help.',
      ],
    },
    parroto: {
      grammar: '"I’d like [someone] to + V" for Delegation.',
      dictation: 'Transcribe 5 sentences assigning team tasks clearly.',
      shadowing: 'Shadow a 2-minute task assignment conversation.',
      speaking: 'Delegate an upcoming testing or migration task clearly to a developer aloud.',
    },
    outcome: 'You can delegate work clearly with ownership, expectations, and supportive follow-up.',
  },
  {
    day: 96,
    phase: 4,
    title: 'Project Schedules and Timelines',
    topic: 'Gantt stages, critical path, target dates & schedule buffers',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Walk stakeholders through a multi-week or multi-month project schedule.',
      'Explain critical path tasks that directly control the launch date.',
      'Understand schedule review conversations in 2–3 minute calls.',
    ],
    vocabulary: [
      { word: 'timeline', pronunciation: '/ˈtaɪmlaɪn/', meaning: 'dòng thời gian / lộ trình', example: 'Here is our eight-week timeline.' },
      { word: 'critical path', pronunciation: '/ˈkrɪtɪkl pæθ/', meaning: 'chuỗi công việc găng quyết định ngày kết thúc', example: 'API work is on the critical path.' },
      { word: 'kick off', pronunciation: '/kɪk ɔːf/', meaning: 'bắt đầu triển khai', example: 'Design kicks off on May 1st.' },
      { word: 'wrap up', pronunciation: '/ræp ʌp/', meaning: 'hoàn tất', example: 'Development wraps up Week 4.' },
      { word: 'tentative', pronunciation: '/ˈtentətɪv/', meaning: 'dự kiến (chưa chốt cứng)', example: 'June 15th is a tentative launch date.' },
      { word: 'slip', pronunciation: '/slɪp/', meaning: 'bị trượt (lịch trình)', example: 'Our schedule slipped by three days.' },
    ],
    expressions: [
      { sentence: 'Development runs from Week 2 through Week 5.', translation: 'Giai đoạn phát triển kéo dài từ Tuần 2 đến hết Tuần 5.', usage: 'Trình bày khoảng thời gian của từng giai đoạn.' },
      { sentence: 'Any delay on the critical path pushes the launch date.', translation: 'Mọi chậm trễ trên đường găng sẽ đẩy lùi ngày ra mắt.', usage: 'Giải thích tầm quan trọng của các việc then chốt.' },
      { sentence: 'Right now, June 20th is a tentative target date.', translation: 'Hiện tại, ngày 20/6 là ngày mục tiêu dự kiến.', usage: 'Nêu mốc ngày khi chưa chốt cứng 100%.' },
      { sentence: 'We cannot afford to let the UAT window slip.', translation: 'Chúng ta không thể để khung thời gian UAT bị trượt thêm.', usage: 'Nhấn mạnh giữ đúng lịch.' },
    ],
    grammar: {
      topic: 'Duration Prepositions ("from X through Y", "over the next two weeks", "by Week 6")',
      explanation: 'Dùng "from Week 2 through Week 5" (từ tuần 2 đến hết tuần 5—kiểu Mỹ cực hay dùng "through" để bao gồm cả tuần cuối!).',
      examples: [
        'QA runs from Monday through Thursday.',
        'Over the next three weeks, we will migrate data.',
        'Code freeze begins by Week 6.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a 6-week project timeline briefing and jot down the dates for Design, Dev, UAT, and Tentative Launch.',
        'Listen again and catch "through", "critical path", and "tentative".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 project timeline sentences accurately.',
      ],
      target: '5 project schedule lines',
      sentences: [
        'Development runs from May through June.',
        'This task sits on critical path.',
        'June twentieth is our tentative date.',
        'Don’t let the UAT schedule slip.',
        'We wrap up testing next Friday.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "tentative" clearly (/ˈtentətɪv/) and stress week/month markers.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 clear project schedule statements',
      connectedSpeechTip: 'In "from May through June", hold "through" cleanly (/θruː/) so listeners distinguish it from "to".',
    },
    speaking: {
      questions: [
        'What does "critical path" mean in project management?',
        'How do you share a tentative launch date without making an unsafe promise?',
      ],
      tasks: [
        'Present a 6-week project timeline aloud in 45–60 seconds covering Kickoff, Dev, QA, UAT, and Tentative Go-Live.',
      ],
    },
    parroto: {
      grammar: 'Schedule Prepositions (from...through / over the next / by).',
      dictation: 'Transcribe 5 project timeline and critical-path lines.',
      shadowing: 'Shadow a 2.5-minute project schedule walkthrough.',
      speaking: 'Present a 6-week IT project timeline clearly aloud.',
    },
    outcome: 'You can present multi-week project timelines, critical paths, and tentative target dates.',
  },
  {
    day: 97,
    phase: 4,
    title: 'Project Milestones and Checkpoints',
    topic: 'Tracking major checkpoints & celebrating milestone completion',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Define clear project milestones (Design Freeze, Code Complete, UAT Sign-off, Go-Live).',
      'Report milestone achievement or risk clearly to stakeholders.',
      'Understand milestone review calls in 2–3 minute dialogues.',
    ],
    vocabulary: [
      { word: 'milestone', pronunciation: '/ˈmaɪlstoʊn/', meaning: 'cột mốc quan trọng của dự án', example: 'We hit our first major milestone.' },
      { word: 'checkpoint', pronunciation: '/ˈtʃekpɔɪnt/', meaning: 'điểm kiểm tra tiến độ', example: 'Friday is our mid-sprint checkpoint.' },
      { word: 'sign-off', pronunciation: '/ˈsaɪn ɔːf/', meaning: 'chữ ký/xác nhận nghiệm thu', example: 'Milestone 2 requires client sign-off.' },
      { word: 'on schedule', pronunciation: '/ɑːn ˈskedʒuːl/', meaning: 'đúng lịch', example: 'Milestone 1 finished on schedule.' },
      { word: 'achieve', pronunciation: '/əˈtʃiːv/', meaning: 'đạt được', example: 'We achieved 100% test coverage.' },
      { word: 'key deliverable', pronunciation: '/kiː dɪˈlɪvərəbl/', meaning: 'hạng mục bàn giao then chốt', example: 'API docs are a key deliverable.' },
    ],
    expressions: [
      { sentence: 'We’ve officially reached our Code Complete milestone.', translation: 'Chúng ta đã chính thức đạt cột mốc Hoàn tất code.', usage: 'Thông báo đạt cột mốc lớn cho dự án.' },
      { sentence: 'Our next checkpoint is UAT sign-off on June 10th.', translation: 'Điểm kiểm tra tiếp theo là nghiệm thu UAT vào ngày 10/6.', usage: 'Hướng sự chú ý vào cột mốc kế tiếp.' },
      { sentence: 'All key deliverables for Phase 1 have been approved.', translation: 'Mọi hạng mục bàn giao chính của Giai đoạn 1 đã được duyệt.', usage: 'Chốt nghiệm thu giai đoạn.' },
      { sentence: 'We hit this milestone right on schedule thanks to the team.', translation: 'Chúng tôi đạt mốc này đúng hạn nhờ nỗ lực của cả nhóm.', usage: 'Ghi nhận công sức đội ngũ.' },
    ],
    grammar: {
      topic: 'Present Perfect for Milestone Achievements ("We’ve reached...", "We’ve hit...")',
      explanation: 'Khi thông báo vừa đạt được một cột mốc quan trọng (kết quả có ý nghĩa ngay hiện tại), dùng Present Perfect: "We have reached Milestone 2" hoặc "We’ve hit our target".',
      examples: [
        'We have completed Milestone 1 on time.',
        'The team has achieved all security targets.',
        'Have we received formal sign-off yet?',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a milestone review call and list which milestones are done and which is at risk.',
        'Listen again and catch "hit", "checkpoint", and "sign-off".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 milestone tracking sentences accurately.',
      ],
      target: '5 milestone achievement lines',
      sentences: [
        'We hit our first major milestone.',
        'Design sign-off finished right on schedule.',
        'Next Friday is our UAT checkpoint.',
        'All key deliverables have been approved.',
        'Thank the team for achieving this.',
      ],
    },
    shadowing: {
      instructions: [
        'Express genuine pride when announcing a completed milestone.',
        'Shadow all 5 sentences cleanly.',
      ],
      target: '5 milestone-review statements',
      connectedSpeechTip: '"We’ve officially" links smoothly as /wiːv əˈfɪʃəli/.',
    },
    speaking: {
      questions: [
        'What are the 4 standard milestones in a software delivery project?',
        'How do you announce a milestone completion to your team and boss?',
      ],
      tasks: [
        'Give a 45-second milestone announcement: celebrate Milestone 2 completion, name the key deliverables approved, and preview Checkpoint 3.',
      ],
    },
    parroto: {
      grammar: 'Present Perfect for Achievements ("have reached / hit").',
      dictation: 'Transcribe 5 sentences about project milestones and sign-offs.',
      shadowing: 'Shadow a 2.5-minute milestone checkpoint call.',
      speaking: 'Announce a completed milestone and preview the next checkpoint aloud.',
    },
    outcome: 'You can define, track, and announce project milestones clearly.',
  },
  {
    day: 98,
    phase: 4,
    title: 'Weekly Review and Speaking Test',
    topic: 'Week 14 Consolidation: Objectives, Scope, Planning, Delegation & Milestones',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Consolidate Days 92–97: measurable objectives, scope boundaries, task breakdown, delegation, timelines, and milestones.',
      'Understand a 2.5-minute project planning call without subtitles.',
      'Deliver a structured 90-second project plan summary aloud.',
    ],
    vocabulary: [
      { word: 'streamline', pronunciation: '/ˈstriːmlaɪn/', meaning: 'tinh gọn quy trình', example: 'We aim to streamline approvals.' },
      { word: 'out of scope', pronunciation: '/aʊt əv skoʊp/', meaning: 'ngoài phạm vi', example: 'Mobile apps are out of scope.' },
      { word: 'buffer', pronunciation: '/ˈbʌfər/', meaning: 'thời gian dự phòng', example: 'Add a two-day buffer.' },
      { word: 'take the lead on', pronunciation: '/teɪk ðə liːd ɑːn/', meaning: 'chủ trì việc gì', example: 'Huy takes the lead on APIs.' },
      { word: 'milestone', pronunciation: '/ˈmaɪlstoʊn/', meaning: 'cột mốc dự án', example: 'We hit Milestone 1 on time.' },
    ],
    expressions: [
      { sentence: 'Our primary objective is to streamline reporting by forty percent.', translation: 'Mục tiêu chính là tinh gọn việc báo cáo nhanh hơn 40%.', usage: 'Nêu mục tiêu đo lường được.' },
      { sentence: 'That feature is out of scope, so let’s defer it to Phase 2.', translation: 'Tính năng đó ngoài phạm vi, nên mình dời sang Giai đoạn 2 nhé.', usage: 'Kiểm soát phạm vi.' },
      { sentence: 'We’ve reached Milestone 1 and added a buffer before UAT.', translation: 'Đã đạt Mốc 1 và có thêm thời gian dự phòng trước UAT.', usage: 'Báo cáo tiến độ mốc.' },
    ],
    grammar: {
      topic: 'Week 14 Grammar Check: Infinitives of Purpose, While, It takes & Present Perfect',
      explanation: 'Ôn lại cấu trúc mục tiêu ("is to + V"), phân chia phạm vi ("while / out of scope"), ước lượng ("It takes X days to..."), và báo mốc ("We’ve hit...").',
      examples: [
        'Our goal is to automate backups.',
        'Web is in scope, while mobile is deferred.',
        'It takes four days to finish QA.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 14 Listening Test)',
      audioLength: '2.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen twice without transcript to a 2.5-minute project planning review.',
        'Note: (1) Main KPI target, (2) One deferred out-of-scope item, (3) Task owner, (4) Next milestone date.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 Week 14 project-planning lines cleanly.',
      ],
      target: 'Week 14 accuracy test (5 sentences)',
      sentences: [
        'Our goal is to streamline onboarding.',
        'Custom billing remains out of scope.',
        'It takes five days for migration.',
        'I would like Lan to lead.',
        'We reached our first milestone today.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 2.5-minute planning call smoothly at normal conversational speed.',
      ],
      target: '2.5-minute project planning dialogue',
      connectedSpeechTip: 'Maintain steady rhythm across longer multi-clause planning sentences.',
    },
    speaking: {
      questions: [
        'What are your project’s measurable objectives and out-of-scope boundaries?',
        'How do you assign work and set realistic schedules with buffers?',
      ],
      tasks: [
        'Week 14 Speaking Test: Deliver a 90-second project overview covering objective, scope boundary, task delegation, and next milestone.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Purpose Infinitives, Scope Contrasts & Time Estimates.',
      dictation: 'Complete 1 Week 14 project management dictation check.',
      shadowing: 'Shadow 1 full 2.5-minute planning session.',
      speaking: 'Deliver a 90-second structured project kickoff & planning brief.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Follow a 2.5-minute planning call and capture KPIs, deferred scope, and milestones.',
      dictationTest: 'Score ≥ 90% on 5 Week 14 sentences.',
      shadowingCheck: 'Speak longer planning clauses with clear stress and natural breathing pauses.',
      speakingTest: 'Present a 90-second end-to-end project planning summary.',
      vocabularyGrammarReview: 'Use "streamline", "defer", "critical path", and "milestone" naturally.',
      selfEvaluation: [
        'I can clearly separate in-scope vs out-of-scope items in English.',
        'I can break down tasks, delegate ownership, and announce milestones.',
      ],
    },
    outcome: 'You have mastered Week 14 project planning, scope control, delegation, and milestone tracking.',
  },
  {
    day: 99,
    phase: 4,
    title: 'Project Progress Reporting (RAG Status)',
    topic: 'Red / Amber / Green status reporting & executive summaries',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Deliver clear Red / Amber / Green (RAG) project status reports.',
      'Explain why a project is "Amber" (at risk) and what action brings it back to "Green".',
      'Understand structured weekly status reports in 2–3 minute calls.',
    ],
    vocabulary: [
      { word: 'RAG status', pronunciation: '/ræɡ ˈstætəs/', meaning: 'trạng thái Đỏ / Vàng / Xanh của dự án', example: 'Our overall RAG status is Amber.' },
      { word: 'at risk', pronunciation: '/æt rɪsk/', meaning: 'có nguy cơ trễ/rủi ro', example: 'The UAT date is slightly at risk.' },
      { word: 'off track', pronunciation: '/ɔːf træk/', meaning: 'lệch tiến độ', example: 'We are off track due to vendor delays.' },
      { word: 'recovery plan', pronunciation: '/rɪˈkʌvəri plæn/', meaning: 'kế hoạch kéo lại tiến độ', example: 'Here is our recovery plan.' },
      { word: 'highlight', pronunciation: '/ˈhaɪlaɪt/', meaning: 'điểm sáng nổi bật tuần qua', example: 'Let’s share key highlights first.' },
      { word: 'lowlight', pronunciation: '/ˈloʊlaɪt/', meaning: 'điểm vướng mắc cần lưu ý', example: 'Our main lowlight was API downtime.' },
    ],
    expressions: [
      { sentence: 'Overall project status is Green, with one minor Amber item.', translation: 'Trạng thái chung của dự án là Xanh, có một mục Vàng nhẹ.', usage: 'Báo cáo tổng quan RAG nhanh gọn.' },
      { sentence: 'Schedule is currently Amber due to delayed test data.', translation: 'Tiến độ hiện đang mức Vàng do dữ liệu test bị trễ.', usage: 'Cảnh báo sớm rủi ro trễ lịch.' },
      { sentence: 'Our recovery plan is to add two QA engineers tomorrow.', translation: 'Kế hoạch khắc phục là bổ sung thêm 2 kỹ sư QA vào ngày mai.', usage: 'Luôn kèm giải pháp khi báo Amber/Red.' },
      { sentence: 'Key highlights include finishing backend integration early.', translation: 'Điểm nổi bật gồm việc hoàn thành tích hợp backend sớm.', usage: 'Khen thưởng thành tích tuần.' },
    ],
    grammar: {
      topic: 'Balanced Status Framing ("Overall X, although Y...")',
      explanation: 'Dùng "Overall..., although..." hoặc "Despite [vấn đề], we are..." để báo cáo tiến độ trung thực mà vẫn giữ được sự tự tin của người quản lý.',
      examples: [
        'Overall we are Green, although API testing is slightly tight.',
        'Despite the vendor delay, our core timeline remains intact.',
        'To return to Green, we need approval today.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a PM reporting weekly RAG status across 3 workstreams and note which one is Amber and why.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 RAG progress-reporting sentences accurately.',
      ],
      target: '5 project RAG status lines',
      sentences: [
        'Overall project status remains Green today.',
        'Testing is Amber and slightly at risk.',
        'Despite delays, budget stays on track.',
        'Here is our three-step recovery plan.',
        'Key highlights include early API completion.',
      ],
    },
    shadowing: {
      instructions: [
        'Speak calmly and objectively—Amber/Red is factual data, not panic.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 objective status-report lines',
      connectedSpeechTip: 'In "slightly at risk", link "at risk" smoothly without stopping between /t/ and /r/.',
    },
    speaking: {
      questions: [
        'What does Green, Amber, and Red mean in project reporting?',
        'Why should you never report an Amber or Red status without a recovery plan?',
      ],
      tasks: [
        'Deliver a 60-second weekly RAG status update: state overall status (Amber), 1 highlight, 1 risk, and your recovery plan to return to Green.',
      ],
    },
    parroto: {
      grammar: 'Concession Clauses ("although" / "despite") in Status Reports.',
      dictation: 'Transcribe 5 sentences on RAG status and recovery plans.',
      shadowing: 'Shadow a 2.5-minute weekly PMO status sync.',
      speaking: 'Give a 60-second Amber RAG update with a clear recovery plan aloud.',
    },
    outcome: 'You can deliver professional RAG status reports highlighting wins, risks, and recovery plans.',
  },
  {
    day: 100,
    phase: 4,
    title: 'Identifying and Managing Project Risks',
    topic: 'Likelihood, impact, mitigation plans & contingency triggers',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Flag potential project risks early before they become real blockers.',
      'Describe risk probability, impact, and mitigation steps.',
      'Understand risk-review discussions in 2–3 minute meetings.',
    ],
    vocabulary: [
      { word: 'mitigate', pronunciation: '/ˈmɪtɪɡeɪt/', meaning: 'giảm thiểu rủi ro', example: 'How can we mitigate this risk?' },
      { word: 'likelihood', pronunciation: '/ˈlaɪklihʊd/', meaning: 'khả năng xảy ra', example: 'The likelihood of delay is medium.' },
      { word: 'contingency plan', pronunciation: '/kənˈtɪndʒənsi plæn/', meaning: 'kế hoạch dự phòng', example: 'We prepared a solid contingency plan.' },
      { word: 'flag', pronunciation: '/flæɡ/', meaning: 'gắn cờ cảnh báo sớm', example: 'I want to flag one technical risk.' },
      { word: 'bottleneck', pronunciation: '/ˈbɑːtlnek/', meaning: 'nút thắt cổ chai', example: 'Single-person knowledge is a bottleneck.' },
      { word: 'trigger', pronunciation: '/ˈtrɪɡər/', meaning: 'dấu hiệu kích hoạt phương án dự phòng', example: 'If UAT slips, trigger Plan B.' },
    ],
    expressions: [
      { sentence: 'I’d like to flag a potential risk around vendor delivery.', translation: 'Tôi muốn cảnh báo sớm một rủi ro tiềm ẩn về tiến độ của nhà cung cấp.', usage: 'Chủ động nêu rủi ro trong cuộc họp.' },
      { sentence: 'The likelihood is low, but the business impact would be high.', translation: 'Khả năng xảy ra thấp, nhưng tác động kinh doanh sẽ rất lớn.', usage: 'Đánh giá ma trận rủi ro (Likelihood × Impact).' },
      { sentence: 'To mitigate this, we are cross-training a backup engineer.', translation: 'Để giảm thiểu rủi ro này, chúng tôi đang đào tạo chéo một kỹ sư dự phòng.', usage: 'Đưa giải pháp giảm rủi ro cụ thể.' },
      { sentence: 'Our contingency plan is to run manual exports temporarily.', translation: 'Kế hoạch dự phòng của chúng tôi là xuất dữ liệu thủ công tạm thời.', usage: 'Nêu phương án B nếu rủi ro xảy ra.' },
    ],
    grammar: {
      topic: 'Unreal Conditional ("If X happened, it would...") for Risk Scenarios',
      explanation: 'Khi bàn về rủi ro CHƯA xảy ra (giả định), dùng câu điều kiện loại 2: "If [Quá khứ đơn], ... would + V" (If the vendor missed Friday, it would delay UAT).',
      examples: [
        'If our lead dev got sick, testing would slow down.',
        'If that API changed, we would need two extra days.',
        'To reduce the risk, we monitor daily.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a project risk review and list the 2 risks flagged, their likelihood/impact, and mitigation steps.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 risk-management sentences accurately.',
      ],
      target: '5 project risk & mitigation lines',
      sentences: [
        'I want to flag one risk.',
        'The likelihood is medium right now.',
        'If it slipped, launch would delay.',
        'Cross-training helps mitigate key-person risk.',
        'Keep a contingency plan ready always.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "contingency" (/kənˈtɪndʒənsi/) and "likelihood" (/ˈlaɪklihʊd/) cleanly.',
        'Shadow all 5 lines smoothly.',
      ],
      target: '5 proactive risk-management statements',
      connectedSpeechTip: '"I’d like to flag" links softly; keep "would" clearly audible in Second Conditional results.',
    },
    speaking: {
      questions: [
        'What is the difference between a risk (future possibility) and an issue (happening now)?',
        'How do you mitigate key-person dependency on an IT team?',
      ],
      tasks: [
        'Present 1 realistic IT project risk aloud in 45–60 seconds: flag the risk, rate likelihood & impact, state what would happen, and give a mitigation plan.',
      ],
    },
    parroto: {
      grammar: 'Second Conditional ("If + Past, would + V") for Risk Analysis.',
      dictation: 'Transcribe 5 sentences on risk likelihood, impact, and mitigation.',
      shadowing: 'Shadow a 2.5-minute project risk review.',
      speaking: 'Flag an IT project risk and present your mitigation & contingency plan aloud.',
    },
    outcome: 'You can identify, rate, and mitigate project risks proactively in English.',
  },
  {
    day: 101,
    phase: 4,
    title: 'Resource Allocation and Hiring Needs',
    topic: 'Assigning headcount, skills, contractors & budget hours',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss developer/QA allocation across multiple active projects.',
      'Justify requests for extra headcount or short-term contractors.',
      'Understand resource-allocation trade-offs in 2–3 minute meetings.',
    ],
    vocabulary: [
      { word: 'allocate', pronunciation: '/ˈæləkeɪt/', meaning: 'phân bổ (nhân sự/ngân sách)', example: 'We allocated two devs to Project B.' },
      { word: 'headcount', pronunciation: '/ˈhedkaʊnt/', meaning: 'định biên nhân sự', example: 'Do we have budget for extra headcount?' },
      { word: 'contractor', pronunciation: '/ˈkɑːntræktər/', meaning: 'nhân sự thuê ngoài theo hợp đồng', example: 'Hire a QA contractor for one month.' },
      { word: 'skill set', pronunciation: '/skɪl set/', meaning: 'bộ kỹ năng chuyên môn', example: 'We need someone with cloud skill sets.' },
      { word: 'shared resource', pronunciation: '/ʃerd ˈriːsɔːrs/', meaning: 'nhân sự dùng chung nhiều dự án', example: 'Our DBA is a shared resource.' },
      { word: 'split time', pronunciation: '/splɪt taɪm/', meaning: 'chia thời gian giữa nhiều việc', example: 'He splits time 50/50 between teams.' },
    ],
    expressions: [
      { sentence: 'We allocated two full-time backend engineers to this rollout.', translation: 'Chúng tôi đã phân bổ 2 kỹ sư backend toàn thời gian cho đợt triển khai này.', usage: 'Báo cáo phân bổ nhân sự.' },
      { sentence: 'Our DevOps engineer is a shared resource across three teams.', translation: 'Kỹ sư DevOps đang phải chia sẻ cho cả ba nhóm.', usage: 'Giải thích lý do tắc nghẽn nhân sự chuyên môn.' },
      { sentence: 'Hiring a short-term contractor would speed up QA.', translation: 'Thuê một nhân sự QA ngắn hạn sẽ giúp tăng tốc kiểm thử.', usage: 'Đề xuất bổ sung nhân lực thời vụ.' },
      { sentence: 'We’re requesting one additional headcount for Q4.', translation: 'Chúng tôi đề xuất thêm một định biên nhân sự cho Quý 4.', usage: 'Xin thêm nhân sự chính thức.' },
    ],
    grammar: {
      topic: 'Passive & Active Allocation ("is allocated to", "assign X to Y", "dedicate X to Y")',
      explanation: 'Dùng "dedicate [người] to [dự án]" khi dành toàn bộ thời gian cho 1 việc, và "split [người] between [A] and [B]" khi phải chia đôi.',
      examples: [
        'We dedicated one senior QA to UAT.',
        'Nam splits his time between support and Project A.',
        'Twenty hours per week are allocated to maintenance.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a resource planning meeting and note which roles are over-allocated and the agreed contractor solution.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 resource allocation sentences accurately.',
      ],
      target: '5 headcount & allocation lines',
      sentences: [
        'We allocated two developers full time.',
        'She splits time between two projects.',
        'Our designer is a shared resource.',
        'Consider hiring a temporary QA contractor.',
        'We need extra headcount next quarter.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "allocate" (/ˈæləkeɪt/) and "resource" (/ˈriːsɔːrs/) clearly.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 clear resource-planning statements',
      connectedSpeechTip: '"Shared resource" links smoothly; "full-time" takes stress on "TIME".',
    },
    speaking: {
      questions: [
        'How do you decide how to allocate engineers between support and new projects?',
        'When is hiring a contractor better than hiring full-time headcount?',
      ],
      tasks: [
        'Justify a request for 1 temporary contractor or shared resource reallocation in a 45–60 second briefing to leadership.',
      ],
    },
    parroto: {
      grammar: 'Allocation Verbs (allocate, dedicate, split between).',
      dictation: 'Transcribe 5 sentences on headcount, contractors, and shared resources.',
      shadowing: 'Shadow a 2.5-minute resource allocation discussion.',
      speaking: 'Explain your team’s current resource split and justify 1 extra resource aloud.',
    },
    outcome: 'You can discuss headcount, shared resources, contractor needs, and allocation trade-offs clearly.',
  },
  {
    day: 102,
    phase: 4,
    title: 'Team Coordination Across Sub-Teams',
    topic: 'Syncing Frontend, Backend, QA & Infra smoothly',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Coordinate handoffs between Backend, Frontend, QA, and Infrastructure teams.',
      'Spot integration gaps early during cross-functional syncs.',
      'Use "hand off", "sync up", "aligned", and "unblock" naturally.',
    ],
    vocabulary: [
      { word: 'handoff', pronunciation: '/ˈhændɔːf/', meaning: 'bước bàn giao giữa các nhóm', example: 'Make the API handoff smooth.' },
      { word: 'sync up', pronunciation: '/sɪŋk ʌp/', meaning: 'họp ngắn đồng bộ thông tin', example: 'Frontend and Backend should sync up.' },
      { word: 'unblock', pronunciation: '/ʌnˈblɑːk/', meaning: 'gỡ vướng cho nhóm khác chạy tiếp', example: 'Mock data will unblock Frontend.' },
      { word: 'cross-functional', pronunciation: '/ˌkrɔːs ˈfʌŋkʃənl/', meaning: 'liên chức năng (nhiều bộ phận)', example: 'We run a cross-functional squad.' },
      { word: 'integration', pronunciation: '/ˌɪntɪˈɡreɪʃn/', meaning: 'sự tích hợp giữa các phần', example: 'Integration testing starts Wednesday.' },
      { word: 'on the same page', pronunciation: '/ɑːn ðə seɪm peɪdʒ/', meaning: 'cùng hiểu thống nhất', example: 'Keep all squads on the same page.' },
    ],
    expressions: [
      { sentence: 'Backend will hand off the API docs to Frontend tomorrow.', translation: 'Nhóm Backend sẽ bàn giao tài liệu API cho Frontend vào ngày mai.', usage: 'Chốt mốc bàn giao giữa hai nhóm kỹ thuật.' },
      { sentence: 'Let’s sync up for ten minutes to unblock QA.', translation: 'Hãy đồng bộ nhanh 10 phút để gỡ vướng cho nhóm QA.', usage: 'Giải quyết điểm nghẽn liên nhóm.' },
      { sentence: 'Using mock data allows Frontend to build before Backend finishes.', translation: 'Dùng dữ liệu giả lập giúp Frontend làm trước khi Backend xong.', usage: 'Đề xuất kỹ thuật giúp các nhóm chạy song song.' },
      { sentence: 'Let’s get all cross-functional leads on one quick call.', translation: 'Hãy gom các trưởng nhóm chuyên môn vào một cuộc gọi nhanh.', usage: 'Tổ chức điều phối nhanh.' },
    ],
    grammar: {
      topic: 'Enabling Clauses ("allows X to + V", "helps X + V")',
      explanation: 'Trong điều phối nhóm, dùng "allows [Nhóm A] to [làm gì]" hoặc "helps [Nhóm B] [làm gì]" để giải thích vì sao bước bàn giao này giúp dự án nhanh hơn.',
      examples: [
        'Early API contracts allow Frontend to start immediately.',
        'Shared checklists help QA test faster.',
        'Clear handoffs prevent integration surprises.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a cross-functional engineering sync and note the handoff schedule between Backend, Frontend, and QA.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 team-coordination sentences accurately.',
      ],
      target: '5 cross-team handoff lines',
      sentences: [
        'Backend and Frontend should sync up.',
        'Smooth handoffs unblock QA testing early.',
        'Mock data allows parallel interface work.',
        'Integration starts once endpoints are ready.',
        'Keep cross-functional teams aligned daily.',
      ],
    },
    shadowing: {
      instructions: [
        'Distinguish noun "HANDoff" (stress first part) from verb "hand OFF" (stress second word).',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 collaborative engineering coordination lines',
      connectedSpeechTip: '"Sync up" links as /sɪŋ kʌp/ and "unblock" keeps stress on "BLOCK".',
    },
    speaking: {
      questions: [
        'Where do delays usually happen between Backend, Frontend, and QA?',
        'How can you unblock Frontend or QA before Backend finishes?',
      ],
      tasks: [
        'Coordinate a 45-second handoff plan aloud between Backend, Frontend, and QA for a new feature.',
      ],
    },
    parroto: {
      grammar: '"Allows X to V" & Engineering Handoff Verbs.',
      dictation: 'Transcribe 5 sentences on cross-functional coordination.',
      shadowing: 'Shadow a 2.5-minute Backend–Frontend–QA sync.',
      speaking: 'Explain how to unblock QA and Frontend during a sprint aloud.',
    },
    outcome: 'You can coordinate handoffs and remove blockers across Backend, Frontend, QA, and Infra.',
  },
  {
    day: 103,
    phase: 4,
    title: 'Running Daily Team Meetings',
    topic: 'Facilitating focused 15-minute stand-ups & keeping people on topic',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Facilitate a crisp daily stand-up meeting from start to finish.',
      'Politely redirect long technical debates ("Let’s take this offline").',
      'Spot off-topic tangents and keep daily meetings under 15 minutes.',
    ],
    vocabulary: [
      { word: 'take it offline', pronunciation: '/teɪk ɪt ˈɔːflaɪn/', meaning: 'bàn riêng sau buổi họp chung', example: 'Let’s take that deep dive offline.' },
      { word: 'timebox', pronunciation: '/ˈtaɪmbɑːks/', meaning: 'giới hạn khung thời gian thảo luận', example: 'Let’s timebox this call to fifteen minutes.' },
      { word: 'parking lot', pronunciation: '/ˈpɑːrkɪŋ lɑːt/', meaning: 'danh sách chủ đề để lại bàn sau', example: 'Put that question in the parking lot.' },
      { word: 'stay on track', pronunciation: '/steɪ ɑːn træk/', meaning: 'đi đúng trọng tâm buổi họp', example: 'Let’s stay on track with updates.' },
      { word: 'circle back', pronunciation: '/ˈsɜːrkl bæk/', meaning: 'quay lại trao đổi sau', example: 'I’ll circle back with you at ten.' },
      { word: 'facilitate', pronunciation: '/fəˈsɪlɪteɪt/', meaning: 'điều phối cuộc họp', example: 'I facilitate our morning stand-up.' },
    ],
    expressions: [
      { sentence: 'Good morning everyone—let’s keep this stand-up to fifteen minutes.', translation: 'Chào buổi sáng mọi người—hãy giữ buổi stand-up gọn trong 15 phút nhé.', usage: 'Mở đầu và kiểm soát thời lượng họp ngày.' },
      { sentence: 'That’s a great topic, so let’s take it offline right after.', translation: 'Chủ đề đó rất hay, mình bàn riêng ngay sau buổi họp này nhé.', usage: 'Ngắt thảo luận kỹ thuật dài dòng khéo léo.' },
      { sentence: 'Who would like to go next?', translation: 'Ai muốn cập nhật tiếp theo nhỉ?', usage: 'Điều phối lượt nói trong họp nhóm.' },
      { sentence: 'Lan and Tuan, can you stay on for two minutes after?', translation: 'Lan và Tuấn ở lại thêm 2 phút sau họp được không?', usage: 'Giữ đúng người liên quan để giải quyết vướng mắc.' },
    ],
    grammar: {
      topic: 'Facilitation Imperatives & Polite Redirects ("Let’s park...", "Could we take...")',
      explanation: 'Người điều phối họp giỏi dùng "Let’s..." để dẫn dắt nhanh gọn mà vẫn lịch sự, như "Let’s park that for now" hoặc "Let’s hear from QA next."',
      examples: [
        'Let’s pass it over to Huy next.',
        'Let’s take this discussion offline after stand-up.',
        'Let’s focus on blockers today.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to an IT Manager running a 2.5-minute stand-up where two devs start debating code—note how the manager redirects them.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 meeting-facilitation sentences accurately.',
      ],
      target: '5 stand-up facilitation lines',
      sentences: [
        'Let’s timebox stand-up to fifteen minutes.',
        'Who wants to share updates next?',
        'Let’s take that technical debate offline.',
        'I’ll circle back after this meeting.',
        'Thanks team, let’s get to work.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep your voice upbeat, brisk, and respectful when redirecting long speakers.',
        'Shadow all 5 sentences cleanly.',
      ],
      target: '5 crisp meeting-facilitation lines',
      connectedSpeechTip: '"Take it offline" links smoothly as /teɪk ɪɾ ˈɔːflaɪn/, and "circle back" keeps clear /r/ and /k/.',
    },
    speaking: {
      questions: [
        'What do you say when two developers start a 10-minute architecture debate during a 15-minute stand-up?',
      ],
      tasks: [
        'Facilitate a 60-second mock stand-up aloud: open, call on 2 people, politely take a long topic offline, and close on time.',
      ],
    },
    parroto: {
      grammar: 'Facilitation Phrasing ("Let’s take it offline" / "Who’s next?").',
      dictation: 'Transcribe 5 daily meeting facilitation lines.',
      shadowing: 'Shadow a 2.5-minute facilitated stand-up.',
      speaking: 'Practice politely redirecting an off-topic discussion during a stand-up.',
    },
    outcome: 'You can facilitate crisp 15-minute daily stand-ups and redirect long tangents politely.',
  },
  {
    day: 104,
    phase: 4,
    title: 'Leading Weekly Project Meetings',
    topic: 'Running structured weekly reviews: agenda, wins, blockers & next week',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Run a structured 30-minute weekly project sync with agenda control.',
      'Move smoothly between agenda items ("Moving on to item two...").',
      'Keep stakeholders aligned across 2–3 minute project reviews.',
    ],
    vocabulary: [
      { word: 'move on to', pronunciation: '/muːv ɑːn tuː/', meaning: 'chuyển sang (mục tiếp theo)', example: 'Let’s move on to risks.' },
      { word: 'minutes', pronunciation: '/ˈmɪnɪts/', meaning: 'biên bản cuộc họp', example: 'I’ll share meeting minutes later.' },
      { word: 'walk through', pronunciation: '/wɔːk θruː/', meaning: 'trình bày lướt qua từng phần', example: 'Let’s walk through the timeline.' },
      { word: 'decision needed', pronunciation: '/dɪˈsɪʒn ˈniːdɪd/', meaning: 'mục cần chốt quyết định', example: 'We have two decisions needed today.' },
      { word: 'open floor', pronunciation: '/ˈoʊpən flɔːr/', meaning: 'phần hỏi đáp tự do', example: 'Now I’ll open the floor for questions.' },
      { word: 'key takeaway', pronunciation: '/kiː ˈteɪkəweɪ/', meaning: 'điểm rút ra cốt lõi', example: 'What is our key takeaway today?' },
    ],
    expressions: [
      { sentence: 'Today we’ll walk through progress, risks, and next week’s plan.', translation: 'Hôm nay chúng ta sẽ điểm qua tiến độ, rủi ro và kế hoạch tuần tới.', usage: 'Giới thiệu cấu trúc buổi họp tuần.' },
      { sentence: 'Moving on to item three on our agenda: UAT readiness.', translation: 'Chuyển sang mục ba trong chương trình họp: mức độ sẵn sàng UAT.', usage: 'Chuyển mạch rõ ràng giữa các phần họp.' },
      { sentence: 'Before closing, I’ll open the floor for any questions.', translation: 'Trước khi kết thúc, tôi xin mời mọi người đặt câu hỏi.', usage: 'Mở phần Q&A cuối cuộc họp.' },
      { sentence: 'I’ll send out the meeting minutes within an hour.', translation: 'Tôi sẽ gửi biên bản cuộc họp trong vòng một giờ tới.', usage: 'Cam kết gửi ghi chú sau họp.' },
    ],
    grammar: {
      topic: 'Signposting Transitions ("First, let’s look at...", "Moving on to...", "To wrap up...")',
      explanation: 'Từ dẫn chuyển phần (Signposting) giúp người nghe nước ngoài rất dễ theo dõi buổi họp dài 2–3 phút mà không bị lạc mạch.',
      examples: [
        'Starting with highlights from this week...',
        'Turning now to budget and resources...',
        'Finally, let’s confirm next week’s owners.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a 3-minute weekly project sync and outline the 4 agenda sections you hear.',
        'Listen again and catch every transition phrase ("Moving on to...", "Open the floor...").',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 weekly-meeting signposting sentences accurately.',
      ],
      target: '5 meeting signposting & transition lines',
      sentences: [
        'Today we walk through three items.',
        'Moving on to our risk register.',
        'Two key decisions are needed today.',
        'Let’s open the floor for questions.',
        'Expect meeting minutes later this afternoon.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the meeting leader’s transitions with clear pauses before each new topic.',
      ],
      target: '3-minute weekly project sync leadership',
      connectedSpeechTip: '"Moving on to" reduces "to" to /tə/, flowing smoothly as /ˈmuːvɪŋ ɑːn tə/.',
    },
    speaking: {
      questions: [
        'What are the standard sections of your weekly project meeting?',
        'How do you invite quiet team members to speak up at the end?',
      ],
      tasks: [
        'Lead a simulated 90-second weekly project meeting opener and transition across 3 agenda topics to Q&A.',
      ],
    },
    parroto: {
      grammar: 'Meeting Signposting & Transition Phrases.',
      dictation: 'Transcribe 5 weekly project meeting transitions.',
      shadowing: 'Shadow a 3-minute weekly project review call.',
      speaking: 'Deliver a 90-second structured weekly project meeting walkthrough.',
    },
    outcome: 'You can lead structured weekly project meetings using clear agenda signposting.',
  },
  {
    day: 105,
    phase: 4,
    title: 'Weekly Review and Speaking Test',
    topic: 'Week 15 Consolidation: RAG Reports, Risks, Resources & Meeting Leadership',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Review RAG status reporting, risk mitigation, resource allocation, team syncs, and weekly meetings from Days 99–104.',
      'Pass a 3-minute listening comprehension check.',
      'Deliver a 2-minute weekly project review briefing.',
    ],
    vocabulary: [
      { word: 'recovery plan', pronunciation: '/rɪˈkʌvəri plæn/', meaning: 'kế hoạch khắc phục', example: 'Here is our recovery plan.' },
      { word: 'contingency plan', pronunciation: '/kənˈtɪndʒənsi plæn/', meaning: 'kế hoạch dự phòng', example: 'Prepare a contingency plan.' },
      { word: 'shared resource', pronunciation: '/ʃerd ˈriːsɔːrs/', meaning: 'nhân sự dùng chung', example: 'QA is a shared resource.' },
      { word: 'take it offline', pronunciation: '/teɪk ɪt ˈɔːflaɪn/', meaning: 'bàn riêng sau họp', example: 'Let’s take that offline.' },
      { word: 'move on to', pronunciation: '/muːv ɑːn tuː/', meaning: 'chuyển sang mục tiếp', example: 'Moving on to risks.' },
    ],
    expressions: [
      { sentence: 'Overall status is Amber; here is our mitigation and recovery plan.', translation: 'Trạng thái chung đang ở mức Vàng; đây là kế hoạch giảm rủi ro và phục hồi.', usage: 'Báo cáo rủi ro.' },
      { sentence: 'To unblock Frontend, Backend will hand off mock APIs today.', translation: 'Để gỡ vướng cho Frontend, Backend sẽ giao API giả lập hôm nay.', usage: 'Điều phối liên nhóm.' },
      { sentence: 'Moving on to our final item, let’s open the floor.', translation: 'Chuyển sang mục cuối, mời mọi người đặt câu hỏi.', usage: 'Dẫn dắt họp tuần.' },
    ],
    grammar: {
      topic: 'Week 15 Grammar Check: Although/Despite, Second Conditional & Signposting',
      explanation: 'Ôn lại câu nhượng bộ ("Despite delays..."), giả định rủi ro ("If X slipped, Y would..."), và từ nối dẫn họp ("Moving on to...").',
      examples: [
        'Despite minor delays, we remain within budget.',
        'If the contractor left, testing would slow down.',
        'Moving on to resource allocation for next week...',
      ],
    },
    listening: {
      duration: '15 minutes (Week 15 Listening Test)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen twice without transcript to a 3-minute weekly PMO review.',
        'Extract: (1) RAG status, (2) Main risk & mitigation, (3) Resource request, (4) Topic taken offline.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 Week 15 project leadership sentences cleanly.',
      ],
      target: 'Week 15 accuracy test (5 sentences)',
      sentences: [
        'Overall status is Amber this week.',
        'If it slipped, launch would delay.',
        'We dedicated one senior QA engineer.',
        'Let’s take that deep dive offline.',
        'Moving on to next week’s priorities.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 3-minute PMO review focusing on executive calmness and crisp transitions.',
      ],
      target: '3-minute weekly project leadership call',
      connectedSpeechTip: 'Practice smooth pauses after "Moving on to..." and "Despite...".',
    },
    speaking: {
      questions: [
        'How do you report an Amber project status to leadership?',
        'How do you keep daily stand-ups short and weekly meetings well-structured?',
      ],
      tasks: [
        'Week 15 Speaking Test: Deliver a 2-minute weekly project review covering RAG status, 1 risk + mitigation, 1 resource note, and next steps.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Concession Clauses & Second Conditional Risks.',
      dictation: 'Complete 1 Week 15 PMO dictation check.',
      shadowing: 'Shadow 1 full 3-minute weekly project call.',
      speaking: 'Deliver a 2-minute executive project status presentation aloud.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Extract RAG status, risks, resource plans, and redirects from a 3-minute audio.',
      dictationTest: 'Score ≥ 90% on 5 Week 15 sentences.',
      shadowingCheck: 'Use signposting transitions smoothly across longer 3-minute passages.',
      speakingTest: 'Deliver a confident 2-minute weekly project review.',
      vocabularyGrammarReview: 'Use "mitigate", "contingency", "take it offline", and "although/despite" accurately.',
      selfEvaluation: [
        'I can run both quick 15-minute stand-ups and structured weekly project reviews.',
        'I understand 2–3 minute project calls without stopping.',
      ],
    },
    outcome: 'You have completed Week 15 and can lead weekly project reviews and risk updates with confidence.',
  },
  {
    day: 106,
    phase: 4,
    title: 'Reporting to Executive Management',
    topic: 'High-level steering updates: business value, ROI & decisions needed',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Present concise, business-oriented project reports to C-level or foreign directors.',
      'Highlight decisions needed from management clearly without technical rambling.',
      'Handle sharp executive follow-up questions.',
    ],
    vocabulary: [
      { word: 'executive summary', pronunciation: '/ɪɡˈzekjətɪv ˈsʌməri/', meaning: 'tóm tắt dành cho lãnh đạo', example: 'Start with a thirty-second executive summary.' },
      { word: 'ROI', pronunciation: '/ˌɑːr oʊ ˈaɪ/', meaning: 'tỷ suất hoàn vốn / hiệu quả đầu tư', example: 'This automation delivers strong ROI.' },
      { word: 'alignment', pronunciation: '/əˈlaɪnmənt/', meaning: 'sự đồng thuận chiến lược', example: 'We need leadership alignment today.' },
      { word: 'sign-off', pronunciation: '/ˈsaɪn ɔːf/', meaning: 'phê duyệt chính thức', example: 'We ask for budget sign-off.' },
      { word: 'on budget', pronunciation: '/ɑːn ˈbʌdʒɪt/', meaning: 'đúng ngân sách dự toán', example: 'The project remains on budget.' },
      { word: 'business value', pronunciation: '/ˈbɪznəs ˈvæljuː/', meaning: 'giá trị mang lại cho kinh doanh', example: 'Focus on measurable business value.' },
    ],
    expressions: [
      { sentence: 'To give you the executive summary: we are on track and on budget.', translation: 'Tóm tắt nhanh cho anh/chị: chúng ta đang đúng tiến độ và đúng ngân sách.', usage: 'Câu mở đầu hoàn hảo khi báo cáo sếp lớn.' },
      { sentence: 'The only decision we need from leadership today is vendor approval.', translation: 'Quyết định duy nhất chúng tôi cần từ ban lãnh đạo hôm nay là duyệt nhà cung cấp.', usage: 'Chốt rõ việc cần sếp phê duyệt.' },
      { sentence: 'This upgrade saves twenty staff hours every week.', translation: 'Bản nâng cấp này giúp tiết kiệm 20 giờ làm việc mỗi tuần.', usage: 'Quy đổi kỹ thuật sang giá trị kinh doanh.' },
      { sentence: 'Happy to go deeper into details if you’d like.', translation: 'Tôi sẵn sàng đi sâu vào chi tiết nếu anh/chị muốn xem thêm.', usage: 'Giữ báo cáo gọn nhưng sẵn sàng trả lời sâu.' },
    ],
    grammar: {
      topic: 'Executive Conciseness ("The only X we need is...", "In terms of budget...")',
      explanation: 'Dùng "In terms of + danh từ" (Xét về mặt ngân sách / tiến độ / chất lượng) để nhóm thông tin cực kỳ gọn gàng cho lãnh đạo.',
      examples: [
        'In terms of budget, we are 5% under forecast.',
        'In terms of timeline, UAT begins Monday.',
        'What we need from you is final sign-off.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to an IT Manager briefing a foreign VP and note the 3 questions the VP asks and how concisely the manager replies.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 executive-reporting sentences accurately.',
      ],
      target: '5 leadership briefing lines',
      sentences: [
        'In terms of budget, we’re fine.',
        'The project delivers strong ROI quickly.',
        'We need one decision from leadership.',
        'Automation saves twenty hours per week.',
        'Happy to share technical details later.',
      ],
    },
    shadowing: {
      instructions: [
        'Match a poised, unhurried executive pace—confident pausing shows seniority.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 polished C-level briefing lines',
      connectedSpeechTip: '"In terms of" drops heavy stress on "of": /ɪn tɜːrmz əv/.',
    },
    speaking: {
      questions: [
        'What should an IT Manager avoid when briefing a CEO or VP?',
        'How do you ask leadership for a specific approval at the end of an update?',
      ],
      tasks: [
        'Deliver a 60-second executive steering update using "executive summary", "in terms of budget/timeline", business value, and 1 decision needed.',
      ],
    },
    parroto: {
      grammar: 'Framing Topics with "In terms of..." & Cleft Sentences.',
      dictation: 'Transcribe 5 sentences from a leadership steering call.',
      shadowing: 'Shadow a 2.5-minute IT-to-VP steering update.',
      speaking: 'Present a 60-second executive project report aloud.',
    },
    outcome: 'You can brief senior executives concisely on business value, budget, and decisions needed.',
  },
  {
    day: 107,
    phase: 4,
    title: 'Discussing Project Delays and Recovery',
    topic: 'Transparent delay escalation, root cause & realistic catch-up plans',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Escalate a multi-week project delay transparently without losing stakeholder trust.',
      'Compare recovery options (add scope cut, extend date, or add resources).',
      'Understand tough delay Q&A in 2–3 minute calls.',
    ],
    vocabulary: [
      { word: 'slippage', pronunciation: '/ˈslɪpɪdʒ/', meaning: 'sự trượt tiến độ', example: 'We saw a one-week schedule slippage.' },
      { word: 'catch up', pronunciation: '/kætʃ ʌp/', meaning: 'đuổi kịp lại tiến độ', example: 'Can we catch up by Friday?' },
      { word: 'cut scope', pronunciation: '/kʌt skoʊp/', meaning: 'cắt bớt tính năng để giữ ngày ra mắt', example: 'We can cut scope or move dates.' },
      { word: 'transparent', pronunciation: '/trænsˈpærənt/', meaning: 'minh bạch, thẳng thắn', example: 'Let’s be transparent about the delay.' },
      { word: 'workaround', pronunciation: '/ˈwɜːrkəraʊnd/', meaning: 'giải pháp tạm thời', example: 'A workaround keeps operations moving.' },
      { word: 'revised target', pronunciation: '/rɪˈvaɪzd ˈtɑːrɡɪt/', meaning: 'mục tiêu ngày điều chỉnh mới', example: 'Our revised target is July 12th.' },
    ],
    expressions: [
      { sentence: 'I want to be transparent: we’re facing a five-day slippage.', translation: 'Tôi muốn thẳng thắn báo cáo: chúng ta đang bị trượt tiến độ 5 ngày.', usage: 'Mở đầu báo cáo trễ dự án đầy trách nhiệm.' },
      { sentence: 'We can either extend the launch by one week or trim non-core features.', translation: 'Chúng ta có thể lùi ngày ra mắt 1 tuần hoặc cắt gọn các tính năng phụ.', usage: 'Đưa 2 lựa chọn thực tế cho ban giám đốc chọn.' },
      { sentence: 'Even if we add developers now, onboarding takes too long.', translation: 'Ngay cả khi thêm dev lúc này, thời gian làm quen cũng sẽ quá lâu.', usage: 'Giải thích thực tế vì sao thêm người chưa chắc nhanh hơn.' },
      { sentence: 'To protect quality, I recommend moving go-live to the 12th.', translation: 'Để bảo vệ chất lượng, tôi đề xuất dời ngày vận hành sang ngày 12.', usage: 'Chốt khuyến nghị bảo vệ chất lượng hệ thống.' },
    ],
    grammar: {
      topic: 'Presenting Options ("Either ... or ...") & "Even if..."',
      explanation: 'Khi báo trễ dự án lớn, dùng "We can either [Phương án A] or [Phương án B]" để trao quyền lựa chọn cho lãnh đạo thay vì chỉ than phiền.',
      examples: [
        'We can either cut Phase 1 scope or delay launch by five days.',
        'Even if we work weekends, vendor approval is still pending.',
        'Our revised plan protects core quality.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a delay escalation call and note the 2 recovery options offered and which one the director selects.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 project-delay negotiation sentences accurately.',
      ],
      target: '5 delay escalation & option lines',
      sentences: [
        'We are facing a one-week slippage.',
        'I want to be fully transparent.',
        'We can either cut scope or extend.',
        'Can the team catch up safely?',
        'Here is our revised launch target.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep your tone steady, accountable, and solution-oriented.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 accountable escalation lines',
      connectedSpeechTip: '"Either ... or" can be /ˈiːðər/ or /ˈaɪðər/ in American English; keep "or" clear between the two options.',
    },
    speaking: {
      questions: [
        'Why is "either cut scope or move the date" a strong way to discuss project delays?',
      ],
      tasks: [
        'Deliver a 60-second delay escalation: state the 5-day slippage honestly, explain the cause, present two "either/or" options, and give your recommendation.',
      ],
    },
    parroto: {
      grammar: '"Either... or..." & "Even if..." for Trade-Offs.',
      dictation: 'Transcribe 5 sentences escalating and solving project delays.',
      shadowing: 'Shadow a 2.5-minute delay-escalation meeting.',
      speaking: 'Escalate a 1-week project slippage with two clear options aloud.',
    },
    outcome: 'You can escalate project delays transparently and present structured either/or recovery options.',
  },
  {
    day: 108,
    phase: 4,
    title: 'Managing Competing Priorities',
    topic: 'Saying no gracefully, stack-ranking & protecting focus',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Stack-rank competing requests from multiple departments objectively.',
      'Explain opportunity cost ("If we prioritize X, Y will pause").',
      'Lead prioritization calls in 2–3 minute dialogues.',
    ],
    vocabulary: [
      { word: 'stack-rank', pronunciation: '/stæk ræŋk/', meaning: 'xếp thứ tự ưu tiên từ cao xuống thấp', example: 'Let’s stack-rank these five requests.' },
      { word: 'must-have', pronunciation: '/ˈmʌst hæv/', meaning: 'bắt buộc phải có', example: 'Security compliance is a must-have.' },
      { word: 'nice-to-have', pronunciation: '/ˈnaɪs tə hæv/', meaning: 'có thêm thì tốt, chưa gấp', example: 'Dark mode is a nice-to-have.' },
      { word: 'deprioritize', pronunciation: '/ˌdiːpraɪˈɔːrətaɪz/', meaning: 'hạ mức ưu tiên xuống sau', example: 'We need to deprioritize Task C.' },
      { word: 'impact', pronunciation: '/ˈɪmpækt/', meaning: 'mức độ tác động', example: 'Rank items by business impact.' },
      { word: 'focus', pronunciation: '/ˈfoʊkəs/', meaning: 'sự tập trung', example: 'Too many priorities kill team focus.' },
    ],
    expressions: [
      { sentence: 'If everything is priority one, then nothing is priority one.', translation: 'Nếu việc nào cũng là ưu tiên số 1, thì chẳng có việc nào là ưu tiên cả.', usage: 'Câu nói kinh điển nhắc lãnh đạo/nhóm chọn lọc ưu tiên.' },
      { sentence: 'Let’s separate must-haves from nice-to-haves before Monday.', translation: 'Hãy tách các mục bắt buộc khỏi mục có-thì-tốt trước thứ Hai.', usage: 'Lọc phạm vi công việc.' },
      { sentence: 'If we pull in HR’s tool now, we must deprioritize Sales reporting.', translation: 'Nếu kéo công cụ của HR vào lúc này, chúng ta phải lùi báo cáo của Sales.', usage: 'Nêu rõ cái giá đánh đổi khi đổi ưu tiên.' },
      { sentence: 'Which of these three delivers the highest business impact?', translation: 'Trong ba việc này, việc nào mang lại giá trị kinh doanh cao nhất?', usage: 'Đặt câu hỏi giúp các phòng ban tự xếp hạng.' },
    ],
    grammar: {
      topic: 'Priority Trade-Off Conditionals ("If we pull in X, Y will move...")',
      explanation: 'Khi các phòng ban cùng đòi ưu tiên, luôn gắn 2 việc vào 1 câu điều kiện để họ thấy sự đánh đổi: "If we start A today, B will shift to next month."',
      examples: [
        'If we prioritize security, UI polish moves to Phase 2.',
        'This bug is a must-have fix before launch.',
        'We deprioritized low-impact reports for Q3.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a prioritization meeting between IT, Sales, and Ops and note how items are ranked as Must-Have vs Nice-to-Have.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 priority-ranking sentences accurately.',
      ],
      target: '5 prioritization & trade-off lines',
      sentences: [
        'Let’s stack-rank all incoming requests.',
        'Separate must-haves from nice-to-haves first.',
        'We must deprioritize low-impact tasks today.',
        'Focus on highest business impact first.',
        'Pulling this in shifts another deadline.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep a neutral, objective voice—let business impact, not emotion, drive priorities.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 objective prioritization statements',
      connectedSpeechTip: '"Must-have" and "nice-to-have" sound natural as single compound adjectives.',
    },
    speaking: {
      questions: [
        'How do you decide between two urgent requests from Sales and Finance?',
      ],
      tasks: [
        'Run a 60-second prioritization pitch explaining which 2 items are must-haves, which 1 item is deprioritized, and why.',
      ],
    },
    parroto: {
      grammar: 'Cause & Effect Conditionals for Priority Trade-Offs.',
      dictation: 'Transcribe 5 sentences on stack-ranking and must-haves.',
      shadowing: 'Shadow a 2.5-minute multi-department prioritization meeting.',
      speaking: 'Justify stack-ranking 3 competing IT requests aloud.',
    },
    outcome: 'You can facilitate priority trade-offs objectively using must-have vs nice-to-have criteria.',
  },
  {
    day: 109,
    phase: 4,
    title: 'Discussing Project Requirements',
    topic: 'Gathering clear specs, edge cases & acceptance criteria',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Ask sharp clarifying questions to turn vague requests into clear IT requirements.',
      'Define acceptance criteria ("Done means...") before developers start coding.',
      'Spot ambiguous requirements in 2–3 minute stakeholder interviews.',
    ],
    vocabulary: [
      { word: 'requirement', pronunciation: '/rɪˈkwaɪərmənt/', meaning: 'yêu cầu chức năng/nghiệp vụ', example: 'Clarify requirements before coding.' },
      { word: 'acceptance criteria', pronunciation: '/əkˈseptəns kraɪˈtɪriə/', meaning: 'tiêu chí nghiệm thu tính năng', example: 'Write clear acceptance criteria.' },
      { word: 'ambiguous', pronunciation: '/æmˈbɪɡjuəs/', meaning: 'mơ hồ, hiểu nhiều cách', example: 'That requirement is too ambiguous.' },
      { word: 'workflow', pronunciation: '/ˈwɜːrkfloʊ/', meaning: 'luồng xử lý công việc', example: 'Walk me through the approval workflow.' },
      { word: 'export', pronunciation: '/ˈekspɔːrt/', meaning: 'xuất dữ liệu (CSV/PDF)', example: 'Does Finance need CSV or PDF export?' },
      { word: 'user role', pronunciation: '/ˈjuːzər roʊl/', meaning: 'vai trò phân quyền người dùng', example: 'Which user roles can edit records?' },
    ],
    expressions: [
      { sentence: 'Could you walk me through the exact user workflow?', translation: 'Bạn đi qua giúp tôi luồng thao tác chính xác của người dùng được không?', usage: 'Khai thác yêu cầu chi tiết từ phòng ban.' },
      { sentence: 'Which user roles should have permission to approve this?', translation: 'Những vai trò người dùng nào nên có quyền phê duyệt mục này?', usage: 'Làm rõ phân quyền trước khi code.' },
      { sentence: 'To make sure we’re aligned, let’s write acceptance criteria.', translation: 'Để chắc chắn hiểu đúng ý nhau, hãy viết rõ tiêu chí nghiệm thu.', usage: 'Chốt yêu cầu đo lường được.' },
      { sentence: 'What should happen if the user leaves a field blank?', translation: 'Điều gì nên xảy ra nếu người dùng để trống một ô nhập liệu?', usage: 'Hỏi thêm trường hợp ngoại lệ ngay từ đầu.' },
    ],
    grammar: {
      topic: 'Requirements Questions ("What should happen if...?", "Who is allowed to...?")',
      explanation: 'Để tránh dev làm xong bị sửa đi sửa lại, luôn hỏi 3 câu trước khi code: "Who can do this?", "What format do they need?", và "What should happen if [lỗi/trường hợp lạ]?".',
      examples: [
        'What should happen if payment times out?',
        'How many rows should load per page?',
        'Who is allowed to delete an invoice?',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a requirement-gathering call and note the 4 ambiguities the IT Manager uncovers.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 requirement-clarification sentences accurately.',
      ],
      target: '5 requirement analysis lines',
      sentences: [
        'Walk me through your daily workflow.',
        'That requirement sounds slightly ambiguous now.',
        'Which user roles can export reports?',
        'Define acceptance criteria before writing code.',
        'What happens if approval is rejected?',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "ambiguous" (/æmˈbɪɡjuəs/) and "acceptance" (/əkˈseptəns/) clearly.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 sharp business-analysis questions',
      connectedSpeechTip: '"Walk me through" links softly without emphasizing "me".',
    },
    speaking: {
      questions: [
        'A manager asks: "Build us a simple leave-request page." What 4 clarifying questions do you ask before developers start?',
      ],
      tasks: [
        'Ask 4 requirement-clarifying questions aloud covering user roles, approval steps, export format, and error handling.',
      ],
    },
    parroto: {
      grammar: 'Clarifying Questions for Specs & Edge Cases.',
      dictation: 'Transcribe 5 sentences gathering software requirements.',
      shadowing: 'Shadow a 2.5-minute IT–Stakeholder requirement workshop.',
      speaking: 'Interview a simulated stakeholder aloud to turn a vague request into clear acceptance criteria.',
    },
    outcome: 'You can gather unambiguous IT requirements and define acceptance criteria upfront.',
  },
  {
    day: 110,
    phase: 4,
    title: 'Reviewing Deliverables and Demos',
    topic: 'Running sprint demos, reviewing quality & logging action items',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Host a clear sprint demo reviewing completed project deliverables.',
      'Collect structured feedback during a demo without losing control of the meeting.',
      'Confirm whether a deliverable meets acceptance criteria.',
    ],
    vocabulary: [
      { word: 'demo', pronunciation: '/ˈdemoʊ/', meaning: 'trình diễn sản phẩm mẫu', example: 'Let’s start today’s sprint demo.' },
      { word: 'deliverable', pronunciation: '/dɪˈlɪvərəbl/', meaning: 'hạng mục bàn giao', example: 'Review each deliverable carefully.' },
      { word: 'polish', pronunciation: '/ˈpɑːlɪʃ/', meaning: 'trau chuốt, hoàn thiện đẹp hơn', example: 'The UI needs a little polish.' },
      { word: 'meet criteria', pronunciation: '/miːt kraɪˈtɪriə/', meaning: 'đáp ứng đúng tiêu chí đề ra', example: 'It meets all acceptance criteria.' },
      { word: 'minor tweak', pronunciation: '/ˈmaɪnər twiːk/', meaning: 'chỉnh sửa nhỏ', example: 'Only two minor tweaks are needed.' },
      { word: 'sign off on', pronunciation: '/saɪn ɔːf ɑːn/', meaning: 'ký duyệt nghiệm thu hạng mục', example: 'Can you sign off on this module?' },
    ],
    expressions: [
      { sentence: 'Let’s demo the completed deliverables from this sprint.', translation: 'Hãy cùng xem demo các hạng mục đã hoàn thành trong sprint này.', usage: 'Mở đầu buổi demo nghiệm thu.' },
      { sentence: 'Overall it meets our criteria, with two minor UI tweaks.', translation: 'Nhìn chung đã đạt tiêu chí đề ra, chỉ cần chỉnh nhẹ 2 chỗ giao diện.', usage: 'Nhận xét cân bằng khi nghiệm thu.' },
      { sentence: 'Hold any detailed questions until the end of the demo.', translation: 'Vui lòng giữ lại các câu hỏi chi tiết đến cuối phần demo nhé.', usage: 'Giữ mạch trình diễn không bị ngắt quãng.' },
      { sentence: 'Are stakeholders ready to sign off on this deliverable?', translation: 'Các bên liên quan đã sẵn sàng duyệt nghiệm thu hạng mục này chưa?', usage: 'Chốt nghiệm thu cuối buổi demo.' },
    ],
    grammar: {
      topic: 'Reviewing Quality ("looks + adj", "meets + noun", "needs + noun/V-ing")',
      explanation: 'Khi đánh giá sản phẩm bàn giao, kết hợp 3 mẫu câu ngắn gọn: "The flow looks clean", "It meets all core criteria", và "Only the header needs minor polishing".',
      examples: [
        'The dashboard looks clean and fast.',
        'This export meets Finance’s requirements.',
        'The error message needs slight wording tweaks.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a 3-minute sprint demo review and note what passed and the 2 minor tweaks requested.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 sprint-demo review sentences accurately.',
      ],
      target: '5 deliverable review & demo lines',
      sentences: [
        'Welcome to today’s sprint deliverable demo.',
        'This feature meets all acceptance criteria.',
        'The layout needs two minor tweaks.',
        'Save detailed questions for the end.',
        'Can we sign off on module one?',
      ],
    },
    shadowing: {
      instructions: [
        'Keep an enthusiastic yet objective review tone.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 clear sprint-demo facilitation lines',
      connectedSpeechTip: '"Sign off on" links smoothly across the words as /saɪn ɔːf ɑːn/.',
    },
    speaking: {
      questions: [
        'How do you keep a sprint demo on schedule when stakeholders interrupt?',
        'What do you say when a deliverable meets requirements except for two small UI tweaks?',
      ],
      tasks: [
        'Deliver a 60-second sprint demo intro and closing sign-off check aloud.',
      ],
    },
    parroto: {
      grammar: 'Evaluative Verbs ("looks", "meets", "needs").',
      dictation: 'Transcribe 5 sentences reviewing project deliverables.',
      shadowing: 'Shadow a 3-minute sprint deliverable demo.',
      speaking: 'Introduce a sprint demo, review 2 items, and ask for sign-off aloud.',
    },
    outcome: 'You can host sprint demos, assess deliverable quality, and request formal sign-off.',
  },
  {
    day: 111,
    phase: 4,
    title: 'Managing Change Requests Mid-Project',
    topic: 'Impact assessment, cost/time quotes & formal change approval',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Walk stakeholders through a structured Change Request (CR) process.',
      'Assess schedule, budget, and testing impact before saying yes to changes.',
      'Communicate CR approvals or rejections clearly.',
    ],
    vocabulary: [
      { word: 'change request (CR)', pronunciation: '/tʃeɪndʒ rɪˈkwest/', meaning: 'yêu cầu thay đổi chính thức', example: 'Submit a formal change request.' },
      { word: 'impact assessment', pronunciation: '/ˈɪmpækt əˈsesmənt/', meaning: 'đánh giá tác động thay đổi', example: 'We ran a quick impact assessment.' },
      { word: 'baseline', pronunciation: '/ˈbeɪslaɪn/', meaning: 'kế hoạch gốc đã chốt', example: 'This alters our baseline schedule.' },
      { word: 'trade-off', pronunciation: '/ˈtreɪd ɔːf/', meaning: 'sự đánh đổi', example: 'Every change brings a trade-off.' },
      { word: 'cost estimate', pronunciation: '/kɔːst ˈestɪmət/', meaning: 'dự toán chi phí phát sinh', example: 'Here is the updated cost estimate.' },
      { word: 'log', pronunciation: '/lɔːɡ/', meaning: 'ghi nhận vào hệ thống theo dõi', example: 'Log all CRs in Jira.' },
    ],
    expressions: [
      { sentence: 'We ran an impact assessment on your new change request.', translation: 'Chúng tôi đã đánh giá tác động đối với yêu cầu thay đổi mới của bạn.', usage: 'Phản hồi chuyên nghiệp khi nhận CR.' },
      { sentence: 'Adding this now adds four dev days and two QA days.', translation: 'Thêm mục này lúc này sẽ phát sinh 4 ngày dev và 2 ngày QA.', usage: 'Báo tác động cụ thể bằng ngày công.' },
      { sentence: 'Once you approve the revised timeline, we’ll begin work.', translation: 'Khi bạn phê duyệt lịch trình điều chỉnh, chúng tôi sẽ bắt đầu làm.', usage: 'Giữ nguyên tắc không làm trước khi được duyệt.' },
      { sentence: 'Otherwise, we can include this in the post-launch backlog.', translation: 'Nếu không, chúng ta có thể đưa mục này vào backlog sau khi ra mắt.', usage: 'Đề xuất phương án thay thế an toàn.' },
    ],
    grammar: {
      topic: 'Conditional Gatekeeping ("Once you approve..., we’ll...", "Unless we..., it will...")',
      explanation: 'Dùng "Once..." (một khi đã...) và "Unless..." (trừ khi...) để giữ kỷ luật dự án cực tốt: "Unless we adjust the date, we cannot include this CR."',
      examples: [
        'Once leadership signs the CR, we will update the plan.',
        'Unless we cut another task, launch moves by four days.',
        'We cannot absorb extra work without adjusting dates.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a Change Control meeting and note the dev/QA days estimated and whether the CR is approved for Phase 1 or Phase 2.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 change-request assessment lines accurately.',
      ],
      target: '5 change-control process lines',
      sentences: [
        'Log every new request in writing.',
        'Our impact assessment shows four days.',
        'This alters the baseline launch schedule.',
        'Once approved, we update project tasks.',
        'Otherwise, save it for post-launch updates.',
      ],
    },
    shadowing: {
      instructions: [
        'Maintain a calm, process-driven voice—you are protecting the project, not arguing personally.',
        'Shadow all 5 lines smoothly.',
      ],
      target: '5 calm change-control statements',
      connectedSpeechTip: '"Impact assessment" links smoothly; keep "Unless" clear at the start of conditional statements.',
    },
    speaking: {
      questions: [
        'Why is an impact assessment necessary before accepting mid-project changes?',
      ],
      tasks: [
        'Present a 60-second CR impact assessment aloud: state the change requested, exact dev/QA effort added, impact on baseline date, and ask for formal approval or deferral.',
      ],
    },
    parroto: {
      grammar: 'Gatekeeping Conditionals ("Once" / "Unless").',
      dictation: 'Transcribe 5 sentences on change requests and baseline impact.',
      shadowing: 'Shadow a 3-minute Change Control Board discussion.',
      speaking: 'Deliver a 60-second change-request impact assessment aloud.',
    },
    outcome: 'You can evaluate mid-project change requests objectively and protect your baseline schedule.',
  },
  {
    day: 112,
    phase: 4,
    title: 'Weekly Review and Listening Test',
    topic: 'Week 16 Consolidation: Management Reports, Delays, Priorities, Specs & CRs',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Review executive reporting, project delays, competing priorities, requirements, demos, and CRs from Days 106–111.',
      'Pass a 3-minute stakeholder negotiation listening test.',
      'Handle tough management Q&A smoothly.',
    ],
    vocabulary: [
      { word: 'executive summary', pronunciation: '/ɪɡˈzekjətɪv ˈsʌməri/', meaning: 'tóm tắt cho lãnh đạo', example: 'Here is our executive summary.' },
      { word: 'slippage', pronunciation: '/ˈslɪpɪdʒ/', meaning: 'trượt tiến độ', example: 'We flagged a three-day slippage.' },
      { word: 'stack-rank', pronunciation: '/stæk ræŋk/', meaning: 'xếp thứ tự ưu tiên', example: 'Stack-rank all urgent tickets.' },
      { word: 'acceptance criteria', pronunciation: '/əkˈseptəns kraɪˈtɪriə/', meaning: 'tiêu chí nghiệm thu', example: 'Define acceptance criteria early.' },
      { word: 'impact assessment', pronunciation: '/ˈɪmpækt əˈsesmənt/', meaning: 'đánh giá tác động', example: 'Complete an impact assessment first.' },
    ],
    expressions: [
      { sentence: 'In terms of budget, we are on track; in terms of schedule, we have a five-day slip.', translation: 'Về ngân sách ta đang đúng kế hoạch; về tiến độ ta bị trượt 5 ngày.', usage: 'Báo cáo song song hai chiều.' },
      { sentence: 'We can either defer nice-to-haves or push launch back by one week.', translation: 'Chúng ta có thể dời các tính năng phụ hoặc lùi ngày ra mắt một tuần.', usage: 'Đưa lựa chọn.' },
      { sentence: 'Once you sign off on the CR impact, we’ll update the baseline.', translation: 'Khi bạn duyệt đánh giá tác động CR, chúng tôi sẽ cập nhật kế hoạch gốc.', usage: 'Chốt quy trình CR.' },
    ],
    grammar: {
      topic: 'Week 16 Grammar Check: In terms of, Either/or, Unless/Once & Evaluative Verbs',
      explanation: 'Ôn lại cách trình bày cho sếp ("In terms of..."), đưa lựa chọn ("either... or..."), và bảo vệ tiến độ ("Unless / Once").',
      examples: [
        'In terms of quality, all critical tests passed.',
        'Either we reduce scope or we adjust go-live.',
        'Once UAT passes, we freeze code.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 16 Listening Test)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen twice without transcript to a 3-minute steering committee call covering slippage, a new CR, and priority trade-offs.',
        'Answer: (1) Why did schedule slip? (2) What CR arrived? (3) What decision did management approve?',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 Week 16 steering-committee lines accurately.',
      ],
      target: 'Week 16 accuracy test (5 sentences)',
      sentences: [
        'In terms of ROI, numbers look strong.',
        'We can either cut scope or wait.',
        'Separate must-haves from nice-to-haves.',
        'Clear acceptance criteria prevent rework.',
        'Once approved, we adjust the baseline.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 3-minute steering committee discussion smoothly at full normal pace.',
      ],
      target: '3-minute executive steering meeting',
      connectedSpeechTip: 'Notice how natural connected speech sounds when you maintain calm, steady pacing.',
    },
    speaking: {
      questions: [
        'How do you deliver bad schedule news to a director while keeping trust?',
        'How do you handle a new change request two weeks before launch?',
      ],
      tasks: [
        'Week 16 Speaking Test: Speak for 2 minutes giving an executive summary, presenting an either/or trade-off for a delay, and explaining your CR impact assessment.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Executive Framing & Gatekeeping Conditionals.',
      dictation: 'Complete 1 Week 16 steering-call dictation check.',
      shadowing: 'Shadow 1 full 3-minute executive review.',
      speaking: 'Record a 2-minute steering-committee briefing aloud.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Follow a 3-minute executive steering call and capture trade-offs and CR decisions.',
      dictationTest: 'Score ≥ 90% on 5 Week 16 sentences.',
      shadowingCheck: 'Speak with executive poise and clear emphasis on decision points.',
      speakingTest: 'Deliver a 2-minute executive summary + trade-off + CR explanation.',
      vocabularyGrammarReview: 'Use "in terms of", "slippage", "stack-rank", and "once/unless" naturally.',
      selfEvaluation: [
        'I can communicate calmly with directors about delays, priorities, and change requests.',
      ],
    },
    outcome: 'You have mastered Week 16 executive reporting, priority trade-offs, and change control.',
  },
  {
    day: 113,
    phase: 4,
    title: 'UAT Coordination and Defect Triage',
    topic: 'Managing UAT testers, prioritizing defects & tracking sign-off',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Coordinate daily UAT triage calls between business testers and developers.',
      'Separate blocker defects from minor cosmetic issues during UAT.',
      'Track UAT completion rate toward final sign-off.',
    ],
    vocabulary: [
      { word: 'triage', pronunciation: '/ˈtriːɑːʒ/', meaning: 'phân loại mức độ ưu tiên lỗi', example: 'We hold UAT triage every afternoon.' },
      { word: 'showstopper', pronunciation: '/ˈʃoʊstɑːpər/', meaning: 'lỗi nghiêm trọng làm tắc hẳn, không thể ra mắt', example: 'Zero showstoppers remain open.' },
      { word: 'cosmetic', pronunciation: '/kɑːzˈmetɪk/', meaning: 'lỗi giao diện nhỏ không ảnh hưởng nghiệp vụ', example: 'Fix cosmetic issues after launch.' },
      { word: 'retest', pronunciation: '/ˌriːˈtest/', meaning: 'kiểm thử lại sau khi sửa', example: 'Please retest ticket 104 today.' },
      { word: 'completion rate', pronunciation: '/kəmˈpliːʃn reɪt/', meaning: 'tỷ lệ hoàn thành', example: 'UAT completion rate hit 85%.' },
      { word: 'sign-off criteria', pronunciation: '/ˈsaɪn ɔːf kraɪˈtɪriə/', meaning: 'tiêu chí để được nghiệm thu', example: 'Zero P1 bugs is our sign-off criteria.' },
    ],
    expressions: [
      { sentence: 'Let’s triage all new UAT defects reported today.', translation: 'Hãy phân loại tất cả các lỗi UAT mới được báo cáo hôm nay.', usage: 'Mở đầu cuộc họp phân loại lỗi hàng ngày.' },
      { sentence: 'This calculation error is a showstopper before go-live.', translation: 'Lỗi tính toán này là lỗi chặn cứng không thể lên live được.', usage: 'Xác định lỗi bắt buộc phải sửa ngay.' },
      { sentence: 'That button alignment is cosmetic—we’ll fix it post-launch.', translation: 'Lỗi lệch nút đó chỉ là giao diện nhỏ—mình sửa sau khi ra mắt nhé.', usage: 'Giãn việc không khẩn cấp để kịp ngày launch.' },
      { sentence: 'Please retest the fixed tickets and update your status.', translation: 'Vui lòng test lại các ticket đã sửa và cập nhật trạng thái nhé.', usage: 'Nhắc người dùng UAT xác nhận lại lỗi đã sửa.' },
    ],
    grammar: {
      topic: 'Classifying Urgency ("must be fixed before...", "can wait until after...")',
      explanation: 'Dùng cặp tương phản rõ ràng trong UAT triage: "must be resolved before go-live" vs "can wait until after launch" để mọi người hiểu tiêu chuẩn nghiệm thu.',
      examples: [
        'All showstoppers must be fixed before sign-off.',
        'Cosmetic tweaks can wait until v1.1.',
        'Five fixes are ready for business retest.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a UAT triage meeting and classify the 3 logged issues into Showstopper, Retest Needed, and Cosmetic.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 UAT triage sentences accurately.',
      ],
      target: '5 UAT defect-triage lines',
      sentences: [
        'Let’s triage today’s new UAT tickets.',
        'Zero showstoppers remain in our queue.',
        'Minor cosmetic bugs can wait temporarily.',
        'Please retest those three fixed items.',
        'Completion rate reached ninety percent today.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "triage" (/ˈtriːɑːʒ/) and "cosmetic" (/kɑːzˈmetɪk/) cleanly.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 decisive UAT triage statements',
      connectedSpeechTip: 'In "sign-off criteria", keep clear stress on "SIGN" and "TI" (/kraɪˈtɪriə/).',
    },
    speaking: {
      questions: [
        'How do you decide which UAT bugs block go-live and which can wait?',
      ],
      tasks: [
        'Lead a 60-second UAT triage update classifying 3 reported bugs and reminding testers to retest fixed tickets.',
      ],
    },
    parroto: {
      grammar: 'Modal Classification ("must be fixed" vs "can wait").',
      dictation: 'Transcribe 5 sentences from a UAT triage session.',
      shadowing: 'Shadow a 3-minute UAT defect triage call.',
      speaking: 'Run a 60-second verbal UAT triage classifying 3 defects aloud.',
    },
    outcome: 'You can lead daily UAT triage calls, classify defects, and drive toward final sign-off.',
  },
  {
    day: 114,
    phase: 4,
    title: 'Go-Live Preparation and Cutover Plans',
    topic: 'Planning launch runbooks, downtime windows & support rosters',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Explain a go-live cutover plan step by step (freeze, backup, deploy, verify).',
      'Assign clear on-call launch roles and communication channels.',
      'Understand detailed 3-minute launch coordination calls.',
    ],
    vocabulary: [
      { word: 'go-live', pronunciation: '/ˈɡoʊ laɪv/', meaning: 'thời điểm vận hành chính thức', example: 'Go-live is set for Sunday 6 a.m.' },
      { word: 'cutover plan', pronunciation: '/ˈkʌtoʊvər plæn/', meaning: 'kế hoạch chuyển đổi sang hệ thống mới', example: 'Review the cutover plan step by step.' },
      { word: 'runbook', pronunciation: '/ˈrʌnbʊk/', meaning: 'tài liệu hướng dẫn thao tác chi tiết theo giờ', example: 'Every step is in the launch runbook.' },
      { word: 'go / no-go', pronunciation: '/ɡoʊ noʊ ɡoʊ/', meaning: 'cuộc họp chốt Có cho chạy hay Hoãn', example: 'Our go/no-go meeting is Friday.' },
      { word: 'on-call', pronunciation: '/ɑːn kɔːl/', meaning: 'trực chiến sẵn sàng xử lý', example: 'Two backend devs are on-call Sunday.' },
      { word: 'standby', pronunciation: '/ˈstændbaɪ/', meaning: 'ở trạng thái chờ sẵn sàng hỗ trợ', example: 'Support staff are on standby.' },
    ],
    expressions: [
      { sentence: 'Our go/no-go decision meeting is scheduled for Friday at two.', translation: 'Cuộc họp chốt có cho chạy hay không được hẹn vào 2 giờ chiều thứ Sáu.', usage: 'Thông báo cuộc họp quyết định cuối trước launch.' },
      { sentence: 'Follow the cutover runbook strictly in the exact order.', translation: 'Hãy làm theo đúng từng bước trong tài liệu cutover theo thứ tự.', usage: 'Đảm bảo kỷ luật lúc chuyển đổi hệ thống.' },
      { sentence: 'We have three engineers on-call and support on standby.', translation: 'Chúng tôi có ba kỹ sư trực chiến và đội hỗ trợ sẵn sàng ứng trực.', usage: 'Báo phương án nhân lực khi ra mắt.' },
      { sentence: 'If verification fails by 7 a.m., we execute the rollback.', translation: 'Nếu kiểm tra không đạt trước 7 giờ sáng, chúng ta kích hoạt quay về bản cũ.', usage: 'Đặt mốc giờ cắt lỗ an toàn (point of no return).' },
    ],
    grammar: {
      topic: 'Future Time Milestones ("By 6 a.m., we will have...", "Before cutover starts...")',
      explanation: 'Khi nói về kế hoạch giờ giấc sát sao lúc go-live, dùng "By [giờ]" để chỉ hạn hoàn tất từng bước trong runbook (By 6:30 a.m., data migration must finish).',
      examples: [
        'By 5:00 a.m., the legacy app shuts down.',
        'Once smoke tests pass, we open user access.',
        'Two leads stay on the bridge call throughout launch.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a 3-minute cutover rehearsal and note the times for: Freeze, Backup, Deploy, Smoke Test, and Rollback Cutoff.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 go-live & cutover planning lines accurately.',
      ],
      target: '5 cutover & runbook lines',
      sentences: [
        'Our go/no-go call starts Friday afternoon.',
        'Follow the launch runbook step by step.',
        'Senior engineers are on-call all weekend.',
        'Customer support stays on full standby.',
        'Verify checkout before opening public access.',
      ],
    },
    shadowing: {
      instructions: [
        'Deliver instructions with steady, disciplined precision.',
        'Shadow all 5 lines smoothly.',
      ],
      target: '5 launch-command statements',
      connectedSpeechTip: '"Go/no-go" has crisp stress on both "GO" and "NO-GO".',
    },
    speaking: {
      questions: [
        'What happens at a go/no-go meeting before a major IT launch?',
        'Why do teams set a clear rollback cutoff time during cutover?',
      ],
      tasks: [
        'Walk through a 60-second cutover runbook aloud covering Go/No-Go, Backup, Deploy, Smoke Test, On-Call Roster, and Rollback Rule.',
      ],
    },
    parroto: {
      grammar: 'Time-Bound Runbook Instructions ("By + time" / "Once").',
      dictation: 'Transcribe 5 sentences on go/no-go calls and cutover plans.',
      shadowing: 'Shadow a 3-minute go-live cutover rehearsal.',
      speaking: 'Present a step-by-step go-live cutover plan aloud.',
    },
    outcome: 'You can coordinate go/no-go meetings, cutover runbooks, and launch support rosters.',
  },
  {
    day: 115,
    phase: 4,
    title: 'Launch Readiness Checklist',
    topic: 'Verifying security, monitoring, docs & training before launch',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Verify non-code launch readiness items (user guides, training, monitoring, alerts, comms).',
      'Spot missing readiness items in a 3-minute pre-launch checklist review.',
      'Confirm green-light readiness confidently.',
    ],
    vocabulary: [
      { word: 'readiness', pronunciation: '/ˈredinəs/', meaning: 'mức độ sẵn sàng', example: 'Check operational readiness today.' },
      { word: 'user guide', pronunciation: '/ˈjuːzər ɡaɪd/', meaning: 'tài liệu hướng dẫn sử dụng', example: 'The user guide is published.' },
      { word: 'training session', pronunciation: '/ˈtreɪnɪŋ ˈseʃn/', meaning: 'buổi đào tạo người dùng', example: 'We trained fifty staff yesterday.' },
      { word: 'green light', pronunciation: '/ɡriːn laɪt/', meaning: 'đèn xanh / sự đồng ý cho chạy', example: 'Security gave us the green light.' },
      { word: 'checked off', pronunciation: '/tʃekt ɔːf/', meaning: 'đã đánh dấu hoàn thành kiểm tra', example: 'Every checklist item is checked off.' },
      { word: 'comms plan', pronunciation: '/kɑːmz plæn/', meaning: 'kế hoạch truyền thông', example: 'Send the launch comms email.' },
    ],
    expressions: [
      { sentence: 'All items on our launch readiness checklist are checked off.', translation: 'Mọi mục trong danh sách kiểm tra sẵn sàng ra mắt đã được hoàn tất.', usage: 'Xác nhận đủ điều kiện chạy.' },
      { sentence: 'Security and Infra both gave us the green light.', translation: 'Cả Bảo mật và Hạ tầng đều đã bật đèn xanh cho chúng ta.', usage: 'Báo đã được các nhóm liên quan duyệt.' },
      { sentence: 'We completed two training sessions and shared the user guide.', translation: 'Chúng tôi đã đào tạo xong hai buổi và gửi tài liệu hướng dẫn.', usage: 'Xác nhận người dùng đã sẵn sàng.' },
      { sentence: 'We are officially good to go for Sunday morning.', translation: 'Chúng ta chính thức sẵn sàng chạy vào sáng Chủ Nhật.', usage: 'Chốt sẵn sàng cuối cùng.' },
    ],
    grammar: {
      topic: 'Completion Verification ("Everything has been...", "All checks are complete")',
      explanation: 'Khi rà soát checklist trước giờ G, dùng Hiện tại hoàn thành bị động ("Security scans have been completed") để khẳng định việc đã xong hoàn toàn.',
      examples: [
        'Load testing has been completed successfully.',
        'All monitoring alerts have been verified.',
        'Training videos have been shared with staff.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a Go/No-Go checklist review across Security, Support, Training, and Monitoring and note which single item still needed finishing.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 launch-readiness checklist sentences accurately.',
      ],
      target: '5 operational readiness lines',
      sentences: [
        'Every checklist item is checked off.',
        'Security scans have been completed today.',
        'User training finished yesterday afternoon.',
        'Monitoring alerts are active right now.',
        'All teams gave the green light.',
      ],
    },
    shadowing: {
      instructions: [
        'Deliver each checklist verification with crisp, assured clarity.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 green-light readiness statements',
      connectedSpeechTip: '"Good to go" links lightly with a flap /d/ on "good" or soft stop before "to": /ɡʊd tə ɡoʊ/.',
    },
    speaking: {
      questions: [
        'Besides working code, what 4 things must be ready before an IT system launches?',
      ],
      tasks: [
        'Verify a 5-point operational readiness checklist aloud (Security, Monitoring, User Guide, Training, Support Roster) and give the green light.',
      ],
    },
    parroto: {
      grammar: 'Present Perfect Passive ("has/have been completed").',
      dictation: 'Transcribe 5 sentences on launch checklists and green lights.',
      shadowing: 'Shadow a 3-minute Go/No-Go readiness review.',
      speaking: 'Deliver a 45-second operational readiness confirmation aloud.',
    },
    outcome: 'You can verify technical and non-technical launch readiness items before giving the green light.',
  },
  {
    day: 116,
    phase: 4,
    title: 'Post-Launch Support and Hypercare',
    topic: 'Monitoring early adoption, rapid bug triage & handing over to BAU',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Explain hypercare (intensive post-launch support) rules and duration.',
      'Track early user adoption and minor post-launch bugs.',
      'Plan the smooth handover from project team to Business-As-Usual (BAU) support.',
    ],
    vocabulary: [
      { word: 'hypercare', pronunciation: '/ˈhaɪpərker/', meaning: 'giai đoạn hỗ trợ tăng cường ngay sau ra mắt', example: 'We run two weeks of hypercare.' },
      { word: 'adoption', pronunciation: '/əˈdɑːpʃn/', meaning: 'mức độ người dùng đón nhận sử dụng', example: 'User adoption looks strong today.' },
      { word: 'BAU (Business As Usual)', pronunciation: '/ˌbiː eɪ ˈjuː/', meaning: 'vận hành thường xuyên hàng ngày', example: 'Hand over to BAU support next Monday.' },
      { word: 'stabilize', pronunciation: '/ˈsteɪbəlaɪz/', meaning: 'đi vào ổn định', example: 'Traffic stabilized after day three.' },
      { word: 'knowledge transfer', pronunciation: '/ˈnɑːlɪdʒ ˈtrænsfɜːr/', meaning: 'chuyển giao kiến thức vận hành', example: 'Schedule knowledge transfer for support.' },
      { word: 'smooth transition', pronunciation: '/smuːð trænˈzɪʃn/', meaning: 'chuyển giao suôn sẻ', example: 'Aim for a smooth transition.' },
    ],
    expressions: [
      { sentence: 'We’re now in our two-week post-launch hypercare window.', translation: 'Chúng tôi đang ở trong giai đoạn hỗ trợ tăng cường 2 tuần sau ra mắt.', usage: 'Thông báo chế độ trực hỗ trợ sau go-live.' },
      { sentence: 'User adoption is strong and error rates remain low.', translation: 'Mức độ người dùng sử dụng rất tốt và tỷ lệ lỗi duy trì ở mức thấp.', usage: 'Báo cáo tình hình sau khi lên live.' },
      { sentence: 'We completed knowledge transfer with the BAU support team.', translation: 'Chúng tôi đã hoàn tất chuyển giao kiến thức cho đội vận hành thường trực.', usage: 'Báo sẵn sàng bàn giao về vận hành chuẩn.' },
      { sentence: 'Once hypercare ends Friday, normal SLA rules apply.', translation: 'Khi giai đoạn hypercare kết thúc vào thứ Sáu, quy định SLA thông thường sẽ áp dụng.', usage: 'Chốt chuyển trạng thái hỗ trợ.' },
    ],
    grammar: {
      topic: 'Transitioning Phases ("After [X weeks] of...", "Transition from A to B")',
      explanation: 'Dùng "transition from [giai đoạn dự án] to [vận hành BAU]" để nói về việc bàn giao hệ thống ổn định sau khi ra mắt.',
      examples: [
        'We will transition from hypercare to BAU on May 15th.',
        'After five days of monitoring, systems stabilized.',
        'Knowledge transfer ensures smooth long-term support.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a Day-5 post-launch check-in and note user adoption metrics, minor issues found, and the BAU handover date.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 post-launch hypercare sentences accurately.',
      ],
      target: '5 hypercare & BAU handover lines',
      sentences: [
        'Hypercare runs for two full weeks.',
        'User adoption exceeded our early forecast.',
        'System performance has stabilized very well.',
        'Knowledge transfer finishes this Thursday afternoon.',
        'We hand over to BAU Monday.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow all 5 sentences smoothly with confident post-launch composure.',
      ],
      target: '5 post-launch transition statements',
      connectedSpeechTip: '"Knowledge transfer" stresses "KNOW" and "TRANS"; "smooth transition" links cleanly.',
    },
    speaking: {
      questions: [
        'What happens during a hypercare period right after launching a new system?',
        'What must happen before handing a project over to BAU support?',
      ],
      tasks: [
        'Give a 60-second Day-7 post-launch report covering adoption, system stability, knowledge transfer, and transition to BAU.',
      ],
    },
    parroto: {
      grammar: 'Phase Transitions ("transition from... to...").',
      dictation: 'Transcribe 5 sentences on hypercare and BAU handover.',
      shadowing: 'Shadow a 3-minute post-launch hypercare review.',
      speaking: 'Deliver a 60-second post-launch status and BAU handover plan aloud.',
    },
    outcome: 'You can manage post-launch hypercare, monitor adoption, and transition projects smoothly to BAU.',
  },
  {
    day: 117,
    phase: 4,
    title: 'Tracking Project Budget and Vendors',
    topic: 'Costs, license overages, vendor milestones & budget variance',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Explain project spend vs approved budget clearly (under/on/over budget).',
      'Discuss vendor invoices, milestone payments, and license overages.',
      'Understand financial/vendor check-ins in 2–3 minute calls.',
    ],
    vocabulary: [
      { word: 'under / over budget', pronunciation: '/ˈʌndər / ˈoʊvər ˈbʌdʒɪt/', meaning: 'dưới / vượt ngân sách', example: 'We came in slightly under budget.' },
      { word: 'variance', pronunciation: '/ˈveriəns/', meaning: 'mức chênh lệch (thực tế vs dự toán)', example: 'Explain the ten-percent cost variance.' },
      { word: 'forecast', pronunciation: '/ˈfɔːrkæst/', meaning: 'dự báo chi phí', example: 'Our cloud forecast increased slightly.' },
      { word: 'milestone payment', pronunciation: '/ˈmaɪlstoʊn ˈpeɪmənt/', meaning: 'thanh toán theo mốc bàn giao', example: 'Release vendor payment after UAT.' },
      { word: 'overage', pronunciation: '/ˈoʊvərɪdʒ/', meaning: 'phần vượt định mức sử dụng', example: 'Avoid cloud bandwidth overages.' },
      { word: 'cost-saving', pronunciation: '/ˈkɔːst seɪvɪŋ/', meaning: 'tiết kiệm chi phí', example: 'Removing unused seats brings cost savings.' },
    ],
    expressions: [
      { sentence: 'Overall, the project finished five percent under budget.', translation: 'Nhìn chung, dự án hoàn thành thấp hơn 5% so với ngân sách.', usage: 'Báo cáo tài chính dự án tích cực.' },
      { sentence: 'Vendor milestone two is paid only after UAT sign-off.', translation: 'Thanh toán đợt 2 cho nhà cung cấp chỉ thực hiện sau khi nghiệm thu UAT.', usage: 'Nêu điều khoản thanh toán bảo vệ công ty.' },
      { sentence: 'We noticed a small variance due to extra cloud storage.', translation: 'Chúng tôi thấy có chút chênh lệch do tăng dung lượng lưu trữ cloud.', usage: 'Giải thích nguyên nhân tăng chi phí.' },
      { sentence: 'Cutting unused licenses saved three thousand dollars a year.', translation: 'Cắt bỏ các bản quyền không dùng giúp tiết kiệm 3.000 đô mỗi năm.', usage: 'Nêu sáng kiến tối ưu chi phí IT.' },
    ],
    grammar: {
      topic: 'Reporting Cost Variances ("came in under...", "accounted for by...")',
      explanation: 'Dùng "come in under/on/over budget" để báo kết quả tài chính dự án một cách tự nhiên chuẩn công sở Mỹ.',
      examples: [
        'Total software spend came in on budget.',
        'The 8% variance is accounted for by extra test servers.',
        'Annual savings amount to $4,500.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to an IT–Finance quarterly budget review and note the budget variance, vendor payment rule, and cost-saving idea.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 IT budget & vendor tracking sentences accurately.',
      ],
      target: '5 budget & vendor finance lines',
      sentences: [
        'The rollout came in under budget.',
        'Extra cloud usage caused small variance.',
        'Hold vendor payment until UAT finishes.',
        'Watch out for monthly data overages.',
        'Unused licenses represent easy cost savings.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce dollar figures and percentages crisply.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 clear financial IT-management statements',
      connectedSpeechTip: '"Watch out for" links smoothly as /wɑːtʃ aʊt fər/.',
    },
    speaking: {
      questions: [
        'Why should vendor payments be tied to project milestones like UAT sign-off?',
        'How can an IT Manager identify quick cost savings in software subscriptions?',
      ],
      tasks: [
        'Deliver a 45–60 second IT budget review explaining final spend vs budget, one small cloud variance, and one cost-saving action.',
      ],
    },
    parroto: {
      grammar: 'Financial Reporting Verbs ("came in under", "account for").',
      dictation: 'Transcribe 5 sentences on IT budgets, variances, and vendor payments.',
      shadowing: 'Shadow a 3-minute IT–Finance budget check-in.',
      speaking: 'Summarize your quarterly IT project spend and vendor payment status aloud.',
    },
    outcome: 'You can discuss IT project budgets, variances, cost savings, and vendor milestone payments.',
  },
  {
    day: 118,
    phase: 4,
    title: 'Running a Project Retrospective',
    topic: 'Lessons learned: what went well, what didn’t & action improvements',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Facilitate a blameless project retrospective (retro) after delivery.',
      'Guide teammates to share what went well, what could improve, and concrete next actions.',
      'Understand candid team reflection discussions.',
    ],
    vocabulary: [
      { word: 'retrospective', pronunciation: '/ˌretrəˈspektɪv/', meaning: 'buổi họp nhìn lại rút kinh nghiệm sau dự án', example: 'Hold a retrospective next Tuesday.' },
      { word: 'lessons learned', pronunciation: '/ˈlesnz lɜːrnd/', meaning: 'bài học kinh nghiệm', example: 'Document our key lessons learned.' },
      { word: 'blameless', pronunciation: '/ˈbleɪmləs/', meaning: 'không đổ lỗi cá nhân', example: 'Keep the retro safe and blameless.' },
      { word: 'pain point', pronunciation: '/peɪn pɔɪnt/', meaning: 'điểm gây khó khăn, ức chế', example: 'Unclear specs were a pain point.' },
      { word: 'went well', pronunciation: '/went wel/', meaning: 'diễn ra tốt đẹp', example: 'Daily stand-ups went really well.' },
      { word: 'actionable', pronunciation: '/ˈækʃənəbl/', meaning: 'có thể hành động áp dụng được ngay', example: 'Pick two actionable improvements.' },
    ],
    expressions: [
      { sentence: 'Remember, this retrospective is blameless—focus on process, not people.', translation: 'Nhớ rằng buổi rút kinh nghiệm này không đổ lỗi—hãy tập trung vào quy trình, không nhắm vào cá nhân.', usage: 'Tạo không khí an toàn cho nhóm chia sẻ thật.' },
      { sentence: 'One thing that went well was our Backend-QA handoff.', translation: 'Một điểm làm rất tốt là khâu bàn giao giữa Backend và QA.', usage: 'Ghi nhận điểm mạnh cần giữ.' },
      { sentence: 'A major pain point was receiving late design changes.', translation: 'Một điểm khó khăn lớn là nhận thay đổi thiết kế quá muộn.', usage: 'Nêu vấn đề quy trình thẳng thắn.' },
      { sentence: 'What is one actionable change we’ll apply to our next project?', translation: 'Một thay đổi cụ thể nào chúng ta sẽ áp dụng cho dự án tiếp theo?', usage: 'Chốt hành động cải tiến thực tế.' },
    ],
    grammar: {
      topic: 'Reflecting on the Past ("should have + V3" / "Next time, we will...")',
      explanation: 'Khi rút kinh nghiệm điều đáng lẽ nên làm tốt hơn ở quá khứ, dùng "We should have + V3" (We should have locked requirements earlier) hoặc "Next time, we will...".',
      examples: [
        'We should have started load testing a week earlier.',
        'Daily triage worked very well for us.',
        'Next project, we’ll require written sign-off before coding.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a 3-minute team retrospective and note 2 things that went well, 2 pain points, and 2 action items for next time.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 retrospective & lessons-learned lines accurately.',
      ],
      target: '5 retrospective reflection lines',
      sentences: [
        'Keep the project retrospective completely blameless.',
        'Our morning stand-ups went very well.',
        'Late changes were our main pain point.',
        'We should have tested backups earlier.',
        'Pick two actionable improvements for next sprint.',
      ],
    },
    shadowing: {
      instructions: [
        'Use an open, reflective, collaborative leader tone.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 blameless retrospective lines',
      connectedSpeechTip: '"Should have" in American speech sounds like /ˈʃʊdəv/ ("should-uhv"). Practice hearing and saying it cleanly!',
    },
    speaking: {
      questions: [
        'Why should a project retrospective be blameless?',
        'Think of a recent IT task: what went well and what should your team have done earlier?',
      ],
      tasks: [
        'Deliver a 60-second mini-retrospective aloud covering 1 win, 1 pain point, 1 "should have + V3" reflection, and 1 actionable improvement.',
      ],
    },
    parroto: {
      grammar: 'Past Regret/Reflection ("should have + V3").',
      dictation: 'Transcribe 5 sentences from a project retrospective.',
      shadowing: 'Shadow a 3-minute team lessons-learned meeting.',
      speaking: 'Facilitate a 60-second blameless retrospective summary aloud.',
    },
    outcome: 'You can lead blameless project retrospectives and capture actionable lessons learned.',
  },
  {
    day: 119,
    phase: 4,
    title: 'Weekly Review and Speaking Test',
    topic: 'Week 17 Consolidation: UAT Triage, Go-Live, Hypercare, Budgets & Retros',
    level: 'A2+ → B1',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Review UAT triage, go-live cutover, launch readiness, hypercare, budgets, and retrospectives from Days 113–118.',
      'Pass a 3-minute end-to-end delivery listening test.',
      'Deliver a complete 2-minute launch-to-retro summary.',
    ],
    vocabulary: [
      { word: 'showstopper', pronunciation: '/ˈʃoʊstɑːpər/', meaning: 'lỗi chặn cứng không thể ra mắt', example: 'No showstoppers were found.' },
      { word: 'cutover plan', pronunciation: '/ˈkʌtoʊvər plæn/', meaning: 'kế hoạch chuyển đổi hệ thống', example: 'Follow the cutover plan.' },
      { word: 'green light', pronunciation: '/ɡriːn laɪt/', meaning: 'bật đèn xanh cho chạy', example: 'We got the green light.' },
      { word: 'hypercare', pronunciation: '/ˈhaɪpərker/', meaning: 'hỗ trợ tăng cường sau ra mắt', example: 'Hypercare ends Friday.' },
      { word: 'lessons learned', pronunciation: '/ˈlesnz lɜːrnd/', meaning: 'bài học kinh nghiệm', example: 'Share lessons learned widely.' },
    ],
    expressions: [
      { sentence: 'With zero showstoppers left, we got the green light for Sunday cutover.', translation: 'Không còn lỗi chặn cứng nào, chúng tôi đã nhận đèn xanh cho chuyển đổi Chủ Nhật.', usage: 'Chốt sẵn sàng ra mắt.' },
      { sentence: 'After two weeks of hypercare, we handed over cleanly to BAU.', translation: 'Sau hai tuần hỗ trợ tăng cường, chúng tôi đã bàn giao gọn sang vận hành thường trực.', usage: 'Đóng dự án.' },
      { sentence: 'The project came in under budget, and we captured three lessons learned.', translation: 'Dự án hoàn tất dưới ngân sách, và chúng tôi ghi nhận 3 bài học kinh nghiệm.', usage: 'Tổng kết thành công.' },
    ],
    grammar: {
      topic: 'Week 17 Grammar Check: Passive Obligations, Present Perfect Passive & Should Have',
      explanation: 'Ôn lại phân loại UAT ("must be fixed"), kiểm tra hoàn tất ("have been verified"), và nhìn lại quá khứ ("should have tested earlier").',
      examples: [
        'All security checks have been verified.',
        'Cosmetic bugs can wait until after launch.',
        'We should have involved QA earlier in design.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 17 Listening Test)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen twice without transcript to a 3-minute post-launch project closure review.',
        'Capture: (1) UAT status, (2) Cutover result, (3) Budget outcome, (4) Top lesson learned.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 Week 17 launch & closure sentences cleanly.',
      ],
      target: 'Week 17 accuracy test (5 sentences)',
      sentences: [
        'Zero showstoppers remain before go-live.',
        'Follow our Sunday cutover runbook strictly.',
        'All training guides have been shared.',
        'We transitioned smoothly into BAU support.',
        'We should have locked specs earlier.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 3-minute project closure call smoothly without transcript.',
      ],
      target: '3-minute launch & retrospective summary',
      connectedSpeechTip: 'Smoothly produce "should have" (/ˈʃʊdəv/) and "have been" (/həv bɪn/).',
    },
    speaking: {
      questions: [
        'How do you run UAT triage and go/no-go readiness?',
        'How do you close a project from hypercare to retrospective?',
      ],
      tasks: [
        'Week 17 Speaking Test: Deliver a 2-minute spoken summary walking a project through UAT sign-off, Sunday cutover, 2-week hypercare, budget outcome, and 1 lesson learned.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Launch Readiness & Past Reflections.',
      dictation: 'Complete 1 Week 17 launch-closure dictation check.',
      shadowing: 'Shadow 1 full 3-minute project closure meeting.',
      speaking: 'Deliver a 2-minute end-to-end launch and closure report aloud.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Understand 85%+ of a 3-minute project closure review.',
      dictationTest: 'Score ≥ 90% on 5 Week 17 sentences.',
      shadowingCheck: 'Pronounce "should have", passive perfects, and PM terms naturally.',
      speakingTest: 'Deliver a cohesive 2-minute delivery-to-closure narrative.',
      vocabularyGrammarReview: 'Use "showstopper", "cutover", "hypercare", "variance", and "blameless" accurately.',
      selfEvaluation: [
        'I can run UAT, go-live readiness, hypercare, and retrospectives in confident English.',
      ],
    },
    outcome: 'You have completed Week 17 and can manage full IT project delivery through closure.',
  },
  {
    day: 120,
    phase: 4,
    title: 'Monthly Assessment: Phase 4 Complete',
    topic: 'Phase 4 Comprehensive Evaluation (Days 91–120)',
    level: 'A2+ → B1 Project Management Fluency',
    duration: 60,
    lessonType: 'monthly_assessment',
    objectives: [
      'Evaluate listening comprehension across 2–3 minute IT project management conversations.',
      'Verify speaking fluency across kickoff, planning, RAG reporting, risk/CR negotiation, UAT, and launch.',
      'Confirm readiness for Phase 5: Problem Solving & Professional Discussion (Days 121–150).',
    ],
    vocabulary: [
      { word: 'deliverable', pronunciation: '/dɪˈlɪvərəbl/', meaning: 'hạng mục bàn giao', example: 'Deliverables were approved on time.' },
      { word: 'scope creep', pronunciation: '/skoʊp kriːp/', meaning: 'phình phạm vi dự án', example: 'Prevent scope creep with CRs.' },
      { word: 'mitigate', pronunciation: '/ˈmɪtɪɡeɪt/', meaning: 'giảm thiểu rủi ro', example: 'Mitigate vendor risks early.' },
      { word: 'stakeholder', pronunciation: '/ˈsteɪkhoʊldər/', meaning: 'bên liên quan', example: 'Keep stakeholders informed weekly.' },
      { word: 'go-live', pronunciation: '/ˈɡoʊ laɪv/', meaning: 'vận hành chính thức', example: 'Go-live succeeded with zero downtime.' },
    ],
    expressions: [
      { sentence: 'Our primary objective is to streamline operations while staying on budget.', translation: 'Mục tiêu chính là tinh gọn vận hành trong khi vẫn giữ đúng ngân sách.', usage: 'Tuyên bố mục tiêu dự án.' },
      { sentence: 'We can either defer Phase 2 features or adjust our target launch date.', translation: 'Ta có thể dời tính năng Giai đoạn 2 hoặc điều chỉnh ngày ra mắt.', usage: 'Thương lượng phạm vi/tiến độ.' },
      { sentence: 'With zero showstoppers left in UAT, we’re ready for Sunday cutover.', translation: 'Không còn lỗi chặn cứng trong UAT, ta sẵn sàng chuyển đổi vào Chủ Nhật.', usage: 'Chốt ra mắt.' },
    ],
    grammar: {
      topic: 'Phase 4 Complete Grammar Review',
      explanation: 'Kiểm tra ngữ pháp Quản trị dự án Giai đoạn 4: Infinitives of Purpose, "While/Whereas", "It takes X to...", Concession ("Although/Despite"), Second Conditional ("If X slipped, Y would..."), Gatekeeping ("Once/Unless"), và "Should have + V3".',
      examples: [
        'Despite minor vendor delays, we finished under budget.',
        'Once Finance signs off, we will begin cutover.',
        'We should have frozen requirements two weeks earlier.',
      ],
    },
    listening: {
      duration: '15 minutes (Phase 4 Listening Exam)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen twice without subtitles to a 3-minute simulated IT Project Steering Committee meeting.',
        'Record: (1) Project RAG status, (2) Scope/CR decision, (3) Top risk & mitigation, (4) Go-live & budget summary.',
      ],
    },
    dictation: {
      instructions: [
        'Complete the Phase 4 Dictation Exam: 6 complex project-management sentences.',
        'Target ≥ 90% accuracy.',
      ],
      target: 'Monthly Assessment: 6 Phase 4 PM lines',
      sentences: [
        'Our objective is to streamline approvals.',
        'Adding reports would cause scope creep.',
        'Despite delays, budget stays on track.',
        'If UAT slipped, launch would delay.',
        'Hold vendor payments until UAT passes.',
        'We should have locked requirements earlier.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow a 3-minute executive project review without reading the transcript.',
      ],
      target: 'Full 3-minute IT project leadership review',
      connectedSpeechTip: 'Notice how natural your phrasing, signposting pauses, and conditional rhythm sound over a full 3-minute passage!',
    },
    speaking: {
      questions: [
        'Introduce a project’s objective, scope boundaries, and timeline.',
        'Report an Amber status with a risk mitigation plan and a mid-project CR trade-off.',
        'Explain your UAT triage, go-live readiness, and 1 lesson learned.',
      ],
      tasks: [
        'Monthly Speaking Exam (2.5 minutes): Deliver a complete project lifecycle simulation covering planning, risk/CR negotiation, and launch closure.',
      ],
    },
    parroto: {
      grammar: 'Phase 4 Comprehensive Grammar Review (IT Project Management).',
      dictation: 'Complete 1 full 3-minute PM dictation assessment.',
      shadowing: 'Shadow 1 full 3-minute executive project meeting.',
      speaking: 'Complete a 2.5-minute IT Project Management oral assessment.',
    },
    assessment: {
      type: 'monthly',
      listeningTest: 'Understand 85%+ of 2–3 minute normal-speed project management meetings.',
      dictationTest: 'Achieve ≥ 90% accuracy on multi-clause PM sentences.',
      shadowingCheck: 'Maintain executive pacing, clear signposting, and diplomatic tone over 3 minutes.',
      speakingTest: 'Deliver a fluent 2.5-minute project update covering scope, risks, CRs, UAT, and launch.',
      vocabularyGrammarReview: 'Use 150+ PM terms and conditionals/concessions confidently.',
      selfEvaluation: [
        'I can run daily stand-ups, weekly project meetings, UAT triage, and executive briefings in English.',
        'I can protect team capacity by handling scope creep and change requests calmly.',
        'I am ready for deeper analytical discussions in Phase 5 (Days 121–150).',
      ],
      nextPhaseRecommendation:
        'Advance to Phase 5 (Days 121–150: Problem Solving & Professional Discussion). Dialogues expand to 2–4 minutes focusing on root-cause reasoning, comparing technical alternatives, business impact, conflict resolution, automation, and AI adoption.',
    },
    outcome: 'Congratulations on completing Phase 4! You have achieved practical IT Project Management English proficiency.',
  },
];
