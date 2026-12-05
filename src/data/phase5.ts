import type { Lesson } from '../types/curriculum';

export const PHASE_5_LESSONS: Lesson[] = [
  {
    day: 121,
    phase: 5,
    title: 'Describing a Complex Technical Problem',
    topic: 'Framing symptoms, frequency, scope & context clearly',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Describe multi-part technical issues clearly without rambling.',
      'Separate observable symptoms, affected user groups, and timing.',
      'Follow 2.5–3 minute problem descriptions at natural American speed.',
    ],
    vocabulary: [
      { word: 'intermittent', pronunciation: '/ˌɪntərˈmɪtənt/', meaning: 'chập chờn, lúc bị lúc không', example: 'Users see intermittent login failures.' },
      { word: 'symptom', pronunciation: '/ˈsɪmptəm/', meaning: 'triệu chứng biểu hiện', example: 'Slowness is just a symptom.' },
      { word: 'pattern', pronunciation: '/ˈpætərn/', meaning: 'quy luật lặp lại', example: 'We noticed a pattern around noon.' },
      { word: 'trigger', pronunciation: '/ˈtrɪɡər/', meaning: 'tác nhân kích hoạt lỗi', example: 'Bulk exports trigger the slowdown.' },
      { word: 'widespread', pronunciation: '/ˈwaɪdspred/', meaning: 'lan rộng trên nhiều người', example: 'Is the issue widespread or isolated?' },
      { word: 'replicate', pronunciation: '/ˈreplɪkeɪt/', meaning: 'tái hiện lại đúng điều kiện', example: 'It is hard to replicate locally.' },
    ],
    expressions: [
      { sentence: 'We’re seeing an intermittent issue that spikes around noon.', translation: 'Chúng tôi đang gặp một lỗi chập chờn hay tăng vọt vào khoảng trưa.', usage: 'Mô tả quy luật thời gian của lỗi.' },
      { sentence: 'It appears isolated to mobile users on slow networks.', translation: 'Lỗi có vẻ chỉ xảy ra cục bộ với người dùng di động mạng yếu.', usage: 'Khoanh vùng phạm vi người bị ảnh hưởng.' },
      { sentence: 'Bulk CSV exports seem to trigger the memory spike.', translation: 'Việc xuất file CSV hàng loạt dường như kích hoạt lỗi tràn RAM.', usage: 'Nêu tác nhân gây sự cố.' },
      { sentence: 'Let’s separate the visible symptom from the underlying cause.', translation: 'Hãy tách biệt triệu chứng bề ngoài khỏi nguyên nhân sâu xa.', usage: 'Định hướng phân tích kỹ thuật.' },
    ],
    grammar: {
      topic: 'Hedging & Observation ("seems to + V", "appears to + V", "tends to + V")',
      explanation: 'Khi chưa kết luận 100% nguyên nhân trong lúc điều tra, dùng "seems to", "appears to", hoặc "tends to" (hay xảy ra khi...) để phát biểu chính xác và khách quan.',
      examples: [
        'The bug tends to appear during peak traffic.',
        'Caching seems to hide the error temporarily.',
        'The issue appears to be isolated to Chrome.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '2.5 minutes',
      speed: 'Normal conversational American English',
      instructions: [
        'Listen once to an engineering lead describing an intermittent checkout issue and note: frequency, affected users, and suspected trigger.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 problem-framing sentences accurately.',
      ],
      target: '5 complex problem description lines',
      sentences: [
        'We noticed an intermittent timeout pattern.',
        'The error tends to spike daily.',
        'It appears isolated to remote offices.',
        'Large uploads seem to trigger crashes.',
        'Separate visible symptoms from root causes.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "intermittent" (/ˌɪntərˈmɪtənt/) and "widespread" smoothly.',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 precise diagnostic framing lines',
      connectedSpeechTip: '"Tends to" softens the /d/ before /t/ in normal American speech: /tenz tə/.',
    },
    speaking: {
      questions: [
        'Why is an intermittent bug harder to fix than a constant crash?',
      ],
      tasks: [
        'Describe a tricky technical problem aloud in 60 seconds covering symptom, pattern, affected users, and suspected trigger.',
      ],
    },
    parroto: {
      grammar: 'Hedging Verbs ("seems to / tends to / appears to").',
      dictation: 'Transcribe 5 sentences describing intermittent technical problems.',
      shadowing: 'Shadow a 2.5-minute bug investigation call.',
      speaking: 'Frame a complex intermittent issue clearly in 60 seconds.',
    },
    outcome: 'You can describe complex, intermittent technical problems with precision and objectivity.',
  },
  {
    day: 122,
    phase: 5,
    title: 'Explaining Root Causes Clearly',
    topic: 'Tracing chains of cause and effect (5 Whys) in natural speech',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Walk through a multi-step cause-and-effect chain explaining why a failure happened.',
      'Use connectors ("as a result", "which led to", "because of this") fluently.',
      'Understand root-cause analyses (RCA) in 3-minute discussions.',
    ],
    vocabulary: [
      { word: 'root cause', pronunciation: '/ruːt kɔːz/', meaning: 'nguyên nhân gốc rễ', example: 'We traced the true root cause.' },
      { word: 'lead to', pronunciation: '/liːd tuː/', meaning: 'dẫn đến (hệ quả)', example: 'Missing alerts led to longer downtime.' },
      { word: 'as a result', pronunciation: '/æz ə rɪˈzʌlt/', meaning: 'kết quả là', example: 'As a result, queues backed up.' },
      { word: 'underlying', pronunciation: '/ˌʌndərˈlaɪɪŋ/', meaning: 'tiềm ẩn bên dưới', example: 'Fix the underlying config issue.' },
      { word: 'chain reaction', pronunciation: '/tʃeɪn riˈækʃn/', meaning: 'phản ứng dây chuyền', example: 'One timeout caused a chain reaction.' },
      { word: 'oversight', pronunciation: '/ˈoʊvərsaɪt/', meaning: 'sự sơ suất, bỏ sót', example: 'It happened due to a config oversight.' },
    ],
    expressions: [
      { sentence: 'The root cause was an expired token in the billing service.', translation: 'Nguyên nhân gốc rễ là một mã xác thực hết hạn trong dịch vụ thanh toán.', usage: 'Chốt nguyên nhân cốt lõi trong họp RCA.' },
      { sentence: 'Retries piled up, which led to a database overload.', translation: 'Các lượt thử lại dồn đọng, dẫn đến quá tải cơ sở dữ liệu.', usage: 'Nối nguyên nhân A sang hậu quả B bằng "which led to".' },
      { sentence: 'As a result, checkout slowed down for twenty minutes.', translation: 'Kết quả là trang thanh toán bị chậm trong suốt 20 phút.', usage: 'Chốt hệ quả cuối cùng lên người dùng.' },
      { sentence: 'To prevent recurrence, we automated token rotation alerts.', translation: 'Để tránh tái diễn, chúng tôi đã tự động hóa cảnh báo gia hạn token.', usage: 'Nêu biện pháp ngăn lặp lại tận gốc.' },
    ],
    grammar: {
      topic: 'Cause-Effect Chains ("which led to + N", "resulting in + V-ing")',
      explanation: 'Để nối chuỗi nguyên nhân – hậu quả mạch lạc ở trình độ B1, dùng ", which led to [danh từ]" hoặc ", resulting in [V-ing]" ngay sau mệnh đề trước.',
      examples: [
        'Memory leaked slowly, which led to a full crash.',
        'A firewall rule changed, resulting in blocked webhooks.',
        'Because alerts were muted, nobody noticed for ten minutes.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a 3-minute Root Cause Analysis (RCA) call and trace the 3-step chain: Trigger → Chain Reaction → User Impact.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 root-cause chain sentences accurately.',
      ],
      target: '5 cause-and-effect RCA lines',
      sentences: [
        'An expired key triggered the outage.',
        'Retries piled up, leading to slowdowns.',
        'As a result, checkout stopped working.',
        'Fix the underlying configuration oversight today.',
        'Add alerts to prevent future recurrence.',
      ],
    },
    shadowing: {
      instructions: [
        'Pause slightly before ", which led to" and "As a result," to make cause-and-effect easy to follow.',
        'Shadow all 5 lines smoothly.',
      ],
      target: '5 structured RCA explanation lines',
      connectedSpeechTip: '"As a result" flows as one unit: /æz ə rɪˈzʌlt/.',
    },
    speaking: {
      questions: [
        'How do you explain a chain reaction without blaming an individual developer?',
      ],
      tasks: [
        'Explain a 3-step root cause aloud in 60 seconds using "The root cause was...", "which led to...", "As a result...", and "To prevent recurrence...".',
      ],
    },
    parroto: {
      grammar: 'Cause & Effect Linking ("which led to" / "resulting in").',
      dictation: 'Transcribe 5 RCA cause-and-effect sentences.',
      shadowing: 'Shadow a 3-minute post-mortem root-cause explanation.',
      speaking: 'Deliver a 60-second blameless Root Cause Analysis aloud.',
    },
    outcome: 'You can explain multi-step root causes and chain reactions clearly without blaming individuals.',
  },
  {
    day: 123,
    phase: 5,
    title: 'Discussing Possible Solutions',
    topic: 'Brainstorming short-term fixes vs long-term architectural solutions',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Facilitate technical solution brainstorming with engineers.',
      'Separate quick tactical patches from durable long-term fixes.',
      'Use "One option is to...", "Another approach would be...", and "long-term".',
    ],
    vocabulary: [
      { word: 'approach', pronunciation: '/əˈproʊtʃ/', meaning: 'hướng tiếp cận giải quyết', example: 'Let’s explore two technical approaches.' },
      { word: 'short-term', pronunciation: '/ˌʃɔːrt ˈtɜːrm/', meaning: 'ngắn hạn, giải pháp trước mắt', example: 'Restarting is a short-term fix.' },
      { word: 'long-term', pronunciation: '/ˌlɔːŋ ˈtɜːrm/', meaning: 'dài hạn, triệt để', example: 'We need a long-term redesign.' },
      { word: 'feasible', pronunciation: '/ˈfiːzəbl/', meaning: 'khả thi về kỹ thuật/nguồn lực', example: 'Is that solution feasible this week?' },
      { word: 'band-aid fix', pronunciation: '/ˈbændeɪd fɪks/', meaning: 'cách vá tạm bợ', example: 'Avoid a risky band-aid fix.' },
      { word: 'scalable', pronunciation: '/ˈskeɪləbl/', meaning: 'có khả năng mở rộng quy mô', example: 'Pick a more scalable architecture.' },
    ],
    expressions: [
      { sentence: 'One quick option is adding cache, while long-term we rewrite queries.', translation: 'Một phương án nhanh là thêm cache, còn về dài hạn ta viết lại truy vấn.', usage: 'Tách rõ ngắn hạn và dài hạn khi bàn giải pháp.' },
      { sentence: 'Another approach would be moving exports to a background job.', translation: 'Một hướng tiếp cận khác là đẩy tác vụ xuất file sang chạy ngầm.', usage: 'Đưa thêm lựa chọn kỹ thuật thứ hai.' },
      { sentence: 'Is that approach feasible given our sprint timeline?', translation: 'Hướng đó có khả thi với khung thời gian sprint hiện tại không?', usage: 'Kiểm tra tính thực tế của giải pháp.' },
      { sentence: 'Let’s not rely on a band-aid fix that breaks next month.', translation: 'Đừng phụ thuộc vào cách vá tạm để tháng sau lại hỏng nữa.', usage: 'Nhắc nhóm chú trọng chất lượng bền vững.' },
    ],
    grammar: {
      topic: 'Presenting Parallel Approaches ("One approach is + V-ing...; another is + V-ing...")',
      explanation: 'Dùng "One option is to + V...; another approach would be to + V..." giúp bài trình bày giải pháp nghe chuyên nghiệp, có cấu trúc rõ ràng.',
      examples: [
        'One option is scaling the database vertically.',
        'Another approach would be splitting read and write traffic.',
        'The most scalable solution is adding a message queue.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to an architecture brainstorming session and note the 3 candidate solutions and which one is short-term vs long-term.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 solution-brainstorming sentences accurately.',
      ],
      target: '5 solution brainstorming lines',
      sentences: [
        'One option is adding Redis caching.',
        'Another approach uses background worker queues.',
        'Is that feasible within this sprint?',
        'Avoid shipping a fragile band-aid fix.',
        'Choose a cleaner, more scalable design.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "feasible" (/ˈfiːzəbl/) and "scalable" (/ˈskeɪləbl/) cleanly.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 clear solution-proposal statements',
      connectedSpeechTip: 'In "Another approach would be", soften the /d/ in "would" before "be".',
    },
    speaking: {
      questions: [
        'When is a short-term fix acceptable, and when should you insist on a long-term fix?',
      ],
      tasks: [
        'Propose 2 solutions (1 short-term, 1 long-term) for a system that crashes whenever 50 staff export reports at 9 a.m.',
      ],
    },
    parroto: {
      grammar: 'Parallel Solution Framing ("One option is..." / "Another approach...").',
      dictation: 'Transcribe 5 sentences brainstorming short- and long-term fixes.',
      shadowing: 'Shadow a 3-minute engineering solution brainstorm.',
      speaking: 'Present 1 short-term mitigation and 1 long-term scalable fix aloud.',
    },
    outcome: 'You can lead technical solution brainstorming and balance quick wins with scalable designs.',
  },
  {
    day: 124,
    phase: 5,
    title: 'Comparing Technical Alternatives',
    topic: 'Weighing Build vs Buy, speed vs cost, and pros vs cons',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Compare two or three technical alternatives across cost, speed, maintenance, and risk.',
      'Use "compared to", "whereas", "on the flip side", and "in the long run".',
      'Catch subtle trade-offs in 3–4 minute decision meetings.',
    ],
    vocabulary: [
      { word: 'build vs. buy', pronunciation: '/bɪld ˈvɜːrsəs baɪ/', meaning: 'tự code hay mua phần mềm có sẵn', example: 'Let’s analyze build versus buy.' },
      { word: 'in the long run', pronunciation: '/ɪn ðə lɔːŋ rʌn/', meaning: 'về lâu dài', example: 'SaaS may cost more in the long run.' },
      { word: 'upfront cost', pronunciation: '/ˌʌpˈfrʌnt kɔːst/', meaning: 'chi phí ban đầu', example: 'Option A has lower upfront cost.' },
      { word: 'maintenance', pronunciation: '/ˈmeɪntənəns/', meaning: 'công sức bảo trì', example: 'Custom tools require ongoing maintenance.' },
      { word: 'whereas', pronunciation: '/ˌwerˈæz/', meaning: 'trong khi đó (đối chiếu)', example: 'Tool A is fast, whereas B is flexible.' },
      { word: 'downside', pronunciation: '/ˈdaʊnsaɪd/', meaning: 'mặt hạn chế, nhược điểm', example: 'The main downside is vendor lock-in.' },
    ],
    expressions: [
      { sentence: 'Option A has low upfront cost, whereas Option B scales better.', translation: 'Phương án A có chi phí đầu thấp, trong khi Phương án B mở rộng tốt hơn.', usage: 'So sánh đối chiếu 2 tiêu chí rõ ràng.' },
      { sentence: 'The main downside of building in-house is ongoing maintenance.', translation: 'Nhược điểm chính của việc tự code là tốn công bảo trì lâu dài.', usage: 'Chỉ ra mặt trái của việc tự xây.' },
      { sentence: 'Compared to custom code, SaaS lets us launch in two weeks.', translation: 'So với tự code, dùng SaaS giúp chúng ta chạy được trong 2 tuần.', usage: 'So sánh tốc độ ra mắt.' },
      { sentence: 'In the long run, standardized tools save engineering hours.', translation: 'Về lâu dài, công cụ chuẩn hóa giúp tiết kiệm nhiều giờ kỹ sư.', usage: 'Nhìn tổng thể dài hạn.' },
    ],
    grammar: {
      topic: 'Comparative Connectors ("Compared to X, Y...", "X..., whereas Y...")',
      explanation: 'Dùng "Compared to [Phương án A], [Phương án B] + động từ..." ở đầu câu để lập tức đặt 2 giải pháp lên bàn cân một cách sắc bén.',
      examples: [
        'Compared to Option A, Option B cuts maintenance in half.',
        'Buying SaaS takes two days, whereas building takes two months.',
        'The upside is speed; the downside is monthly fees.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a 3.5-minute Build-vs-Buy comparison discussion and fill a mental matrix: Speed, Cost, Maintenance, Downside.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 comparative trade-off sentences accurately.',
      ],
      target: '5 solution-comparison lines',
      sentences: [
        'Compare build versus buy costs carefully.',
        'Option A lowers upfront expenses significantly.',
        'The downside is heavy ongoing maintenance.',
        'Compared to custom builds, SaaS launches faster.',
        'In the long run, stability matters.',
      ],
    },
    shadowing: {
      instructions: [
        'Stress the contrasting adjectives/nouns ("UPfront" vs "LONG run", "FASTer" vs "MAINtenance").',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 balanced comparative analysis lines',
      connectedSpeechTip: '"Versus" is pronounced /ˈvɜːrsəs/ and "whereas" stresses the second syllable: wher-EAS.',
    },
    speaking: {
      questions: [
        'When should an IT department buy a SaaS tool vs build an internal tool?',
      ],
      tasks: [
        'Compare "Buy SaaS CRM" vs "Build Custom CRM" in 60 seconds using "compared to", "whereas", "upfront cost", "downside", and "in the long run".',
      ],
    },
    parroto: {
      grammar: 'Contrast & Comparison Connectors (Compared to / Whereas).',
      dictation: 'Transcribe 5 sentences comparing technical options.',
      shadowing: 'Shadow a 3.5-minute Build vs. Buy comparison discussion.',
      speaking: 'Compare two software options aloud across cost, speed, and maintenance.',
    },
    outcome: 'You can weigh technical alternatives objectively across upfront cost, speed, and long-term maintenance.',
  },
  {
    day: 125,
    phase: 5,
    title: 'Making Data-Backed Recommendations',
    topic: 'Synthesizing pros/cons into a confident final recommendation',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Move from comparing options to making a clear, evidence-based recommendation.',
      'Back up recommendations with concrete data, benchmarks, or test findings.',
      'Anticipate and answer one counter-argument politely.',
    ],
    vocabulary: [
      { word: 'based on', pronunciation: '/beɪst ɑːn/', meaning: 'dựa trên (dữ liệu/bằng chứng)', example: 'Based on our test data, pick A.' },
      { word: 'benchmark', pronunciation: '/ˈbentʃmɑːrk/', meaning: 'kiểm thử đo chuẩn hiệu năng', example: 'Benchmarks show 2x faster queries.' },
      { word: 'outweigh', pronunciation: '/ˌaʊtˈweɪ/', meaning: 'vượt trội hơn, nặng ký hơn', example: 'Benefits outweigh the setup cost.' },
      { word: 'evidence', pronunciation: '/ˈevɪdəns/', meaning: 'bằng chứng, số liệu chứng minh', example: 'Ticket evidence supports this change.' },
      { word: 'strongly recommend', pronunciation: '/ˈstrɔːŋli ˌrekəˈmend/', meaning: 'khuyến nghị mạnh mẽ', example: 'I strongly recommend Option B.' },
      { word: 'next quarter', pronunciation: '/nekst ˈkwɔːrtər/', meaning: 'quý tiếp theo', example: 'Review ROI again next quarter.' },
    ],
    expressions: [
      { sentence: 'Based on our benchmarks, I strongly recommend moving to Postgres.', translation: 'Dựa trên kết quả đo chuẩn, tôi khuyến nghị mạnh mẽ việc chuyển sang Postgres.', usage: 'Đưa khuyến nghị gắn liền bằng chứng.' },
      { sentence: 'The long-term savings clearly outweigh the migration effort.', translation: 'Khoản tiết kiệm dài hạn rõ ràng vượt trội so với công sức chuyển đổi.', usage: 'Thuyết phục lãnh đạo đầu tư.' },
      { sentence: 'Even considering the setup fee, payback takes just four months.', translation: 'Ngay cả khi tính phí cài đặt, thời gian hoàn vốn chỉ mất 4 tháng.', usage: 'Trả lời trước băn khoăn về chi phí.' },
      { sentence: 'With your approval, we can start a small pilot next week.', translation: 'Nếu anh/chị duyệt, chúng tôi có thể chạy thử nghiệm nhỏ vào tuần tới.', usage: 'Đề xuất bước bắt đầu ít rủi ro (pilot).' },
    ],
    grammar: {
      topic: 'Persuasive Framing ("Based on [data], ...", "Even considering [risk], ...")',
      explanation: 'Khi thuyết phục sếp chọn phương án, mở bằng bằng chứng ("Based on last quarter’s numbers,"), dùng "outweigh" (lợi ích vượt trội chi phí), và đề xuất bước thử nhỏ ("start a pilot").',
      examples: [
        'Based on user feedback, Option A solves our biggest pain point.',
        'Reliability gains outweigh the small price difference.',
        'Running a two-week pilot reduces risk before full rollout.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a recommendation pitch and note the benchmark numbers, how the speaker handles the cost objection, and the proposed pilot.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 persuasive recommendation sentences accurately.',
      ],
      target: '5 data-backed recommendation lines',
      sentences: [
        'Based on benchmarks, Option B wins.',
        'Long-term savings outweigh initial migration effort.',
        'Evidence from support tickets confirms this.',
        'I strongly recommend running a pilot.',
        'We can evaluate results next month.',
      ],
    },
    shadowing: {
      instructions: [
        'Speak with assured, measured executive conviction—data speaks for itself.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 persuasive recommendation statements',
      connectedSpeechTip: '"Based on" links cleanly as /beɪst ɑːn/, and "outweigh" stresses the second syllable: out-WEIGH.',
    },
    speaking: {
      questions: [
        'Why is proposing a small pilot helpful when leadership hesitates on a big tool change?',
      ],
      tasks: [
        'Deliver a 60-second recommendation pitch backing one technical choice with 2 data points, 1 "outweigh" comparison, and a low-risk pilot plan.',
      ],
    },
    parroto: {
      grammar: 'Persuasive Connectors ("Based on" / "Even considering").',
      dictation: 'Transcribe 5 sentences making evidence-based recommendations.',
      shadowing: 'Shadow a 3-minute executive recommendation pitch.',
      speaking: 'Recommend a tool or infrastructure change backed by benchmarks and a pilot plan.',
    },
    outcome: 'You can synthesize technical comparisons into persuasive, data-backed recommendations.',
  },
  {
    day: 126,
    phase: 5,
    title: 'Weekly Review and Speaking Test',
    topic: 'Week 18 Consolidation: Problem Framing, Root Cause, Options & Recommendations',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Consolidate Days 121–125: intermittent problems, root-cause chains, comparing alternatives, and recommendations.',
      'Pass a 3.5-minute analytical problem-solving listening test.',
      'Deliver a complete 2-minute Problem → Root Cause → Options → Recommendation pitch.',
    ],
    vocabulary: [
      { word: 'intermittent', pronunciation: '/ˌɪntərˈmɪtənt/', meaning: 'chập chờn lúc có lúc không', example: 'It is an intermittent bug.' },
      { word: 'as a result', pronunciation: '/æz ə rɪˈzʌlt/', meaning: 'kết quả là', example: 'As a result, queues stalled.' },
      { word: 'feasible', pronunciation: '/ˈfiːzəbl/', meaning: 'khả thi', example: 'That fix is feasible quickly.' },
      { word: 'whereas', pronunciation: '/ˌwerˈæz/', meaning: 'trong khi đó', example: 'A is fast, whereas B scales.' },
      { word: 'outweigh', pronunciation: '/ˌaʊtˈweɪ/', meaning: 'vượt trội hơn', example: 'Benefits outweigh setup cost.' },
    ],
    expressions: [
      { sentence: 'The issue appears intermittent, triggered by noon bulk exports.', translation: 'Sự cố có vẻ chập chờn, bị kích hoạt bởi tác vụ xuất hàng loạt buổi trưa.', usage: 'Mô tả triệu chứng.' },
      { sentence: 'Queries locked the table, which led to widespread timeouts.', translation: 'Các truy vấn khóa bảng, dẫn đến lỗi quá thời gian chờ trên diện rộng.', usage: 'Giải thích gốc rễ.' },
      { sentence: 'Based on benchmarks, I recommend Option B and a one-week pilot.', translation: 'Dựa trên đo chuẩn, tôi đề xuất Phương án B và chạy thử 1 tuần.', usage: 'Khuyến nghị có dữ liệu.' },
    ],
    grammar: {
      topic: 'Week 18 Grammar Check: Hedging, Cause-Effect Chains & Comparisons',
      explanation: 'Ôn lại mạch tư duy phân tích B1: quan sát ("seems to"), chuỗi nhân quả ("which led to"), đối chiếu ("compared to / whereas"), và khuyến nghị ("Based on... outweigh").',
      examples: [
        'Traffic tends to peak around 11 a.m.',
        'The timeout triggered retries, resulting in high CPU.',
        'Compared to Option A, Option B reduces maintenance.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 18 Listening Test)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen twice without transcript to a 3.5-minute architecture review.',
        'Capture: (1) Problem symptom, (2) Root cause chain, (3) Two compared options, (4) Recommended pilot.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 Week 18 analytical sentences cleanly.',
      ],
      target: 'Week 18 accuracy test (5 sentences)',
      sentences: [
        'Bulk jobs seem to trigger spikes.',
        'Memory leaked, leading to slowdowns.',
        'We need a scalable long-term fix.',
        'Compared to buying, building takes longer.',
        'Benefits outweigh the short setup effort.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 3.5-minute analytical discussion at normal conversational pace.',
      ],
      target: '3.5-minute problem-to-recommendation discussion',
      connectedSpeechTip: 'Use natural pauses around "whereas", "which led to", and "based on" to sound clear and authoritative.',
    },
    speaking: {
      questions: [
        'Walk through a problem from symptom to root cause to final recommendation.',
      ],
      tasks: [
        'Week 18 Speaking Test: Deliver a 2-minute analytical pitch covering Symptom → Root Cause → 2 Compared Options → Data-Backed Recommendation.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Hedging, Cause Chains & Comparisons.',
      dictation: 'Complete 1 Week 18 analytical dictation check.',
      shadowing: 'Shadow 1 full 3.5-minute technical decision call.',
      speaking: 'Record a 2-minute problem-solving and recommendation presentation.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Follow a 3.5-minute technical debate from root cause to final decision.',
      dictationTest: 'Score ≥ 90% on 5 Week 18 analytical sentences.',
      shadowingCheck: 'Articulate multi-clause cause/comparison sentences smoothly.',
      speakingTest: 'Deliver a 2-minute structured Problem → Root Cause → Options → Recommendation pitch.',
      vocabularyGrammarReview: 'Use "intermittent", "which led to", "whereas", and "outweigh" naturally.',
      selfEvaluation: [
        'I can analyze technical problems logically and pitch data-backed recommendations in English.',
      ],
    },
    outcome: 'You have completed Week 18 and can structure complex technical analyses clearly.',
  },
  {
    day: 127,
    phase: 5,
    title: 'Explaining Business Impact Clearly',
    topic: 'Connecting IT issues to revenue, productivity & customer trust',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Quantify how an IT problem or delay affects staff productivity, sales, or customers.',
      'Frame IT investments in terms of business continuity and risk reduction.',
      'Understand executive business-impact discussions.',
    ],
    vocabulary: [
      { word: 'business impact', pronunciation: '/ˈbɪznəs ˈɪmpækt/', meaning: 'tác động tới hoạt động kinh doanh', example: 'Assess business impact immediately.' },
      { word: 'productivity', pronunciation: '/ˌprɑːdʌkˈtɪvəti/', meaning: 'năng suất làm việc', example: 'Slow Wi-Fi hurts team productivity.' },
      { word: 'revenue', pronunciation: '/ˈrevənuː/', meaning: 'doanh thu', example: 'Checkout errors directly hurt revenue.' },
      { word: 'customer trust', pronunciation: '/ˈkʌstəmər trʌst/', meaning: 'niềm tin của khách hàng', example: 'Repeated outages damage customer trust.' },
      { word: 'operational risk', pronunciation: '/ˌɑːpəˈreɪʃənl rɪsk/', meaning: 'rủi ro vận hành', example: 'Manual sheets create operational risk.' },
      { word: 'cost of delay', pronunciation: '/kɔːst əv dɪˈleɪ/', meaning: 'chi phí cơ hội nếu chậm trễ', example: 'Consider the cost of delay.' },
    ],
    expressions: [
      { sentence: 'Every hour of checkout downtime costs us customer orders.', translation: 'Mỗi giờ gián đoạn trang thanh toán làm chúng ta mất đơn hàng của khách.', usage: 'Nhấn mạnh mức độ cấp thiết với ban giám đốc.' },
      { sentence: 'Even a brief slowdown reduces productivity across sixty staff.', translation: 'Chỉ chậm một chút thôi cũng làm giảm năng suất của 60 nhân sự.', usage: 'Quy đổi lỗi nội bộ sang giờ công bị mất.' },
      { sentence: 'Leaving legacy servers unpatched creates severe operational risk.', translation: 'Để máy chủ cũ không vá lỗi tạo ra rủi ro vận hành nghiêm trọng.', usage: 'Thuyết phục duyệt ngân sách nâng cấp hạ tầng.' },
      { sentence: 'Fixing this protects both revenue and long-term customer trust.', translation: 'Sửa việc này giúp bảo vệ cả doanh thu lẫn niềm tin lâu dài của khách hàng.', usage: 'Chốt giá trị kinh doanh.' },
    ],
    grammar: {
      topic: 'Impact Verbs ("costs us...", "prevents X from + V-ing", "exposes us to...")',
      explanation: 'Dùng các động từ tác động kinh doanh mạnh mà rõ ràng: "prevents Sales from closing deals" (ngăn Sales chốt đơn), "exposes the firm to security risk" (khiến công ty đối mặt rủi ro).',
      examples: [
        'Slow reporting prevents managers from acting quickly.',
        'Weak passwords expose the company to data leaks.',
        'Automating billing saves 40 hours per month.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to an IT Manager justifying an infrastructure upgrade to Finance and note the 3 business impacts cited.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 business-impact framing lines accurately.',
      ],
      target: '5 business-impact explanation lines',
      sentences: [
        'Downtime directly hurts daily revenue.',
        'Slow tools reduce staff productivity.',
        'Unpatched systems create operational risk.',
        'Bugs prevent users from finishing orders.',
        'Reliability protects long-term customer trust.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "productivity" (/ˌprɑːdʌkˈtɪvəti/) and "revenue" (/ˈrevənuː/) clearly.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 business-aligned IT statements',
      connectedSpeechTip: 'In "prevents users from", keep "from" light (/frəm/) and stress the action verb after it.',
    },
    speaking: {
      questions: [
        'Why does explaining business impact help IT get faster approvals from Finance?',
      ],
      tasks: [
        'Explain the business impact of (1) a slow internal ERP and (2) an unstable checkout page in 60 seconds using productivity, revenue, and trust.',
      ],
    },
    parroto: {
      grammar: 'Impact Verbs ("prevent from" / "expose to" / "cost").',
      dictation: 'Transcribe 5 sentences linking IT issues to business impact.',
      shadowing: 'Shadow a 3-minute IT-to-Finance upgrade justification.',
      speaking: 'Justify an urgent IT fix in 60 seconds purely in terms of business impact.',
    },
    outcome: 'You can connect technical issues and IT investments directly to revenue, productivity, and trust.',
  },
  {
    day: 128,
    phase: 5,
    title: 'Handling Urgent Production Incidents',
    topic: 'Leading crisis communication, stakeholder updates & calm triage',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Run rapid 15-minute crisis check-ins during severe production incidents.',
      'Separate investigation roles cleanly so engineers are not interrupted.',
      'Deliver crisp external/leadership status updates under pressure.',
    ],
    vocabulary: [
      { word: 'incident commander', pronunciation: '/ˈɪnsɪdənt kəˈmændər/', meaning: 'người điều phối chung trong sự cố', example: 'I will act as incident commander.' },
      { word: 'bridge call', pronunciation: '/brɪdʒ kɔːl/', meaning: 'cuộc gọi tập trung xử lý khẩn cấp', example: 'Join the incident bridge call now.' },
      { word: 'blast radius', pronunciation: '/blæst ˈreɪdiəs/', meaning: 'phạm vi ảnh hưởng của sự cố', example: 'Limit the blast radius quickly.' },
      { word: 'workaround', pronunciation: '/ˈwɜːrkəraʊnd/', meaning: 'cách xử lý tạm thời', example: 'Share the manual workaround with Support.' },
      { word: 'cadence', pronunciation: '/ˈkeɪdns/', meaning: 'tần suất nhịp cập nhật định kỳ', example: 'Update leadership on a 30-minute cadence.' },
      { word: 'all-clear', pronunciation: '/ɔːl klɪr/', meaning: 'thông báo hệ thống đã an toàn hoàn toàn', example: 'Wait before sending the all-clear.' },
    ],
    expressions: [
      { sentence: 'I’ll coordinate updates so engineers can focus purely on fixing.', translation: 'Tôi sẽ phụ trách cập nhật thông tin để kỹ sư tập trung hoàn toàn vào sửa lỗi.', usage: 'Vai trò chuẩn mực của IT Manager khi có sự cố lớn.' },
      { sentence: 'First, let’s confirm the blast radius—which regions are affected?', translation: 'Trước tiên, xác định phạm vi ảnh hưởng—khu vực nào đang bị tác động?', usage: 'Khoanh vùng sự cố nhanh.' },
      { sentence: 'We’ll send executive status updates on a 30-minute cadence.', translation: 'Chúng tôi sẽ gửi cập nhật cho lãnh đạo theo nhịp 30 phút một lần.', usage: 'Giúp sếp yên tâm không hỏi dồn dập.' },
      { sentence: 'Traffic looks healthy for 20 minutes—we can issue the all-clear.', translation: 'Lưu lượng ổn định 20 phút rồi—chúng ta có thể báo hệ thống an toàn.', usage: 'Chốt kết thúc sự cố chắc chắn.' },
    ],
    grammar: {
      topic: 'Directive Clarity ("Let [Person A] handle..., while [Person B] checks...")',
      explanation: 'Khi sự cố khẩn cấp, phân công ngắn gọn, song song bằng "while" hoặc "so that": "Huy checks database locks while Lan prepares the rollback."',
      examples: [
        'Tuan handles logs while I update Customer Support.',
        'Keep the bridge call focused so engineers aren’t distracted.',
        'Confirm metrics stay green before calling all-clear.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a 3.5-minute urgent incident bridge call and note: who leads comms, who investigates DB, the blast radius, and update cadence.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 crisis-leadership sentences accurately.',
      ],
      target: '5 urgent incident-command lines',
      sentences: [
        'Join the emergency bridge call immediately.',
        'Confirm the blast radius across regions.',
        'Let engineers focus without extra interruptions.',
        'Send updates on a 30-minute cadence.',
        'Monitor stability before sending the all-clear.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep your voice steady, low-pitched, and measured—calm leadership calms the whole room.',
        'Shadow all 5 lines cleanly.',
      ],
      target: '5 composed incident-command statements',
      connectedSpeechTip: '"Blast radius" and "bridge call" take strong stress on the first word.',
    },
    speaking: {
      questions: [
        'Why should the IT Manager shield engineers from constant status questions during a P1 outage?',
      ],
      tasks: [
        'Deliver a 60-second incident-command opening on a bridge call: claim coordination role, ask for blast radius, assign 2 engineers, and set a 30-minute executive update cadence.',
      ],
    },
    parroto: {
      grammar: 'Parallel Role Delegation ("Person A does X while Person B does Y").',
      dictation: 'Transcribe 5 sentences managing urgent production incidents.',
      shadowing: 'Shadow a 3.5-minute P1 incident bridge call.',
      speaking: 'Lead the first 60 seconds of a simulated P1 outage bridge call aloud.',
    },
    outcome: 'You can command urgent incident calls calmly, assign parallel work, and manage executive updates.',
  },
  {
    day: 129,
    phase: 5,
    title: 'Discussing Technical & Operational Risks',
    topic: 'Single points of failure, technical debt & security exposure',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss deeper IT risks like technical debt, single points of failure, and compliance gaps.',
      'Explain why ignoring technical debt slows future delivery.',
      'Participate in 3–4 minute technical risk assessments.',
    ],
    vocabulary: [
      { word: 'technical debt', pronunciation: '/ˈteknɪkl det/', meaning: 'nợ kỹ thuật (code/hệ thống chắp vá lâu ngày)', example: 'High technical debt slows every release.' },
      { word: 'single point of failure', pronunciation: '/ˈsɪŋɡl pɔɪnt əv ˈfeɪljər/', meaning: 'điểm yếu chí mạng (1 chỗ hỏng là sập hết)', example: 'That single server is a single point of failure.' },
      { word: 'redundancy', pronunciation: '/rɪˈdʌndənsi/', meaning: 'hệ thống dự phòng song song', example: 'Add redundancy to the payment gateway.' },
      { word: 'vulnerability', pronunciation: '/ˌvʌlnərəˈbɪləti/', meaning: 'lỗ hổng bảo mật', example: 'Patch critical security vulnerabilities fast.' },
      { word: 'compliance', pronunciation: '/kəmˈplaɪəns/', meaning: 'sự tuân thủ quy định/tiêu chuẩn', example: 'We must meet data compliance rules.' },
      { word: 'pay down', pronunciation: '/peɪ daʊn/', meaning: 'giải quyết dần (nợ kỹ thuật)', example: 'Spend 20% of sprint paying down debt.' },
    ],
    expressions: [
      { sentence: 'Relying on one database server is a single point of failure.', translation: 'Phụ thuộc vào một máy chủ database duy nhất là điểm yếu chí mạng.', usage: 'Cảnh báo rủi ro kiến trúc.' },
      { sentence: 'Accumulated technical debt is slowing down our feature velocity.', translation: 'Nợ kỹ thuật tích tụ đang làm chậm tốc độ ra tính năng của chúng ta.', usage: 'Xin thời gian dọn code / tái cấu trúc.' },
      { sentence: 'We need twenty percent of each sprint to pay down tech debt.', translation: 'Chúng tôi cần dành 20% mỗi sprint để xử lý dần nợ kỹ thuật.', usage: 'Đề xuất tỷ lệ cân bằng với nghiệp vụ.' },
      { sentence: 'Adding multi-region redundancy eliminates this outage risk.', translation: 'Bổ sung dự phòng đa vùng sẽ loại bỏ rủi ro sập hệ thống này.', usage: 'Đề xuất giải pháp kiến trúc an toàn.' },
    ],
    grammar: {
      topic: 'Complex Subject Phrases ("Relying on...", "Accumulated...", "Ignoring...")',
      explanation: 'Dùng cụm danh động từ làm chủ ngữ để nêu rủi ro rất sắc bén: "Ignoring legacy vulnerabilities puts customer trust at risk."',
      examples: [
        'Skipping refactoring increases long-term bug rates.',
        'Adding server redundancy protects peak sales.',
        'Unpatched libraries create compliance exposure.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to an architecture risk debate and note how the IT Manager convinces product leadership to allocate 20% sprint capacity to technical debt.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 technical-risk sentences accurately.',
      ],
      target: '5 architecture & operational risk lines',
      sentences: [
        'Avoid creating single points of failure.',
        'Technical debt slows future feature releases.',
        'Dedicate twenty percent to refactoring work.',
        'Server redundancy protects business continuity.',
        'Patch security vulnerabilities before audit season.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "vulnerability" (/ˌvʌlnərəˈbɪləti/) and "redundancy" (/rɪˈdʌndənsi/) smoothly.',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 strategic risk-governance statements',
      connectedSpeechTip: 'Break "vul-ne-ra-BI-li-ty" cleanly into syllables and practice at normal speed.',
    },
    speaking: {
      questions: [
        'How do you explain "technical debt" to a non-technical CEO so they give you time to clean it up?',
      ],
      tasks: [
        'Pitch in 60 seconds why your team should dedicate 20% of next sprint to fixing a single point of failure and paying down tech debt.',
      ],
    },
    parroto: {
      grammar: 'Gerund Subject Clauses for Risk Framing.',
      dictation: 'Transcribe 5 sentences on technical debt, redundancy, and vulnerabilities.',
      shadowing: 'Shadow a 3.5-minute tech-debt negotiation meeting.',
      speaking: 'Convince a simulated Product Manager to reserve 20% capacity for tech debt.',
    },
    outcome: 'You can articulate technical debt, single points of failure, and redundancy in persuasive business terms.',
  },
  {
    day: 130,
    phase: 5,
    title: 'Negotiating Deadlines Professionally',
    topic: 'Holding firm on quality while staying collaborative on dates',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Negotiate impossible deadlines professionally without simply saying "No, impossible".',
      'Use collaborative framing ("What if we phase it?", "Here is what we can hit by Friday").',
      'Catch negotiation signals and concessions in 3–4 minute calls.',
    ],
    vocabulary: [
      { word: 'hard deadline', pronunciation: '/hɑːrd ˈdedlaɪn/', meaning: 'hạn chót cứng không thể dời', example: 'Is May 30th a hard deadline?' },
      { word: 'phased rollout', pronunciation: '/feɪzd ˈroʊlaʊt/', meaning: 'triển khai cuốn chiếu từng phần', example: 'Propose a phased rollout for safety.' },
      { word: 'MVP (Minimum Viable Product)', pronunciation: '/ˌem viː ˈpiː/', meaning: 'phiên bản tối giản đủ dùng trước', example: 'Ship the MVP by Friday.' },
      { word: 'compromise quality', pronunciation: '/ˈkɑːmprəmaɪz ˈkwɑːləti/', meaning: 'đánh đổi làm giảm chất lượng', example: 'We won’t compromise security quality.' },
      { word: 'workable', pronunciation: '/ˈwɜːrkəbl/', meaning: 'khả thi để làm được', example: 'Let’s find a workable timeline.' },
      { word: 'commit to', pronunciation: '/kəˈmɪt tuː/', meaning: 'cam kết thực hiện', example: 'I can commit to June 5th.' },
    ],
    expressions: [
      { sentence: 'Is June 1st a hard external deadline, or is there flexibility?', translation: 'Ngày 1/6 là hạn cứng với bên ngoài hay vẫn có độ linh hoạt ạ?', usage: 'Thăm dò độ cứng của hạn chót trước khi đàm phán.' },
      { sentence: 'We can’t deliver all features by Friday without compromising quality.', translation: 'Chúng tôi không thể giao hết tính năng vào thứ Sáu mà không giảm chất lượng.', usage: 'Từ chối lịch bất khả thi dựa trên chất lượng.' },
      { sentence: 'What we CAN commit to for Friday is the core MVP workflow.', translation: 'Điều chúng tôi CÓ THỂ cam kết kịp thứ Sáu là luồng MVP cốt lõi.', usage: 'Xoay chuyển sang giải pháp tích cực (Yes, if...).' },
      { sentence: 'A phased rollout gets Sales live on time while keeping systems safe.', translation: 'Triển khai cuốn chiếu giúp Sales kịp ngày mà vẫn giữ hệ thống an toàn.', usage: 'Đưa giải pháp đôi bên cùng thắng.' },
    ],
    grammar: {
      topic: 'Positive Reframing ("What we CAN do is...", "Provided that...")',
      explanation: 'Trong đàm phán kiểu Mỹ, tránh kết thúc câu bằng "We can’t". Hãy dùng "We can’t do X by Friday, but what we CAN commit to is Y, provided that..." (với điều kiện là...).',
      examples: [
        'We can launch the MVP Friday, provided that UAT finishes Wednesday.',
        'What we can deliver by May 10th is Phase 1 reporting.',
        'I’m confident we can hit June 5th with full QA.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a tense deadline negotiation between a VP of Sales and an IT Manager and note how the IT Manager turns a hard "No" into a phased MVP deal.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 deadline negotiation lines accurately.',
      ],
      target: '5 deadline negotiation & MVP lines',
      sentences: [
        'Is Friday a hard external deadline?',
        'We refuse to compromise system quality.',
        'What we can commit to is MVP.',
        'A phased rollout protects core stability.',
        'That works provided UAT finishes early.',
      ],
    },
    shadowing: {
      instructions: [
        'Stress "CAN" positively in "What we CAN commit to" so the listener hears collaboration, not resistance.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 constructive negotiation statements',
      connectedSpeechTip: '"Commit to" links cleanly as /kəˈmɪt tuː/; keep "provided that" smooth without pausing.',
    },
    speaking: {
      questions: [
        'Why is asking "Is this a hard deadline?" a smart first move in negotiation?',
      ],
      tasks: [
        'Negotiate a 2-week deadline down to a realistic 2-phase MVP plan in 60 seconds using "hard deadline", "compromise quality", "What we can commit to", and "phased rollout".',
      ],
    },
    parroto: {
      grammar: 'Positive Reframing ("What we can..." / "Provided that").',
      dictation: 'Transcribe 5 deadline negotiation sentences.',
      shadowing: 'Shadow a 3.5-minute Sales–IT deadline negotiation.',
      speaking: 'Negotiate an unrealistic deadline into a safe phased MVP launch aloud.',
    },
    outcome: 'You can negotiate tough deadlines calmly using MVP scoping and phased rollouts.',
  },
  {
    day: 131,
    phase: 5,
    title: 'Resolving Team & Cross-Team Conflicts',
    topic: 'De-escalating tension, active listening & aligning on shared goals',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Mediate disagreements calmly between developers, QA, or business departments.',
      'Use neutral, non-blaming language ("Let’s focus on what we both want...").',
      'Acknowledge emotions while steering the conversation back to facts.',
    ],
    vocabulary: [
      { word: 'common ground', pronunciation: '/ˈkɑːmən ɡraʊnd/', meaning: 'điểm chung để cùng đồng thuận', example: 'Let’s find some common ground.' },
      { word: 'tension', pronunciation: '/ˈtenʃn/', meaning: 'sự căng thẳng', example: 'Ease tension between Dev and QA.' },
      { word: 'point fingers', pronunciation: '/pɔɪnt ˈfɪŋɡərz/', meaning: 'đổ lỗi qua lại', example: 'Don’t point fingers; fix the process.' },
      { word: 'step back', pronunciation: '/step bæk/', meaning: 'lùi lại nhìn toàn cảnh khách quan', example: 'Let’s step back for a second.' },
      { word: 'shared goal', pronunciation: '/ʃerd ɡoʊl/', meaning: 'mục tiêu chung', example: 'We share the same goal: stability.' },
      { word: 'move past', pronunciation: '/muːv pæst/', meaning: 'gác lại để đi tiếp', example: 'Let’s move past that and align.' },
    ],
    expressions: [
      { sentence: 'Let’s take a step back—we both want a smooth launch.', translation: 'Hãy lùi lại một nhịp—cả hai bên đều muốn một đợt ra mắt suôn sẻ.', usage: 'Hạ nhiệt căng thẳng bằng mục tiêu chung.' },
      { sentence: 'I hear your frustration about late specs, and let’s fix the handoff.', translation: 'Tôi hiểu sự bức xúc của bạn về tài liệu gửi muộn, và mình hãy sửa quy trình bàn giao nhé.', usage: 'Thừa nhận cảm xúc rồi hướng tới giải pháp.' },
      { sentence: 'Instead of pointing fingers, let’s look at how to prevent this.', translation: 'Thay vì đổ lỗi cho nhau, hãy xem cách ngăn việc này lặp lại.', usage: 'Chấm dứt tranh cãi đổ lỗi.' },
      { sentence: 'Can we agree on a simple rule going forward?', translation: 'Chúng ta có thể thống nhất một quy tắc đơn giản từ nay về sau không?', usage: 'Chốt thỏa thuận hòa giải.' },
    ],
    grammar: {
      topic: 'Empathy + Action Pivots ("I hear your concern about X, and going forward let’s...")',
      explanation: 'Công thức giải quyết xung đột chuyên nghiệp: Thừa nhận góc nhìn ("I hear/understand your point about...") + Hướng về tương lai ("going forward, let’s...").',
      examples: [
        'I hear your concern about testing time, so let’s lock code earlier.',
        'Both sides raise valid points here.',
        'Going forward, QA joins requirement reviews on Day 1.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to an IT Manager mediating a conflict between a Backend Lead and a QA Lead and note the "going forward" rule they agree on.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 conflict-resolution sentences accurately.',
      ],
      target: '5 de-escalation & alignment lines',
      sentences: [
        'Let’s step back and find common ground.',
        'We all share the same launch goal.',
        'Stop pointing fingers over yesterday’s bug.',
        'I hear your concern about handoffs.',
        'Going forward, let’s align earlier weekly.',
      ],
    },
    shadowing: {
      instructions: [
        'Speak slowly, warmly, and evenly—speed escalates tension, steady pacing lowers it.',
        'Shadow all 5 sentences cleanly.',
      ],
      target: '5 calm conflict-mediation lines',
      connectedSpeechTip: '"Step back" links with a soft stop on /p/; "going forward" flows smoothly.',
    },
    speaking: {
      questions: [
        'Two leads on your team are blaming each other for a missed deadline. How do you intervene?',
      ],
      tasks: [
        'Deliver a 60-second conflict-mediation response: acknowledge both sides, stop finger-pointing, remind them of the shared goal, and propose 1 rule going forward.',
      ],
    },
    parroto: {
      grammar: 'De-Escalation Framing ("I hear your concern... going forward...").',
      dictation: 'Transcribe 5 sentences resolving team disagreements.',
      shadowing: 'Shadow a 3.5-minute Dev–QA conflict mediation call.',
      speaking: 'Mediate a heated disagreement between two team leads in 60 seconds aloud.',
    },
    outcome: 'You can de-escalate workplace conflicts calmly and guide teams back to shared goals.',
  },
  {
    day: 132,
    phase: 5,
    title: 'Discussing Resource & Budget Constraints',
    topic: 'Doing more with fixed headcount, prioritizing ROI & trade-offs',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss tight budget or hiring freeze realities constructively.',
      'Explain how your team maximizes impact within fixed constraints.',
      'Justify high-ROI tools vs cutting low-value spend.',
    ],
    vocabulary: [
      { word: 'constraint', pronunciation: '/kənˈstreɪnt/', meaning: 'ràng buộc, giới hạn (ngân sách/nhân lực)', example: 'Work within our current budget constraints.' },
      { word: 'hiring freeze', pronunciation: '/ˈhaɪərɪŋ friːz/', meaning: 'tạm ngưng tuyển dụng mới', example: 'We have a hiring freeze this quarter.' },
      { word: 'stretch thin', pronunciation: '/stretʃ θɪn/', meaning: 'bị dàn trải quá mỏng (ít người nhiều việc)', example: 'Our engineers are stretched thin.' },
      { word: 'consolidate', pronunciation: '/kənˈsɑːlɪdeɪt/', meaning: 'gom gọn lại để tiết kiệm', example: 'Consolidate overlapping SaaS tools.' },
      { word: 'maximize', pronunciation: '/ˈmæksɪmaɪz/', meaning: 'tối đa hóa', example: 'Maximize output with automation.' },
      { word: 'lean', pronunciation: '/liːn/', meaning: 'tinh gọn, hiệu quả cao', example: 'Run a lean IT operation.' },
    ],
    expressions: [
      { sentence: 'Given the hiring freeze, we can’t expand headcount this quarter.', translation: 'Do đang tạm ngưng tuyển dụng, quý này chúng ta chưa thể tăng nhân sự.', usage: 'Nêu thực tế giới hạn nguồn lực.' },
      { sentence: 'Our senior engineers are stretched thin across four initiatives.', translation: 'Các kỹ sư senior đang bị dàn trải quá mỏng trên bốn dự án.', usage: 'Cảnh báo rủi ro phân tán lực lượng.' },
      { sentence: 'Consolidating three chat/doc tools saves us twenty percent.', translation: 'Gom gọn ba công cụ chat/tài liệu giúp chúng ta tiết kiệm 20%.', usage: 'Đề xuất tối ưu ngân sách thông minh.' },
      { sentence: 'Within these constraints, let’s focus on our two highest-ROI projects.', translation: 'Trong giới hạn này, hãy tập trung vào hai dự án có ROI cao nhất.', usage: 'Chốt giải pháp thích nghi tích cực.' },
    ],
    grammar: {
      topic: 'Constraint Framing ("Given + [constraint], ...", "With limited + [noun], ...")',
      explanation: 'Dùng "Given..." (Xét bối cảnh...) ở đầu câu để chấp nhận thực tế giới hạn một cách chín chắn trước khi đưa giải pháp: "Given our tight budget, we should consolidate licenses."',
      examples: [
        'Given current headcount limits, we must pause Project C.',
        'With limited QA hours, automated tests become essential.',
        'Consolidating vendors frees up budget for cloud security.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a quarterly planning call under budget constraints and note: what was frozen, what tools get consolidated, and which 2 projects survive.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 resource-constraint sentences accurately.',
      ],
      target: '5 budget & headcount constraint lines',
      sentences: [
        'Given the hiring freeze, focus carefully.',
        'Senior engineers are stretched too thin.',
        'Consolidate duplicate tools to save money.',
        'Run a lean, high-impact IT team.',
        'Work smart within fixed budget constraints.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "consolidate" (/kənˈsɑːlɪdeɪt/) and "constraints" (/kənˈstreɪnts/) crisply.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 pragmatic resource-strategy statements',
      connectedSpeechTip: '"Stretched thin" needs a crisp /tʃt/ before /θ/; practice slowly first, then at normal pace.',
    },
    speaking: {
      questions: [
        'What do you do as an IT Manager when leadership announces a hiring freeze but workloads stay high?',
      ],
      tasks: [
        'Explain in 60 seconds how you would adapt to a Q4 hiring freeze: acknowledge the constraint, point out where engineers are stretched thin, suggest consolidating tools, and focus on top 2 ROI initiatives.',
      ],
    },
    parroto: {
      grammar: 'Prepositional Framing ("Given..." / "Within these constraints...").',
      dictation: 'Transcribe 5 sentences about hiring freezes and tool consolidation.',
      shadowing: 'Shadow a 3.5-minute budget-constraint strategy call.',
      speaking: 'Present a lean IT plan under a hiring freeze in 60 seconds aloud.',
    },
    outcome: 'You can discuss resource and budget constraints pragmatically and propose lean optimizations.',
  },
  {
    day: 133,
    phase: 5,
    title: 'Weekly Review and Listening Test',
    topic: 'Week 19 Consolidation: Business Impact, Crises, Risks, Deadlines & Constraints',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Review business impact, urgent crises, tech debt/risks, deadline negotiation, conflict resolution, and resource limits from Days 127–132.',
      'Pass a 3.5-minute multi-speaker problem-solving listening test.',
      'Deliver a poised 2-minute leadership response under pressure.',
    ],
    vocabulary: [
      { word: 'business impact', pronunciation: '/ˈbɪznəs ˈɪmpækt/', meaning: 'tác động kinh doanh', example: 'Quantify the business impact.' },
      { word: 'cadence', pronunciation: '/ˈkeɪdns/', meaning: 'nhịp cập nhật định kỳ', example: 'Keep a 30-minute update cadence.' },
      { word: 'technical debt', pronunciation: '/ˈteknɪkl det/', meaning: 'nợ kỹ thuật', example: 'Pay down technical debt steadily.' },
      { word: 'phased rollout', pronunciation: '/feɪzd ˈroʊlaʊt/', meaning: 'triển khai cuốn chiếu', example: 'Choose a safer phased rollout.' },
      { word: 'consolidate', pronunciation: '/kənˈsɑːlɪdeɪt/', meaning: 'gom gọn tối ưu', example: 'Consolidate redundant tools.' },
    ],
    expressions: [
      { sentence: 'Every hour of downtime directly impacts revenue and customer trust.', translation: 'Mỗi giờ gián đoạn đều tác động trực tiếp tới doanh thu và niềm tin khách hàng.', usage: 'Nêu tác động kinh doanh.' },
      { sentence: 'What we can commit to for Friday is MVP, provided UAT passes Wednesday.', translation: 'Điều ta có thể cam kết cho thứ Sáu là MVP, với điều kiện UAT đạt vào thứ Tư.', usage: 'Đàm phán lịch.' },
      { sentence: 'Given our hiring freeze, let’s pause low-ROI work and consolidate tools.', translation: 'Xét việc đang ngưng tuyển, hãy tạm dừng việc ROI thấp và gom gọn công cụ.', usage: 'Quản lý giới hạn nguồn lực.' },
    ],
    grammar: {
      topic: 'Week 19 Grammar Check: Impact Verbs, Positive Reframing & Constraint Clauses',
      explanation: 'Ôn lại cách nối kỹ thuật sang kinh doanh ("prevents X from..."), đàm phán tích cực ("What we can... provided that..."), và chấp nhận giới hạn ("Given...").',
      examples: [
        'Slow tools prevent Support from clearing tickets.',
        'I hear your concern, and going forward let’s sync earlier.',
        'Given tight budgets, consolidating SaaS saves 20%.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 19 Listening Test)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen twice without transcript to a 3.5-minute executive crisis & planning call.',
        'Identify: (1) Business impact stated, (2) Phased MVP agreement, (3) Conflict resolved, (4) Cost-saving idea.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 Week 19 leadership discussion lines accurately.',
      ],
      target: 'Week 19 accuracy test (5 sentences)',
      sentences: [
        'Outages hurt revenue and customer trust.',
        'I’ll coordinate updates on a cadence.',
        'Technical debt slows our sprint speed.',
        'Propose a safe phased MVP rollout.',
        'Given constraints, focus on highest ROI.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 3.5-minute leadership discussion matching calm, authoritative pacing.',
      ],
      target: '3.5-minute crisis & negotiation discussion',
      connectedSpeechTip: 'Maintain poise and steady pacing even when practicing urgent crisis lines.',
    },
    speaking: {
      questions: [
        'How do you balance fixing technical debt against urgent business deadlines under a hiring freeze?',
      ],
      tasks: [
        'Week 19 Speaking Test: Speak for 2 minutes handling a tense cross-team situation (state business impact, mediate conflict, negotiate a phased MVP deadline, and optimize within constraints).',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Impact Framing & Negotiation Conditionals.',
      dictation: 'Complete 1 Week 19 negotiation dictation check.',
      shadowing: 'Shadow 1 full 3.5-minute leadership discussion.',
      speaking: 'Deliver a 2-minute high-pressure negotiation & conflict-resolution response.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Follow a 3.5-minute fast-paced executive negotiation and crisis call.',
      dictationTest: 'Score ≥ 90% on 5 Week 19 sentences.',
      shadowingCheck: 'Maintain calm, de-escalating intonation during conflict & negotiation drills.',
      speakingTest: 'Handle impact framing, MVP negotiation, and constraint planning in 2 minutes.',
      vocabularyGrammarReview: 'Use "blast radius", "technical debt", "common ground", and "given" naturally.',
      selfEvaluation: [
        'I can protect system quality while staying collaborative under tough deadlines.',
      ],
    },
    outcome: 'You have completed Week 19 and can handle high-stakes business impact, negotiation, and conflict discussions.',
  },
  {
    day: 134,
    phase: 5,
    title: 'Explaining Process Improvements',
    topic: 'Removing manual bottlenecks, SOPs & continuous improvement',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Identify repetitive manual bottlenecks and explain clear process improvements.',
      'Compare "Current State (As-Is)" vs "Improved State (To-Be)" smoothly.',
      'Understand process-improvement pitches in 3-minute discussions.',
    ],
    vocabulary: [
      { word: 'streamline', pronunciation: '/ˈstriːmlaɪn/', meaning: 'tinh gọn, làm trôi chảy hơn', example: 'Streamline our onboarding checklist.' },
      { word: 'manual step', pronunciation: '/ˈmænjuəl step/', meaning: 'thao tác thủ công bằng tay', example: 'Eliminate manual copy-paste steps.' },
      { word: 'SOP (Standard Operating Procedure)', pronunciation: '/ˌes oʊ ˈpiː/', meaning: 'quy trình vận hành chuẩn', example: 'Update the incident SOP document.' },
      { word: 'error-prone', pronunciation: '/ˈerər proʊn/', meaning: 'dễ phát sinh sai sót', example: 'Manual entry is slow and error-prone.' },
      { word: 'turnaround time', pronunciation: '/ˈtɜːrnəraʊnd taɪm/', meaning: 'thời gian hoàn tất từ đầu đến cuối', example: 'Cut ticket turnaround time in half.' },
      { word: 'standardize', pronunciation: '/ˈstændərdaɪz/', meaning: 'chuẩn hóa', example: 'Standardize how teams submit requests.' },
    ],
    expressions: [
      { sentence: 'Currently, staff spend three hours copying data between sheets.', translation: 'Hiện tại, nhân viên mất 3 giờ để copy dữ liệu giữa các bảng tính.', usage: 'Mô tả thực trạng bất cập (As-Is).' },
      { sentence: 'Manual entry is both slow and error-prone.', translation: 'Nhập liệu thủ công vừa chậm lại vừa dễ sai sót.', usage: 'Nêu hai nhược điểm rõ ràng của quy trình cũ.' },
      { sentence: 'Standardizing intake forms will cut turnaround time by half.', translation: 'Chuẩn hóa biểu mẫu tiếp nhận sẽ giảm một nửa thời gian xử lý.', usage: 'Nêu lợi ích quy trình mới (To-Be).' },
      { sentence: 'Let’s document the new workflow in a one-page SOP.', translation: 'Hãy ghi lại quy trình mới vào một bản SOP ngắn một trang nhé.', usage: 'Chốt triển khai thực tế.' },
    ],
    grammar: {
      topic: 'Before/After Contrast ("Currently..., whereas with the new process...")',
      explanation: 'Dùng cặp đối chiếu hiện tại và tương lai: "Right now, [vấn đề cũ]. By [làm giải pháp mới], we can [kết quả tốt]." (By standardizing forms, we can cut errors by 80%).',
      examples: [
        'Right now, approvals take three emails back and forth.',
        'By using a single form, we eliminate missing details.',
        'Turnaround time drops from two days to two hours.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a process-improvement review and note the old bottleneck, the proposed SOP change, and hours saved weekly.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 process-improvement sentences accurately.',
      ],
      target: '5 SOP & process-optimization lines',
      sentences: [
        'Manual copy-paste is very error-prone.',
        'Standardize the intake request form first.',
        'This cuts ticket turnaround time sharply.',
        'By automating steps, errors drop quickly.',
        'Write a clear one-page team SOP.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "turnaround" (/ˈtɜːrnəraʊnd/) and "standardize" (/ˈstændərdaɪz/) cleanly.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 crisp operational-improvement lines',
      connectedSpeechTip: '"Both slow and error-prone" reduces "and" to /ən/ while keeping stress on "SLOW" and "ERror-prone".',
    },
    speaking: {
      questions: [
        'What is one repetitive manual process in your department that wastes time?',
      ],
      tasks: [
        'Pitch a 60-second process improvement using As-Is pain point → Proposed change ("By + V-ing") → Time saved → 1-page SOP.',
      ],
    },
    parroto: {
      grammar: '"By + V-ing" for Solution Mechanism.',
      dictation: 'Transcribe 5 sentences on SOPs, manual steps, and turnaround time.',
      shadowing: 'Shadow a 3-minute operations improvement review.',
      speaking: 'Present one real workplace process improvement in 60 seconds aloud.',
    },
    outcome: 'You can diagnose manual bottlenecks and pitch clear, measurable process improvements.',
  },
  {
    day: 135,
    phase: 5,
    title: 'Presenting New Technical Ideas',
    topic: 'Structuring an innovation pitch: Hook → Problem → Proposal → Next Step',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Pitch a new internal tool or technical improvement convincingly in 2 minutes.',
      'Hook non-technical decision makers in the first 15 seconds.',
      'Handle curiosity and skepticism questions smoothly.',
    ],
    vocabulary: [
      { word: 'proposal', pronunciation: '/prəˈpoʊzl/', meaning: 'bản đề xuất ý tưởng', example: 'I’d like to pitch a quick proposal.' },
      { word: 'proof of concept (PoC)', pronunciation: '/pruːf əv ˈkɑːnsept/', meaning: 'bản thử nghiệm chứng minh tính khả thi', example: 'Build a three-day proof of concept.' },
      { word: 'adopt', pronunciation: '/əˈdɑːpt/', meaning: 'áp dụng, đưa vào sử dụng', example: 'Teams will adopt it easily.' },
      { word: 'friction', pronunciation: '/ˈfrɪkʃn/', meaning: 'sự cản trở, rườm rà khi thao tác', example: 'Single sign-on removes login friction.' },
      { word: 'value proposition', pronunciation: '/ˈvæljuː ˌprɑːpəˈzɪʃn/', meaning: 'giá trị cốt lõi mang lại', example: 'State the value proposition upfront.' },
      { word: 'gain buy-in', pronunciation: '/ɡeɪn ˈbaɪ ɪn/', meaning: 'đạt được sự đồng thuận ủng hộ', example: 'Gain leadership buy-in before scaling.' },
    ],
    expressions: [
      { sentence: 'I’d like to propose a low-cost way to eliminate login friction.', translation: 'Tôi muốn đề xuất một cách chi phí thấp để loại bỏ sự rườm rà khi đăng nhập.', usage: 'Câu mở đầu (Hook) thu hút sự chú ý.' },
      { sentence: 'Before committing budget, let’s run a one-week proof of concept.', translation: 'Trước khi cam kết ngân sách, hãy chạy thử nghiệm PoC 1 tuần nhé.', usage: 'Giảm tâm lý ngại rủi ro cho sếp.' },
      { sentence: 'This removes friction for every employee across five departments.', translation: 'Giải pháp này giảm bớt thao tác rườm rà cho mọi nhân viên ở cả 5 phòng ban.', usage: 'Mở rộng phạm vi giá trị.' },
      { sentence: 'If the PoC succeeds, we can roll it out next quarter.', translation: 'Nếu PoC thành công, chúng ta có thể triển khai rộng vào quý tới.', usage: 'Chốt lộ trình sau thử nghiệm.' },
    ],
    grammar: {
      topic: 'Rhetorical Pitch Openers ("What if we could...?", "Imagine if...")',
      explanation: 'Mở đầu bài trình bày ý tưởng mới bằng một câu hỏi gợi mở "What if we could cut onboarding setup from 2 hours to 10 minutes?" giúp người nghe chú ý ngay lập tức.',
      examples: [
        'What if new hires got all app access in one click?',
        'Before investing heavily, a PoC validates real savings.',
        'Getting early buy-in from HR makes rollout effortless.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to an IT Manager pitching Single Sign-On (SSO) to leadership and note: the opening hook, PoC plan, and expected benefit.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 idea-pitching sentences accurately.',
      ],
      target: '5 innovation proposal & PoC lines',
      sentences: [
        'What if onboarding took ten minutes?',
        'Single sign-on removes daily login friction.',
        'Let’s build a quick proof of concept.',
        'Gain team buy-in before scaling widely.',
        'Review PoC results after one week.',
      ],
    },
    shadowing: {
      instructions: [
        'Sound energized and visionary yet practical—avoid over-hyping.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 engaging innovation pitch lines',
      connectedSpeechTip: '"Proof of concept" links lightly across "of": /pruːf əv ˈkɑːnsept/.',
    },
    speaking: {
      questions: [
        'Why is pitching a 1-week PoC much easier to get approved than a 6-month project?',
      ],
      tasks: [
        'Deliver a 60–90 second pitch for a new IT idea (e.g., SSO, self-service password reset, or automated ticket routing) with Hook + Problem + PoC + Next Step.',
      ],
    },
    parroto: {
      grammar: 'Engaging Pitch Hooks ("What if we could...").',
      dictation: 'Transcribe 5 sentences pitching a new IT idea and PoC.',
      shadowing: 'Shadow a 3-minute internal IT innovation pitch.',
      speaking: 'Pitch a new workplace IT improvement and 1-week PoC aloud.',
    },
    outcome: 'You can pitch new technical ideas persuasively with clear hooks, value propositions, and PoC plans.',
  },
  {
    day: 136,
    phase: 5,
    title: 'Discussing Workflow Automation',
    topic: 'Identifying repetitive tasks to automate with scripts, webhooks & workflows',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Explain clearly which IT and office workflows should be automated vs kept manual.',
      'Describe trigger-action automation flows ("Whenever X happens, automatically Y").',
      'Calculate and explain automation time savings.',
    ],
    vocabulary: [
      { word: 'automate', pronunciation: '/ˈɔːtəmeɪt/', meaning: 'tự động hóa', example: 'Automate repetitive account provisioning.' },
      { word: 'repetitive', pronunciation: '/rɪˈpetətɪv/', meaning: 'lặp đi lặp lại nhàm chán', example: 'Eliminate repetitive weekly reports.' },
      { word: 'script', pronunciation: '/skrɪpt/', meaning: 'đoạn mã kịch bản tự động', example: 'A simple Python script handles this.' },
      { word: 'trigger', pronunciation: '/ˈtrɪɡər/', meaning: 'sự kiện kích hoạt quy trình', example: 'An approved form triggers account setup.' },
      { word: 'human error', pronunciation: '/ˈhjuːmən ˈerər/', meaning: 'sai sót do con người thao tác', example: 'Automation removes human error.' },
      { word: 'ROI', pronunciation: '/ˌɑːr oʊ ˈaɪ/', meaning: 'hiệu quả thu lại so với công bỏ ra', example: 'The script pays back in two weeks.' },
    ],
    expressions: [
      { sentence: 'Whenever HR marks a hire approved, a script provisions their email.', translation: 'Mỗi khi HR đánh dấu duyệt nhân viên mới, script sẽ tự tạo email cho họ.', usage: 'Mô tả cơ chế kích hoạt tự động.' },
      { sentence: 'Automating weekly server checks frees up five engineering hours.', translation: 'Tự động hóa kiểm tra server hàng tuần giải phóng được 5 giờ kỹ sư.', usage: 'Nêu lợi ích giải phóng sức lao động.' },
      { sentence: 'This removes human error from repetitive permission updates.', translation: 'Việc này loại bỏ sai sót con người khỏi việc cập nhật phân quyền lặp lại.', usage: 'Nhấn mạnh độ chính xác cao hơn.' },
      { sentence: 'Start by automating high-frequency, rule-based tasks.', translation: 'Hãy bắt đầu bằng cách tự động hóa các việc tần suất cao và có quy tắc rõ ràng.', usage: 'Nêu nguyên tắc chọn việc để tự động hóa.' },
    ],
    grammar: {
      topic: 'Automation Rules with "Whenever / Every time + Present, ... automatically + Verb"',
      explanation: 'Dùng "Whenever..." (Bất cứ khi nào) kèm trạng từ "automatically" để mô tả chính xác logic của hệ thống tự động.',
      examples: [
        'Whenever a P1 ticket opens, Slack automatically alerts on-call.',
        'Every time code merges, automated tests run.',
        'It takes two days to build and saves 10 hours monthly.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to an automation review call and list the 2 manual tasks selected for automation and the 1 edge case that stays human-reviewed.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 workflow-automation sentences accurately.',
      ],
      target: '5 automation workflow lines',
      sentences: [
        'Automate repetitive rule-based tasks first.',
        'Whenever forms pass, scripts run automatically.',
        'Automation dramatically reduces human error.',
        'This frees engineers for strategic work.',
        'Building that workflow takes two days.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "automate" (/ˈɔːtəmeɪt/) vs "automation" (/ˌɔːtəˈmeɪʃn/) vs "automatically" (/ˌɔːtəˈmætɪkli/) cleanly.',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 clear automation-explanation lines',
      connectedSpeechTip: 'Notice the stress shift across word family: AU-to-mate → au-to-MA-tion → au-to-MA-ti-cal-ly!',
    },
    speaking: {
      questions: [
        'Which tasks are best for automation, and which still need human approval?',
      ],
      tasks: [
        'Explain one IT workflow you want to automate in 60 seconds: current repetitive effort, trigger → automated action, human error removed, and hours saved.',
      ],
    },
    parroto: {
      grammar: '"Whenever" & Frequency/Automation Rules.',
      dictation: 'Transcribe 5 sentences on automation triggers and savings.',
      shadowing: 'Shadow a 3.5-minute workflow automation discussion.',
      speaking: 'Describe a trigger-to-action IT automation workflow aloud.',
    },
    outcome: 'You can explain automation opportunities, trigger-action logic, and ROI clearly in English.',
  },
  {
    day: 137,
    phase: 5,
    title: 'Talking About AI Applications in IT',
    topic: 'Practical AI use cases: support triage, coding assistants & internal search',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss practical, realistic AI applications in an IT department without hype.',
      'Explain how AI assists support, knowledge bases, and developer productivity.',
      'Follow 3–4 minute workplace discussions about AI adoption.',
    ],
    vocabulary: [
      { word: 'use case', pronunciation: '/juːs keɪs/', meaning: 'tình huống ứng dụng thực tế', example: 'Start with practical AI use cases.' },
      { word: 'draft', pronunciation: '/dræft/', meaning: 'soạn bản nháp', example: 'AI helps draft ticket replies.' },
      { word: 'summarize', pronunciation: '/ˈsʌməraɪz/', meaning: 'tóm tắt nhanh', example: 'Summarize long incident threads quickly.' },
      { word: 'knowledge base', pronunciation: '/ˈnɑːlɪdʒ beɪs/', meaning: 'kho tài liệu hướng dẫn nội bộ', example: 'Search our internal knowledge base.' },
      { word: 'coding assistant', pronunciation: '/ˈkoʊdɪŋ əˈsɪstənt/', meaning: 'trợ lý hỗ trợ viết mã nguồn', example: 'Developers use AI coding assistants.' },
      { word: 'augment', pronunciation: '/ɔːɡˈment/', meaning: 'hỗ trợ nâng cao năng lực (không thay thế hoàn toàn)', example: 'AI augments our support engineers.' },
    ],
    expressions: [
      { sentence: 'Our best AI use case is summarizing long support tickets.', translation: 'Ứng dụng AI hiệu quả nhất của chúng tôi là tóm tắt các ticket hỗ trợ dài.', usage: 'Nêu ví dụ ứng dụng AI thực tế, dễ đo lường.' },
      { sentence: 'AI assists developers with boilerplate code and unit tests.', translation: 'AI hỗ trợ lập trình viên viết code mẫu lặp lại và unit test.', usage: 'Giải thích AI giúp dev tăng tốc ra sao.' },
      { sentence: 'An internal Q&A bot helps staff search our IT knowledge base.', translation: 'Công cụ hỏi đáp nội bộ giúp nhân viên tra cứu kho tài liệu IT.', usage: 'Nêu giải pháp giảm tải cho helpdesk.' },
      { sentence: 'Our goal is to augment the team, not replace human judgment.', translation: 'Mục tiêu là nâng cao năng lực cho đội ngũ, chứ không thay thế phán đoán con người.', usage: 'Định vị đúng vai trò của AI.' },
    ],
    grammar: {
      topic: 'Instrumental "by + V-ing" & "helps [someone] + (to) + Verb"',
      explanation: 'Dùng "AI helps [nhóm] [làm gì]" (không cần "to" hoặc có "to" đều đúng: AI helps devs write tests faster) và "by + V-ing" để giải thích cách thức.',
      examples: [
        'AI speeds up triage by categorizing incoming tickets.',
        'It helps support agents draft polite responses faster.',
        'We save time without sacrificing accuracy.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to an IT department AI adoption sync and list the 3 practical AI use cases approved for testing.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 practical AI use-case sentences accurately.',
      ],
      target: '5 practical AI-in-IT lines',
      sentences: [
        'Focus on practical workplace AI use cases.',
        'AI helps summarize long incident threads.',
        'Developers use assistants for unit tests.',
        'Search our company knowledge base faster.',
        'Technology augments human engineering judgment.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep a grounded, practical tone—realistic business value over buzzwords.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 grounded AI-adoption statements',
      connectedSpeechTip: '"Use case" has /s/ (not /z/) on "use" because it’s a noun: /juːs keɪs/.',
    },
    speaking: {
      questions: [
        'Which 2 areas in your IT department could benefit most from AI tools right now?',
      ],
      tasks: [
        'Present 2 practical AI use cases for an IT team in 60 seconds (e.g., helpdesk ticket triage + developer test generation) explaining how they augment staff.',
      ],
    },
    parroto: {
      grammar: '"Helps [object] + Verb" & "By + V-ing".',
      dictation: 'Transcribe 5 sentences on practical IT AI applications.',
      shadowing: 'Shadow a 3.5-minute IT AI use-case planning discussion.',
      speaking: 'Explain 2 realistic AI use cases in your department aloud.',
    },
    outcome: 'You can discuss practical AI applications in IT clearly and realistically.',
  },
  {
    day: 138,
    phase: 5,
    title: 'Evaluating AI Tools, Privacy & Risks',
    topic: 'Data privacy, hallucinations, human review & governance guidelines',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss AI safety rules: never pasting sensitive data into public tools and verifying outputs.',
      'Explain AI limitations like inaccuracies ("hallucinations") in plain English.',
      'Set clear AI usage guidelines for your IT team.',
    ],
    vocabulary: [
      { word: 'data privacy', pronunciation: '/ˈdeɪtə ˈpraɪvəsi/', meaning: 'bảo mật quyền riêng tư dữ liệu', example: 'Protect customer data privacy strictly.' },
      { word: 'human-in-the-loop', pronunciation: '/ˈhjuːmən ɪn ðə luːp/', meaning: 'luôn có con người kiểm duyệt cuối', example: 'Keep a human-in-the-loop for emails.' },
      { word: 'verify', pronunciation: '/ˈverɪfaɪ/', meaning: 'kiểm chứng lại độ chính xác', example: 'Always verify AI-generated code.' },
      { word: 'inaccurate', pronunciation: '/ɪnˈækjərət/', meaning: 'không chính xác', example: 'AI outputs can be inaccurate.' },
      { word: 'confidential', pronunciation: '/ˌkɑːnfɪˈdenʃl/', meaning: 'bảo mật, tuyệt mật', example: 'Never paste confidential data publicly.' },
      { word: 'guideline', pronunciation: '/ˈɡaɪdlaɪn/', meaning: 'hướng dẫn quy tắc sử dụng', example: 'Publish clear AI usage guidelines.' },
    ],
    expressions: [
      { sentence: 'Never paste confidential customer data into public AI tools.', translation: 'Tuyệt đối không dán dữ liệu mật của khách hàng vào công cụ AI công cộng.', usage: 'Quy tắc an toàn dữ liệu hàng đầu.' },
      { sentence: 'Engineers must review and verify every line of AI-suggested code.', translation: 'Kỹ sư phải rà soát và kiểm chứng từng dòng code do AI gợi ý.', usage: 'Đặt trách nhiệm kiểm soát chất lượng.' },
      { sentence: 'We keep a human-in-the-loop before sending any client message.', translation: 'Chúng tôi luôn có người kiểm duyệt trước khi gửi mọi tin nhắn cho khách.', usage: 'Nêu nguyên tắc kiểm duyệt an toàn.' },
      { sentence: 'We approved enterprise accounts with strict data-privacy guarantees.', translation: 'Chúng tôi chỉ duyệt tài khoản doanh nghiệp có cam kết bảo mật dữ liệu chặt chẽ.', usage: 'Giải pháp an toàn thay vì cấm hoàn toàn.' },
    ],
    grammar: {
      topic: 'Balanced Governance ("While AI speeds up X, we must still ensure Y")',
      explanation: 'Dùng "While [lợi ích], we must still [quy tắc an toàn]" để thể hiện tư duy lãnh đạo vừa cởi mở công nghệ vừa chặt chẽ bảo mật.',
      examples: [
        'While AI drafts replies fast, agents must verify facts.',
        'Employees may use approved enterprise tools, provided no PII is exposed.',
        'Always treat generated answers as a starting draft.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to an IT & Legal AI governance discussion and note the 3 mandatory rules agreed for staff.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 AI safety & governance sentences accurately.',
      ],
      target: '5 AI governance & privacy lines',
      sentences: [
        'Never paste confidential records into tools.',
        'Always verify generated code before merging.',
        'Keep a human-in-the-loop for approvals.',
        'AI outputs can sometimes be inaccurate.',
        'Use approved enterprise plans for privacy.',
      ],
    },
    shadowing: {
      instructions: [
        'Speak firmly and thoughtfully—security governance requires calm clarity.',
        'Shadow all 5 sentences cleanly.',
      ],
      target: '5 balanced AI-governance statements',
      connectedSpeechTip: '"Confidential" stresses the third syllable: con-fi-DEN-tial (/ˌkɑːnfɪˈdenʃl/).',
    },
    speaking: {
      questions: [
        'What 3 rules should every IT department set for safe AI use at work?',
      ],
      tasks: [
        'Deliver a 60-second AI safety briefing to your engineering team covering data privacy, enterprise accounts, code verification, and human-in-the-loop.',
      ],
    },
    parroto: {
      grammar: 'Balanced Concession ("While..., we must still...").',
      dictation: 'Transcribe 5 sentences on AI privacy and verification rules.',
      shadowing: 'Shadow a 3.5-minute AI security governance meeting.',
      speaking: 'State your team’s 3-point AI safety policy aloud in 60 seconds.',
    },
    outcome: 'You can discuss AI data privacy, accuracy verification, and safe enterprise governance clearly.',
  },
  {
    day: 139,
    phase: 5,
    title: 'Discussing Data, Metrics & Reports',
    topic: 'Interpreting dashboards, trends, KPIs & anomalies',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Describe trends on IT dashboards (steady growth, sudden drop, plateau, spike).',
      'Explain what metrics mean for team performance rather than just reading numbers.',
      'Spot misleading averages or data anomalies when discussing reports.',
    ],
    vocabulary: [
      { word: 'trend', pronunciation: '/trend/', meaning: 'xu hướng biến động theo thời gian', example: 'Look at the three-month ticket trend.' },
      { word: 'metric', pronunciation: '/ˈmetrɪk/', meaning: 'chỉ số đo lường', example: 'Track resolution time as a key metric.' },
      { word: 'anomaly', pronunciation: '/əˈnɑːməli/', meaning: 'điểm dữ liệu bất thường', example: 'Investigate Tuesday’s traffic anomaly.' },
      { word: 'steady', pronunciation: '/ˈstedi/', meaning: 'đều đặn, ổn định', example: 'We saw steady improvement in speed.' },
      { word: 'plateau', pronunciation: '/plæˈtoʊ/', meaning: 'chững lại đi ngang', example: 'User growth plateaued last month.' },
      { word: 'insight', pronunciation: '/ˈɪnsaɪt/', meaning: 'nhận định sâu sắc rút ra từ số liệu', example: 'Share the main insight, not raw tables.' },
    ],
    expressions: [
      { sentence: 'Ticket volume stayed steady, while resolution time dropped by 20%.', translation: 'Lượng ticket giữ ổn định, trong khi thời gian xử lý giảm 20%.', usage: 'Đọc kết hợp 2 chỉ số trên báo cáo.' },
      { sentence: 'Tuesday’s spike looks like a one-time anomaly after maintenance.', translation: 'Mức tăng vọt hôm thứ Ba có vẻ là bất thường đơn lẻ sau bảo trì.', usage: 'Giải thích số liệu dị biệt trên biểu đồ.' },
      { sentence: 'The main insight from this chart is that onboarding bugs dropped.', translation: 'Điểm rút ra chính từ biểu đồ này là lỗi nhân sự mới đã giảm.', usage: 'Diễn giải ý nghĩa thay vì chỉ đọc số.' },
      { sentence: 'Let’s track median response time rather than just the average.', translation: 'Hãy theo dõi trung vị thời gian phản hồi thay vì chỉ xem trung bình.', usage: 'Nhận xét chuyên sâu về độ chính xác báo cáo.' },
    ],
    grammar: {
      topic: 'Trend Verbs & Adjectives ("steadily declined", "remained flat", "peaked at")',
      explanation: 'Dùng cặp Động từ + Trạng từ (declined steadily / grew rapidly) hoặc "remained + tính từ" (remained flat / remained stable) để mô tả biểu đồ cực kỳ tự nhiên.',
      examples: [
        'Support backlog declined steadily over Q2.',
        'Server uptime remained above 99.95%.',
        'Error rates peaked at 3% before the patch.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a monthly IT metrics review and note the trend for: Ticket Volume, Resolution Time, Uptime, and the Tuesday Anomaly.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 data & metrics reporting lines accurately.',
      ],
      target: '5 dashboard & KPI trend lines',
      sentences: [
        'Ticket volume remained steady all month.',
        'Resolution time declined steadily by twenty percent.',
        'Tuesday showed one clear data anomaly.',
        'Highlight key insights from your report.',
        'Median latency is below three hundred.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "anomaly" (/əˈnɑːməli/) and "median" (/ˈmiːdiən/) cleanly.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 analytical metric-review statements',
      connectedSpeechTip: '"Steadily" has three clear beats (STEAD-i-ly), and "peaked at" links as /piːkt æt/.',
    },
    speaking: {
      questions: [
        'What are the top 3 IT metrics you review every month?',
      ],
      tasks: [
        'Walk through a 60-second imaginary monthly IT dashboard aloud describing 1 steady trend, 1 improvement %, 1 anomaly, and 1 key insight.',
      ],
    },
    parroto: {
      grammar: 'Describing Trends (Verb + Adverb / Remained + Adj).',
      dictation: 'Transcribe 5 sentences interpreting KPI trends and anomalies.',
      shadowing: 'Shadow a 3.5-minute monthly IT metrics review.',
      speaking: 'Present a 60-second monthly IT dashboard summary with insights aloud.',
    },
    outcome: 'You can interpret IT dashboards, explain trends and anomalies, and extract clear business insights.',
  },
  {
    day: 140,
    phase: 5,
    title: 'Weekly Review and Speaking Test',
    topic: 'Week 20 Consolidation: Process Improvements, Ideas, Automation, AI & Data',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Review process improvements, new ideas/PoCs, automation, practical AI, AI governance, and metrics from Days 134–139.',
      'Pass a 3.5-minute modernization & AI planning listening test.',
      'Deliver a cohesive 2-minute innovation & data pitch.',
    ],
    vocabulary: [
      { word: 'turnaround time', pronunciation: '/ˈtɜːrnəraʊnd taɪm/', meaning: 'thời gian hoàn tất quy trình', example: 'Cut turnaround time in half.' },
      { word: 'proof of concept', pronunciation: '/pruːf əv ˈkɑːnsept/', meaning: 'thử nghiệm PoC', example: 'Run a one-week PoC first.' },
      { word: 'automate', pronunciation: '/ˈɔːtəmeɪt/', meaning: 'tự động hóa', example: 'Automate repetitive checks.' },
      { word: 'human-in-the-loop', pronunciation: '/ˈhjuːmən ɪn ðə luːp/', meaning: 'con người kiểm duyệt cuối', example: 'Keep human-in-the-loop review.' },
      { word: 'insight', pronunciation: '/ˈɪnsaɪt/', meaning: 'nhận định từ số liệu', example: 'Share actionable data insights.' },
    ],
    expressions: [
      { sentence: 'By automating intake forms, we’ll cut turnaround time in half.', translation: 'Bằng cách tự động hóa biểu mẫu tiếp nhận, ta sẽ giảm một nửa thời gian xử lý.', usage: 'Nêu lợi ích cải tiến.' },
      { sentence: 'Let’s run a one-week AI PoC with strict data privacy rules.', translation: 'Hãy chạy thử nghiệm PoC AI một tuần với quy tắc bảo mật dữ liệu chặt chẽ.', usage: 'Đề xuất thử nghiệm an toàn.' },
      { sentence: 'The key insight from our metrics is steady speed improvement.', translation: 'Nhận định chính từ số liệu là tốc độ được cải thiện đều đặn.', usage: 'Tổng kết báo cáo số liệu.' },
    ],
    grammar: {
      topic: 'Week 20 Grammar Check: By + V-ing, Whenever, While Concession & Trend Adverbs',
      explanation: 'Ôn lại cách nói cơ chế ("By + V-ing"), quy tắc tự động ("Whenever..."), cân bằng bảo mật AI ("While..., we must still..."), và mô tả biểu đồ ("steadily improved").',
      examples: [
        'By removing manual steps, human error drops sharply.',
        'Whenever a ticket arrives, AI drafts a summary.',
        'While AI saves time, engineers must verify output.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 20 Listening Test)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen twice without transcript to a 3.5-minute IT modernization pitch.',
        'Capture: (1) Manual bottleneck, (2) Automation/AI PoC proposal, (3) Privacy safeguard, (4) Expected metric improvement.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 Week 20 modernization & data sentences accurately.',
      ],
      target: 'Week 20 accuracy test (5 sentences)',
      sentences: [
        'Manual entry remains slow and error-prone.',
        'Run a one-week proof of concept.',
        'Whenever forms pass, scripts run automatically.',
        'Always verify AI output before shipping.',
        'Resolution time declined steadily this quarter.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 3.5-minute modernization pitch with confident, forward-looking energy.',
      ],
      target: '3.5-minute process, AI & metrics pitch',
      connectedSpeechTip: 'Practice smooth stress shifts across "automate / automation" and "error-prone / turnaround".',
    },
    speaking: {
      questions: [
        'How would you pitch an AI or workflow automation PoC to leadership while addressing privacy concerns?',
      ],
      tasks: [
        'Week 20 Speaking Test: Deliver a 2-minute innovation pitch covering a manual bottleneck, a proposed automation/AI PoC, 2 privacy/human-in-the-loop rules, and how metrics will measure success.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Mechanism Clauses & Trend Descriptions.',
      dictation: 'Complete 1 Week 20 modernization dictation check.',
      shadowing: 'Shadow 1 full 3.5-minute automation & AI pitch.',
      speaking: 'Record a 2-minute innovation, AI governance & KPI pitch aloud.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Follow a 3.5-minute process, automation, AI, and metrics discussion cleanly.',
      dictationTest: 'Score ≥ 90% on 5 Week 20 sentences.',
      shadowingCheck: 'Articulate multi-syllable innovation & data terms fluently.',
      speakingTest: 'Deliver a 2-minute innovation + safety governance + KPI pitch.',
      vocabularyGrammarReview: 'Use "error-prone", "PoC", "human-in-the-loop", and "anomaly" naturally.',
      selfEvaluation: [
        'I can pitch process improvements, automation, and safe AI adoption clearly in English.',
      ],
    },
    outcome: 'You have completed Week 20 and can lead modern IT process, automation, AI, and metric discussions.',
  },
  {
    day: 141,
    phase: 5,
    title: 'Explaining Major System Changes',
    topic: 'Change management: why we’re changing, what changes & transition help',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Communicate major system migrations or workflow changes clearly to employees.',
      'Address resistance to change with empathy, training, and clear transition dates.',
      'Understand 3–4 minute change-management town halls.',
    ],
    vocabulary: [
      { word: 'transition', pronunciation: '/trænˈzɪʃn/', meaning: 'giai đoạn chuyển đổi', example: 'Support staff during the transition.' },
      { word: 'retire / sunset', pronunciation: '/rɪˈtaɪər / ˈsʌnset/', meaning: 'ngừng sử dụng hệ thống cũ', example: 'We will sunset the old portal.' },
      { word: 'migration', pronunciation: '/maɪˈɡreɪʃn/', meaning: 'chuyển đổi sang hệ thống mới', example: 'Email migration starts next weekend.' },
      { word: 'resistance', pronunciation: '/rɪˈzɪstəns/', meaning: 'sự ngại thay đổi', example: 'Expect some initial user resistance.' },
      { word: 'office hours', pronunciation: '/ˈɔːfɪs ˈaʊərz/', meaning: 'khung giờ trực giải đáp hỗ trợ', example: 'IT will host drop-in office hours.' },
      { word: 'seamless', pronunciation: '/ˈsiːmləs/', meaning: 'liền mạch, không gián đoạn', example: 'Make the switch as seamless as possible.' },
    ],
    expressions: [
      { sentence: 'Starting July 1st, we are transitioning from Tool A to Tool B.', translation: 'Từ ngày 1/7, chúng ta sẽ chuyển đổi từ Công cụ A sang Công cụ B.', usage: 'Thông báo chuyển đổi hệ thống rõ mốc ngày.' },
      { sentence: 'We’re sunsetting the legacy system because it lacks security support.', translation: 'Chúng tôi ngừng dùng hệ thống cũ vì nó không còn được hỗ trợ bảo mật.', usage: 'Giải thích "Vì sao phải đổi" để nhân viên đồng thuận.' },
      { sentence: 'To make this seamless, IT is running live drop-in office hours.', translation: 'Để quá trình diễn ra suôn sẻ, IT sẽ mở khung giờ trực hỗ trợ trực tiếp.', usage: 'Cam kết đồng hành hỗ trợ người dùng.' },
      { sentence: 'Your old history will stay readable in archive mode.', translation: 'Dữ liệu cũ của bạn vẫn có thể xem lại ở chế độ lưu trữ.', usage: 'Trấn an nỗi lo mất dữ liệu.' },
    ],
    grammar: {
      topic: 'Change Comms Sequence ("Why we’re changing → What stays the same → How we’ll support you")',
      explanation: 'Khi thông báo thay đổi lớn, luôn kết hợp "Even though [hệ thống đổi], [dữ liệu/quyền lợi cũ vẫn được giữ]" để giảm lo lắng cho nhân viên.',
      examples: [
        'Even though the interface changes, your existing logins remain valid.',
        'We will keep the old tool read-only for 30 days.',
        'Video walkthroughs are available starting today.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to an IT Manager announcing a company-wide email/chat migration and note: Why, Sunset date, Archive safety, and Support office hours.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 change-communication sentences accurately.',
      ],
      target: '5 system-change communication lines',
      sentences: [
        'We are sunsetting the legacy portal.',
        'Migration starts next Saturday morning cleanly.',
        'Existing files remain safe in archive.',
        'IT will host daily office hours.',
        'Our goal is a seamless transition.',
      ],
    },
    shadowing: {
      instructions: [
        'Use a warm, reassuring, transparent tone suitable for company-wide announcements.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 reassuring change-management lines',
      connectedSpeechTip: '"As seamless as possible" keeps light "as" (/əz ˈsiːmləs əz ˈpɑːsəbl/).',
    },
    speaking: {
      questions: [
        'Why do employees resist new IT tools, and how can an IT Manager reduce that resistance?',
      ],
      tasks: [
        'Deliver a 60-second change announcement moving the company to a new ticketing or HR tool: Why we’re changing, Migration date, Data safety, and Support office hours.',
      ],
    },
    parroto: {
      grammar: 'Reassuring Concession ("Even though..., your X remains...").',
      dictation: 'Transcribe 5 sentences announcing major IT system changes.',
      shadowing: 'Shadow a 3.5-minute system migration town-hall briefing.',
      speaking: 'Announce an upcoming company-wide tool migration reassuringly aloud.',
    },
    outcome: 'You can communicate major system changes transparently while reducing user resistance.',
  },
  {
    day: 142,
    phase: 5,
    title: 'Handling Unexpected Situations Calmly',
    topic: 'Thinking on your feet when demos fail, vendors cancel, or plans shift',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Respond smoothly when sudden surprises happen live (broken demo, sick presenter, sudden executive question).',
      'Buy 5 seconds gracefully to think without awkward silence ("That’s a great question—let me break that down...").',
      'Pivot calmly to Plan B.',
    ],
    vocabulary: [
      { word: 'pivot', pronunciation: '/ˈpɪvət/', meaning: 'xoay chuyển nhanh sang phương án khác', example: 'Let’s pivot to our backup slides.' },
      { word: 'hiccup', pronunciation: '/ˈhɪkʌp/', meaning: 'trục trặc nhỏ bất ngờ', example: 'We hit a minor technical hiccup.' },
      { word: 'on the fly', pronunciation: '/ɑːn ðə flaɪ/', meaning: 'ứng biến ngay tại chỗ', example: 'Adjust the agenda on the fly.' },
      { word: 'offhand', pronunciation: '/ˌɔːfˈhænd/', meaning: 'nhớ ngay trong đầu không cần tra', example: 'I don’t have exact numbers offhand.' },
      { word: 'follow up', pronunciation: '/ˈfɑːloʊ ʌp/', meaning: 'kiểm tra và gửi lại sau', example: 'I’ll follow up right after.' },
      { word: 'backup plan', pronunciation: '/ˈbækʌp plæn/', meaning: 'phương án dự phòng', example: 'Always keep a recorded video backup.' },
    ],
    expressions: [
      { sentence: 'Looks like we hit a minor hiccup—let me switch to our backup recording.', translation: 'Có vẻ gặp trục trặc nhỏ rồi—để tôi chuyển sang video dự phòng nhé.', usage: 'Xử lý bình tĩnh khi demo trực tiếp bị lỗi.' },
      { sentence: 'I don’t have the exact figure offhand, but I’ll verify and send it by 3 p.m.', translation: 'Tôi chưa có con số chính xác ngay trong đầu, nhưng sẽ kiểm tra và gửi lại trước 3 giờ chiều.', usage: 'Trả lời trung thực, chuyên nghiệp khi bị hỏi bất ngờ.' },
      { sentence: 'Let’s pivot quickly since the client’s schedule just changed.', translation: 'Mình xoay chuyển nhanh một chút vì lịch của khách vừa thay đổi.', usage: 'Điều hướng nhóm ứng biến.' },
      { sentence: 'Give me just a second to pull up the right chart.', translation: 'Cho tôi một giây để mở đúng biểu đồ lên nhé.', usage: 'Câu đệm tự nhiên câu giờ hợp lý.' },
    ],
    grammar: {
      topic: 'Honest Bridge Phrases ("I don’t have X offhand, so I will...", "Rather than guessing...")',
      explanation: 'Khi không biết câu trả lời ngay lúc họp, tuyệt đối không đoán bừa. Dùng: "Rather than guessing, let me confirm the exact number and email you right after."',
      examples: [
        'Rather than guessing, I’ll double-check with Infra.',
        'While the server restarts, let’s review slide three.',
        'That’s a great question—let me break my answer into two parts.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a live product demo where staging goes down and a director asks an unexpected budget question—note how smoothly the IT Manager handles both.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 unexpected-situation recovery lines accurately.',
      ],
      target: '5 composure & improvisation lines',
      sentences: [
        'We hit a minor technical hiccup.',
        'Let’s pivot to our backup slides.',
        'I do not know that offhand.',
        'Rather than guessing, I will confirm.',
        'Adjust the meeting agenda on the fly.',
      ],
    },
    shadowing: {
      instructions: [
        'Sound relaxed and confident—a minor smile in your voice makes surprises look effortless.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 poised recovery phrases',
      connectedSpeechTip: '"On the fly" and "right after" flow naturally when spoken calmly without rushing.',
    },
    speaking: {
      questions: [
        'Your live demo freezes in front of a foreign director. What do you say in the next 15 seconds?',
        'Someone asks you a detailed cost number you didn’t memorize. How do you respond?',
      ],
      tasks: [
        'Practice 3 rapid improvisation responses aloud: (1) Demo freezes, (2) Unknown number asked, (3) Key speaker is late by 10 minutes.',
      ],
    },
    parroto: {
      grammar: 'Professional Honesty ("Rather than guessing..." / "Offhand").',
      dictation: 'Transcribe 5 sentences handling live surprises calmly.',
      shadowing: 'Shadow a 3.5-minute meeting with live technical hiccups.',
      speaking: 'Respond aloud to 3 sudden meeting surprises in 15–20 seconds each.',
    },
    outcome: 'You can handle live hiccups, unexpected questions, and sudden changes with calm professionalism.',
  },
  {
    day: 143,
    phase: 5,
    title: 'Giving Constructive Performance Feedback',
    topic: '1-on-1 coaching conversations using Situation–Behavior–Impact (SBI)',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Deliver deeper performance feedback using the Situation–Behavior–Impact (SBI) model.',
      'Discuss missed commitments or communication gaps constructively without personal criticism.',
      'Listen to 1-on-1 coaching conversations in 3–4 minute audios.',
    ],
    vocabulary: [
      { word: 'expectation', pronunciation: '/ˌekspekˈteɪʃn/', meaning: 'kỳ vọng công việc', example: 'Clarify role expectations early.' },
      { word: 'pattern', pronunciation: '/ˈpætərn/', meaning: 'thói quen lặp đi lặp lại', example: 'I noticed a pattern of late updates.' },
      { word: 'accountability', pronunciation: '/əˌkaʊntəˈbɪləti/', meaning: 'tinh thần chịu trách nhiệm', example: 'Encourage ownership and accountability.' },
      { word: 'supportive', pronunciation: '/səˈpɔːrtɪv/', meaning: 'mang tính hỗ trợ, nâng đỡ', example: 'Keep feedback honest and supportive.' },
      { word: 'concrete', pronunciation: '/ˈkɑːnkriːt/', meaning: 'cụ thể, rõ ràng', example: 'Give concrete examples, not vague labels.' },
      { word: 'follow-through', pronunciation: '/ˈfɑːloʊ θruː/', meaning: 'theo đuổi làm đến nơi đến chốn', example: 'Work on stronger follow-through.' },
    ],
    expressions: [
      { sentence: 'During yesterday’s call, interrupting QA made them hesitate to share bugs.', translation: 'Trong cuộc gọi hôm qua, việc ngắt lời QA khiến họ ngại báo lỗi.', usage: 'Áp dụng SBI: Tình huống + Hành vi + Tác động.' },
      { sentence: 'I want to share this because I know you can grow into a tech lead.', translation: 'Tôi góp ý việc này vì tôi biết bạn có thể phát triển lên tech lead.', usage: 'Khích lệ tiềm năng trước khi góp ý thẳng.' },
      { sentence: 'What got in the way of updating the ticket before five?', translation: 'Điều gì đã cản trở bạn cập nhật ticket trước 5 giờ chiều vậy?', usage: 'Hỏi mở tìm nguyên nhân thay vì trách móc.' },
      { sentence: 'Let’s check back in two weeks to see how this goes.', translation: 'Hai tuần nữa mình cùng xem lại tiến triển của việc này nhé.', usage: 'Hẹn theo dõi cải thiện.' },
    ],
    grammar: {
      topic: 'Objective SBI Framing (Observation + Impact, Avoiding "Always / Never")',
      explanation: 'Khi góp ý nhân sự, tránh từ quy chụp như "You always forget...". Thay bằng sự việc cụ thể: "In the last two sprints, ..." + tác động ("which left QA waiting").',
      examples: [
        'In Monday’s demo, skipping slides confused Finance.',
        'When updates arrive late, downstream teams get blocked.',
        'How can I support you in improving this habit?',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a 3.5-minute 1-on-1 feedback meeting between an IT Manager and a Senior Dev and identify: Situation, Behavior, Impact, and Next Step.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 coaching & SBI feedback sentences accurately.',
      ],
      target: '5 1-on-1 performance feedback lines',
      sentences: [
        'Share concrete examples, not vague opinions.',
        'Late updates left QA teams waiting.',
        'What got in the way yesterday?',
        'Stronger follow-through helps you grow.',
        'Let’s review progress in two weeks.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep your voice caring, direct, and respectful—constructive feedback is an act of support.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 empathetic leadership feedback lines',
      connectedSpeechTip: '"Got in the way" links smoothly as /ɡɑːɾ ɪn ðə weɪ/.',
    },
    speaking: {
      questions: [
        'Why is describing specific Behavior and Impact better than saying "You have a bad attitude"?',
      ],
      tasks: [
        'Deliver a 60-second 1-on-1 feedback message to a senior dev who writes great code but skips documentation, leaving support unable to answer users.',
      ],
    },
    parroto: {
      grammar: 'Objective Past Observations & Open Coaching Questions.',
      dictation: 'Transcribe 5 sentences for 1-on-1 performance feedback.',
      shadowing: 'Shadow a 3.5-minute IT Manager 1-on-1 coaching session.',
      speaking: 'Deliver a concrete SBI feedback conversation aloud in 60 seconds.',
    },
    outcome: 'You can give clear, supportive, concrete performance feedback using the SBI model.',
  },
  {
    day: 144,
    phase: 5,
    title: 'Coaching and Mentoring Engineers',
    topic: 'Asking guiding questions instead of solving every problem yourself',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Coach junior and mid-level engineers to think through trade-offs themselves.',
      'Use open coaching questions ("What options have you considered?").',
      'Recognize growth moments in 3–4 minute mentoring calls.',
    ],
    vocabulary: [
      { word: 'mentor', pronunciation: '/ˈmentɔːr/', meaning: 'hướng dẫn, dìu dắt phát triển nghề nghiệp', example: 'Senior devs mentor junior hires.' },
      { word: 'think through', pronunciation: '/θɪŋk θruː/', meaning: 'suy nghĩ thấu đáo hết các khía cạnh', example: 'Help him think through the trade-offs.' },
      { word: 'autonomy', pronunciation: '/ɔːˈtɑːnəmi/', meaning: 'tính tự chủ trong công việc', example: 'Coaching builds real team autonomy.' },
      { word: 'pros and cons', pronunciation: '/proʊz ənd kɑːnz/', meaning: 'mặt lợi và hại', example: 'Weigh the pros and cons first.' },
      { word: 'grow into', pronunciation: '/ɡroʊ ˈɪntuː/', meaning: 'trưởng thành để đảm đương vai trò mới', example: 'She is growing into a team lead.' },
      { word: 'perspective', pronunciation: '/pərˈspektɪv/', meaning: 'góc nhìn rộng hơn', example: 'Consider the user’s perspective too.' },
    ],
    expressions: [
      { sentence: 'What approaches have you already considered for this?', translation: 'Bạn đã cân nhắc những hướng tiếp cận nào cho việc này rồi?', usage: 'Khuyến khích kỹ sư tự suy nghĩ trước khi hỏi sếp.' },
      { sentence: 'Which option would you choose if you owned the whole project?', translation: 'Nếu bạn là người chịu trách nhiệm toàn bộ dự án, bạn sẽ chọn phương án nào?', usage: 'Rèn tư duy làm chủ cho nhân viên.' },
      { sentence: 'I love that reasoning—try running a quick test on staging.', translation: 'Tôi rất thích lập luận đó—hãy thử chạy test nhanh trên staging đi.', usage: 'Ủng hộ quyết định đúng của nhân viên.' },
      { sentence: 'Have you thought about how Support will maintain this later?', translation: 'Bạn đã nghĩ đến việc đội Hỗ trợ sẽ bảo trì phần này sau này thế nào chưa?', usage: 'Mở rộng góc nhìn cho kỹ sư.' },
    ],
    grammar: {
      topic: 'Open Coaching Questions ("What do you think happens if...?", "How would you...")',
      explanation: 'Thay vì trả lời thay nhân viên ("Do X!"), người quản lý giỏi đặt câu hỏi bắt đầu bằng "What", "How", hoặc "Which" để nhân viên tự tìm ra đáp án.',
      examples: [
        'What options do you see from here?',
        'How would you explain this trade-off to Sales?',
        'Which risk worries you most right now?',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a mentoring call where a developer asks "Should I use Tool A or B?"—note how the manager coaches them to decide themselves.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 coaching-question lines accurately.',
      ],
      target: '5 engineering coaching & mentoring lines',
      sentences: [
        'What options have you considered already?',
        'Think through the long-term maintenance impact.',
        'Which approach feels safest for users?',
        'Coaching builds strong engineering autonomy.',
        'You are ready to own this.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep a curious, patient, encouraging tone on every open question.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 supportive mentoring questions',
      connectedSpeechTip: '"Think through" blends /k/ smoothly into /θ/, and "considered" ends with crisp /d/.',
    },
    speaking: {
      questions: [
        'Why is coaching better than giving every answer when managing IT teams?',
      ],
      tasks: [
        'Practice 4 open coaching questions aloud to guide a mid-level engineer choosing between two database designs.',
      ],
    },
    parroto: {
      grammar: 'Open-Ended Coaching Questions (What / How / Which).',
      dictation: 'Transcribe 5 mentoring and autonomy-building lines.',
      shadowing: 'Shadow a 3.5-minute IT Manager mentoring session.',
      speaking: 'Coach a simulated developer through a technical decision using 4 guiding questions.',
    },
    outcome: 'You can coach and mentor engineers using open questions that build ownership and autonomy.',
  },
  {
    day: 145,
    phase: 5,
    title: 'Participating in Long Architecture Debates',
    topic: 'Synthesizing viewpoints & steering 4-minute technical discussions',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Follow 3.5–4 minute multi-speaker technical debates without losing the main thread.',
      'Summarize two opposing engineering viewpoints neutrally before helping decide.',
      'Keep architecture debates practical and tied to timeline/business needs.',
    ],
    vocabulary: [
      { word: 'synthesize', pronunciation: '/ˈsɪnθəsaɪz/', meaning: 'tổng hợp các ý kiến lại', example: 'Let me synthesize both viewpoints.' },
      { word: 'over-engineer', pronunciation: '/ˌoʊvər endʒɪˈnɪr/', meaning: 'thiết kế quá phức tạp không cần thiết', example: 'Don’t over-engineer a simple tool.' },
      { word: 'pragmatic', pronunciation: '/præɡˈmætɪk/', meaning: 'thực tế, thực dụng hiệu quả', example: 'Take a pragmatic engineering approach.' },
      { word: 'consensus', pronunciation: '/kənˈsensəs/', meaning: 'sự đồng thuận chung', example: 'Are we reaching consensus on architecture?' },
      { word: 'revisit', pronunciation: '/ˌriːˈvɪzɪt/', meaning: 'xem xét lại sau (khi quy mô lớn hơn)', example: 'Revisit microservices next year.' },
      { word: 'two-way door', pronunciation: '/tuː weɪ dɔːr/', meaning: 'quyết định có thể đảo ngược sửa lại dễ dàng', example: 'This choice is a two-way door.' },
    ],
    expressions: [
      { sentence: 'Let me synthesize what I’m hearing from both sides.', translation: 'Để tôi tổng hợp lại những gì tôi đang nghe từ cả hai phía.', usage: 'Tổng kết trung lập giữa cuộc tranh luận.' },
      { sentence: 'Let’s stay pragmatic and avoid over-engineering for Day 1.', translation: 'Hãy giữ sự thực tế và tránh làm quá phức tạp ngay từ Ngày 1.', usage: 'Kéo kỹ sư về giải pháp vừa đủ dùng.' },
      { sentence: 'This is a reversible two-way door decision, so let’s move fast.', translation: 'Đây là quyết định có thể điều chỉnh lại sau, nên hãy tiến hành nhanh nhé.', usage: 'Phá thế bế tắc khi bàn quá lâu.' },
      { sentence: 'We can revisit scaling if traffic triples next year.', translation: 'Chúng ta có thể xem lại việc mở rộng nếu lưu lượng tăng gấp 3 năm sau.', usage: 'Hoãn tối ưu sớm chưa cần thiết.' },
    ],
    grammar: {
      topic: 'Synthesizing Viewpoints ("On one hand, X argues...; on the other hand, Y points out...")',
      explanation: 'Là IT Manager điều phối tranh luận kỹ thuật, dùng "On one hand... on the other hand..." để chứng tỏ bạn đã nghe thấu đáo cả 2 phe trước khi chốt.',
      examples: [
        'On one hand, microservices isolate faults; on the other hand, they double DevOps work.',
        'To reach consensus, let’s pick the simpler pragmatic option today.',
        'We can revisit this decision in six months.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a 4-minute debate (Monolith vs Microservices for a small internal tool) and note how the IT Manager synthesizes both sides and prevents over-engineering.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 technical-debate synthesis lines accurately.',
      ],
      target: '5 architecture debate & consensus lines',
      sentences: [
        'Let me synthesize both engineering views.',
        'Avoid over-engineering for initial launch traffic.',
        'Pick a clean, pragmatic architecture today.',
        'This choice remains easily reversible later.',
        'We reached consensus on starting simple.',
      ],
    },
    shadowing: {
      instructions: [
        'Speak with balanced neutrality when summarizing both sides, then crisp decisiveness on consensus.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 authoritative architecture-debate lines',
      connectedSpeechTip: '"Over-engineer" and "pragmatic" (/præɡˈmætɪk/) sound crisp with strong primary stress.',
    },
    speaking: {
      questions: [
        'How do you stop an engineering team from over-engineering a simple project?',
      ],
      tasks: [
        'Synthesize a 60-second debate between "Build complex scalable microservices" vs "Ship a clean modular monolith fast" and steer the team to consensus.',
      ],
    },
    parroto: {
      grammar: 'Balanced Synthesis ("On one hand... / On the other hand...").',
      dictation: 'Transcribe 5 sentences steering technical debates to consensus.',
      shadowing: 'Shadow a 4-minute engineering architecture debate.',
      speaking: 'Synthesize two competing technical proposals and guide consensus aloud.',
    },
    outcome: 'You can follow long technical debates, synthesize opposing views, and steer pragmatic consensus.',
  },
  {
    day: 146,
    phase: 5,
    title: 'Defending Decisions Under Questioning',
    topic: 'Answering skeptical executive or client questions calmly with facts',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Stay calm and confident when directors or clients challenge your technical choice or budget.',
      'Validate the questioner’s concern first, then respond with structured facts.',
      'Avoid defensive or emotional reactions in English.',
    ],
    vocabulary: [
      { word: 'valid concern', pronunciation: '/ˈvælɪd kənˈsɜːrn/', meaning: 'mối lo hoàn toàn hợp lý', example: 'That is a very valid concern.' },
      { word: 'back up', pronunciation: '/bæk ʌp/', meaning: 'chứng minh hậu thuẫn bằng số liệu', example: 'Data backs up our security choice.' },
      { word: 'stand behind', pronunciation: '/stænd bɪˈhaɪnd/', meaning: 'bảo vệ, chịu trách nhiệm về quyết định', example: 'I stand behind this timeline estimate.' },
      { word: 'alternative', pronunciation: '/ɔːlˈtɜːrnətɪv/', meaning: 'phương án thay thế', example: 'We evaluated three alternatives first.' },
      { word: 'safeguard', pronunciation: '/ˈseɪfɡɑːrd/', meaning: 'biện pháp bảo vệ phòng ngừa', example: 'Multiple safeguards are in place.' },
      { word: 'account for', pronunciation: '/əˈkaʊnt fɔːr/', meaning: 'tính đến, bao gồm cả', example: 'Our estimate accounts for UAT fixes.' },
    ],
    expressions: [
      { sentence: 'That’s a completely valid concern—let me explain how we accounted for it.', translation: 'Đó là mối lo hoàn toàn hợp lý—để tôi giải thích cách chúng tôi đã tính toán xử lý nó.', usage: 'Đón câu hỏi khó một cách bình tĩnh, tôn trọng.' },
      { sentence: 'We evaluated three alternatives before recommending this vendor.', translation: 'Chúng tôi đã đánh giá ba phương án thay thế trước khi đề xuất nhà cung cấp này.', usage: 'Chứng minh quyết định có cân nhắc kỹ.' },
      { sentence: 'Our cost estimate already accounts for migration and training.', translation: 'Dự toán chi phí của chúng tôi đã tính sẵn cả phần chuyển đổi và đào tạo.', usage: 'Giải tỏa nghi ngờ thiếu sót dự toán.' },
      { sentence: 'With these safeguards in place, I stand behind our launch plan.', translation: 'Với các biện pháp bảo vệ này, tôi tự tin bảo đảm cho kế hoạch ra mắt của chúng tôi.', usage: 'Thể hiện bản lĩnh chịu trách nhiệm.' },
    ],
    grammar: {
      topic: 'Validating + Explaining ("That’s a fair challenge. Here is why...")',
      explanation: 'Công thức 3 bước trả lời câu hỏi chất vấn: (1) Công nhận ("That’s a valid concern"), (2) Đưa bằng chứng ("We tested / evaluated..."), (3) Chốt bảo đảm ("With these safeguards...").',
      examples: [
        'I understand why the cost looks high; here is the three-year breakdown.',
        'We actually tested the cheaper option, and it failed under load.',
        'Our plan accounts for two full weeks of testing.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a tough Q&A session where a CFO challenges an IT security spend—note the 3 objections and how calmly the IT Manager answers each.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 calm Q&A defense lines accurately.',
      ],
      target: '5 confident Q&A defense lines',
      sentences: [
        'That is a very valid concern.',
        'We evaluated three alternatives beforehand.',
        'This quote accounts for user training.',
        'Strong safeguards protect our transition.',
        'Numbers clearly back up this decision.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep a steady, unshakeable, respectful tone—never raise pitch defensively.',
        'Shadow all 5 sentences cleanly.',
      ],
      target: '5 poised executive Q&A responses',
      connectedSpeechTip: '"Stand behind" drops the /d/ softly before /b/: /stæn bɪˈhaɪnd/.',
    },
    speaking: {
      questions: [
        'A CFO asks: "Why is this security upgrade costing $15,000 when we had zero hacks last year?" How do you respond calmly?',
      ],
      tasks: [
        'Respond to 2 tough challenges aloud (1 on budget cost, 1 on timeline buffer) using Valid Concern → Alternatives Evaluated → Safeguards/Data.',
      ],
    },
    parroto: {
      grammar: 'Validating & Defending with Evidence.',
      dictation: 'Transcribe 5 sentences defending IT budgets and plans.',
      shadowing: 'Shadow a 3.5-minute tough executive Q&A exchange.',
      speaking: 'Answer two challenging executive questions calmly in 60 seconds.',
    },
    outcome: 'You can defend technical and budget decisions calmly under tough questioning.',
  },
  {
    day: 147,
    phase: 5,
    title: 'Weekly Review and Listening Test',
    topic: 'Week 21 Consolidation: Change Comms, Surprises, Feedback, Coaching & Debates',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Review system changes, unexpected hiccups, SBI feedback, coaching, architecture debates, and defending decisions from Days 141–146.',
      'Pass a 4-minute complex workplace listening test.',
      'Handle tough spontaneous Q&A smoothly.',
    ],
    vocabulary: [
      { word: 'seamless', pronunciation: '/ˈsiːmləs/', meaning: 'liền mạch suôn sẻ', example: 'Ensure a seamless transition.' },
      { word: 'offhand', pronunciation: '/ˌɔːfˈhænd/', meaning: 'nhớ ngay trong đầu', example: 'I don’t have it offhand.' },
      { word: 'follow-through', pronunciation: '/ˈfɑːloʊ θruː/', meaning: 'làm đến nơi đến chốn', example: 'Improve ticket follow-through.' },
      { word: 'over-engineer', pronunciation: '/ˌoʊvər endʒɪˈnɪr/', meaning: 'thiết kế quá phức tạp', example: 'Avoid over-engineering simple apps.' },
      { word: 'valid concern', pronunciation: '/ˈvælɪd kənˈsɜːrn/', meaning: 'mối lo hợp lý', example: 'That is a valid concern.' },
    ],
    expressions: [
      { sentence: 'Even though the tool changes, your old history stays safe in archive.', translation: 'Dù công cụ thay đổi, lịch sử cũ của bạn vẫn an toàn trong kho lưu trữ.', usage: 'Truyền thông thay đổi.' },
      { sentence: 'Rather than guessing offhand, let me verify and follow up by three.', translation: 'Thay vì đoán mò ngay tại chỗ, để tôi kiểm tra và báo lại trước 3 giờ.', usage: 'Ứng biến câu hỏi bất ngờ.' },
      { sentence: 'That’s a valid concern; our estimate already accounts for migration.', translation: 'Đó là mối lo hợp lý; dự toán của chúng tôi đã tính sẵn phần chuyển đổi.', usage: 'Bảo vệ quyết định.' },
    ],
    grammar: {
      topic: 'Week 21 Grammar Check: Change Concessions, SBI Observations, Coaching & Q&A',
      explanation: 'Ôn lại toàn bộ cấu trúc giao tiếp cấp quản lý tuần 21: "Even though...", "Rather than guessing...", câu hỏi mở coaching, "On one hand / On the other hand", và công thức trả lời chất vấn.',
      examples: [
        'What approaches have you considered so far?',
        'On one hand it scales; on the other hand it adds complexity.',
        'That is a fair challenge—here is the data behind our choice.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 21 Listening Test)',
      audioLength: '4 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen twice without transcript to a 4-minute multi-topic management call covering migration comms, an architecture debate, and CFO pushback.',
        'Summarize all 3 outcomes without subtitles.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 Week 21 leadership lines accurately.',
      ],
      target: 'Week 21 accuracy test (5 sentences)',
      sentences: [
        'We are sunsetting the legacy portal.',
        'Rather than guessing, I will verify.',
        'What got in the way yesterday?',
        'Avoid over-engineering a simple internal tool.',
        'Strong safeguards protect our migration plan.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 4-minute discussion at full conversational speed.',
      ],
      target: '4-minute multi-topic leadership exchange',
      connectedSpeechTip: 'Notice your stamina sustaining clear American rhythm across full 4-minute passages!',
    },
    speaking: {
      questions: [
        'How do you announce a major tool change, mediate an architecture debate, and handle a surprise CFO question?',
      ],
      tasks: [
        'Week 21 Speaking Test: Deliver a 2-minute management simulation combining a migration announcement, an architecture synthesis, and a calm defense against a budget challenge.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Coaching, Synthesis & Executive Defense.',
      dictation: 'Complete 1 Week 21 dictation check.',
      shadowing: 'Shadow 1 full 4-minute leadership discussion.',
      speaking: 'Record a 2-minute change-management & Q&A simulation.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Follow a 4-minute normal-speed leadership discussion without losing key arguments.',
      dictationTest: 'Score ≥ 90% on 5 Week 21 sentences.',
      shadowingCheck: 'Keep calm, authoritative, and empathetic tone shifts across 4 minutes.',
      speakingTest: 'Sustain a 2-minute simulation covering change comms, synthesis, and Q&A defense.',
      vocabularyGrammarReview: 'Use "sunset", "offhand", "pragmatic", "valid concern", and "account for" naturally.',
      selfEvaluation: [
        'I can stay composed when challenged or surprised during an English meeting.',
      ],
    },
    outcome: 'You have completed Week 21 and built strong B1 management composure across debates and Q&A.',
  },
  {
    day: 148,
    phase: 5,
    title: 'Multi-Stakeholder Problem-Solving Simulation',
    topic: 'Balancing Engineering, Support & Finance in a 4-minute scenario',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Follow a 4-minute 3-person problem-solving meeting (IT + Support + Finance).',
      'Synthesize conflicting needs into one practical action plan.',
      'Respond naturally across problem diagnosis, impact, options, and commitment.',
    ],
    vocabulary: [
      { word: 'alignment', pronunciation: '/əˈlaɪnmənt/', meaning: 'sự đồng lòng thống nhất', example: 'Reach alignment across all three teams.' },
      { word: 'workaround', pronunciation: '/ˈwɜːrkəraʊnd/', meaning: 'giải pháp tạm thời', example: 'Support needs a safe workaround.' },
      { word: 'root cause', pronunciation: '/ruːt kɔːz/', meaning: 'nguyên nhân gốc rễ', example: 'Fix the root cause next sprint.' },
      { word: 'budget cap', pronunciation: '/ˈbʌdʒɪt kæp/', meaning: 'mức trần ngân sách', example: 'Stay under our monthly budget cap.' },
      { word: 'next steps', pronunciation: '/nekst steps/', meaning: 'các bước hành động tiếp theo', example: 'Confirm clear next steps before ending.' },
    ],
    expressions: [
      { sentence: 'Finance needs cost control, Support needs relief, and Eng needs stability.', translation: 'Tài chính cần kiểm soát chi phí, Hỗ trợ cần giảm tải, và Kỹ thuật cần ổn định.', usage: 'Tổng hợp nhu cầu các bên.' },
      { sentence: 'Here’s a plan that addresses all three concerns within budget.', translation: 'Đây là kế hoạch giải quyết cả ba mối quan tâm trong phạm vi ngân sách.', usage: 'Đề xuất giải pháp dung hòa toàn diện.' },
      { sentence: 'Let’s lock in who owns the workaround today and review progress Friday.', translation: 'Hãy chốt người phụ trách phương án tạm thời hôm nay và rà lại vào thứ Sáu.', usage: 'Xác nhận trách nhiệm sau khi đạt đồng thuận.' },
    ],
    grammar: {
      topic: 'Multi-Party Synthesis ("Balancing X, Y, and Z...")',
      explanation: 'Dùng cấu trúc song song tổng hợp 3 góc nhìn trước khi chốt giải pháp chung để mọi phòng ban thấy mình được lắng nghe.',
      examples: [
        'Support gets immediate relief via templates, while Engineering fixes the root API.',
        'Staying within the budget cap means running a targeted pilot first.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen to the complete 4-minute 3-way meeting once without transcript and write down each department’s core demand and the final compromise.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 complex stakeholder-alignment lines accurately.',
      ],
      target: '5 multi-stakeholder synthesis lines',
      sentences: [
        'Align all three departments before Friday.',
        'Support needs immediate relief from tickets.',
        'Stay strictly under our budget cap.',
        'Address the root cause next sprint.',
        'Everyone agreed on clear next steps.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 4-minute 3-way simulation smoothly, shifting naturally between speaking roles.',
      ],
      target: '4-minute cross-functional problem solving',
      connectedSpeechTip: 'Track fast speaker turns cleanly without losing key verbs and numbers.',
    },
    speaking: {
      questions: [
        'How do you align Finance, Support, and Engineering when all three want different things?',
      ],
      tasks: [
        'Deliver a 90-second closing synthesis for a 3-way meeting balancing Engineering stability, Support relief, and Finance’s budget cap.',
      ],
    },
    parroto: {
      grammar: 'Parallel Stakeholder Synthesis.',
      dictation: 'Transcribe 5 multi-party alignment lines.',
      shadowing: 'Shadow a 4-minute multi-stakeholder problem-solving meeting.',
      speaking: 'Deliver a 90-second 3-team alignment summary aloud.',
    },
    outcome: 'You can follow and synthesize multi-stakeholder problem-solving meetings fluently.',
  },
  {
    day: 149,
    phase: 5,
    title: 'Executive Problem & Solution Pitch Practice',
    topic: 'Polishing clarity, conciseness & B1 fluency before Phase 5 assessment',
    level: 'Strong A2 → B1',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Deliver a tight 2-minute Problem → Root Cause → Options → Business Impact → Recommendation pitch.',
      'Self-correct grammar or pronunciation smoothly without stopping.',
      'Prepare thoroughly for Day 150 Monthly Assessment.',
    ],
    vocabulary: [
      { word: 'bottom line', pronunciation: '/ˈbɑːtəm laɪn/', meaning: 'điểm mấu chốt nhất', example: 'The bottom line is faster delivery.' },
      { word: 'trade-off', pronunciation: '/ˈtreɪd ɔːf/', meaning: 'sự đánh đổi', example: 'Every option involves a clear trade-off.' },
      { word: 'scalability', pronunciation: '/ˌskeɪləˈbɪləti/', meaning: 'khả năng mở rộng', example: 'Cloud gives us future scalability.' },
      { word: 'payback', pronunciation: '/ˈpeɪbæk/', meaning: 'thời gian hoàn vốn', example: 'Estimated payback is five months.' },
      { word: 'alignment', pronunciation: '/əˈlaɪnmənt/', meaning: 'sự đồng thuận', example: 'Ask for leadership alignment today.' },
    ],
    expressions: [
      { sentence: 'To put it simply, fixing this bottleneck saves fifteen hours weekly.', translation: 'Nói đơn giản thì xử lý nút thắt này giúp tiết kiệm 15 giờ mỗi tuần.', usage: 'Chốt giá trị súc tích.' },
      { sentence: 'I recommend Option B, and I’d love your sign-off on a pilot.', translation: 'Tôi đề xuất Phương án B, và rất mong anh/chị duyệt cho chạy thử nghiệm.', usage: 'Kết thúc bài thuyết phục rõ hành động.' },
      { sentence: 'Before I wrap up, the key trade-off is two extra setup days for double the stability.', translation: 'Trước khi kết thúc, đánh đổi chính là thêm 2 ngày thiết lập để đổi lấy độ ổn định gấp đôi.', usage: 'Nêu rõ sự đánh đổi trước phần hỏi đáp.' },
    ],
    grammar: {
      topic: 'Smooth Self-Correction & Fluency Polishing ("Excuse me, I mean...", "What I mean is...")',
      explanation: 'Khi nói dài 2 phút ở trình độ B1, nếu lỡ nhầm thì hoặc từ vựng, đừng im bặt—hãy sửa mượt ngay trong câu ("Yesterday we fix—sorry, we fixed...") và đi tiếp tự nhiên.',
      examples: [
        'It cost—or rather, it saves—twenty hours a month.',
        'In other words, payback takes less than half a year.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen once to a polished 2-minute executive pitch + 1.5-minute Q&A and evaluate its structure.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 executive pitch lines cleanly.',
      ],
      target: '5 executive pitch polish lines',
      sentences: [
        'The bottom line is higher reliability.',
        'Every technical option carries clear trade-offs.',
        'Estimated payback takes under six months.',
        'Future scalability justifies this modest investment.',
        'We seek alignment for Monday’s pilot.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the polished 2-minute executive pitch twice without looking at any notes.',
      ],
      target: '2-minute executive pitch fluency benchmark',
      connectedSpeechTip: 'Focus on natural rhythm, strong verb stress, and calm breathing pauses between sections.',
    },
    speaking: {
      questions: [
        'What real problem in your IT department deserves a 2-minute executive solution pitch right now?',
      ],
      tasks: [
        'Record a full 2-minute unscripted pitch on a real problem in your workplace, then listen back and note 1 strength + 1 thing to polish tomorrow.',
      ],
    },
    parroto: {
      grammar: 'Fluency Polishing & Self-Repair Techniques.',
      dictation: 'Transcribe 5 polished executive pitch sentences.',
      shadowing: 'Shadow a 3.5-minute executive pitch and Q&A.',
      speaking: 'Record and self-review a 2-minute problem-to-recommendation pitch.',
    },
    outcome: 'You can deliver polished 2-minute analytical pitches and self-correct smoothly in real time.',
  },
  {
    day: 150,
    phase: 5,
    title: 'Monthly Assessment: Phase 5 Complete',
    topic: 'Phase 5 Comprehensive Evaluation (Days 121–150)',
    level: 'B1 Core Fluency Achieved',
    duration: 60,
    lessonType: 'monthly_assessment',
    objectives: [
      'Assess listening comprehension across 3–4 minute normal-speed analytical and debate discussions.',
      'Evaluate spoken fluency across root cause, comparing options, business impact, AI/automation, and Q&A defense.',
      'Confirm readiness for Phase 6: Professional Communication & Leadership (Days 151–180).',
    ],
    vocabulary: [
      { word: 'intermittent', pronunciation: '/ˌɪntərˈmɪtənt/', meaning: 'chập chờn', example: 'Diagnose intermittent latency spikes.' },
      { word: 'which led to', pronunciation: '/wɪtʃ led tuː/', meaning: 'điều đó dẫn đến', example: 'Logs filled up, which led to downtime.' },
      { word: 'feasible', pronunciation: '/ˈfiːzəbl/', meaning: 'khả thi', example: 'Propose a feasible phased rollout.' },
      { word: 'technical debt', pronunciation: '/ˈteknɪkl det/', meaning: 'nợ kỹ thuật', example: 'Address technical debt steadily.' },
      { word: 'valid concern', pronunciation: '/ˈvælɪd kənˈsɜːrn/', meaning: 'mối lo hợp lý', example: 'That is a completely valid concern.' },
    ],
    expressions: [
      { sentence: 'The root cause was an unindexed query, which led to timeouts during peak hours.', translation: 'Nguyên nhân gốc là một truy vấn thiếu chỉ mục, dẫn đến quá giờ chờ vào giờ cao điểm.', usage: 'Phân tích nguyên nhân.' },
      { sentence: 'Compared to custom development, SaaS lowers upfront cost and launches faster.', translation: 'So với tự phát triển, SaaS giảm chi phí đầu và ra mắt nhanh hơn.', usage: 'So sánh giải pháp.' },
      { sentence: 'While AI accelerates ticket triage, we keep a human-in-the-loop for privacy.', translation: 'Dù AI tăng tốc phân loại ticket, ta vẫn giữ người kiểm duyệt để bảo mật.', usage: 'Định hướng AI an toàn.' },
    ],
    grammar: {
      topic: 'Phase 5 Complete Grammar Review',
      explanation: 'Kiểm tra ngữ pháp thảo luận chuyên sâu Giai đoạn 5: Hedging ("seems to / tends to"), Chuỗi nhân quả ("which led to / resulting in"), So sánh đối chiếu ("Compared to / Whereas"), Điều kiện đàm phán ("What we can... provided that..."), "By + V-ing", và Nhượng bộ ("While..., we must still...").',
      examples: [
        'Based on benchmarks, benefits outweigh migration effort.',
        'Given our hiring freeze, consolidating tools saves 20%.',
        'I hear your concern; going forward, let’s align earlier.',
      ],
    },
    listening: {
      duration: '15 minutes (Phase 5 Listening Exam)',
      audioLength: '4 minutes',
      speed: 'Normal American English',
      instructions: [
        'Listen twice without subtitles to a 4-minute multi-speaker problem-solving & AI automation review.',
        'Record: (1) Root cause chain, (2) Business impact, (3) Option comparison & recommendation, (4) Privacy rule & CFO Q&A outcome.',
      ],
    },
    dictation: {
      instructions: [
        'Complete the Phase 5 Dictation Exam: 6 complex analytical & leadership sentences.',
        'Target ≥ 90% accuracy.',
      ],
      target: 'Monthly Assessment: 6 Phase 5 B1 lines',
      sentences: [
        'Bulk exports seem to trigger slowdowns.',
        'Retries piled up, resulting in outages.',
        'Compared to buying, building takes longer.',
        'Given budget constraints, consolidate duplicate tools.',
        'While AI helps, always verify accuracy.',
        'That concern is valid—safeguards exist.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow a 4-minute analytical workplace debate without transcript.',
      ],
      target: 'Full 4-minute B1 problem-solving passage',
      connectedSpeechTip: 'Listen back to your shadowing vs original audio—notice how much smoother your rhythm, linking, and natural pauses have become!',
    },
    speaking: {
      questions: [
        'Explain a complex technical issue from symptom to root cause and business impact.',
        'Compare two solutions and pitch a data-backed recommendation (including automation or AI with privacy rules).',
        'Respond to one tough pushback question on cost or deadline.',
      ],
      tasks: [
        'Monthly Speaking Exam (3 minutes): Deliver a 3-minute unscripted B1 oral presentation & Q&A defense covering all 3 prompts above.',
      ],
    },
    parroto: {
      grammar: 'Phase 5 Comprehensive Grammar Review (B1 Discussion & Reasoning).',
      dictation: 'Complete 1 full 4-minute analytical workplace dictation exam.',
      shadowing: 'Shadow 1 full 4-minute problem-solving debate.',
      speaking: 'Complete a 3-minute B1 problem-solving & Q&A oral assessment.',
    },
    assessment: {
      type: 'monthly',
      listeningTest: 'Understand 85%+ of 3–4 minute normal-speed analytical discussions and multi-speaker debates.',
      dictationTest: 'Achieve ≥ 90% accuracy across complex cause-effect, comparative, and conditional sentences.',
      shadowingCheck: 'Maintain natural American intonation, clear emphasis, and calm composure over 4 minutes.',
      speakingTest: 'Deliver a fluent 3-minute problem-to-recommendation briefing and handle skeptical pushback.',
      vocabularyGrammarReview: 'Use hedging, cause chains, comparisons, negotiation framing, and AI/automation terms naturally.',
      selfEvaluation: [
        'I can explain technical root causes and business impact clearly without translating in my head.',
        'I can compare options, negotiate deadlines, mediate conflicts, and defend decisions calmly.',
        'I am ready for Phase 6 (Days 151–180): full executive & international workplace simulations!',
      ],
      nextPhaseRecommendation:
        'Enter Phase 6 (Days 151–180: Professional Communication). Focus on 3–5 minute realistic meetings, leading sessions, presenting architecture & AI transformation, communicating with foreign managers and international customers, and completing the Day 180 full workplace simulation.',
    },
    outcome: 'Congratulations on completing Phase 5! You have reached B1 workplace problem-solving and discussion fluency.',
  },
];
