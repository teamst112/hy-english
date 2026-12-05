import type { Lesson } from '../types/curriculum';

export const PHASE_3_LESSONS: Lesson[] = [
  {
    day: 61,
    phase: 3,
    title: 'Introducing Your IT Infrastructure',
    topic: 'High-level overview of company systems, cloud & on-premise setup',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Describe your company’s IT infrastructure in simple, clear English.',
      'Distinguish between cloud-hosted and on-premise systems when listening.',
      'Explain how core office systems connect together.',
    ],
    vocabulary: [
      { word: 'infrastructure', pronunciation: '/ˈɪnfrəstrʌktʃər/', meaning: 'hạ tầng CNTT', example: 'We are upgrading our IT infrastructure.' },
      { word: 'cloud-based', pronunciation: '/klaʊd beɪst/', meaning: 'dựa trên nền tảng đám mây', example: 'Most of our apps are cloud-based.' },
      { word: 'on-premise', pronunciation: '/ɑːn ˈpremɪs/', meaning: 'chạy tại máy chủ nội bộ', example: 'Our ERP runs on-premise.' },
      { word: 'environment', pronunciation: '/ɪnˈvaɪrənmənt/', meaning: 'môi trường hệ thống', example: 'We separate test and live environments.' },
      { word: 'reliable', pronunciation: '/rɪˈlaɪəbl/', meaning: 'ổn định, đáng tin cậy', example: 'Our core infrastructure is reliable.' },
      { word: 'host', pronunciation: '/hoʊst/', meaning: 'lưu trữ, vận hành (trên máy chủ)', example: 'We host the website on AWS.' },
    ],
    expressions: [
      { sentence: 'Our IT infrastructure uses a hybrid cloud setup.', translation: 'Hạ tầng IT của chúng tôi dùng mô hình đám mây lai.', usage: 'Giới thiệu tổng quan hạ tầng công ty.' },
      { sentence: 'Most internal tools are hosted on AWS.', translation: 'Hầu hết công cụ nội bộ được đặt trên AWS.', usage: 'Nói về nơi lưu trữ và chạy ứng dụng.' },
      { sentence: 'We still keep two legacy systems on-premise.', translation: 'Chúng tôi vẫn giữ hai hệ thống cũ chạy tại máy chủ nội bộ.', usage: 'Giải thích hệ thống chạy tại chỗ.' },
      { sentence: 'Everything connects through a secure company network.', translation: 'Mọi thứ kết nối thông qua mạng bảo mật của công ty.', usage: 'Mô tả kết nối tổng thể.' },
    ],
    grammar: {
      topic: 'Simple Present Passive ("is hosted on", "are stored in")',
      explanation: 'Khi mô tả hạ tầng IT (hệ thống được đặt ở đâu, dữ liệu được lưu thế nào), dùng bị động Hiện tại đơn: "is/are + V3/ed" (is hosted on, are connected via).',
      examples: [
        'Our email is hosted on Microsoft 365.',
        'Files are stored in cloud drives.',
        'Backups are saved every night.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '90 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to an IT Manager explaining their company’s setup to a new vendor.',
        'Note which systems are cloud-based and which remain on-premise.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 technical overview sentences accurately.',
        'Notice passive verbs: "is hosted", "are stored".',
      ],
      target: '5 infrastructure overview lines',
      sentences: [
        'Our core infrastructure is cloud-based.',
        'Most apps are hosted on AWS.',
        'Accounting software runs on-premise here.',
        'All branches connect over secure VPN.',
        'Daily backups are stored safely offsite.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "infrastructure" cleanly: IN-fra-struc-ture.',
        'Shadow all 5 sentences at normal conversational speed.',
      ],
      target: '90-second IT infrastructure summary',
      connectedSpeechTip: 'In "hosted on", link /d/ into "on" smoothly as /ˈhoʊstɪd ɑːn/.',
    },
    speaking: {
      questions: [
        'Is your company’s infrastructure mostly cloud-based or on-premise?',
        'Where are your main business applications hosted?',
      ],
      tasks: [
        'Describe your real company’s IT infrastructure in 5 clear sentences using passive verbs ("is hosted", "are connected").',
      ],
    },
    parroto: {
      grammar: 'Present Simple Passive for Describing Systems.',
      dictation: 'Transcribe 5 sentences describing cloud and on-premise setups.',
      shadowing: 'Shadow a 90-second IT infrastructure walkthrough.',
      speaking: 'Explain your office IT setup aloud in 60 seconds.',
    },
    outcome: 'You can introduce your company’s IT infrastructure using clear passive and active patterns.',
  },
  {
    day: 62,
    phase: 3,
    title: 'Hardware and Software Overview',
    topic: 'Managing licenses, endpoints, OS updates & tech stack',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Explain hardware specs, software licenses, and OS standards clearly.',
      'Understand technical purchase and upgrade discussions.',
      'Use "upgrade", "license", and "compatible" accurately.',
    ],
    vocabulary: [
      { word: 'license', pronunciation: '/ˈlaɪsns/', meaning: 'giấy phép bản quyền phần mềm', example: 'We need ten more software licenses.' },
      { word: 'upgrade', pronunciation: '/ˈʌpɡreɪd/', meaning: 'nâng cấp', example: 'Let’s upgrade the RAM to 16GB.' },
      { word: 'outdated', pronunciation: '/ˌaʊtˈdeɪtɪd/', meaning: 'lỗi thời, phiên bản cũ', example: 'That operating system is outdated.' },
      { word: 'compatible', pronunciation: '/kəmˈpætəbl/', meaning: 'tương thích', example: 'Is this app compatible with Mac?' },
      { word: 'workstation', pronunciation: '/ˈwɜːrksteɪʃn/', meaning: 'máy trạm làm việc', example: 'Developers use high-spec workstations.' },
      { word: 'renew', pronunciation: '/rɪˈnuː/', meaning: 'gia hạn', example: 'We renew our antivirus license yearly.' },
    ],
    expressions: [
      { sentence: 'All developers use laptops with 32 gigs of RAM.', translation: 'Tất cả lập trình viên đều dùng laptop RAM 32GB.', usage: 'Nêu cấu hình chuẩn phần cứng.' },
      { sentence: 'We need to renew our cloud licenses next month.', translation: 'Chúng ta cần gia hạn bản quyền đám mây vào tháng tới.', usage: 'Nhắc lịch gia hạn phần mềm.' },
      { sentence: 'This old plugin is no longer compatible.', translation: 'Plugin cũ này không còn tương thích nữa.', usage: 'Giải thích lý do cần nâng cấp hoặc thay thế.' },
      { sentence: 'Please install the latest OS update tonight.', translation: 'Vui lòng cài đặt bản cập nhật hệ điều hành mới nhất tối nay.', usage: 'Yêu cầu nhân viên cập nhật phần mềm.' },
    ],
    grammar: {
      topic: 'Compound Specifications & "compatible with" / "need + V-ing"',
      explanation: 'Dùng "compatible with + hệ thống" (tương thích với...). Khi nói thiết bị cần được làm gì, có thể dùng "need + to be + V3" hoặc "need + V-ing" (The laptop needs upgrading).',
      examples: [
        'This driver is compatible with Windows 11.',
        'Five laptops need upgrading this quarter.',
        'We renew 100 licenses every year.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '90 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to an IT procurement chat and note what hardware and software items need renewal or upgrade.',
        'Listen again and catch exact RAM/license numbers.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 hardware and software management sentences.',
        'Check spelling of "compatible", "license", and "workstation".',
      ],
      target: '5 hardware/software operations sentences',
      sentences: [
        'We need twenty new software licenses.',
        'Those old workstations need upgrading soon.',
        'Is the printer compatible with macOS?',
        'Outdated browsers create security risks.',
        'We renew our licenses every October.',
      ],
    },
    shadowing: {
      instructions: [
        'Say technical abbreviations naturally: "OS" (/ˌoʊˈes/), "RAM" (/ræm/), "gigs" (/ɡɪɡz/).',
        'Shadow all 5 lines smoothly.',
      ],
      target: '5 natural hardware & licensing lines',
      connectedSpeechTip: 'In American IT speech, gigabytes is commonly shortened to "gigs" (16 gigs of RAM).',
    },
    speaking: {
      questions: [
        'What standard hardware specs do your developers and office staff use?',
        'Which software licenses does your department manage?',
      ],
      tasks: [
        'Explain in 5 sentences why 5 outdated office laptops need upgrading and which software licenses must be renewed this quarter.',
      ],
    },
    parroto: {
      grammar: 'Adjective + Preposition ("compatible with") & Upgrade Patterns.',
      dictation: 'Transcribe 5 sentences about hardware specs and software licenses.',
      shadowing: 'Shadow a 90-second IT equipment upgrade discussion.',
      speaking: 'Describe your team’s hardware standard and upcoming license renewals.',
    },
    outcome: 'You can discuss hardware specs, compatibility, upgrades, and software licensing clearly.',
  },
  {
    day: 63,
    phase: 3,
    title: 'Weekly Review and Speaking Test',
    topic: 'Week 9 Consolidation: Infrastructure, Hardware & Software',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Review Phase 3 start (Days 61–62) plus bridge smoothly from Phase 2 communication skills.',
      'Deliver a clear 90-second overview of your company’s tech stack and equipment.',
      'Check passive voice and technical pronunciation.',
    ],
    vocabulary: [
      { word: 'infrastructure', pronunciation: '/ˈɪnfrəstrʌktʃər/', meaning: 'hạ tầng CNTT', example: 'Our infrastructure is stable.' },
      { word: 'cloud-based', pronunciation: '/klaʊd beɪst/', meaning: 'trên nền tảng đám mây', example: 'We use cloud-based tools.' },
      { word: 'on-premise', pronunciation: '/ɑːn ˈpremɪs/', meaning: 'tại chỗ', example: 'One database stays on-premise.' },
      { word: 'compatible', pronunciation: '/kəmˈpætəbl/', meaning: 'tương thích', example: 'It is compatible with Windows.' },
      { word: 'renew', pronunciation: '/rɪˈnuː/', meaning: 'gia hạn', example: 'We renew licenses annually.' },
    ],
    expressions: [
      { sentence: 'Our core systems are hosted in the cloud for reliability.', translation: 'Hệ thống lõi của chúng tôi đặt trên cloud để đảm bảo độ ổn định.', usage: 'Giới thiệu kiến trúc tổng quát.' },
      { sentence: 'Several outdated workstations need upgrading this quarter.', translation: 'Một vài máy trạm cũ cần nâng cấp trong quý này.', usage: 'Báo cáo kế hoạch phần cứng.' },
      { sentence: 'We are checking if the new app is compatible with Mac.', translation: 'Chúng tôi đang kiểm tra xem app mới có tương thích với Mac không.', usage: 'Kiểm tra tương thích.' },
    ],
    grammar: {
      topic: 'Week 9 Check: Passive Voice + Compatibility & Upgrade Phrasing',
      explanation: 'Ôn lại bị động Hiện tại đơn ("is hosted on", "are stored in") và cách nói thiết bị cần nâng cấp ("needs upgrading").',
      examples: [
        'Our CRM is hosted on the cloud.',
        'All laptops are updated monthly.',
        'This version is compatible with Android.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 9 Listening Test)',
      audioLength: '90 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen twice without transcript to an IT onboarding briefing covering company systems and laptops.',
        'Note: (1) Cloud vs on-premise tools, (2) Laptop spec, (3) Software license rule.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 technical foundation sentences accurately.',
      ],
      target: 'Week 9 accuracy test (5 sentences)',
      sentences: [
        'Most company tools are cloud-based.',
        'Our payroll system runs on-premise.',
        'New hires get sixteen-gig laptops.',
        'Please check if it is compatible.',
        'We renew software licenses every year.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 90-second IT infrastructure & hardware briefing smoothly.',
      ],
      target: '90-second IT tech-stack overview',
      connectedSpeechTip: 'Keep multi-syllable tech words ("infrastructure", "compatible", "workstation") crisp without swallowing middle syllables.',
    },
    speaking: {
      questions: [
        'How is your company’s IT infrastructure set up?',
        'What hardware and software standards do you enforce?',
      ],
      tasks: [
        'Week 9 Speaking Test: Give a 75–90 second technical briefing introducing your company’s cloud/on-premise setup and standard hardware/software.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Passive Voice & Technical Adjectives.',
      dictation: 'Complete 1 Week 9 technical dictation set.',
      shadowing: 'Shadow 1 full 90-second infrastructure briefing.',
      speaking: 'Record a 90-second overview of your company’s IT environment.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Understand cloud/on-premise distinctions and hardware specs in a 90s clip.',
      dictationTest: 'Spell core IT nouns ("infrastructure", "compatible", "license") accurately.',
      shadowingCheck: 'Pronounce multi-syllable technical terms with clear word stress.',
      speakingTest: 'Deliver a clear 75–90 second IT infrastructure & hardware overview.',
      vocabularyGrammarReview: 'Use Present Simple Passive naturally when describing systems.',
      selfEvaluation: [
        'I can describe our cloud vs on-premise setup clearly.',
        'I feel comfortable talking about laptops, licenses, and compatibility.',
      ],
    },
    outcome: 'You have built a strong Week 9 foundation in infrastructure, hardware, and software English.',
  },
  {
    day: 64,
    phase: 3,
    title: 'Servers and Cloud Basics',
    topic: 'Talking about virtual machines, uptime, scaling & cloud resources',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss server status, uptime, CPU/memory load, and cloud scaling clearly.',
      'Understand conversations about server restarts and resource limits.',
      'Use "uptime", "capacity", "scale up", and "reboot" accurately.',
    ],
    vocabulary: [
      { word: 'uptime', pronunciation: '/ˈʌptaɪm/', meaning: 'thời gian hoạt động liên tục', example: 'We aim for 99.9% uptime.' },
      { word: 'reboot', pronunciation: '/ˌriːˈbuːt/', meaning: 'khởi động lại máy chủ', example: 'We had to reboot the web server.' },
      { word: 'scale up', pronunciation: '/skeɪl ʌp/', meaning: 'mở rộng tài nguyên/công suất', example: 'Let’s scale up the cloud instances.' },
      { word: 'CPU usage', pronunciation: '/ˌsiːpiːˈjuː ˈjuːsɪdʒ/', meaning: 'mức sử dụng CPU', example: 'CPU usage spiked to ninety percent.' },
      { word: 'downtime', pronunciation: '/ˈdaʊntaɪm/', meaning: 'thời gian ngừng hoạt động', example: 'There was zero downtime last month.' },
      { word: 'instance', pronunciation: '/ˈɪnstəns/', meaning: 'máy ảo / thực thể trên cloud', example: 'Two cloud instances handle traffic.' },
    ],
    expressions: [
      { sentence: 'CPU usage spiked to ninety-five percent this morning.', translation: 'Mức sử dụng CPU tăng vọt lên 95% sáng nay.', usage: 'Báo cáo tình trạng quá tải máy chủ.' },
      { sentence: 'We need to scale up our cloud server before the sale.', translation: 'Chúng ta cần nâng cấp/mở rộng server cloud trước đợt khuyến mãi.', usage: 'Đề xuất tăng tài nguyên đón lưu lượng lớn.' },
      { sentence: 'A quick reboot brought the service back online.', translation: 'Khởi động lại nhanh đã giúp dịch vụ chạy lại bình thường.', usage: 'Giải thích cách khắc phục tạm thời.' },
      { sentence: 'Our goal is zero unplanned downtime.', translation: 'Mục tiêu của chúng tôi là không có thời gian chết ngoài kế hoạch.', usage: 'Nêu cam kết vận hành hệ thống.' },
    ],
    grammar: {
      topic: 'Describing Sudden Changes: "spiked to", "dropped to", "went down"',
      explanation: 'Khi mô tả biểu đồ giám sát máy chủ (monitoring), dùng động từ quá khứ diễn tả biến động nhanh: "CPU spiked to 90%" (tăng vọt lên), "Traffic dropped to normal" (giảm xuống), "The server went down" (bị sập).',
      examples: [
        'Memory usage hit 85% at noon.',
        'The staging server went down briefly.',
        'Response time dropped after scaling up.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '95 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to an infrastructure check-in and note what metric spiked and what action solved it.',
        'Listen again and catch "uptime", "scale up", and "downtime".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 server & cloud monitoring sentences accurately.',
      ],
      target: '5 server & cloud status lines',
      sentences: [
        'CPU usage spiked at ten a.m.',
        'We rebooted the main web server.',
        'Let’s scale up two cloud instances.',
        'The site had zero downtime today.',
        'Our monthly uptime stayed very high.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep technical acronyms clear: "CPU" (/ˌsiːpiːˈjuː/), "VM" (/ˌviːˈem/).',
        'Shadow all 5 lines smoothly.',
      ],
      target: '5 crisp cloud operations statements',
      connectedSpeechTip: '"Scale up" links as /skeɪ lʌp/ and "brought the service back" flows smoothly without pausing after "brought".',
    },
    speaking: {
      questions: [
        'How do you monitor server health in your team?',
        'What do you do when CPU or memory usage spikes?',
      ],
      tasks: [
        'Explain a 4-sentence scenario: high traffic caused CPU to spike, your team scaled up a cloud instance, and uptime stayed 100%.',
      ],
    },
    parroto: {
      grammar: 'Past Verbs for Metrics & System Changes (spike, drop, reboot).',
      dictation: 'Transcribe 5 sentences about cloud servers and uptime.',
      shadowing: 'Shadow a 95-second DevOps/Infra monitoring call.',
      speaking: 'Describe a server load spike and how your team resolved it in 45–60 seconds.',
    },
    outcome: 'You can talk clearly about cloud servers, resource spikes, scaling, and uptime.',
  },
  {
    day: 65,
    phase: 3,
    title: 'Databases and Data Storage',
    topic: 'Queries, backups, tables, migration & data integrity',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss database backups, slow queries, and data migration in plain technical English.',
      'Understand conversations about database storage and table locks.',
      'Use "query", "backup", "restore", and "corrupted" accurately.',
    ],
    vocabulary: [
      { word: 'database', pronunciation: '/ˈdeɪtəbeɪs/', meaning: 'cơ sở dữ liệu', example: 'Our main database runs on PostgreSQL.' },
      { word: 'query', pronunciation: '/ˈkwɪri/', meaning: 'câu truy vấn dữ liệu', example: 'One slow query blocked the page.' },
      { word: 'backup', pronunciation: '/ˈbækʌp/', meaning: 'bản sao lưu', example: 'Nightly backups finished at two a.m.' },
      { word: 'restore', pronunciation: '/rɪˈstɔːr/', meaning: 'khôi phục dữ liệu', example: 'We can restore data from yesterday.' },
      { word: 'migrate', pronunciation: '/ˈmaɪɡreɪt/', meaning: 'di chuyển (dữ liệu/hệ thống)', example: 'We will migrate the database Sunday.' },
      { word: 'storage', pronunciation: '/ˈstɔːrɪdʒ/', meaning: 'dung lượng lưu trữ', example: 'Disk storage is almost full.' },
    ],
    expressions: [
      { sentence: 'A slow database query is slowing down the dashboard.', translation: 'Một câu truy vấn chậm đang làm chậm bảng điều khiển.', usage: 'Giải thích nguyên nhân app chạy chậm.' },
      { sentence: 'We run automated database backups every night.', translation: 'Chúng tôi chạy sao lưu cơ sở dữ liệu tự động mỗi đêm.', usage: 'Nói về quy trình bảo vệ dữ liệu.' },
      { sentence: 'Let’s verify we can restore from backup before migrating.', translation: 'Hãy kiểm tra chắc chắn ta khôi phục được từ bản backup trước khi chuyển đổi.', usage: 'Nhắc quy tắc an toàn cho kỹ sư.' },
      { sentence: 'Our database storage reached eighty-five percent capacity.', translation: 'Dung lượng lưu trữ database đã đạt 85%.', usage: 'Cảnh báo sắp đầy ổ đĩa.' },
    ],
    grammar: {
      topic: '"Before / After + V-ing" for Technical Sequences',
      explanation: 'Để dặn dò thứ tự thao tác an toàn trong IT, dùng "Before + V-ing" hoặc "After + V-ing" (Always test backups before migrating / Check the logs after restarting).',
      examples: [
        'Take a snapshot before running the script.',
        'Verify data integrity after migrating tables.',
        'Optimize the query before pushing to production.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '95 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to a DBA/developer sync and note why the app was slow and how backups are handled.',
        'Listen again and catch "query", "storage", and "restore".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 database & storage sentences accurately.',
        'Check spelling of "database", "query", and "migrate".',
      ],
      target: '5 database management lines',
      sentences: [
        'One slow query delayed the report.',
        'Disk storage is eighty percent full.',
        'We run automated backups every night.',
        'Take a backup before migrating data.',
        'Can we restore yesterday’s database quickly?',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "database" as /ˈdeɪtəbeɪs/ and "query" as /ˈkwɪri/.',
        'Shadow all 5 sentences cleanly.',
      ],
      target: '5 clear database operations statements',
      connectedSpeechTip: 'In American English, "data" is commonly pronounced /ˈdeɪtə/ ("day-tuh").',
    },
    speaking: {
      questions: [
        'How often does your team back up important databases?',
        'What should developers always do before migrating a database?',
      ],
      tasks: [
        'Explain your team’s backup and storage safety rules in 4–5 clear sentences.',
      ],
    },
    parroto: {
      grammar: '"Before / After + V-ing" for Safe Technical Steps.',
      dictation: 'Transcribe 5 sentences about queries, backups, and storage.',
      shadowing: 'Shadow a 95-second database maintenance discussion.',
      speaking: 'Explain a slow-query problem and a safe backup check aloud.',
    },
    outcome: 'You can discuss database queries, storage limits, backups, and safe migrations confidently.',
  },
  {
    day: 66,
    phase: 3,
    title: 'Network and Connectivity Issues',
    topic: 'Wi-Fi drops, VPN access, firewall rules & bandwidth',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Describe network issues (VPN failure, Wi-Fi drops, blocked ports, slow bandwidth).',
      'Understand troubleshooting steps between IT support and remote users.',
      'Use "disconnect", "firewall", "timeout", and "bandwidth" accurately.',
    ],
    vocabulary: [
      { word: 'connectivity', pronunciation: '/ˌkɑːnekˈtɪvəti/', meaning: 'khả năng kết nối mạng', example: 'Floor three has connectivity issues.' },
      { word: 'VPN', pronunciation: '/ˌviːpiːˈen/', meaning: 'mạng riêng ảo (truy cập từ xa)', example: 'Remote staff must connect via VPN.' },
      { word: 'firewall', pronunciation: '/ˈfaɪərwɔːl/', meaning: 'tường lửa', example: 'The firewall blocked that port.' },
      { word: 'timeout', pronunciation: '/ˈtaɪmaʊt/', meaning: 'hết thời gian chờ kết nối', example: 'Users are seeing connection timeouts.' },
      { word: 'bandwidth', pronunciation: '/ˈbændwɪdθ/', meaning: 'băng thông mạng', example: 'Video calls need stable bandwidth.' },
      { word: 'packet loss', pronunciation: '/ˈpækɪt lɔːs/', meaning: 'mất gói tin mạng', example: 'We noticed high packet loss today.' },
    ],
    expressions: [
      { sentence: 'Remote users can’t connect to the office VPN.', translation: 'Nhân viên làm từ xa không kết nối được vào VPN văn phòng.', usage: 'Báo lỗi mạng phổ biến khi làm việc hybrid.' },
      { sentence: 'The firewall might be blocking the new port.', translation: 'Có thể tường lửa đang chặn cổng kết nối mới.', usage: 'Phỏng đoán nguyên nhân kỹ thuật.' },
      { sentence: 'Please test your Wi-Fi speed and ping the server.', translation: 'Vui lòng kiểm tra tốc độ Wi-Fi và ping thử máy chủ nhé.', usage: 'Hướng dẫn bước kiểm tra kết nối.' },
      { sentence: 'The connection keeps timing out after ten seconds.', translation: 'Kết nối cứ bị quá thời gian chờ sau 10 giây.', usage: 'Mô tả triệu chứng lỗi mạng.' },
    ],
    grammar: {
      topic: 'Modal Possibility: "might be / could be + V-ing" for Troubleshooting',
      explanation: 'Khi chưa chắc 100% nguyên nhân sự cố mạng, dùng "might be" hoặc "could be" để đưa giả thuyết hợp lý (The firewall might be blocking it / The router could be overheating).',
      examples: [
        'The VPN server might be overloaded.',
        'A cable could be loose in Rack 2.',
        'Your browser cache might be causing this.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '95 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to a network troubleshooting dialogue and identify the two possible causes mentioned.',
        'Listen again and catch "might be", "firewall", and "timeout".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 network troubleshooting sentences accurately.',
      ],
      target: '5 network & connectivity lines',
      sentences: [
        'Office Wi-Fi keeps dropping on floor four.',
        'Remote staff cannot reach the VPN.',
        'The firewall might be blocking access.',
        'Users are getting connection timeout errors.',
        'Let’s check bandwidth and packet loss.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep "VPN" (/ˌviːpiːˈen/) and "Wi-Fi" (/ˈwaɪfaɪ/) crisp.',
        'Shadow all 5 sentences cleanly.',
      ],
      target: '5 network diagnosis statements',
      connectedSpeechTip: 'In "might be blocking", hold the /t/ of "might" softly before /b/—do not release a loud /t/.',
    },
    speaking: {
      questions: [
        'What are the most common network problems in your office?',
        'How do you troubleshoot when remote staff cannot reach the VPN?',
      ],
      tasks: [
        'Explain 3 possible causes of a slow office connection using "might be" or "could be".',
      ],
    },
    parroto: {
      grammar: 'Modals of Possibility (might / could) in Diagnosis.',
      dictation: 'Transcribe 5 sentences about VPN, Wi-Fi, and firewalls.',
      shadowing: 'Shadow a 95-second IT network troubleshooting call.',
      speaking: 'Diagnose a VPN timeout issue aloud with 2 hypotheses and 1 test step.',
    },
    outcome: 'You can describe network, VPN, and firewall problems and state troubleshooting hypotheses.',
  },
  {
    day: 67,
    phase: 3,
    title: 'Scheduled System Maintenance',
    topic: 'Planning maintenance windows, downtime notices & user alerts',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Announce planned maintenance windows clearly to internal teams or clients.',
      'Explain start/end times, affected services, and expected downtime.',
      'Understand maintenance schedules and rollback readiness.',
    ],
    vocabulary: [
      { word: 'maintenance window', pronunciation: '/ˈmeɪntənəns ˈwɪndoʊ/', meaning: 'khung giờ bảo trì hệ thống', example: 'Our maintenance window starts at midnight.' },
      { word: 'scheduled', pronunciation: '/ˈskedʒuːld/', meaning: 'đã lên lịch trước', example: 'There is scheduled maintenance this Sunday.' },
      { word: 'unavailable', pronunciation: '/ˌʌnəˈveɪləbl/', meaning: 'tạm ngừng phục vụ / không khả dụng', example: 'The portal will be unavailable for one hour.' },
      { word: 'notify', pronunciation: '/ˈnoʊtɪfaɪ/', meaning: 'thông báo', example: 'Please notify all staff in advance.' },
      { word: 'in advance', pronunciation: '/ɪn ədˈvæns/', meaning: 'trước (thời điểm diễn ra)', example: 'We send alerts two days in advance.' },
      { word: 'back online', pronunciation: '/bæk ˈɑːnlaɪn/', meaning: 'hoạt động trở lại', example: 'Systems will be back online by 3 a.m.' },
    ],
    expressions: [
      { sentence: 'We have scheduled system maintenance this Saturday night.', translation: 'Chúng tôi có lịch bảo trì hệ thống vào tối thứ Bảy này.', usage: 'Thông báo lịch bảo trì định kỳ.' },
      { sentence: 'The CRM will be unavailable from midnight to two a.m.', translation: 'Hệ thống CRM sẽ tạm ngưng từ nửa đêm đến 2 giờ sáng.', usage: 'Nêu rõ khoảng thời gian gián đoạn.' },
      { sentence: 'Please notify all departments 48 hours in advance.', translation: 'Vui lòng thông báo cho tất cả phòng ban trước 48 giờ.', usage: 'Chỉ đạo quy trình thông báo.' },
      { sentence: 'Everything should be back online before morning.', translation: 'Mọi thứ sẽ hoạt động lại bình thường trước buổi sáng.', usage: 'Trấn an người dùng sau bảo trì.' },
    ],
    grammar: {
      topic: 'Future Passive ("will be unavailable", "will be updated")',
      explanation: 'Khi thông báo bảo trì cho tương lai, dùng "will be + tính từ / V3" (will be unavailable, will be restarted, will be notified) để câu thông báo trang trọng, rõ ràng.',
      examples: [
        'Email access will not be affected.',
        'The database will be upgraded on Sunday.',
        'Users will be notified via Slack.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '95 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to an IT Manager planning Sunday maintenance and note the exact time window and which system stays online.',
        'Listen again and catch "in advance" and "unavailable".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 maintenance announcement sentences accurately.',
      ],
      target: '5 scheduled maintenance lines',
      sentences: [
        'Scheduled maintenance begins Saturday at midnight.',
        'The internal portal will be unavailable.',
        'Email services will not be affected.',
        'Please notify users two days in advance.',
        'All servers will be back online soon.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "maintenance" in 3 clear syllables: MAIN-ten-ance.',
        'Shadow all 5 lines smoothly.',
      ],
      target: '5 professional maintenance-notice statements',
      connectedSpeechTip: 'In "in advance", link /n/ into "advance" smoothly as /ɪn ədˈvæns/.',
    },
    speaking: {
      questions: [
        'When does your team usually schedule system maintenance?',
        'What details must be in a maintenance announcement?',
      ],
      tasks: [
        'Deliver a 45-second spoken maintenance briefing for company managers covering date, hours, affected apps, and when systems return online.',
      ],
    },
    parroto: {
      grammar: 'Future Passive ("will be + V3/adj") for Announcements.',
      dictation: 'Transcribe 5 maintenance schedule sentences.',
      shadowing: 'Shadow a 95-second maintenance planning sync.',
      speaking: 'Announce a 2-hour weekend maintenance window clearly aloud.',
    },
    outcome: 'You can plan and announce scheduled maintenance windows clearly without causing user panic.',
  },
  {
    day: 68,
    phase: 3,
    title: 'Software Development Workflow',
    topic: 'Sprints, pull requests, code reviews & staging environments',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Describe how your dev team moves tasks from backlog to code review and testing.',
      'Understand everyday dev workflow terms (sprint, branch, merge, code review).',
      'Ask developers clear questions about pull requests.',
    ],
    vocabulary: [
      { word: 'sprint', pronunciation: '/sprɪnt/', meaning: 'chu kỳ phát triển ngắn (thường 1–2 tuần)', example: 'This two-week sprint ends Friday.' },
      { word: 'code review', pronunciation: '/koʊd rɪˈvjuː/', meaning: 'kiểm tra chéo mã nguồn', example: 'His feature is in code review.' },
      { word: 'pull request (PR)', pronunciation: '/pʊl rɪˈkwest/', meaning: 'yêu cầu gộp code', example: 'Please review my pull request.' },
      { word: 'merge', pronunciation: '/mɜːrdʒ/', meaning: 'gộp nhánh code', example: 'We can merge it after QA passes.' },
      { word: 'staging', pronunciation: '/ˈsteɪdʒɪŋ/', meaning: 'môi trường thử nghiệm giống thật', example: 'Let’s test it on staging first.' },
      { word: 'backlog', pronunciation: '/ˈbæklɔːɡ/', meaning: 'danh sách việc tồn đọng chờ làm', example: 'Move low-priority items to backlog.' },
    ],
    expressions: [
      { sentence: 'The code is ready for review on staging.', translation: 'Code đã sẵn sàng để kiểm tra trên môi trường staging.', usage: 'Báo trạng thái phát triển xong cho nhóm.' },
      { sentence: 'Two pull requests are waiting for senior approval.', translation: 'Hai pull request đang chờ senior duyệt.', usage: 'Nêu vị trí tắc trong quy trình dev.' },
      { sentence: 'Don’t merge into main until all tests pass.', translation: 'Đừng gộp vào nhánh chính cho đến khi mọi test đều đạt.', usage: 'Nhắc quy tắc quản lý mã nguồn.' },
      { sentence: 'We’ll move leftover tickets to the next sprint.', translation: 'Chúng ta sẽ chuyển các ticket còn lại sang sprint tới.', usage: 'Điều chỉnh kế hoạch cuối sprint.' },
    ],
    grammar: {
      topic: 'Time Limiters: "until + Subject + Verb" vs "before"',
      explanation: 'Dùng "until" (cho đến khi) để đặt điều kiện dừng/chờ trước khi làm bước tiếp theo (Wait until QA approves / Do not merge until tests pass). Luôn chia Hiện tại đơn sau "until".',
      examples: [
        'Keep it on staging until we finish testing.',
        'Don’t deploy until the lead signs off.',
        'Review the PR before merging.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '95 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to a dev sprint check-in and track where Feature A and Feature B currently sit in the workflow.',
        'Listen again and catch "pull request", "merge", and "until".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 software workflow sentences accurately.',
      ],
      target: '5 dev workflow & git sentences',
      sentences: [
        'Our current sprint finishes this Friday.',
        'Two pull requests need code review.',
        'We deployed the branch to staging.',
        'Do not merge until tests pass.',
        'Move extra items to the backlog.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the dev sync focusing on natural stress on "code reVIEW", "PULL request", and "STAGing".',
      ],
      target: '5 dev workflow statements',
      connectedSpeechTip: '"Pull request" links smoothly; "until tests pass" keeps crisp /s/ endings on "tests" and "pass".',
    },
    speaking: {
      questions: [
        'How long are your team’s development sprints?',
        'What steps happen between writing code and merging it?',
      ],
      tasks: [
        'Explain your team’s 4-step development workflow (backlog → dev → code review/staging → merge) in 45–60 seconds.',
      ],
    },
    parroto: {
      grammar: 'Time Clauses with "until" & "before".',
      dictation: 'Transcribe 5 sentences about sprints, PRs, and staging.',
      shadowing: 'Shadow a 95-second dev sprint progress check.',
      speaking: 'Describe how your dev team reviews, tests, and merges code.',
    },
    outcome: 'You can talk smoothly with developers about sprints, PRs, code reviews, staging, and merges.',
  },
  {
    day: 69,
    phase: 3,
    title: 'Application Deployment Basics',
    topic: 'Releases, rollouts, rollback plans & post-deploy checks',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss deployment plans, release timing, and safe rollback steps.',
      'Understand release readiness conversations at normal speed.',
      'Use "deploy", "release", "roll back", and "smoke test" accurately.',
    ],
    vocabulary: [
      { word: 'deploy', pronunciation: '/dɪˈplɔɪ/', meaning: 'triển khai đưa lên hệ thống', example: 'We will deploy version 2.4 tonight.' },
      { word: 'rollout', pronunciation: '/ˈroʊlaʊt/', meaning: 'đợt phát hành / triển khai diện rộng', example: 'The rollout took twenty minutes.' },
      { word: 'roll back', pronunciation: '/roʊl bæk/', meaning: 'khôi phục về bản cũ khi lỗi', example: 'If it fails, we roll back immediately.' },
      { word: 'release notes', pronunciation: '/rɪˈliːs noʊts/', meaning: 'ghi chú các thay đổi của bản phát hành', example: 'Did you publish the release notes?' },
      { word: 'smoke test', pronunciation: '/smoʊk test/', meaning: 'kiểm tra nhanh các luồng chính sau deploy', example: 'Run a quick smoke test after launch.' },
      { word: 'live', pronunciation: '/laɪv/', meaning: 'đang chạy chính thức cho người dùng', example: 'The new feature is now live.' },
    ],
    expressions: [
      { sentence: 'We are ready to deploy the new release tonight.', translation: 'Chúng ta đã sẵn sàng triển khai bản phát hành mới tối nay.', usage: 'Xác nhận sẵn sàng phát hành.' },
      { sentence: 'Make sure we have a clear rollback plan ready.', translation: 'Hãy đảm bảo chúng ta có sẵn phương án khôi phục bản cũ.', usage: 'Nhắc quản trị rủi ro khi deploy.' },
      { sentence: 'Let’s run a smoke test right after deployment.', translation: 'Hãy chạy kiểm tra nhanh ngay sau khi triển khai nhé.', usage: 'Xác minh hệ thống chạy ổn sau khi lên bản mới.' },
      { sentence: 'The rollout went smoothly and users are live.', translation: 'Đợt phát hành diễn ra suôn sẻ và người dùng đã dùng được bản mới.', usage: 'Báo cáo triển khai thành công.' },
    ],
    grammar: {
      topic: 'Conditional Safety Checks ("In case + Present", "If anything breaks...")',
      explanation: 'Dùng "In case..." (phòng trường hợp) để nói về phương án dự phòng khi triển khai phần mềm (Prepare a rollback plan in case the deploy fails).',
      examples: [
        'Keep the old build ready in case we need to roll back.',
        'Monitor logs closely after we go live.',
        'If anything breaks, revert immediately.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '100 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to a release checklist call and list the 3 steps: before deploy, during deploy, and after deploy.',
        'Listen again and catch "roll back" and "smoke test".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 release & deployment sentences accurately.',
      ],
      target: '5 application deployment lines',
      sentences: [
        'We deploy version three this evening.',
        'Prepare a rollback plan in case.',
        'Run a smoke test right after.',
        'Please share the release notes today.',
        'The updated app is finally live.',
      ],
    },
    shadowing: {
      instructions: [
        'Distinguish noun "ROLLback" (stress first syllable) vs verb "roll BACK" (stress second word).',
        'Shadow all 5 sentences cleanly.',
      ],
      target: '5 decisive release-management lines',
      connectedSpeechTip: 'In "right after", the /t/ of "right" drops or softens before "after": /raɪɾ ˈæftər/.',
    },
    speaking: {
      questions: [
        'What does your team check right before deploying to users?',
        'Why is a rollback plan important for every release?',
      ],
      tasks: [
        'Explain your 3-step deployment safety checklist (prep + rollback plan + post-deploy smoke test) in 45–60 seconds.',
      ],
    },
    parroto: {
      grammar: '"In case" Clauses for Risk Backup Plans.',
      dictation: 'Transcribe 5 sentences about software deployment and rollbacks.',
      shadowing: 'Shadow a 100-second release readiness briefing.',
      speaking: 'Brief your team on tonight’s deployment plan and rollback rule aloud.',
    },
    outcome: 'You can coordinate software releases, smoke tests, and rollback safety plans in English.',
  },
  {
    day: 70,
    phase: 3,
    title: 'Weekly Review and Listening Test',
    topic: 'Week 10 Consolidation: Servers, Databases, Networks, Maintenance & Deployments',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Review servers, databases, networks, maintenance, dev workflows, and deployments from Days 64–69.',
      'Pass a 100-second technical listening & dictation test.',
      'Deliver a cohesive 90-second technical operations briefing.',
    ],
    vocabulary: [
      { word: 'uptime', pronunciation: '/ˈʌptaɪm/', meaning: 'thời gian hoạt động', example: 'Uptime stayed at 99.9%.' },
      { word: 'query', pronunciation: '/ˈkwɪri/', meaning: 'truy vấn dữ liệu', example: 'Fix that slow query first.' },
      { word: 'timeout', pronunciation: '/ˈtaɪmaʊt/', meaning: 'hết giờ chờ kết nối', example: 'Users saw timeout errors.' },
      { word: 'maintenance window', pronunciation: '/ˈmeɪntənəns ˈwɪndoʊ/', meaning: 'khung giờ bảo trì', example: 'Schedule a maintenance window.' },
      { word: 'roll back', pronunciation: '/roʊl bæk/', meaning: 'quay về bản cũ', example: 'We had to roll back fast.' },
    ],
    expressions: [
      { sentence: 'CPU spiked, so we scaled up an extra cloud instance.', translation: 'CPU tăng vọt nên chúng tôi đã mở rộng thêm một máy ảo cloud.', usage: 'Báo xử lý tải máy chủ.' },
      { sentence: 'The firewall might be blocking the new API port.', translation: 'Tường lửa có thể đang chặn cổng API mới.', usage: 'Nêu giả thuyết lỗi mạng.' },
      { sentence: 'Run a smoke test right after deploying to verify everything.', translation: 'Chạy kiểm tra nhanh ngay sau khi deploy để xác minh mọi thứ.', usage: 'Chốt quy trình phát hành.' },
    ],
    grammar: {
      topic: 'Week 10 Grammar Check: Might be, Before/After + V-ing, Future Passive & Until',
      explanation: 'Ôn lại 4 điểm ngữ pháp kỹ thuật: phỏng đoán với "might be", trình tự an toàn với "before/after + V-ing", thông báo tương lai bị động ("will be unavailable"), và giới hạn "until".',
      examples: [
        'Always verify backups before migrating.',
        'The portal will be unavailable at midnight.',
        'Don’t deploy until staging tests pass.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 10 Listening Test)',
      audioLength: '100 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen twice without subtitles to a technical sync covering a slow database, a firewall issue, and tonight’s deployment.',
        'Write down the 3 technical problems and 3 solutions mentioned.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 Week 10 technical review sentences accurately.',
      ],
      target: 'Week 10 accuracy test (5 sentences)',
      sentences: [
        'CPU usage spiked this morning.',
        'Back up data before migrating tables.',
        'The firewall might be blocking users.',
        'Maintenance starts Sunday at midnight.',
        'Run smoke tests after deploying code.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 100-second technical sync without transcript, keeping pace with normal conversational speed.',
      ],
      target: '100-second DevOps & Infra conversation',
      connectedSpeechTip: 'Notice smooth linking in "might be", "right after", and "back up".',
    },
    speaking: {
      questions: [
        'What do you check when an application suddenly becomes slow?',
        'How do you announce a weekend maintenance window?',
        'What is your safety process during a software deployment?',
      ],
      tasks: [
        'Week 10 Speaking Test: Speak for 90 seconds covering a server/DB check, a maintenance alert, and a deployment safety rule.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Modals of Possibility & Technical Time Clauses.',
      dictation: 'Complete 1 Week 10 technical dictation check.',
      shadowing: 'Shadow 1 full 100-second engineering sync.',
      speaking: 'Deliver a 90-second technical operations briefing aloud.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Catch server, DB, network, and deployment details in a 100s technical call.',
      dictationTest: 'Score ≥ 90% on 5 Week 10 technical sentences.',
      shadowingCheck: 'Pronounce technical verbs and compound nouns smoothly at normal speed.',
      speakingTest: 'Deliver a 90-second technical operations summary.',
      vocabularyGrammarReview: 'Use "before + V-ing", "might be", and "until" accurately.',
      selfEvaluation: [
        'I understand common DevOps, server, database, and network terms when spoken.',
        'I can give safe instructions before deployments and migrations.',
      ],
    },
    outcome: 'You have completed Week 10 and can communicate clearly about core IT operations and deployments.',
  },
  {
    day: 71,
    phase: 3,
    title: 'Reporting Software Bugs Clearly',
    topic: 'Severity, steps to reproduce, expected vs actual behavior',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Describe a software bug clearly with steps to reproduce and severity level.',
      'Contrast expected behavior vs actual behavior using simple clauses.',
      'Understand developers’ bug triage conversations.',
    ],
    vocabulary: [
      { word: 'reproduce', pronunciation: '/ˌriːprəˈduːs/', meaning: 'tái hiện lại lỗi', example: 'Can QA reproduce the bug?' },
      { word: 'severity', pronunciation: '/səˈverəti/', meaning: 'mức độ nghiêm trọng', example: 'This is a high-severity bug.' },
      { word: 'expected', pronunciation: '/ɪkˈspektɪd/', meaning: 'kết quả mong đợi', example: 'The expected result is a PDF file.' },
      { word: 'crash', pronunciation: '/kræʃ/', meaning: 'bị sập, văng ứng dụng', example: 'The mobile app crashes on checkout.' },
      { word: 'replicate', pronunciation: '/ˈreplɪkeɪt/', meaning: 'lặp lại đúng tình huống lỗi', example: 'I can replicate it on Chrome.' },
      { word: 'critical', pronunciation: '/ˈkrɪtɪkl/', meaning: 'nghiêm trọng, khẩn cấp', example: 'Fix critical bugs before release.' },
    ],
    expressions: [
      { sentence: 'I found a critical bug on the checkout screen.', translation: 'Tôi phát hiện một lỗi nghiêm trọng ở màn hình thanh toán.', usage: 'Báo lỗi mức độ cao.' },
      { sentence: 'Here are the exact steps to reproduce it.', translation: 'Đây là các bước chính xác để tái hiện lại lỗi.', usage: 'Hướng dẫn dev kiểm tra lại lỗi.' },
      { sentence: 'When I click Save, the page crashes instead of saving.', translation: 'Khi tôi bấm Lưu, trang bị văng thay vì lưu dữ liệu.', usage: 'So sánh kết quả thực tế với mong đợi.' },
      { sentence: 'We can reproduce it consistently on Safari.', translation: 'Chúng tôi tái hiện được lỗi này liên tục trên Safari.', usage: 'Xác nhận môi trường xảy ra lỗi.' },
    ],
    grammar: {
      topic: 'Contrasting Actual vs Expected ("Instead of + V-ing", "supposed to")',
      explanation: 'Để mô tả lỗi phần mềm cực kỳ rõ cho dev: dùng "It is supposed to + V" (đáng lẽ nó phải...) kết hợp "but instead it + V" (nhưng thay vào đó nó lại...).',
      examples: [
        'It is supposed to open a popup, but nothing happens.',
        'Instead of loading data, it shows Error 500.',
        'When users log out, the app crashes.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '100 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to a QA-Dev bug triage call and identify the bug severity and browser affected.',
        'Listen again and catch expected vs actual behavior.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 bug-report sentences accurately.',
        'Check spelling of "reproduce", "severity", and "instead".',
      ],
      target: '5 structured bug-reporting lines',
      sentences: [
        'This is a high-severity login bug.',
        'Can your team reproduce it locally?',
        'It crashes instead of saving changes.',
        'It is supposed to send confirmation.',
        'The issue happens only on mobile.',
      ],
    },
    shadowing: {
      instructions: [
        'Practice "supposed to" as /səˈpoʊstə/ and "instead of" as /ɪnˈsted əv/.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 clear bug-triage statements',
      connectedSpeechTip: 'In natural speech, "supposed to" blends into /səˈpoʊstə/—recognize that sound when developers speak!',
    },
    speaking: {
      questions: [
        'What information must be included in a good bug report?',
        'How do you explain what an app was supposed to do vs what actually happened?',
      ],
      tasks: [
        'Report a realistic bug aloud in 4–5 sentences: screen/feature, severity, steps to reproduce, and expected vs actual behavior.',
      ],
    },
    parroto: {
      grammar: '"Supposed to" & "Instead of + V-ing" for Bug Reports.',
      dictation: 'Transcribe 5 sentences describing software bugs.',
      shadowing: 'Shadow a 100-second bug triage conversation.',
      speaking: 'Verbally report a critical software bug using steps and expected behavior.',
    },
    outcome: 'You can report software bugs precisely with severity, reproduction steps, and expected behavior.',
  },
  {
    day: 72,
    phase: 3,
    title: 'Step-by-Step Troubleshooting',
    topic: 'Isolating causes, checking logs & ruling out variables',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Walk through logical troubleshooting steps aloud with engineers.',
      'Use "narrow down", "rule out", "check the logs", and "isolate".',
      'Follow technical diagnostic conversations at normal speed.',
    ],
    vocabulary: [
      { word: 'troubleshoot', pronunciation: '/ˈtrʌblʃuːt/', meaning: 'xử lý sự cố, truy tìm lỗi', example: 'Let’s troubleshoot this issue together.' },
      { word: 'narrow down', pronunciation: '/ˈnæroʊ daʊn/', meaning: 'khoanh vùng thu hẹp nguyên nhân', example: 'This helps narrow down the problem.' },
      { word: 'rule out', pronunciation: '/ruːl aʊt/', meaning: 'loại trừ khả năng', example: 'We ruled out a network issue.' },
      { word: 'error log', pronunciation: '/ˈerər lɔːɡ/', meaning: 'nhật ký lỗi hệ thống', example: 'Did you check the error logs?' },
      { word: 'cache', pronunciation: '/kæʃ/', meaning: 'bộ nhớ đệm', example: 'Try clearing your browser cache.' },
      { word: 'isolate', pronunciation: '/ˈaɪsəleɪt/', meaning: 'cô lập (vùng lỗi)', example: 'Let’s isolate the failing service.' },
    ],
    expressions: [
      { sentence: 'First, let’s check the server error logs.', translation: 'Đầu tiên, hãy kiểm tra nhật ký lỗi máy chủ.', usage: 'Bước đầu tiên khi truy vết lỗi kỹ thuật.' },
      { sentence: 'We’ve ruled out a database problem.', translation: 'Chúng tôi đã loại trừ khả năng lỗi do cơ sở dữ liệu.', usage: 'Loại trừ nguyên nhân khi phân tích.' },
      { sentence: 'Let’s narrow it down to either the API or the UI.', translation: 'Hãy khoanh vùng lại xem lỗi ở API hay giao diện.', usage: 'Thu hẹp phạm vi tìm lỗi.' },
      { sentence: 'Have you tried clearing the cache and retrying?', translation: 'Bạn đã thử xóa bộ nhớ đệm và thử lại chưa?', usage: 'Đề xuất bước kiểm tra cơ bản.' },
    ],
    grammar: {
      topic: 'Diagnostic Questions: "Have you tried + V-ing?" & Present Perfect Results',
      explanation: 'Dùng "Have you tried + V-ing?" để hỏi người khác đã thử cách khắc phục chưa (Have you tried restarting? / Have you tried clearing cache?). Dùng "We’ve ruled out..." (Hiện tại hoàn thành) để báo kết quả vừa kiểm tra xong.',
      examples: [
        'Have you tried switching browsers?',
        'I’ve checked the logs, and they look clean.',
        'We haven’t found the root cause yet.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '100 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to two engineers troubleshooting a failing upload and list what they ruled out.',
        'Listen again and catch "narrow down" and "Have you tried...".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 troubleshooting sentences accurately.',
        'Check spelling of "troubleshoot", "cache", and "isolate".',
      ],
      target: '5 diagnostic troubleshooting lines',
      sentences: [
        'Let’s troubleshoot this step by step.',
        'Have you checked the error logs?',
        'Try clearing your browser cache first.',
        'We already ruled out network drops.',
        'That helps narrow down the cause.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "cache" as /kæʃ/ (like "cash", NOT "ca-che").',
        'Shadow all 5 sentences at natural pace.',
      ],
      target: '5 logical troubleshooting statements',
      connectedSpeechTip: '"Narrow it down" links smoothly as /ˈnæroʊ ɪt daʊn/, and "rule out" as /ruː laʊt/.',
    },
    speaking: {
      questions: [
        'What are the first 3 things your team checks when a web app fails?',
        'How do you say you already checked and eliminated one possible cause?',
      ],
      tasks: [
        'Walk through a 4-step troubleshooting process aloud for a page that refuses to load.',
      ],
    },
    parroto: {
      grammar: '"Have you tried + V-ing?" & Present Perfect for Checks.',
      dictation: 'Transcribe 5 sentences about error logs and narrowing down bugs.',
      shadowing: 'Shadow a 100-second live troubleshooting discussion.',
      speaking: 'Guide a junior engineer through 4 troubleshooting checks aloud.',
    },
    outcome: 'You can guide troubleshooting sessions, rule out causes, and narrow down technical issues.',
  },
  {
    day: 73,
    phase: 3,
    title: 'Explaining Common System Errors',
    topic: '404, 500, permission denied, disk full & service crashes',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Name and explain common HTTP and system errors clearly in spoken English.',
      'Translate technical error codes into understandable impact statements.',
      'Catch error types accurately during support and engineering calls.',
    ],
    vocabulary: [
      { word: 'server error (500)', pronunciation: '/ˈsɜːrvər ˈerər/', meaning: 'lỗi nội bộ máy chủ (500)', example: 'Users see a 500 internal server error.' },
      { word: 'permission denied', pronunciation: '/pərˈmɪʃn dɪˈnaɪd/', meaning: 'bị từ chối quyền truy cập', example: 'The script returned permission denied.' },
      { word: 'out of memory', pronunciation: '/aʊt əv ˈmeməri/', meaning: 'tràn / hết bộ nhớ RAM', example: 'The container crashed out of memory.' },
      { word: 'unresponsive', pronunciation: '/ˌʌnrɪˈspɑːnsɪv/', meaning: 'không phản hồi, bị treo', example: 'The admin panel became unresponsive.' },
      { word: 'expired', pronunciation: '/ɪkˈspaɪərd/', meaning: 'đã hết hạn', example: 'The SSL certificate expired last night.' },
      { word: 'invalid', pronunciation: '/ɪnˈvælɪd/', meaning: 'không hợp lệ', example: 'The token is invalid or expired.' },
    ],
    expressions: [
      { sentence: 'The API is returning a 500 internal server error.', translation: 'API đang trả về lỗi máy chủ nội bộ 500.', usage: 'Báo mã lỗi chính xác cho dev.' },
      { sentence: 'The service froze because it ran out of memory.', translation: 'Dịch vụ bị treo vì bị hết bộ nhớ RAM.', usage: 'Giải thích nguyên nhân treo hệ thống.' },
      { sentence: 'Users get "permission denied" when opening reports.', translation: 'Người dùng bị báo "từ chối truy cập" khi mở báo cáo.', usage: 'Mô tả lỗi phân quyền.' },
      { sentence: 'An expired certificate caused the browser warning.', translation: 'Chứng chỉ bảo mật hết hạn đã gây ra cảnh báo trình duyệt.', usage: 'Giải thích lỗi SSL/TLS.' },
    ],
    grammar: {
      topic: 'Cause & Effect with "because it ran out of..." / "caused by..."',
      explanation: 'Khi nối lỗi với nguyên nhân kỹ thuật: dùng "caused by + cụm danh từ" (The crash was caused by an expired token) hoặc "because + mệnh đề".',
      examples: [
        'The outage was caused by an expired certificate.',
        'The app froze because memory ran out.',
        'The 404 error means the page was moved.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '100 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to 3 short error reports and match each to the real technical cause.',
        'Listen again and catch "expired", "permission denied", and "out of memory".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 system-error explanation sentences accurately.',
      ],
      target: '5 system error diagnosis lines',
      sentences: [
        'The page shows a 500 error.',
        'The server ran out of memory.',
        'Users see a permission denied message.',
        'Our SSL certificate expired last night.',
        'The service became unresponsive after noon.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "invalid" with stress on the second syllable (/ɪnˈvælɪd/) and "certificate" clearly (/sərˈtɪfɪkət/).',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 clear error-diagnosis statements',
      connectedSpeechTip: '"Ran out of memory" links smoothly as /ræn aʊɾə ˈmeməri/.',
    },
    speaking: {
      questions: [
        'What happens when a server runs out of memory or disk space?',
        'How do you explain an expired SSL certificate to a non-technical manager?',
      ],
      tasks: [
        'Explain 3 common system errors aloud (500 error, permission denied, expired token) and what each means for users.',
      ],
    },
    parroto: {
      grammar: 'Passive Cause ("was caused by") for Error Reports.',
      dictation: 'Transcribe 5 sentences describing server and access errors.',
      shadowing: 'Shadow a 100-second engineering error review.',
      speaking: 'Explain 3 system errors clearly for both tech and non-tech listeners.',
    },
    outcome: 'You can explain common HTTP, memory, certificate, and permission errors clearly.',
  },
  {
    day: 74,
    phase: 3,
    title: 'Supporting Office End Users',
    topic: 'Helping non-technical staff calmly and patiently',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Guide non-technical employees through simple fixes calmly without jargon.',
      'Ask polite diagnostic questions to understand what the user sees on screen.',
      'Reassure frustrated users professionally.',
    ],
    vocabulary: [
      { word: 'end user', pronunciation: '/end ˈjuːzər/', meaning: 'người dùng cuối (nhân viên văn phòng)', example: 'Make the guide easy for end users.' },
      { word: 'reset', pronunciation: '/ˌriːˈset/', meaning: 'đặt lại (mật khẩu/cài đặt)', example: 'I can reset your password now.' },
      { word: 'log back in', pronunciation: '/lɔːɡ bæk ɪn/', meaning: 'đăng nhập lại', example: 'Please close it and log back in.' },
      { word: 'pop-up', pronunciation: '/ˈpɑːp ʌp/', meaning: 'cửa sổ bật lên', example: 'Do you see a warning pop-up?' },
      { word: 'walk through', pronunciation: '/wɔːk θruː/', meaning: 'hướng dẫn từng bước một', example: 'Let me walk you through this.' },
      { word: 'sorted out', pronunciation: '/ˈsɔːrtɪd aʊt/', meaning: 'đã được xử lý xong', example: 'We will get this sorted out.' },
    ],
    expressions: [
      { sentence: 'No worries, let me walk you through the steps.', translation: 'Đừng lo, để tôi hướng dẫn bạn từng bước nhé.', usage: 'Trấn an nhân viên đang bối rối vì lỗi máy tính.' },
      { sentence: 'What exact message do you see on your screen?', translation: 'Bạn thấy dòng thông báo chính xác nào trên màn hình?', usage: 'Hỏi thông tin dễ hiểu cho người không rành IT.' },
      { sentence: 'I’ve reset your password—please log back in.', translation: 'Tôi đã đặt lại mật khẩu cho bạn—vui lòng đăng nhập lại nhé.', usage: 'Hỗ trợ tài khoản nhanh.' },
      { sentence: 'Let’s get this sorted out right away.', translation: 'Hãy xử lý gọn việc này ngay bây giờ nhé.', usage: 'Thể hiện tinh thần hỗ trợ tích cực.' },
    ],
    grammar: {
      topic: 'Reassuring Future & Polite Imperatives ("Let me...", "Please try + V-ing")',
      explanation: 'Khi hỗ trợ người dùng văn phòng, tránh giọng ra lệnh. Dùng "Let me + V" (để tôi giúp) và "Could you try + V-ing?" (bạn thử thao tác... xem sao).',
      examples: [
        'Let me check your account permissions.',
        'Could you try refreshing the page?',
        'You should be able to log in now.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '100 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to a helpdesk call with an accountant locked out of email and note how IT fixes it.',
        'Listen again and catch the calming phrases used.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 user-support sentences accurately.',
      ],
      target: '5 friendly end-user support lines',
      sentences: [
        'Let me walk you through it.',
        'What message appears on your screen?',
        'Try refreshing your browser window once.',
        'I just reset your email password.',
        'Please log back in and check.',
      ],
    },
    shadowing: {
      instructions: [
        'Use a warm, patient, reassuring American tone.',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 empathetic user-support lines',
      connectedSpeechTip: '"Walk you through" links as /wɔːk jə θruː/ and "sorted out" has a soft flap /d/: /ˈsɔːrɾɪd aʊt/.',
    },
    speaking: {
      questions: [
        'How do you calm down an employee whose laptop stops working before a big meeting?',
        'How do you ask a non-technical user to describe an error?',
      ],
      tasks: [
        'Role-play a 60-second support call helping a Sales colleague whose account is locked.',
      ],
    },
    parroto: {
      grammar: 'Polite Helpdesk Phrasing ("Let me...", "Try + V-ing").',
      dictation: 'Transcribe 5 user support conversation lines.',
      shadowing: 'Shadow a 100-second IT helpdesk support call.',
      speaking: 'Walk a non-technical colleague through resetting a password and logging back in.',
    },
    outcome: 'You can support office end users patiently and clearly without overwhelming technical terms.',
  },
  {
    day: 75,
    phase: 3,
    title: 'Handling IT Service Requests',
    topic: 'Ticketing, SLAs, hardware provisioning & access approvals',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Explain ticketing rules, SLAs (response times), and approval steps clearly.',
      'Prioritize incoming IT service requests politely.',
      'Understand service-desk queue discussions.',
    ],
    vocabulary: [
      { word: 'service ticket', pronunciation: '/ˈsɜːrvɪs ˈtɪkɪt/', meaning: 'phiếu yêu cầu hỗ trợ IT', example: 'Please submit a service ticket.' },
      { word: 'SLA', pronunciation: '/ˌes el ˈeɪ/', meaning: 'cam kết thời gian xử lý dịch vụ', example: 'Our SLA for laptops is two days.' },
      { word: 'provision', pronunciation: '/prəˈvɪʒn/', meaning: 'cấp phát tài khoản / thiết bị', example: 'We provision access after manager approval.' },
      { word: 'queue', pronunciation: '/kjuː/', meaning: 'hàng đợi xử lý', example: 'There are twelve tickets in queue.' },
      { word: 'escalate', pronunciation: '/ˈeskəleɪt/', meaning: 'chuyển lên cấp cao hơn xử lý', example: 'Escalate urgent tickets to Tier 2.' },
      { word: 'fulfill', pronunciation: '/fʊlˈfɪl/', meaning: 'hoàn tất đáp ứng yêu cầu', example: 'We fulfilled the request yesterday.' },
    ],
    expressions: [
      { sentence: 'Please open a service ticket so we can track it.', translation: 'Vui lòng tạo một phiếu yêu cầu để chúng tôi theo dõi nhé.', usage: 'Hướng dẫn nhân viên đi đúng quy trình ticket.' },
      { sentence: 'Standard laptop requests take two business days under our SLA.', translation: 'Yêu cầu cấp laptop thông thường mất 2 ngày làm việc theo SLA.', usage: 'Giải thích thời gian xử lý chuẩn.' },
      { sentence: 'We need your manager’s approval before provisioning access.', translation: 'Chúng tôi cần phê duyệt của quản lý bạn trước khi cấp quyền.', usage: 'Nêu điều kiện bảo mật khi cấp quyền.' },
      { sentence: 'We’ll escalate this request to the infrastructure team.', translation: 'Chúng tôi sẽ chuyển yêu cầu này lên nhóm hạ tầng xử lý.', usage: 'Thông báo chuyển tuyến chuyên sâu.' },
    ],
    grammar: {
      topic: 'Process Rules with "before + V-ing" & "so that / so we can"',
      explanation: 'Khi giải thích lý do phải làm theo quy trình IT (như tạo ticket), dùng "...so we can track it" (để chúng tôi theo dõi được) giúp nhân viên hợp tác vui vẻ hơn.',
      examples: [
        'Log a ticket so we can assign an engineer.',
        'Get manager sign-off before we provision admin rights.',
        'We escalate P1 tickets within fifteen minutes.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '100 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to an IT Manager explaining the ticket queue and SLA rules to a new support engineer.',
        'Note the SLA timelines for normal vs urgent requests.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 IT service management sentences accurately.',
        'Check spelling of "queue", "escalate", and "provision".',
      ],
      target: '5 service-desk management lines',
      sentences: [
        'Please submit an IT service ticket.',
        'Our standard SLA is two days.',
        'We provision accounts after manager approval.',
        'Fifteen tickets are in the queue.',
        'Escalate urgent outages to senior staff.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "queue" exactly like the letter "Q" (/kjuː/) and "SLA" clearly (/ˌes el ˈeɪ/).',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 clear service-desk policy lines',
      connectedSpeechTip: 'In "so we can track it", "can" reduces to /kən/: /soʊ wiː kən ˈtræk ɪt/.',
    },
    speaking: {
      questions: [
        'Why do you ask employees to submit a ticket instead of just messaging on chat?',
        'What is your team’s SLA for urgent vs standard requests?',
      ],
      tasks: [
        'Explain your company’s IT service request policy (submit ticket → approval → SLA → escalate) in 45–60 seconds.',
      ],
    },
    parroto: {
      grammar: 'Purpose Clauses ("so we can") & Service Process Rules.',
      dictation: 'Transcribe 5 sentences about tickets, SLAs, and escalations.',
      shadowing: 'Shadow a 100-second IT service-desk briefing.',
      speaking: 'Politely explain to a colleague why they need a ticket and manager approval for software access.',
    },
    outcome: 'You can explain IT ticketing workflows, SLAs, provisioning rules, and escalations clearly.',
  },
  {
    day: 76,
    phase: 3,
    title: 'Managing Urgent IT Incidents',
    topic: 'P1 outages, war rooms, status updates & restoring service',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Communicate calmly and decisively during an urgent system outage.',
      'Give crisp status updates ("Investigating", "Identified", "Mitigating", "Resolved").',
      'Understand rapid incident-response calls.',
    ],
    vocabulary: [
      { word: 'outage', pronunciation: '/ˈaʊtɪdʒ/', meaning: 'sự cố sập / gián đoạn dịch vụ', example: 'We are handling a major outage.' },
      { word: 'incident', pronunciation: '/ˈɪnsɪdənt/', meaning: 'sự cố vận hành nghiêm trọng', example: 'We declared a P1 incident.' },
      { word: 'investigate', pronunciation: '/ɪnˈvestɪɡeɪt/', meaning: 'điều tra tìm nguyên nhân', example: 'Engineers are investigating right now.' },
      { word: 'mitigate', pronunciation: '/ˈmɪtɪɡeɪt/', meaning: 'giảm thiểu tác động', example: 'We mitigated the traffic spike.' },
      { word: 'restore service', pronunciation: '/rɪˈstɔːr ˈsɜːrvɪs/', meaning: 'khôi phục dịch vụ', example: 'Priority one is restoring service.' },
      { word: 'post-mortem', pronunciation: '/ˌpoʊst ˈmɔːrtəm/', meaning: 'họp rút kinh nghiệm sau sự cố', example: 'We’ll hold a post-mortem tomorrow.' },
    ],
    expressions: [
      { sentence: 'We are currently investigating a production outage.', translation: 'Chúng tôi hiện đang điều tra một sự cố gián đoạn trên môi trường thật.', usage: 'Thông báo đầu tiên khi sự cố xảy ra.' },
      { sentence: 'Our first priority is restoring service for users.', translation: 'Ưu tiên số một của chúng tôi là khôi phục dịch vụ cho người dùng.', usage: 'Định hướng đội ngũ xử lý sự cố trước.' },
      { sentence: 'We identified the cause and are applying a fix now.', translation: 'Chúng tôi đã xác định được nguyên nhân và đang áp dụng bản sửa.', usage: 'Cập nhật tiến độ xử lý sự cố.' },
      { sentence: 'Service is restored; we will run a post-mortem tomorrow.', translation: 'Dịch vụ đã được khôi phục; ngày mai chúng tôi sẽ họp rút kinh nghiệm.', usage: 'Đóng sự cố và hẹn phân tích gốc rễ.' },
    ],
    grammar: {
      topic: 'Incident Status Tenses (Present Continuous → Present Perfect)',
      explanation: 'Trong sự cố P1, cập nhật dùng 3 thì rất chuẩn: Đang điều tra ("We are investigating"), Đã tìm ra ("We have identified"), Đã khôi phục ("Service has been restored").',
      examples: [
        'We are monitoring traffic closely.',
        'The team has isolated the broken node.',
        'All services have been restored.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '105 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to an incident war-room update and track the timeline from outage alert to recovery.',
        'Listen again and catch "investigating", "restore service", and "post-mortem".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 urgent incident management lines cleanly.',
      ],
      target: '5 incident-response status lines',
      sentences: [
        'We declared a P1 incident today.',
        'Engineers are investigating the main outage.',
        'Our top goal is restoring service.',
        'We identified the root cause quickly.',
        'Let’s schedule a post-mortem tomorrow.',
      ],
    },
    shadowing: {
      instructions: [
        'Use a calm, steady, focused leadership voice—never sound frantic during an incident.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 calm incident-command statements',
      connectedSpeechTip: '"Root cause" links cleanly, and "post-mortem" stresses "MOR": /ˌpoʊst ˈmɔːrtəm/.',
    },
    speaking: {
      questions: [
        'What is the first priority during a production outage: finding who made the mistake, or restoring service?',
        'What do you tell management 10 minutes into a P1 incident?',
      ],
      tasks: [
        'Give three 15-second incident updates aloud: (1) Investigating, (2) Fix in progress, (3) Service restored + post-mortem scheduled.',
      ],
    },
    parroto: {
      grammar: 'Status Updates with Present Continuous & Present Perfect.',
      dictation: 'Transcribe 5 sentences from an incident response update.',
      shadowing: 'Shadow a 105-second incident response call.',
      speaking: 'Deliver a calm 60-second executive update during a live outage simulation.',
    },
    outcome: 'You can lead calm, structured communication during urgent IT incidents and outages.',
  },
  {
    day: 77,
    phase: 3,
    title: 'Weekly Review and Speaking Test',
    topic: 'Week 11 Consolidation: Bugs, Troubleshooting, Errors, Support & Incidents',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Review bug reporting, troubleshooting, system errors, user support, tickets, and incidents from Days 71–76.',
      'Pass a 105-second support & incident listening test.',
      'Lead a simulated 90-second incident & bug review aloud.',
    ],
    vocabulary: [
      { word: 'reproduce', pronunciation: '/ˌriːprəˈduːs/', meaning: 'tái hiện lỗi', example: 'Can QA reproduce the bug?' },
      { word: 'rule out', pronunciation: '/ruːl aʊt/', meaning: 'loại trừ', example: 'We ruled out a firewall block.' },
      { word: 'expired', pronunciation: '/ɪkˈspaɪərd/', meaning: 'hết hạn', example: 'The certificate expired today.' },
      { word: 'SLA', pronunciation: '/ˌes el ˈeɪ/', meaning: 'cam kết thời gian xử lý', example: 'We met our two-day SLA.' },
      { word: 'outage', pronunciation: '/ˈaʊtɪdʒ/', meaning: 'sự cố sập dịch vụ', example: 'The outage lasted ten minutes.' },
    ],
    expressions: [
      { sentence: 'It is supposed to save data, but instead it throws a 500 error.', translation: 'Đáng lẽ nó phải lưu dữ liệu, nhưng lại báo lỗi 500.', usage: 'Báo lỗi phần mềm.' },
      { sentence: 'We ruled out the network and are checking error logs.', translation: 'Chúng tôi đã loại trừ lỗi mạng và đang xem log lỗi.', usage: 'Báo cáo truy vết.' },
      { sentence: 'We’re mitigating the outage and will hold a post-mortem tomorrow.', translation: 'Chúng tôi đang giảm thiểu sự cố và sẽ họp rút kinh nghiệm ngày mai.', usage: 'Cập nhật sự cố P1.' },
    ],
    grammar: {
      topic: 'Week 11 Grammar Check: Supposed to, Have you tried, Caused by & Incident Tenses',
      explanation: 'Ôn lại cấu trúc báo lỗi ("supposed to... instead"), hỏi bước xử lý ("Have you tried + V-ing?"), và cập nhật sự cố ("are investigating / has been restored").',
      examples: [
        'Have you tried clearing the cache?',
        'The crash was caused by an out-of-memory error.',
        'Service has been restored for all users.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 11 Listening Test)',
      audioLength: '105 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen twice without transcript to an urgent bug & outage escalation call.',
        'Identify: (1) Error code, (2) What was ruled out, (3) Root cause, (4) Post-mortem plan.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 Week 11 review sentences cleanly.',
      ],
      target: 'Week 11 accuracy test (5 sentences)',
      sentences: [
        'It crashes instead of loading data.',
        'Have you tried checking error logs?',
        'The outage was caused by memory.',
        'Submit a ticket for SLA tracking.',
        'Service is restored for all users.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 105-second incident escalation clip at normal conversational pace.',
      ],
      target: '105-second bug & incident call',
      connectedSpeechTip: 'Smoothly blend "out of memory", "ruled out", and "supposed to".',
    },
    speaking: {
      questions: [
        'How do you report a critical bug clearly?',
        'What steps do you take to troubleshoot a 500 server error?',
        'How do you update management during and after an outage?',
      ],
      tasks: [
        'Week 11 Speaking Test: Deliver a 90-second simulation covering a critical bug report, troubleshooting checks, and restoring service.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Error Diagnosis & Incident Update Tenses.',
      dictation: 'Complete 1 Week 11 support/incident dictation check.',
      shadowing: 'Shadow 1 full 105-second escalation call.',
      speaking: 'Record a 90-second technical incident & troubleshooting summary.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Follow a 105s bug & incident escalation call without subtitles.',
      dictationTest: 'Score ≥ 90% on 5 Week 11 technical sentences.',
      shadowingCheck: 'Maintain calm, clear command tone during outage updates.',
      speakingTest: 'Deliver a 90-second bug report + troubleshooting + outage recap.',
      vocabularyGrammarReview: 'Use "supposed to", "rule out", "caused by", and "outage" accurately.',
      selfEvaluation: [
        'I can describe bugs, error codes, and troubleshooting steps clearly.',
        'I stay calm and structured when giving outage updates in English.',
      ],
    },
    outcome: 'You have completed Week 11 and can handle bugs, user support, SLAs, and urgent incidents.',
  },
  {
    day: 78,
    phase: 3,
    title: 'Security and Access Permissions',
    topic: 'MFA, role-based access, least privilege & password policy',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss access control, two-factor authentication (2FA/MFA), and basic security hygiene.',
      'Politely deny unsafe permission requests using security policy reasons.',
      'Understand security compliance conversations at normal speed.',
    ],
    vocabulary: [
      { word: 'permission', pronunciation: '/pərˈmɪʃn/', meaning: 'quyền truy cập', example: 'Only admins have write permission.' },
      { word: 'two-factor authentication (2FA)', pronunciation: '/tuː ˈfæktər ɔːˌθentɪˈkeɪʃn/', meaning: 'xác thực hai lớp', example: 'Enable 2FA on all accounts.' },
      { word: 'read-only', pronunciation: '/ˌriːd ˈoʊnli/', meaning: 'chỉ được xem, không được sửa', example: 'Give interns read-only access.' },
      { word: 'revoke', pronunciation: '/rɪˈvoʊk/', meaning: 'thu hồi (quyền truy cập)', example: 'Revoke access when staff leave.' },
      { word: 'policy', pronunciation: '/ˈpɑːləsi/', meaning: 'chính sách bảo mật', example: 'It is against company security policy.' },
      { word: 'sensitive data', pronunciation: '/ˈsensətɪv ˈdeɪtə/', meaning: 'dữ liệu nhạy cảm', example: 'Protect sensitive customer data.' },
    ],
    expressions: [
      { sentence: 'All staff must enable two-factor authentication.', translation: 'Tất cả nhân viên bắt buộc bật xác thực hai lớp.', usage: 'Nêu quy định bảo mật bắt buộc.' },
      { sentence: 'For security, we only grant read-only access first.', translation: 'Để bảo mật, trước tiên chúng tôi chỉ cấp quyền xem.', usage: 'Giải thích nguyên tắc cấp quyền tối thiểu.' },
      { sentence: 'Please revoke his access as soon as he offboards.', translation: 'Vui lòng thu hồi quyền truy cập ngay khi bạn ấy nghỉ việc.', usage: 'Nhắc quy trình bảo mật nhân sự nghỉ việc.' },
      { sentence: 'Sharing admin passwords violates our security policy.', translation: 'Việc chia sẻ mật khẩu admin vi phạm chính sách bảo mật của công ty.', usage: 'Từ chối yêu cầu kém an toàn một cách chuyên nghiệp.' },
    ],
    grammar: {
      topic: 'Modals of Obligation & Prohibition ("must", "have to", "cannot / must not")',
      explanation: 'Khi nói về chính sách bảo mật (security policy), dùng "must" hoặc "have to" cho điều bắt buộc (Users must enable 2FA), và "cannot / are not allowed to" cho điều bị cấm.',
      examples: [
        'Developers cannot share production keys.',
        'Every account must use strong passwords.',
        'Guests are not allowed to access internal servers.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '105 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to an IT security policy review and list the 3 security rules discussed.',
        'Listen again and catch "read-only", "revoke", and "violates".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 security and access-control sentences accurately.',
      ],
      target: '5 IT security policy lines',
      sentences: [
        'Enable two-factor authentication on email.',
        'New hires get read-only access first.',
        'Revoke access immediately after offboarding.',
        'Protect all sensitive customer data.',
        'Never share your admin password.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "authentication" cleanly: au-then-ti-CA-tion.',
        'Shadow all 5 security statements firmly and clearly.',
      ],
      target: '5 firm security-policy statements',
      connectedSpeechTip: '"Read-only" links smoothly with stress on both parts, and "must enable" blends /t/ lightly.',
    },
    speaking: {
      questions: [
        'How does your company handle access permissions for new vs departing staff?',
        'What do you say when someone asks for full admin access they do not need?',
      ],
      tasks: [
        'Explain 4 core security rules for your company in 45–60 seconds (2FA, least privilege/read-only, offboarding revoke, no password sharing).',
      ],
    },
    parroto: {
      grammar: 'Modals of Policy & Rules (must / not allowed to).',
      dictation: 'Transcribe 5 sentences on 2FA, permissions, and data safety.',
      shadowing: 'Shadow a 105-second IT security compliance briefing.',
      speaking: 'Politely refuse an unsafe admin-access request and explain company policy.',
    },
    outcome: 'You can explain security policies, access permissions, 2FA, and revocation rules firmly.',
  },
  {
    day: 79,
    phase: 3,
    title: 'Resolving Database Issues',
    topic: 'Deadlocks, slow indexes, connection limits & data sync issues',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss common database bottlenecks (locks, missing indexes, connection limits).',
      'Understand technical root-cause explanations from backend/DB engineers.',
      'Use "index", "lock", "connection pool", and "optimize" accurately.',
    ],
    vocabulary: [
      { word: 'optimize', pronunciation: '/ˈɑːptɪmaɪz/', meaning: 'tối ưu hóa', example: 'We need to optimize this query.' },
      { word: 'index', pronunciation: '/ˈɪndeks/', meaning: 'chỉ mục giúp tìm kiếm nhanh', example: 'Adding an index sped it up.' },
      { word: 'locked', pronunciation: '/lɑːkt/', meaning: 'bị khóa (bảng dữ liệu đang bận)', example: 'The orders table was locked.' },
      { word: 'connection limit', pronunciation: '/kəˈnekʃn ˈlɪmɪt/', meaning: 'giới hạn số kết nối', example: 'We hit the database connection limit.' },
      { word: 'sync', pronunciation: '/sɪŋk/', meaning: 'đồng bộ dữ liệu', example: 'The two databases are out of sync.' },
      { word: 'duplicate', pronunciation: '/ˈduːplɪkət/', meaning: 'bị trùng lặp', example: 'Remove duplicate user records.' },
    ],
    expressions: [
      { sentence: 'Adding a database index cut load time in half.', translation: 'Việc thêm chỉ mục database đã giảm một nửa thời gian tải.', usage: 'Báo cáo kết quả tối ưu hiệu năng.' },
      { sentence: 'The reporting job locked the main table during peak hours.', translation: 'Tác vụ báo cáo đã làm khóa bảng chính vào giờ cao điểm.', usage: 'Giải thích nguyên nhân treo dữ liệu.' },
      { sentence: 'Our app hit the maximum database connection limit.', translation: 'Ứng dụng đã chạm ngưỡng giới hạn kết nối database.', usage: 'Giải thích lỗi từ chối kết nối DB.' },
      { sentence: 'Let’s schedule heavy sync jobs at night.', translation: 'Hãy lên lịch các tác vụ đồng bộ nặng vào ban đêm nhé.', usage: 'Đề xuất giải pháp phòng tránh.' },
    ],
    grammar: {
      topic: 'Gerunds as Subjects ("Adding an index...", "Running heavy jobs...")',
      explanation: 'Dùng V-ing làm chủ ngữ câu rất tự nhiên trong tiếng Anh kỹ thuật để nói hành động nào tạo ra kết quả gì (Adding an index improved speed / Closing idle connections fixed it).',
      examples: [
        'Optimizing the query reduced CPU load.',
        'Running backups at noon slowed down users.',
        'Cleaning duplicate rows freed up space.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '105 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to a backend engineer explaining why checkout slowed down and note the 2 DB fixes applied.',
        'Listen again and catch "index", "locked", and "connection limit".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 database-issue sentences accurately.',
      ],
      target: '5 database troubleshooting lines',
      sentences: [
        'Adding an index improved query speed.',
        'The table was locked at noon.',
        'We hit the database connection limit.',
        'Two records are out of sync.',
        'Clean up duplicate entries tonight.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "optimize" (/ˈɑːptɪmaɪz/) and "duplicate" (/ˈduːplɪkət/ for adj/noun) cleanly.',
        'Shadow all 5 lines smoothly.',
      ],
      target: '5 crisp backend/database statements',
      connectedSpeechTip: '"Cut load time in half" flows cleanly—keep "half" ending with a crisp /f/.',
    },
    speaking: {
      questions: [
        'Why should heavy database jobs run at night instead of peak hours?',
        'How does adding an index help a slow query?',
      ],
      tasks: [
        'Summarize a database slowdown and fix in 4 sentences using a V-ing subject ("Running...", "Adding...").',
      ],
    },
    parroto: {
      grammar: 'Gerund Subjects (V-ing + Verb) for Technical Cause/Effect.',
      dictation: 'Transcribe 5 sentences on DB locks, indexes, and syncs.',
      shadowing: 'Shadow a 105-second backend performance review.',
      speaking: 'Explain a database lock issue and two preventive solutions aloud.',
    },
    outcome: 'You can discuss database locks, indexes, connection limits, and optimization clearly.',
  },
  {
    day: 80,
    phase: 3,
    title: 'Explaining API Integration',
    topic: 'Endpoints, authentication tokens, webhooks & third-party APIs',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Explain how two software systems exchange data via APIs in simple terms.',
      'Understand conversations about API endpoints, rate limits, and third-party outages.',
      'Use "endpoint", "payload", "webhook", and "rate limit" accurately.',
    ],
    vocabulary: [
      { word: 'API integration', pronunciation: '/ˌeɪpiːˈaɪ ˌɪntɪˈɡreɪʃn/', meaning: 'tích hợp giao diện lập trình API', example: 'We finished the payment API integration.' },
      { word: 'endpoint', pronunciation: '/ˈendpɔɪnt/', meaning: 'điểm cuối địa chỉ API', example: 'This endpoint returns order data.' },
      { word: 'token / key', pronunciation: '/ˈtoʊkən/', meaning: 'mã khóa xác thực', example: 'Store the API key securely.' },
      { word: 'rate limit', pronunciation: '/reɪt ˈlɪmɪt/', meaning: 'giới hạn số lần gọi API', example: 'We exceeded the vendor’s rate limit.' },
      { word: 'webhook', pronunciation: '/ˈwebhʊk/', meaning: 'cơ chế tự động đẩy thông báo sự kiện', example: 'Stripe sends updates via webhook.' },
      { word: 'third-party', pronunciation: '/ˌθɜːrd ˈpɑːrti/', meaning: 'bên thứ ba (nhà cung cấp ngoài)', example: 'A third-party API went down.' },
    ],
    expressions: [
      { sentence: 'Our app connects to the payment gateway via REST API.', translation: 'Ứng dụng của chúng tôi kết nối cổng thanh toán qua REST API.', usage: 'Mô tả tích hợp hệ thống đơn giản.' },
      { sentence: 'We hit the vendor’s API rate limit during peak traffic.', translation: 'Chúng tôi chạm giới hạn gọi API của đối tác vào giờ cao điểm.', usage: 'Giải thích lỗi từ API bên ngoài.' },
      { sentence: 'The third-party API changed its response format.', translation: 'API bên thứ ba đã thay đổi định dạng dữ liệu trả về.', usage: 'Nêu nguyên nhân lỗi tích hợp.' },
      { sentence: 'They send real-time status updates through a webhook.', translation: 'Họ gửi cập nhật trạng thái tức thời thông qua webhook.', usage: 'Giải thích cách nhận dữ liệu tự động.' },
    ],
    grammar: {
      topic: 'Explaining Mechanism with "via / through" & "allows X to Y"',
      explanation: 'Khi giải thích API làm gì cho người nghe dễ hiểu, dùng "via / through" (thông qua) và "allows [Hệ thống A] to [Làm gì] with [Hệ thống B]".',
      examples: [
        'The API allows our CRM to sync orders with Accounting.',
        'Data is sent via secure HTTPS endpoints.',
        'Webhooks notify us automatically when payment succeeds.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '105 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to an integration sync and identify what broke between your app and the third-party vendor.',
        'Listen again and catch "endpoint", "rate limit", and "webhook".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 API integration sentences accurately.',
      ],
      target: '5 API & integration lines',
      sentences: [
        'Our systems sync via REST API.',
        'This endpoint fetches customer invoices.',
        'Never expose secret API keys publicly.',
        'We hit the daily rate limit.',
        'Webhooks send real-time payment alerts.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep acronyms smooth: "API" (/ˌeɪpiːˈaɪ/), "REST" (/rest/).',
        'Shadow all 5 sentences cleanly.',
      ],
      target: '5 clear integration explanation lines',
      connectedSpeechTip: '"Real-time" keeps clear stress on both words; "via" is /ˈvaɪə/ or /ˈviːə/ in American speech.',
    },
    speaking: {
      questions: [
        'What does an API do in plain English?',
        'What problems can happen when relying on a third-party API?',
      ],
      tasks: [
        'Explain to a business stakeholder in 4 sentences how your app integrates with a payment or shipping API and what happens if the vendor hits a rate limit.',
      ],
    },
    parroto: {
      grammar: '"Allows X to Y" & Mechanism Prepositions (via/through).',
      dictation: 'Transcribe 5 sentences about endpoints, keys, and webhooks.',
      shadowing: 'Shadow a 105-second API integration planning call.',
      speaking: 'Explain an API integration and one third-party risk aloud in 60 seconds.',
    },
    outcome: 'You can explain API integrations, webhooks, keys, and third-party limits clearly.',
  },
  {
    day: 81,
    phase: 3,
    title: 'Software Testing and QA Cycles',
    topic: 'Test cases, regression testing, pass/fail rates & sign-off',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss QA testing progress, pass/fail status, and regression risks.',
      'Understand QA sign-off criteria in team meetings.',
      'Use "test case", "regression", "edge case", and "pass rate" accurately.',
    ],
    vocabulary: [
      { word: 'test case', pronunciation: '/test keɪs/', meaning: 'kịch bản kiểm thử', example: 'QA wrote forty test cases.' },
      { word: 'regression', pronunciation: '/rɪˈɡreʃn/', meaning: 'kiểm thử hồi quy (xem tính năng cũ có hỏng không)', example: 'We need full regression testing.' },
      { word: 'edge case', pronunciation: '/edʒ keɪs/', meaning: 'trường hợp ngoại lệ hiếm gặp', example: 'That bug only happens in one edge case.' },
      { word: 'pass / fail', pronunciation: '/pæs / feɪl/', meaning: 'đạt / không đạt', example: 'Ninety-five percent of tests passed.' },
      { word: 'automated tests', pronunciation: '/ˈɔːtəmeɪtɪd tests/', meaning: 'kiểm thử tự động', example: 'Automated tests run on every commit.' },
      { word: 'sign-off', pronunciation: '/ˈsaɪn ɔːf/', meaning: 'xác nhận duyệt thông qua', example: 'We are waiting for QA sign-off.' },
    ],
    expressions: [
      { sentence: 'QA ran all regression tests, and two cases failed.', translation: 'QA đã chạy toàn bộ test hồi quy, và có hai kịch bản không đạt.', usage: 'Báo cáo kết quả kiểm thử.' },
      { sentence: 'That looks like a rare edge case—let’s fix it in v2.', translation: 'Cái đó trông giống trường hợp ngoại lệ hiếm gặp—hãy sửa ở bản v2.', usage: 'Quyết định ưu tiên sửa lỗi trong QA.' },
      { sentence: 'We cannot release without formal QA sign-off.', translation: 'Chúng ta không thể phát hành nếu thiếu xác nhận duyệt từ QA.', usage: 'Giữ chuẩn chất lượng trước khi lên live.' },
      { sentence: 'Automated tests cover our main checkout flow.', translation: 'Kiểm thử tự động bao phủ luồng thanh toán chính của chúng ta.', usage: 'Nói về phạm vi test tự động.' },
    ],
    grammar: {
      topic: 'Quantifying Test Results ("Most of / All of / Two out of forty...")',
      explanation: 'Khi báo kết quả QA, dùng con số rõ ràng: "38 out of 40 test cases passed" (38/40 đạt) hoặc "All critical tests passed".',
      examples: [
        'Forty-eight out of fifty test cases passed.',
        'None of the payment tests failed.',
        'One edge case still needs verification.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '110 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to a QA release review and note the pass count, failed cases, and sign-off status.',
        'Listen again and catch "regression" and "edge case".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 QA testing lines accurately.',
        'Check spelling of "regression", "automated", and "sign-off".',
      ],
      target: '5 QA & testing cycle lines',
      sentences: [
        'QA completed all regression tests today.',
        'Thirty-eight out of forty cases passed.',
        'We found one minor edge case.',
        'Automated tests run every single night.',
        'We need QA sign-off before launch.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "regression" cleanly: re-GRES-sion (/rɪˈɡreʃn/).',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 clear QA status statements',
      connectedSpeechTip: '"Out of" in "38 out of 40" reduces smoothly to /aʊɾə/.',
    },
    speaking: {
      questions: [
        'What is the difference between a normal bug and an edge case?',
        'Why do teams run regression testing before every big release?',
      ],
      tasks: [
        'Give a 45-second QA summary reporting test pass counts, 1 edge case found, and whether QA gave sign-off.',
      ],
    },
    parroto: {
      grammar: 'Quantifiers for Test Metrics (X out of Y / Most / None).',
      dictation: 'Transcribe 5 sentences on regression, edge cases, and sign-off.',
      shadowing: 'Shadow a 110-second QA release-readiness meeting.',
      speaking: 'Report a sprint QA test result and release decision aloud.',
    },
    outcome: 'You can discuss test cases, regression testing, edge cases, and QA sign-off professionally.',
  },
  {
    day: 82,
    phase: 3,
    title: 'Coordinating User Acceptance Testing (UAT)',
    topic: 'Guiding business users through UAT & collecting feedback',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Explain what UAT is and guide business stakeholders through testing new features.',
      'Separate real bugs from new feature requests during UAT.',
      'Collect structured UAT feedback and final business approval.',
    ],
    vocabulary: [
      { word: 'UAT', pronunciation: '/ˌjuː eɪ ˈtiː/', meaning: 'kiểm thử chấp nhận của người dùng nghiệp vụ', example: 'UAT starts this Wednesday.' },
      { word: 'stakeholder', pronunciation: '/ˈsteɪkhoʊldər/', meaning: 'các bên liên quan / đại diện phòng ban', example: 'Business stakeholders join UAT.' },
      { word: 'feedback', pronunciation: '/ˈfiːdbæk/', meaning: 'phản hồi góp ý', example: 'Collect UAT feedback by Friday.' },
      { word: 'change request', pronunciation: '/tʃeɪndʒ rɪˈkwest/', meaning: 'yêu cầu thay đổi tính năng mới', example: 'That is a new change request.' },
      { word: 'test environment', pronunciation: '/test ɪnˈvaɪrənmənt/', meaning: 'môi trường thử nghiệm', example: 'Log in to the UAT test environment.' },
      { word: 'approve', pronunciation: '/əˈpruːv/', meaning: 'phê duyệt đạt yêu cầu', example: 'Once Finance approves, we go live.' },
    ],
    expressions: [
      { sentence: 'We are starting UAT with the Finance team tomorrow.', translation: 'Ngày mai chúng ta bắt đầu UAT với phòng Tài chính.', usage: 'Thông báo mở giai đoạn UAT.' },
      { sentence: 'Please log any bugs you find in the UAT sheet.', translation: 'Vui lòng ghi lại mọi lỗi bạn gặp vào bảng UAT nhé.', usage: 'Hướng dẫn người dùng nghiệp vụ phản hồi.' },
      { sentence: 'That item is a new change request rather than a bug.', translation: 'Mục đó là yêu cầu thay đổi mới chứ không phải lỗi phần mềm.', usage: 'Phân biệt rạch ròi lỗi và yêu cầu phát sinh.' },
      { sentence: 'Once all UAT items are approved, we’ll schedule go-live.', translation: 'Khi mọi mục UAT được duyệt, chúng tôi sẽ lên lịch vận hành chính thức.', usage: 'Chốt điều kiện hoàn tất UAT.' },
    ],
    grammar: {
      topic: '"Rather than" for Distinguishing Two Things (Bug vs Change Request)',
      explanation: 'Dùng "X rather than Y" (là X chứ không phải Y) để giúp các bên liên quan phân biệt rõ trong UAT: "This is a feature enhancement rather than a bug."',
      examples: [
        'Use the UAT link rather than the live site.',
        'It is a design preference rather than an error.',
        'Send screenshots rather than long emails.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '110 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to an IT Manager kicking off UAT with a business team and note the 2 rules given.',
        'Listen again and catch how the manager handles a new feature idea during UAT.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 UAT coordination lines accurately.',
      ],
      target: '5 UAT stakeholder coordination lines',
      sentences: [
        'UAT begins on the test environment.',
        'Stakeholders will verify daily workflows.',
        'Please log feedback before Thursday noon.',
        'That is a new change request.',
        'We need business sign-off to launch.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep a patient, guiding tone suited for working with non-technical business users.',
        'Shadow all 5 sentences cleanly.',
      ],
      target: '5 clear UAT facilitation lines',
      connectedSpeechTip: 'Pronounce "UAT" cleanly as three letters: /ˌjuː eɪ ˈtiː/.',
    },
    speaking: {
      questions: [
        'Why is UAT important before launching a new internal tool?',
        'How do you politely tell a department head that their UAT comment is a new change request for Phase 2?',
      ],
      tasks: [
        'Give a 60-second UAT kickoff briefing to business stakeholders: link, goal, deadline for feedback, and how to separate bugs from change requests.',
      ],
    },
    parroto: {
      grammar: 'Contrasting with "rather than" & UAT Process Rules.',
      dictation: 'Transcribe 5 sentences coordinating UAT with stakeholders.',
      shadowing: 'Shadow a 110-second UAT kickoff call.',
      speaking: 'Brief a business team on starting UAT and logging feedback aloud.',
    },
    outcome: 'You can coordinate UAT smoothly with non-technical stakeholders and manage change requests.',
  },
  {
    day: 83,
    phase: 3,
    title: 'Managing Production Environments',
    topic: 'Prod safety, change control, monitoring & access restrictions',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss production environment rules, alerts, and change control.',
      'Explain why developers should not make direct manual edits in production.',
      'Understand production monitoring discussions.',
    ],
    vocabulary: [
      { word: 'production (prod)', pronunciation: '/prəˈdʌkʃn/', meaning: 'môi trường chạy thật (sản xuất)', example: 'Never test directly in production.' },
      { word: 'change freeze', pronunciation: '/tʃeɪndʒ friːz/', meaning: 'tạm dừng thay đổi hệ thống (dịp cao điểm)', example: 'We have a change freeze next week.' },
      { word: 'alert', pronunciation: '/əˈlɜːrt/', meaning: 'cảnh báo giám sát tự động', example: 'Monitoring sent a high-CPU alert.' },
      { word: 'hotfix', pronunciation: '/ˈhɑːtfɪks/', meaning: 'bản vá lỗi khẩn cấp trên prod', example: 'We pushed a hotfix at midnight.' },
      { word: 'audit trail', pronunciation: '/ˈɔːdɪt treɪl/', meaning: 'nhật ký kiểm toán truy vết thay đổi', example: 'Keep an audit trail of every change.' },
      { word: 'restricted', pronunciation: '/rɪˈstrɪktɪd/', meaning: 'bị giới hạn chặt chẽ', example: 'Production write access is restricted.' },
    ],
    expressions: [
      { sentence: 'Direct changes in production are strictly restricted.', translation: 'Việc chỉnh sửa trực tiếp trên môi trường thật bị hạn chế nghiêm ngặt.', usage: 'Nhấn mạnh kỷ luật vận hành production.' },
      { sentence: 'We’re enforcing a code freeze during the holiday sale.', translation: 'Chúng tôi áp dụng đóng băng thay đổi code trong đợt bán hàng lễ.', usage: 'Bảo vệ hệ thống vào dịp cao điểm.' },
      { sentence: 'We deployed an urgent hotfix to fix checkout.', translation: 'Chúng tôi đã triển khai bản vá khẩn cấp để sửa trang thanh toán.', usage: 'Báo cáo vá lỗi nhanh trên prod.' },
      { sentence: 'Our monitoring tool triggers alerts if errors spike.', translation: 'Công cụ giám sát tự bật cảnh báo nếu lỗi tăng vọt.', usage: 'Mô tả hệ thống cảnh báo tự động.' },
    ],
    grammar: {
      topic: 'Passive Safety Rules ("Changes must be reviewed", "Access is restricted")',
      explanation: 'Kết hợp bị động với động từ khuyết thiếu (must be + V3 / should not be + V3) để đặt chuẩn mực kỹ thuật chuyên nghiệp.',
      examples: [
        'Every hotfix must be tested on staging first.',
        'Production databases should not be edited manually.',
        'All deployments are logged automatically.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '110 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to a production readiness review and note the change freeze dates and hotfix rule.',
        'Listen again and catch "restricted", "hotfix", and "monitoring".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 production governance sentences accurately.',
      ],
      target: '5 production safety lines',
      sentences: [
        'Production access is strictly restricted.',
        'Never test raw scripts in production.',
        'Every hotfix must be reviewed first.',
        'A change freeze starts this Friday.',
        'Monitoring alerts notify the on-call engineer.',
      ],
    },
    shadowing: {
      instructions: [
        'Use a clear, decisive engineering-lead tone.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 authoritative production governance lines',
      connectedSpeechTip: 'In "must be reviewed", drop the /t/ in "must" lightly before /b/: /mʌs biː rɪˈvjuːd/.',
    },
    speaking: {
      questions: [
        'Why do IT teams separate staging from production?',
        'When would you declare a change freeze or push a hotfix?',
      ],
      tasks: [
        'State 4 production environment rules for a newly hired developer in 45–60 seconds.',
      ],
    },
    parroto: {
      grammar: 'Modal Passive Rules ("must be + V3") for Production Governance.',
      dictation: 'Transcribe 5 sentences on production access, hotfixes, and freezes.',
      shadowing: 'Shadow a 110-second production change-control briefing.',
      speaking: 'Explain production access restrictions and hotfix rules aloud.',
    },
    outcome: 'You can enforce production governance, change freezes, monitoring, and hotfix rules in English.',
  },
  {
    day: 84,
    phase: 3,
    title: 'Weekly Review and Listening Test',
    topic: 'Week 12 Consolidation: Security, Databases, APIs, QA, UAT & Production',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Review security, DB optimization, APIs, QA cycles, UAT, and production rules from Days 78–83.',
      'Pass a 115-second technical listening & dictation test.',
      'Explain a full release lifecycle (Dev → QA → UAT → Prod) aloud.',
    ],
    vocabulary: [
      { word: '2FA', pronunciation: '/ˌtuː ef ˈeɪ/', meaning: 'xác thực hai lớp', example: '2FA is mandatory for staff.' },
      { word: 'optimize', pronunciation: '/ˈɑːptɪmaɪz/', meaning: 'tối ưu hóa', example: 'Optimize slow queries first.' },
      { word: 'endpoint', pronunciation: '/ˈendpɔɪnt/', meaning: 'điểm cuối API', example: 'Test the new API endpoint.' },
      { word: 'regression', pronunciation: '/rɪˈɡreʃn/', meaning: 'kiểm thử hồi quy', example: 'Regression tests all passed.' },
      { word: 'change freeze', pronunciation: '/tʃeɪndʒ friːz/', meaning: 'đóng băng thay đổi', example: 'We are in a change freeze.' },
    ],
    expressions: [
      { sentence: 'Adding an index optimized the slow API endpoint.', translation: 'Việc thêm chỉ mục đã tối ưu hóa API endpoint bị chậm.', usage: 'Báo tối ưu kỹ thuật.' },
      { sentence: 'Once QA and UAT sign off, we’ll deploy to production.', translation: 'Khi QA và UAT duyệt xong, chúng ta sẽ đẩy lên production.', usage: 'Nêu quy trình phát hành chuẩn.' },
      { sentence: 'Production access is restricted and protected by 2FA.', translation: 'Quyền vào production bị giới hạn và bảo vệ bằng 2FA.', usage: 'Khẳng định an toàn hệ thống.' },
    ],
    grammar: {
      topic: 'Week 12 Grammar Check: Gerund Subjects, Rather than & Modal Passive',
      explanation: 'Ôn lại chủ ngữ V-ing ("Adding an index..."), phân biệt "rather than", và quy tắc bị động ("must be tested").',
      examples: [
        'Running regression tests prevents production bugs.',
        'It is a change request rather than a bug.',
        'Every hotfix must be logged properly.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 12 Listening Test)',
      audioLength: '115 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen twice without transcript to an engineering release review covering DB optimization, API limits, UAT, and production.',
        'List the 4 blockers cleared before go-live.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 Week 12 review sentences with ≥ 90% accuracy.',
      ],
      target: 'Week 12 accuracy test (5 sentences)',
      sentences: [
        'All accounts require two-factor authentication.',
        'Optimizing the database cut response time.',
        'We tested every external API endpoint.',
        'UAT stakeholders approved the release yesterday.',
        'Every hotfix must be reviewed first.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 115-second technical release review smoothly without transcript.',
      ],
      target: '115-second full release lifecycle discussion',
      connectedSpeechTip: 'Maintain clean pacing across long technical nouns ("authentication", "optimization", "environment").',
    },
    speaking: {
      questions: [
        'How does a feature move from QA to UAT and finally to production?',
        'How do you protect production data and access?',
      ],
      tasks: [
        'Week 12 Speaking Test: Speak for 90 seconds explaining your quality & security pipeline (2FA/permissions → DB/API checks → QA/UAT → Prod).',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Gerund Subjects & Modal Passives.',
      dictation: 'Complete 1 Week 12 engineering dictation check.',
      shadowing: 'Shadow 1 full 115-second technical release sync.',
      speaking: 'Deliver a 90-second QA-to-Production pipeline explanation.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Understand 85%+ of a 115s release discussion covering DB, API, QA, UAT, and Prod.',
      dictationTest: 'Score ≥ 90% on 5 Week 12 technical sentences.',
      shadowingCheck: 'Articulate acronyms (2FA, API, QA, UAT) cleanly at normal speech speed.',
      speakingTest: 'Explain your full engineering & security workflow in 90 seconds.',
      vocabularyGrammarReview: 'Use "rather than", V-ing subjects, and "must be + V3" accurately.',
      selfEvaluation: [
        'I understand technical engineering discussions at normal conversational speed.',
        'I can connect security, QA, UAT, and production rules in clear English.',
      ],
    },
    outcome: 'You have completed Week 12 and mastered core engineering, QA, UAT, and security terminology.',
  },
  {
    day: 85,
    phase: 3,
    title: 'Discussing System Performance & Latency',
    topic: 'Speed, bottlenecks, response time, caching & load handling',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Describe slow performance, high latency, and caching solutions clearly.',
      'Compare before-and-after metrics ("dropped from 4 seconds to 400ms").',
      'Understand engineering performance tuning discussions.',
    ],
    vocabulary: [
      { word: 'latency', pronunciation: '/ˈleɪtnsi/', meaning: 'độ trễ phản hồi', example: 'API latency jumped this afternoon.' },
      { word: 'response time', pronunciation: '/rɪˈspɑːns taɪm/', meaning: 'thời gian phản hồi', example: 'Average response time is 300ms.' },
      { word: 'caching', pronunciation: '/ˈkæʃɪŋ/', meaning: 'lưu đệm để tăng tốc', example: 'Redis caching improved page speed.' },
      { word: 'load balancer', pronunciation: '/loʊd ˈbælənsər/', meaning: 'bộ cân bằng tải', example: 'The load balancer splits user traffic.' },
      { word: 'laggy / sluggish', pronunciation: '/ˈlæɡi/', meaning: 'bị giật, phản hồi chậm', example: 'Users say the dashboard feels sluggish.' },
      { word: 'throughput', pronunciation: '/ˈθruːpʊt/', meaning: 'lưu lượng xử lý', example: 'Throughput doubled after the fix.' },
    ],
    expressions: [
      { sentence: 'Page load time dropped from five seconds to under one second.', translation: 'Thời gian tải trang giảm từ 5 giây xuống dưới 1 giây.', usage: 'Báo cáo kết quả cải thiện tốc độ cụ thể.' },
      { sentence: 'High latency is making the mobile app feel sluggish.', translation: 'Độ trễ cao đang làm app di động phản hồi chậm chạp.', usage: 'Mô tả trải nghiệm chậm của người dùng.' },
      { sentence: 'Adding caching reduced database load by forty percent.', translation: 'Thêm cơ chế cache đã giảm tải cho database tới 40%.', usage: 'Giải thích hiệu quả kỹ thuật bằng số liệu.' },
      { sentence: 'Our load balancer distributes traffic across three servers.', translation: 'Bộ cân bằng tải chia lưu lượng qua ba máy chủ.', usage: 'Mô tả kiến trúc chịu tải.' },
    ],
    grammar: {
      topic: 'Reporting Metric Changes ("dropped from X to Y", "reduced by X%")',
      explanation: 'Lưu ý giới từ số liệu cực quan trọng trong IT: tăng/giảm ĐẾN mức nào dùng "to" (dropped to 1 second), tăng/giảm THÊM bao nhiêu phần trăm dùng "by" (reduced by 40%).',
      examples: [
        'Latency increased to 900 milliseconds.',
        'Memory usage dropped by 25%.',
        'Response time improved from 3s to 0.5s.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '110 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to a performance-tuning update and record the "before" and "after" numbers.',
        'Listen again and distinguish "to" vs "by" with percentages and milliseconds.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 system performance sentences with exact numbers and prepositions.',
      ],
      target: '5 performance metrics & tuning lines',
      sentences: [
        'Users reported sluggish dashboard loading.',
        'API latency jumped to two seconds.',
        'Caching reduced server load by forty percent.',
        'The load balancer splits incoming traffic.',
        'Average response time is now fast.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "latency" as /ˈleɪtnsi/ ("LAY-ten-see") and "percent" crisply.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 metric-driven performance statements',
      connectedSpeechTip: 'In "from five seconds to under one", keep clear stress on the numbers "FIVE" and "ONE".',
    },
    speaking: {
      questions: [
        'How do you measure if a system is fast enough for users?',
        'What can an engineering team do to fix high latency?',
      ],
      tasks: [
        'Present a 45-second performance improvement story using exact "from X to Y" and "reduced by Z%" numbers.',
      ],
    },
    parroto: {
      grammar: 'Prepositions with Metrics (from...to / by %).',
      dictation: 'Transcribe 5 sentences on latency, caching, and load balancing.',
      shadowing: 'Shadow a 110-second performance tuning report.',
      speaking: 'Explain a latency problem and how caching improved speed by a clear percentage.',
    },
    outcome: 'You can discuss latency, response times, caching, and load balancing with accurate metric prepositions.',
  },
  {
    day: 86,
    phase: 3,
    title: 'Explaining Technical Problems Simply',
    topic: 'Translating tech issues into clear business language for non-IT staff',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Translate complex IT issues (cache, DNS, API timeout, memory leak) into simple everyday analogies.',
      'Keep non-technical managers informed without confusing them with code jargon.',
      'Check if the listener understood your explanation.',
    ],
    vocabulary: [
      { word: 'in simple terms', pronunciation: '/ɪn ˈsɪmpl tɜːrmz/', meaning: 'nói một cách đơn giản', example: 'In simple terms, the bridge broke.' },
      { word: 'bottleneck', pronunciation: '/ˈbɑːtlnek/', meaning: 'điểm nghẽn cổ chai', example: 'Think of it like a traffic bottleneck.' },
      { word: 'user-facing', pronunciation: '/ˈjuːzər ˈfeɪsɪŋ/', meaning: 'phần người dùng nhìn thấy trực tiếp', example: 'Only one user-facing page was affected.' },
      { word: 'temporary', pronunciation: '/ˈtempəreri/', meaning: 'tạm thời', example: 'This is only a temporary slowdown.' },
      { word: 'permanent fix', pronunciation: '/ˈpɜːrmənənt fɪks/', meaning: 'giải pháp sửa triệt để lâu dài', example: 'We’ll ship the permanent fix Friday.' },
      { word: 'prevent', pronunciation: '/prɪˈvent/', meaning: 'ngăn ngừa (không lặp lại)', example: 'This prevents it from happening again.' },
    ],
    expressions: [
      { sentence: 'In simple terms, too many users entered the same door at once.', translation: 'Nói đơn giản thì có quá nhiều người đi qua cùng một cửa lúc đó.', usage: 'Dùng ví dụ ẩn dụ đời thường giải thích nghẽn hệ thống.' },
      { sentence: 'No customer data was lost—the site just slowed down.', translation: 'Không mất dữ liệu khách hàng nào—trang web chỉ bị chậm đi thôi.', usage: 'Trấn an lãnh đạo về an toàn dữ liệu.' },
      { sentence: 'We applied a quick fix now, and a permanent fix comes Friday.', translation: 'Chúng tôi đã vá tạm thời ngay lúc này, bản sửa triệt để sẽ có vào thứ Sáu.', usage: 'Tách rõ giải pháp tạm và giải pháp lâu dài.' },
      { sentence: 'Does that explanation make sense so far?', translation: 'Giải thích như vậy có dễ hiểu không ạ?', usage: 'Kiểm tra người nghe không chuyên IT có nắm được ý chưa.' },
    ],
    grammar: {
      topic: 'Simplifying Jargon with "Think of it like..." & "In other words..."',
      explanation: 'Khi nói chuyện với sếp không rành kỹ thuật, dùng "In simple terms," hoặc "In other words," để chuyển câu kỹ thuật sang kết quả kinh doanh dễ hiểu.',
      examples: [
        'In other words, billing is working normally again.',
        'Think of caching like keeping frequent files on your desk.',
        'To prevent this again, we added extra capacity.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '110 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to an IT Manager explaining an API/server outage to a CEO without technical jargon.',
        'Note the everyday analogy used and how data safety is confirmed.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 clear, jargon-free explanation lines.',
      ],
      target: '5 plain-language tech explanation lines',
      sentences: [
        'In simple terms, traffic overwhelmed login.',
        'No sensitive customer data was lost.',
        'Think of it like highway traffic.',
        'We put in a temporary fix.',
        'A permanent fix arrives this Friday.',
      ],
    },
    shadowing: {
      instructions: [
        'Speak clearly and calmly as if explaining to a company founder.',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 executive-friendly technical translation lines',
      connectedSpeechTip: '"Think of it like" links smoothly as /θɪŋk əv ɪt laɪk/.',
    },
    speaking: {
      questions: [
        'How would you explain "browser cache" or "API rate limit" to an HR manager?',
        'Why should you separate a temporary fix from a permanent fix when talking to management?',
      ],
      tasks: [
        'Explain a technical failure (e.g., server ran out of memory or third-party API went down) in 45 seconds using zero code jargon.',
      ],
    },
    parroto: {
      grammar: 'Clarifying & Simplifying Connectors ("In simple terms" / "In other words").',
      dictation: 'Transcribe 5 plain-language explanations of IT problems.',
      shadowing: 'Shadow a 110-second IT-to-CEO incident explanation.',
      speaking: 'Translate a technical database/API problem into plain business English aloud.',
    },
    outcome: 'You can translate complex technical problems into clear, reassuring business English.',
  },
  {
    day: 87,
    phase: 3,
    title: 'Talking About Backups and Recovery',
    topic: 'Disaster recovery, RPO/RTO basics & restore drills',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss backup schedules, offsite storage, and disaster recovery tests.',
      'Explain how fast systems can recover if hardware or cloud regions fail.',
      'Use "disaster recovery", "snapshot", "offsite", and "drill" accurately.',
    ],
    vocabulary: [
      { word: 'disaster recovery', pronunciation: '/dɪˈzæstər rɪˈkʌvəri/', meaning: 'kế hoạch phục hồi sau thảm họa hệ thống', example: 'We updated our disaster recovery plan.' },
      { word: 'snapshot', pronunciation: '/ˈsnæpʃɑːt/', meaning: 'bản chụp trạng thái hệ thống tức thời', example: 'Take a snapshot before upgrading.' },
      { word: 'offsite', pronunciation: '/ˌɔːfˈsaɪt/', meaning: 'lưu trữ ở nơi khác (ngoài văn phòng)', example: 'Backups are copied offsite daily.' },
      { word: 'failover', pronunciation: '/ˈfeɪloʊvər/', meaning: 'tự động chuyển sang hệ thống dự phòng', example: 'Failover took less than two minutes.' },
      { word: 'recovery drill', pronunciation: '/rɪˈkʌvəri drɪl/', meaning: 'diễn tập khôi phục dữ liệu', example: 'We run a recovery drill quarterly.' },
      { word: 'encrypted', pronunciation: '/ɪnˈkrɪptɪd/', meaning: 'được mã hóa bảo mật', example: 'All backup files are encrypted.' },
    ],
    expressions: [
      { sentence: 'All nightly backups are encrypted and stored offsite.', translation: 'Mọi bản sao lưu hàng đêm đều được mã hóa và lưu ở nơi khác.', usage: 'Khẳng định tiêu chuẩn an toàn backup.' },
      { sentence: 'We test our disaster recovery drill every quarter.', translation: 'Chúng tôi diễn tập khôi phục thảm họa mỗi quý một lần.', usage: 'Chứng minh hệ thống backup thực sự hoạt động.' },
      { sentence: 'If the primary server fails, failover switches in seconds.', translation: 'Nếu máy chủ chính hỏng, hệ thống dự phòng tự chuyển trong vài giây.', usage: 'Giải thích cơ chế dự phòng.' },
      { sentence: 'We can recover up to the last fifteen minutes of data.', translation: 'Chúng tôi có thể khôi phục dữ liệu đến sát 15 phút gần nhất.', usage: 'Nói về mức độ an toàn dữ liệu (RPO).' },
    ],
    grammar: {
      topic: 'Zero & First Conditional for System Failover ("If X fails, Y takes over")',
      explanation: 'Dùng "If + Hiện tại đơn, Hiện tại đơn" để mô tả cơ chế tự động luôn đúng của hệ thống (If the main node fails, the backup node takes over automatically).',
      examples: [
        'If a disk fails, alerts trigger immediately.',
        'If the region goes down, traffic routes to Singapore.',
        'When backups finish, a report is emailed to IT.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '110 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to an IT audit call about backups and note how often backups run and how often restore drills are tested.',
        'Listen again and catch "encrypted", "offsite", and "failover".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 backup & recovery sentences accurately.',
      ],
      target: '5 disaster recovery & backup lines',
      sentences: [
        'All backups are encrypted and offsite.',
        'Take a snapshot before system upgrades.',
        'We run recovery drills every quarter.',
        'Automatic failover protects user uptime.',
        'We can restore within thirty minutes.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "encrypted" (/ɪnˈkrɪptɪd/) and "disaster" (/dɪˈzæstər/) cleanly.',
        'Shadow all 5 lines smoothly.',
      ],
      target: '5 confident business-continuity lines',
      connectedSpeechTip: 'In "encrypted and stored", "and" reduces to /ən/: /ɪnˈkrɪptɪd ən stɔːrd/.',
    },
    speaking: {
      questions: [
        'Why is having a backup not enough without testing a restore drill?',
        'How does your team back up critical business data?',
      ],
      tasks: [
        'Present your company’s 4-point backup & disaster recovery policy in 45–60 seconds.',
      ],
    },
    parroto: {
      grammar: 'Zero Conditional for Automated System Behaviors.',
      dictation: 'Transcribe 5 sentences on backups, encryption, and failover.',
      shadowing: 'Shadow a 110-second disaster recovery audit discussion.',
      speaking: 'Explain how your team backs up, encrypts, and tests recovery aloud.',
    },
    outcome: 'You can explain backup policies, encryption, failover, and recovery drills professionally.',
  },
  {
    day: 88,
    phase: 3,
    title: 'Vendor & Third-Party Technical Calls',
    topic: 'Opening support tickets with external software/cloud vendors',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Explain your issue clearly to an external vendor’s support engineer.',
      'Provide account IDs, timestamps, error logs, and ask for an ETA on a fix.',
      'Understand fast vendor troubleshooting questions.',
    ],
    vocabulary: [
      { word: 'vendor', pronunciation: '/ˈvendər/', meaning: 'nhà cung cấp dịch vụ / phần mềm', example: 'Let’s call the cloud vendor support.' },
      { word: 'case number', pronunciation: '/keɪs ˈnʌmbər/', meaning: 'mã hồ sơ hỗ trợ', example: 'Our vendor case number is 4082.' },
      { word: 'timestamp', pronunciation: '/ˈtaɪmstæmp/', meaning: 'dấu thời gian chính xác lúc lỗi', example: 'Here is the exact UTC timestamp.' },
      { word: 'ETA', pronunciation: '/ˌiː tiː ˈeɪ/', meaning: 'thời gian dự kiến hoàn thành/khắc phục', example: 'Do you have an ETA on the fix?' },
      { word: 'escalate', pronunciation: '/ˈeskəleɪt/', meaning: 'đẩy lên cấp hỗ trợ cao hơn', example: 'Please escalate this case to Tier 3.' },
      { word: 'impacted', pronunciation: '/ɪmˈpæktɪd/', meaning: 'bị ảnh hưởng', example: 'All fifty office users are impacted.' },
    ],
    expressions: [
      { sentence: 'I’m calling about vendor case number 4082.', translation: 'Tôi gọi để trao đổi về mã hỗ trợ số 4082.', usage: 'Mở đầu cuộc gọi với hỗ trợ của hãng/đối tác.' },
      { sentence: 'I sent the exact timestamps and error logs in the ticket.', translation: 'Tôi đã gửi mốc thời gian chính xác và log lỗi trong ticket rồi.', usage: 'Cung cấp đủ dữ kiện cho bên thứ ba.' },
      { sentence: 'Fifty users are impacted—can you escalate this case?', translation: '50 người dùng đang bị ảnh hưởng—bạn chuyển khẩn ca này lên cấp cao hơn được không?', usage: 'Thúc đẩy đối tác ưu tiên xử lý.' },
      { sentence: 'Do you have an ETA on when this will be resolved?', translation: 'Bạn có thời gian dự kiến khi nào lỗi này được khắc phục không?', usage: 'Hỏi mốc thời gian giải quyết từ nhà cung cấp.' },
    ],
    grammar: {
      topic: 'Vendor Follow-Up Questions ("Can you give me an ETA on...", "Has this been escalated?")',
      explanation: 'Khi làm việc với đối tác nước ngoài, hỏi thẳng và lịch sự vào 2 điểm: đã chuyển lên kỹ sư cấp cao chưa ("Has this been escalated?") và bao giờ xong ("Do you have an ETA?").',
      examples: [
        'Has this ticket been assigned to an engineer?',
        'Can you share an ETA for the patch?',
        'We tested all steps on our side already.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '115 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to a call with an external cloud support engineer and note what evidence the IT Manager provides and what ETA the vendor promises.',
        'Listen again and catch "case number", "timestamp", and "ETA".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 vendor-support call sentences accurately.',
      ],
      target: '5 external vendor call lines',
      sentences: [
        'I am calling regarding case 4082.',
        'We attached the exact UTC timestamps.',
        'Over fifty staff members are impacted.',
        'Could you escalate this to Tier 2?',
        'Do you have an ETA today?',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "ETA" cleanly as three letters (/ˌiː tiː ˈeɪ/) and speak firmly yet politely.',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 professional vendor escalation lines',
      connectedSpeechTip: '"An ETA on" links smoothly across the vowels as /ən ˌiː tiː ˈeɪ ɑːn/.',
    },
    speaking: {
      questions: [
        'What information should you prepare before calling a third-party vendor?',
        'How do you politely push a vendor for faster escalation and an ETA?',
      ],
      tasks: [
        'Role-play a 60-second call to a foreign software vendor: state your case number, summarize the impact, confirm you sent logs/timestamps, and ask for escalation + ETA.',
      ],
    },
    parroto: {
      grammar: 'Polite Escalation & Present Perfect Questions ("Has this been...").',
      dictation: 'Transcribe 5 sentences for vendor technical calls.',
      shadowing: 'Shadow a 115-second vendor support escalation call.',
      speaking: 'Call a simulated vendor support engineer to escalate a blocking bug and request an ETA.',
    },
    outcome: 'You can run effective technical support calls with foreign vendors and request clear ETAs.',
  },
  {
    day: 89,
    phase: 3,
    title: 'Technical Incident Simulation',
    topic: 'End-to-end 2-minute technical scenario (Alert → Diagnosis → Plain Update)',
    level: 'A2 → A2+',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Handle a complete 2-minute technical incident scenario from alert to stakeholder briefing.',
      'Combine Phase 3 vocabulary (latency, logs, DB/API, hotfix, plain-English recap).',
      'Listen to a 2-minute multi-speaker engineering discussion without subtitles.',
    ],
    vocabulary: [
      { word: 'root cause', pronunciation: '/ruːt kɔːz/', meaning: 'nguyên nhân gốc rễ', example: 'We confirmed the root cause.' },
      { word: 'mitigation', pronunciation: '/ˌmɪtɪˈɡeɪʃn/', meaning: 'biện pháp giảm nhẹ sự cố', example: 'Mitigation worked within five minutes.' },
      { word: 'monitoring', pronunciation: '/ˈmɑːnɪtərɪŋ/', meaning: 'giám sát hệ thống', example: 'Monitoring shows normal latency now.' },
      { word: 'follow-up action', pronunciation: '/ˈfɑːloʊ ʌp ˈækʃn/', meaning: 'hành động khắc phục về sau', example: 'We listed three follow-up actions.' },
      { word: 'stable', pronunciation: '/ˈsteɪbl/', meaning: 'ổn định', example: 'Production is completely stable now.' },
    ],
    expressions: [
      { sentence: 'Latency jumped at two p.m. due to a locked database table.', translation: 'Độ trễ tăng vọt lúc 2 giờ chiều do một bảng dữ liệu bị khóa.', usage: 'Kết nối triệu chứng với nguyên nhân.' },
      { sentence: 'We cleared the lock, and response time returned to normal.', translation: 'Chúng tôi đã gỡ khóa, và thời gian phản hồi đã trở lại bình thường.', usage: 'Báo cáo khắc phục thành công.' },
      { sentence: 'In simple terms, no data was lost and users are back online.', translation: 'Nói đơn giản là không mất dữ liệu nào và người dùng đã truy cập lại bình thường.', usage: 'Chốt báo cáo dễ hiểu cho lãnh đạo.' },
    ],
    grammar: {
      topic: 'Full Incident Narrative Flow (Past Simple Sequence + Present Result)',
      explanation: 'Khi kể lại toàn bộ một sự cố kỹ thuật trong 2 phút, đi theo đúng 4 bước: (1) Triệu chứng (Latency spiked...), (2) Truy vết (We checked logs and ruled out...), (3) Khắc phục (We applied...), (4) Kết quả & phòng ngừa (Service is stable now, and we’ll...).',
      examples: [
        'At 2:10, alerts triggered for high latency.',
        'We checked the API and ruled out third-party issues.',
        'After optimizing the job, traffic returned to normal.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '120 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen to the complete 2-minute engineering post-incident review once without pausing.',
        'Write down the timeline: Symptom → Cause → Fix → Preventive action.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 technical incident narrative sentences cleanly.',
      ],
      target: '5 full incident summary lines',
      sentences: [
        'Alerts fired for high API latency.',
        'We ruled out external vendor issues.',
        'A slow query locked the table.',
        'Killing that job restored normal speed.',
        'We added monitoring to prevent repeats.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the complete 2-minute technical narrative focusing on clear breathing pauses between the 4 steps.',
      ],
      target: '120-second technical incident review',
      connectedSpeechTip: 'Notice how natural rhythm carries you through longer 2-minute passages when you group phrases cleanly.',
    },
    speaking: {
      questions: [
        'Walk through a recent or realistic IT issue using Symptom → Investigation → Fix → Prevention.',
      ],
      tasks: [
        'Complete a 90–120 second unscripted technical incident summary covering both technical cause and plain-English reassurance.',
      ],
    },
    parroto: {
      grammar: 'Narrative Sequencing for Incident Reports.',
      dictation: 'Transcribe 5 sentences summarizing a complete technical incident.',
      shadowing: 'Shadow a 2-minute engineering post-incident review.',
      speaking: 'Deliver a full 2-minute technical incident briefing aloud.',
    },
    outcome: 'You can follow and deliver complete 2-minute technical incident explanations with clarity.',
  },
  {
    day: 90,
    phase: 3,
    title: 'Monthly Assessment: Phase 3 Complete',
    topic: 'Phase 3 Comprehensive Evaluation (Days 61–90)',
    level: 'A2+ Technical Fluency Achieved',
    duration: 60,
    lessonType: 'monthly_assessment',
    objectives: [
      'Assess listening comprehension across 2-minute normal-speed IT and technical dialogues.',
      'Verify dictation accuracy on technical terms (infrastructure, query, firewall, SLA, latency, hotfix).',
      'Confirm readiness for Phase 4: IT Project Management (Days 91–120).',
    ],
    vocabulary: [
      { word: 'infrastructure', pronunciation: '/ˈɪnfrəstrʌktʃər/', meaning: 'hạ tầng CNTT', example: 'Our cloud infrastructure scaled cleanly.' },
      { word: 'reproduce', pronunciation: '/ˌriːprəˈduːs/', meaning: 'tái hiện lỗi', example: 'QA reproduced the bug.' },
      { word: 'latency', pronunciation: '/ˈleɪtnsi/', meaning: 'độ trễ', example: 'Latency dropped to 200ms.' },
      { word: 'failover', pronunciation: '/ˈfeɪloʊvər/', meaning: 'chuyển dự phòng', example: 'Automatic failover worked well.' },
      { word: 'ETA', pronunciation: '/ˌiː tiː ˈeɪ/', meaning: 'thời gian dự kiến xong', example: 'The vendor gave a two-hour ETA.' },
    ],
    expressions: [
      { sentence: 'Our core apps are cloud-based, with encrypted nightly backups.', translation: 'Các ứng dụng lõi chạy trên cloud, có sao lưu mã hóa hàng đêm.', usage: 'Mô tả kiến trúc & an toàn.' },
      { sentence: 'We ruled out the network and traced the 500 error to a locked table.', translation: 'Đã loại trừ lỗi mạng và truy ra lỗi 500 do bảng bị khóa.', usage: 'Giải thích truy vết kỹ thuật.' },
      { sentence: 'In simple terms, service is restored and we’re adding alerts to prevent repeats.', translation: 'Nói đơn giản là dịch vụ đã ổn định và chúng tôi đang thêm cảnh báo để tránh lặp lại.', usage: 'Tổng kết cho lãnh đạo.' },
    ],
    grammar: {
      topic: 'Phase 3 Complete Grammar Review',
      explanation: 'Kiểm tra ngữ pháp kỹ thuật Giai đoạn 3: Bị động Hiện tại & Tương lai ("is hosted", "will be unavailable"), Modals ("might be", "must be reviewed"), "Before/After + V-ing", V-ing làm chủ ngữ, và giới từ số liệu ("from X to Y", "by Z%").',
      examples: [
        'Backups must be verified before migrating.',
        'Caching reduced latency by 50%.',
        'The outage was caused by an expired token.',
      ],
    },
    listening: {
      duration: '15 minutes (Phase 3 Listening Exam)',
      audioLength: '120 seconds',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen twice without subtitles to a 2-minute engineering & vendor sync.',
        'Extract: (1) Infrastructure setup, (2) Bug/Error details, (3) Troubleshooting result, (4) Production & UAT next steps.',
      ],
    },
    dictation: {
      instructions: [
        'Complete the Monthly Technical Dictation Exam: 6 technical sentences at normal speed.',
        'Target ≥ 90% accuracy.',
      ],
      target: 'Monthly Assessment: 6 Phase 3 technical lines',
      sentences: [
        'Most services are hosted on AWS.',
        'The firewall might be blocking endpoints.',
        'Adding an index reduced latency significantly.',
        'We need QA and UAT sign-off.',
        'Production access is strictly restricted today.',
        'Please escalate this vendor case immediately.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow a 2-minute technical briefing without reading the transcript.',
      ],
      target: 'Full 120-second technical operations passage',
      connectedSpeechTip: 'Celebrate how smoothly you now hear and produce technical acronyms, "-ed" passives, and connected phrasal verbs!',
    },
    speaking: {
      questions: [
        'Describe your company’s IT infrastructure, backups, and security policies.',
        'Explain a technical bug or server slowdown and how your team troubleshot it.',
        'Translate that technical issue into a 30-second plain-English update for non-IT leadership.',
      ],
      tasks: [
        'Monthly Speaking Exam (2 minutes): Deliver a continuous 2-minute technical briefing answering all 3 prompts naturally.',
      ],
    },
    parroto: {
      grammar: 'Phase 3 Comprehensive Grammar Review (IT & Technical English).',
      dictation: 'Complete 1 full technical workplace dictation assessment.',
      shadowing: 'Shadow 1 full 2-minute engineering discussion.',
      speaking: 'Complete a 2-minute spoken IT technical & incident summary.',
    },
    assessment: {
      type: 'monthly',
      listeningTest: 'Understand 85%+ of 90–120 second normal-speed technical IT conversations.',
      dictationTest: 'Achieve ≥ 90% spelling & grammar accuracy on technical vocabulary.',
      shadowingCheck: 'Pronounce technical terms, numbers, percentages, and acronyms crisply.',
      speakingTest: 'Deliver a 2-minute structured technical explanation for both engineers and executives.',
      vocabularyGrammarReview: 'Retain 150+ IT terms covering cloud, DB, network, QA, UAT, security, and incidents.',
      selfEvaluation: [
        'I can explain technical systems, bugs, and outages in clear English.',
        'I can bridge the gap between developers and non-technical managers.',
        'I am ready to tackle Phase 4: IT Project Management (Days 91–120).',
      ],
      nextPhaseRecommendation:
        'Move into Phase 4 (Days 91–120: IT Project Management). Dialogues expand to 2–3 minutes covering project scope, milestones, task assignment, risks, resource allocation, UAT coordination, and executive project reporting.',
    },
    outcome: 'Congratulations on completing Phase 3! You can now communicate effectively across IT infrastructure, engineering, support, and security.',
  },
];
