import type { Lesson } from '../types/curriculum';

export const PHASE_6_LESSONS: Lesson[] = [
  {
    day: 151,
    phase: 6,
    title: 'Leading a Daily Team Stand-up Meeting',
    topic: 'Opening, pacing, keeping updates crisp & unblocking engineers',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Open, pace, and close a 15-minute English stand-up smoothly as an IT Manager.',
      'Redirect off-topic deep dives politely into follow-up sidebars.',
      'Understand 3–4 minute fast multi-speaker stand-up recordings.',
    ],
    vocabulary: [
      { word: 'kick off', pronunciation: '/kɪk ɔːf/', meaning: 'bắt đầu cuộc họp', example: 'Let’s kick off today’s stand-up.' },
      { word: 'take offline', pronunciation: '/teɪk ˌɔːfˈlaɪn/', meaning: 'bàn riêng sau cuộc họp chung', example: 'Let’s take that debug session offline.' },
      { word: 'unblock', pronunciation: '/ʌnˈblɑːk/', meaning: 'gỡ vướng mắc', example: 'Who can unblock the QA environment?' },
      { word: 'on track', pronunciation: '/ɑːn træk/', meaning: 'đúng tiến độ', example: 'Are we still on track for Friday?' },
      { word: 'sidebar', pronunciation: '/ˈsaɪdbɑːr/', meaning: 'nhóm trao đổi riêng ngắn', example: 'Stay on for a quick sidebar after this.' },
    ],
    expressions: [
      { sentence: 'Good morning everyone—let’s kick things off with yesterday’s priorities.', translation: 'Chào cả nhà—chúng ta bắt đầu với các đầu việc ưu tiên hôm qua nhé.', usage: 'Mở đầu buổi stand-up tự nhiên và đúng giờ.' },
      { sentence: 'That’s an important detail; let’s take it offline right after stand-up.', translation: 'Chi tiết đó rất quan trọng; mình bàn riêng ngay sau stand-up nhé.', usage: 'Giữ cuộc họp không bị lan man.' },
      { sentence: 'Before we wrap up, does anyone have a blocker we need to clear today?', translation: 'Trước khi kết thúc, có ai đang gặp vướng mắc cần gỡ ngay hôm nay không?', usage: 'Chốt hành động trước khi kết thúc.' },
    ],
    grammar: {
      topic: 'Directive & Facilitation Phrasing ("Let’s...", "Could we...", "Before we wrap up...")',
      explanation: 'Khi điều phối họp nhóm tiếng Anh, dùng "Let’s + V" và câu hỏi mở ngắn giúp giữ nhịp chuyên nghiệp mà không tạo cảm giác ra lệnh cứng nhắc.',
      examples: [
        'Let’s hear from backend first, then move to QA.',
        'Could we park that architecture question for 2 PM?',
        'Before we wrap up, please update your ticket status.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3 minutes',
      speed: 'Natural American workplace pace',
      instructions: [
        'Listen once without transcript to a full 3-minute engineering stand-up led by an IT Manager.',
        'Note how the manager opens, interrupts politely, assigns follow-ups, and closes on time.',
      ],
    },
    dictation: {
      instructions: ['Write down 5 stand-up leadership sentences accurately.'],
      target: '5 meeting facilitation lines',
      sentences: [
        'Let’s kick things off right on time.',
        'Who would like to share updates first?',
        'Let’s take deep debugging offline afterward.',
        'Are there any blockers holding up QA?',
        'Great updates—have a productive morning, everyone.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the manager’s pacing, warm tone, and clear transitions.',
        'Repeat twice without transcript.',
      ],
      target: '3-minute stand-up leadership dialogue',
      connectedSpeechTip: '"Kick things off" links smoothly across words as /kɪk θɪŋz ɔːf/.',
    },
    speaking: {
      questions: [
        'How do you politely stop two developers from debating a bug for 20 minutes during stand-up?',
      ],
      tasks: [
        'Role-play leading a full 90-second stand-up: greet the team, call on 3 roles, redirect one deep topic offline, and assign one unblocking action.',
      ],
    },
    parroto: {
      grammar: 'Meeting Facilitation Phrases & Polite Interruptions.',
      dictation: 'Transcribe 5 daily stand-up leadership lines.',
      shadowing: 'Shadow a 3-minute multi-speaker engineering stand-up.',
      speaking: 'Lead a simulated 90-second stand-up aloud in full sentences.',
    },
    outcome: 'You can open, pace, redirect, and close daily English stand-ups confidently.',
  },
  {
    day: 152,
    phase: 6,
    title: 'Facilitating Productive Team Discussions',
    topic: 'Inviting quiet voices, summarizing consensus & confirming owners',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Balance participation across vocal and quieter engineers in English discussions.',
      'Paraphrase group agreement clearly and lock in next steps.',
      'Follow 3.5-minute team problem-solving meetings.',
    ],
    vocabulary: [
      { word: 'chime in', pronunciation: '/tʃaɪm ɪn/', meaning: 'tham gia góp ý', example: 'Feel free to chime in with ideas.' },
      { word: 'consensus', pronunciation: '/kənˈsensəs/', meaning: 'sự đồng thuận chung', example: 'Do we have consensus on this plan?' },
      { word: 'weigh in', pronunciation: '/weɪ ɪn/', meaning: 'đưa ra góc nhìn', example: 'I’d love security to weigh in here.' },
      { word: 'wrap up', pronunciation: '/ræp ʌp/', meaning: 'tóm tắt và kết thúc', example: 'Let’s wrap up with action items.' },
      { word: 'takeaway', pronunciation: '/ˈteɪkəweɪ/', meaning: 'điểm chốt chính', example: 'Here is our main takeaway today.' },
    ],
    expressions: [
      { sentence: 'We haven’t heard from the QA side yet—what’s your perspective?', translation: 'Chúng ta chưa nghe ý kiến phía QA—góc nhìn của bạn thế nào?', usage: 'Mời thành viên ít nói phát biểu.' },
      { sentence: 'Just to make sure we’re aligned, it sounds like we’re going with Option B.', translation: 'Để chắc chắn cả nhóm thống nhất, có vẻ chúng ta chọn Phương án B nhé.', usage: 'Xác nhận đồng thuận trước khi chốt.' },
      { sentence: 'Who owns the follow-up ticket, and when can we review it?', translation: 'Ai phụ trách ticket tiếp theo và khi nào chúng ta xem lại?', usage: 'Gắn người chịu trách nhiệm và hạn chót.' },
    ],
    grammar: {
      topic: 'Checking Alignment ("Just to make sure...", "So if I understand correctly...")',
      explanation: 'Dùng cụm kiểm tra hiểu đúng để dẫn dắt cuộc thảo luận mà không gây tranh cãi đối đầu.',
      examples: [
        'So if I understand correctly, everyone prefers staging tests first.',
        'Just to clarify, are we delaying the UI change until next sprint?',
        'Before moving on, let’s confirm who owns the API update.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a 3.5-minute technical discussion where an IT Manager guides 4 engineers to a clear decision.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 facilitation and summary lines.'],
      target: '5 group alignment sentences',
      sentences: [
        'I’d like everyone to weigh in briefly.',
        'What’s your perspective from the operations side?',
        'It sounds like we have consensus now.',
        'Just to clarify, Nam owns that ticket.',
        'Let’s capture our key takeaways in Jira.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the neutral, encouraging tone used when inviting quieter speakers.'],
      target: '3.5-minute facilitation dialogue',
      connectedSpeechTip: '"We’re aligned" flows smoothly as /wɪr əˈlaɪnd/ with strong stress on "aligned".',
    },
    speaking: {
      questions: [
        'How do you summarize a long English meeting in 3 sentences so nobody leaves confused?',
      ],
      tasks: [
        'Practice 3 facilitation moves aloud: invite a quiet teammate, summarize two conflicting opinions neutrally, and confirm final owner + deadline.',
      ],
    },
    parroto: {
      grammar: 'Clarification & Consensus Phrases.',
      dictation: 'Transcribe 5 meeting facilitation lines.',
      shadowing: 'Shadow a 3.5-minute team brainstorming dialogue.',
      speaking: 'Summarize and close a simulated 3-person debate in 60 seconds.',
    },
    outcome: 'You can keep English team discussions inclusive, focused, and decision-oriented.',
  },
  {
    day: 153,
    phase: 6,
    title: 'Leading a Weekly Project Sync',
    topic: 'Reviewing milestones, blockers, scope changes & next-week goals',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Run a structured 30-minute weekly project sync in English cleanly.',
      'Track milestone status (Green/Amber/Red) and assign mitigation owners.',
      'Understand 3.5-minute cross-functional sync recordings.',
    ],
    vocabulary: [
      { word: 'milestone', pronunciation: '/ˈmaɪlstoʊn/', meaning: 'cột mốc dự án', example: 'We hit our beta milestone yesterday.' },
      { word: 'at risk', pronunciation: '/æt rɪsk/', meaning: 'có nguy cơ trễ hạn', example: 'The reporting module is slightly at risk.' },
      { word: 'dependency', pronunciation: '/dɪˈpendənsi/', meaning: 'phụ thuộc chéo', example: 'We have an external vendor dependency.' },
      { word: 'action item', pronunciation: '/ˈækʃn ˈaɪtəm/', meaning: 'đầu việc cần làm sau họp', example: 'I’ll email the action items shortly.' },
      { word: 'recap', pronunciation: '/ˈriːkæp/', meaning: 'điểm lại nhanh', example: 'Let’s do a quick weekly recap.' },
    ],
    expressions: [
      { sentence: 'First, let’s review last week’s action items before checking new milestones.', translation: 'Trước tiên, hãy rà lại đầu việc tuần trước rồi mới xem các mốc mới.', usage: 'Giữ cấu trúc họp tuần nhất quán.' },
      { sentence: 'Payment integration is currently amber due to a sandbox delay.', translation: 'Phần tích hợp thanh toán hiện ở mức vàng vì môi trường thử nghiệm bị trễ.', usage: 'Báo trạng thái bằng màu sắc dễ hiểu.' },
      { sentence: 'Our top goal before next Friday is completing UAT sign-off.', translation: 'Mục tiêu số một trước thứ Sáu tới là hoàn tất ký nghiệm thu UAT.', usage: 'Chốt trọng tâm tuần mới.' },
    ],
    grammar: {
      topic: 'Sequencing a Meeting ("First...", "Moving on to...", "Finally...")',
      explanation: 'Dùng từ nối trình tự rõ ràng giúp người nghe dễ theo dõi trong cuộc họp dài nhiều phần.',
      examples: [
        'First, here is where we stand on Sprint 4.',
        'Moving on to risks, vendor API access is still pending.',
        'Finally, let’s lock in next week’s release checklist.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a weekly project sync covering progress, 1 amber risk, and next-week priorities.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 weekly project sync sentences.'],
      target: '5 weekly sync checkpoints',
      sentences: [
        'Let’s review last week’s open action items.',
        'Two out of three milestones are green.',
        'Vendor testing remains our biggest dependency.',
        'How do we recover those two days?',
        'I’ll circulate the recap notes right away.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the structured weekly sync opening and closing twice.'],
      target: '3.5-minute project sync call',
      connectedSpeechTip: '"Out of three" often reduces to /aʊɾə θriː/ in natural American speech.',
    },
    speaking: {
      questions: [
        'What are the 4 parts of an effective weekly project sync?',
      ],
      tasks: [
        'Lead a 2-minute solo walkthrough of a weekly project sync: recap done items, highlight 1 amber dependency, and assign 2 next-week goals.',
      ],
    },
    parroto: {
      grammar: 'Structured Sequencing & Status Phrasing.',
      dictation: 'Transcribe 5 weekly sync leadership sentences.',
      shadowing: 'Shadow a 3.5-minute weekly project sync.',
      speaking: 'Deliver a 2-minute weekly project sync opening and status review.',
    },
    outcome: 'You can chair a clear, well-paced weekly English project sync.',
  },
  {
    day: 154,
    phase: 6,
    title: 'Weekly Review: Leading Team Meetings',
    topic: 'Week 22 Assessment — Stand-ups, Discussions & Weekly Syncs',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Verify comprehension of 3.5-minute meeting recordings led at normal American pace.',
      'Demonstrate smooth facilitation transitions across stand-ups, brainstorming, and weekly syncs.',
      'Achieve ≥ 90% dictation accuracy on facilitation phrases.',
    ],
    vocabulary: [
      { word: 'kick off', pronunciation: '/kɪk ɔːf/', meaning: 'bắt đầu', example: 'Let’s kick off on schedule.' },
      { word: 'take offline', pronunciation: '/teɪk ˌɔːfˈlaɪn/', meaning: 'bàn riêng sau', example: 'Take detailed debugging offline.' },
      { word: 'consensus', pronunciation: '/kənˈsensəs/', meaning: 'đồng thuận', example: 'Reach consensus before closing.' },
      { word: 'dependency', pronunciation: '/dɪˈpendənsi/', meaning: 'phụ thuộc', example: 'Track external dependencies early.' },
      { word: 'action item', pronunciation: '/ˈækʃn ˈaɪtəm/', meaning: 'việc cần làm', example: 'Every action item needs an owner.' },
    ],
    expressions: [
      { sentence: 'Let’s keep updates brief and take deep troubleshooting offline.', translation: 'Mình cập nhật ngắn gọn và chuyển phần sửa lỗi sâu sang bàn riêng nhé.', usage: 'Điều phối họp.' },
      { sentence: 'Just to confirm consensus, QA will sign off by Thursday afternoon.', translation: 'Để xác nhận đồng thuận, QA sẽ ký duyệt trước chiều thứ Năm.', usage: 'Chốt cam kết.' },
      { sentence: 'First let’s review blockers, then lock in next week’s milestones.', translation: 'Đầu tiên rà vướng mắc, sau đó chốt mốc tuần tới.', usage: 'Dẫn dắt họp tuần.' },
    ],
    grammar: {
      topic: 'Week 22 Meeting Leadership Review',
      explanation: 'Tổng hợp mẫu câu điều phối: "Let’s...", "We haven’t heard from...", "Moving on to...", và "Just to clarify...".',
      examples: [
        'Moving on to risks, let’s check the API timeline.',
        'Before we wrap up, does anyone need help?',
      ],
    },
    listening: {
      duration: '15 minutes (Weekly Listening Check)',
      audioLength: '3.5 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen twice without subtitles to a composite team meeting excerpt and write down all 3 action items and their owners.',
      ],
    },
    dictation: {
      instructions: ['Complete the 5-sentence dictation review cleanly.'],
      target: 'Weekly Assessment: 5 facilitation sentences',
      sentences: [
        'Let’s kick off with today’s top priorities.',
        'Could we take that topic offline afterward?',
        'I’d like QA to weigh in next.',
        'One key dependency is still at risk.',
        'Let’s wrap up and share action items.',
      ],
    },
    shadowing: {
      instructions: ['Shadow a 2-minute meeting facilitation sequence without looking at text.'],
      target: '2-minute meeting chairing sequence',
      connectedSpeechTip: 'Keep steady downward pitch on closing statements so decisions sound clear and authoritative.',
    },
    speaking: {
      questions: [
        'How do you balance keeping a meeting short while ensuring quieter engineers feel heard?',
      ],
      tasks: [
        'Record a 2-minute meeting chairing simulation combining a stand-up opener, one polite interruption, and a clear action-item close.',
      ],
    },
    parroto: {
      grammar: 'Week 22 Facilitation Grammar Review.',
      dictation: 'Complete 5 meeting leadership dictation checks.',
      shadowing: 'Shadow a 3.5-minute multi-turn project meeting.',
      speaking: 'Deliver a 2-minute meeting chairing simulation.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Catch all decisions, owners, and deadlines in a 3.5-minute meeting audio.',
      dictationTest: 'Transcribe ≥ 90% of facilitation sentences accurately.',
      shadowingCheck: 'Speak with steady managerial authority and clear transitions.',
      speakingTest: 'Chair a 2-minute simulated meeting without awkward pauses.',
      vocabularyGrammarReview: 'Use "kick off", "take offline", "consensus", and "action item" naturally.',
      selfEvaluation: [
        'I can open and keep an English meeting on track.',
        'I can politely redirect long tangents and confirm final owners.',
      ],
    },
    outcome: 'You can lead daily and weekly engineering meetings in clear, confident English.',
  },
  {
    day: 155,
    phase: 6,
    title: 'Giving an Executive Project Status Report',
    topic: 'Bottom-line-up-front (BLUF) updates for leadership',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Present a concise executive status report starting with the headline outcome.',
      'Summarize budget, timeline, key wins, and top 1–2 escalations clearly.',
      'Understand 3.5-minute executive review calls.',
    ],
    vocabulary: [
      { word: 'executive summary', pronunciation: '/ɪɡˈzekjətɪv ˈsʌməri/', meaning: 'tóm tắt dành cho lãnh đạo', example: 'Start with a 30-second executive summary.' },
      { word: 'headcount', pronunciation: '/ˈhedkaʊnt/', meaning: 'nhân sự hiện có', example: 'We stayed within approved headcount.' },
      { word: 'budget variance', pronunciation: '/ˈbʌdʒɪt ˈveriəns/', meaning: 'chênh lệch ngân sách', example: 'Budget variance is under two percent.' },
      { word: 'escalation', pronunciation: '/ˌeskəˈleɪʃn/', meaning: 'vấn đề cần cấp trên hỗ trợ', example: 'I have one escalation for leadership.' },
      { word: 'projection', pronunciation: '/prəˈdʒekʃn/', meaning: 'dự báo tiến độ/chi phí', example: 'Our launch projection remains steady.' },
    ],
    expressions: [
      { sentence: 'At a high level, the ERP upgrade is green and 80% complete.', translation: 'Nhìn tổng thể, dự án nâng cấp ERP đang xanh và hoàn thành 80%.', usage: 'Mở đầu báo cáo theo nguyên tắc BLUF.' },
      { sentence: 'The only item needing leadership support is vendor contract sign-off.', translation: 'Điểm duy nhất cần ban lãnh đạo hỗ trợ là ký hợp đồng nhà cung cấp.', usage: 'Nêu rõ yêu cầu hỗ trợ cụ thể.' },
      { sentence: 'Overall, we remain within budget and target launch on May 15.', translation: 'Nhìn chung, chúng ta vẫn trong ngân sách và giữ mục tiêu ra mắt ngày 15/5.', usage: 'Chốt báo cáo ngắn gọn.' },
    ],
    grammar: {
      topic: 'Executive Conciseness ("At a high level...", "In terms of budget...", "Overall...")',
      explanation: 'Lãnh đạo cần thông tin cô đọng trước, chi tiết sau. Dùng cụm định khung ("At a high level", "In terms of...") để tách ý rõ ràng.',
      examples: [
        'At a high level, Phase 2 finished ahead of schedule.',
        'In terms of budget, cloud costs are 5% below forecast.',
        'In terms of risk, security review is our top focus.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to an IT Manager briefing a VP on Q2 systems status and answer: overall health, budget status, and the 1 escalation request.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 executive briefing lines accurately.'],
      target: '5 BLUF status sentences',
      sentences: [
        'At a high level, delivery stays green.',
        'In terms of budget, costs remain stable.',
        'We completed three core integrations early.',
        'One vendor approval needs executive escalation.',
        'Overall, launch readiness looks very solid.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the executive briefing focusing on calm pacing and strategic pauses after numbers.'],
      target: '3.5-minute executive status call',
      connectedSpeechTip: 'Pause briefly right after "At a high level" and "In terms of budget" to sound polished.',
    },
    speaking: {
      questions: [
        'Why should an executive update lead with the conclusion instead of technical background?',
      ],
      tasks: [
        'Deliver a 90-second BLUF status report on an IT project covering health status, completed wins, budget, and one leadership ask.',
      ],
    },
    parroto: {
      grammar: 'Executive Framing & Concise Status Structures.',
      dictation: 'Transcribe 5 executive status report lines.',
      shadowing: 'Shadow a 3.5-minute leadership status call.',
      speaking: 'Give a crisp 90-second executive project report aloud.',
    },
    outcome: 'You can deliver concise, executive-ready project status updates in English.',
  },
  {
    day: 156,
    phase: 6,
    title: 'Presenting an IT Solution Proposal',
    topic: 'Structuring Problem → Options → Recommendation → Next Steps',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Deliver a structured 3-minute IT solution proposal in clear English.',
      'Connect business pain points directly to technical benefits and cost.',
      'Understand 4-minute solution pitch presentations.',
    ],
    vocabulary: [
      { word: 'proposal', pronunciation: '/prəˈpoʊzl/', meaning: 'bản đề xuất giải pháp', example: 'Here is our cloud backup proposal.' },
      { word: 'pain point', pronunciation: '/peɪn pɔɪnt/', meaning: 'điểm nghẽn gây khó khăn', example: 'Manual billing is our main pain point.' },
      { word: 'pilot', pronunciation: '/ˈpaɪlət/', meaning: 'thử nghiệm phạm vi nhỏ', example: 'We suggest a two-week pilot first.' },
      { word: 'return on investment', pronunciation: '/rɪˈtɜːrn ɑːn ɪnˈvestmənt/', meaning: 'hiệu quả hoàn vốn (ROI)', example: 'Expected return on investment takes four months.' },
      { word: 'implementation', pronunciation: '/ˌɪmplɪmenˈteɪʃn/', meaning: 'giai đoạn triển khai', example: 'Implementation requires minimal downtime.' },
    ],
    expressions: [
      { sentence: 'Today I’d like to propose a faster way to handle branch onboarding.', translation: 'Hôm nay tôi xin đề xuất một cách nhanh hơn để thiết lập hệ thống cho chi nhánh mới.', usage: 'Mở đầu bài trình bày đề xuất.' },
      { sentence: 'We evaluated three options and recommend a phased SaaS rollout.', translation: 'Chúng tôi đã đánh giá ba phương án và đề xuất triển khai SaaS theo từng giai đoạn.', usage: 'Đưa ra khuyến nghị rõ ràng.' },
      { sentence: 'If approved today, we can run a two-week pilot starting Monday.', translation: 'Nếu được duyệt hôm nay, chúng tôi có thể chạy thử nghiệm hai tuần từ thứ Hai.', usage: 'Đề nghị bước hành động tiếp theo.' },
    ],
    grammar: {
      topic: 'Proposal Signposting ("Today I’ll cover...", "That brings us to...", "If approved...")',
      explanation: 'Các cụm chỉ đường ("signposting") giúp người nghe biết bài thuyết trình đang ở phần nào dù gặp từ chuyên môn.',
      examples: [
        'First, let’s look at the current bottleneck.',
        'That brings us to our recommended solution.',
        'If approved, Phase 1 takes only three weeks.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a 4-minute IT Manager pitch proposing single sign-on (SSO) across internal apps.',
        'List: problem, rejected option, recommended option, and pilot plan.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 solution proposal signposting lines.'],
      target: '5 presentation structure lines',
      sentences: [
        'Today I’d like to propose SSO.',
        'Manual password resets waste support hours.',
        'We evaluated two vendors and compared pricing.',
        'Therefore, we recommend starting a pilot.',
        'If approved, rollout begins next Monday.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the 4-minute solution proposal paying attention to clear transitions between slides/sections.'],
      target: '4-minute IT solution presentation',
      connectedSpeechTip: 'Emphasize transition verbs: "evaluated", "compared", "recommend", "approved".',
    },
    speaking: {
      questions: [
        'Why is proposing a small pilot often easier to get approved than a company-wide rollout?',
      ],
      tasks: [
        'Deliver a structured 2.5-minute proposal for an IT improvement (e.g., SSO, ticketing tool, or automated backups) using Problem → Options → Recommendation → Pilot.',
      ],
    },
    parroto: {
      grammar: 'Presentation Signposting & Conditional Approval ("If approved...").',
      dictation: 'Transcribe 5 IT proposal sentences.',
      shadowing: 'Shadow a 4-minute IT solution proposal pitch.',
      speaking: 'Present a complete 2.5-minute IT proposal aloud.',
    },
    outcome: 'You can structure and deliver persuasive IT solution proposals in English.',
  },
  {
    day: 157,
    phase: 6,
    title: 'Explaining Technical Architecture Simply',
    topic: 'Translating APIs, cloud layers & data flows for business leaders',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Explain system architecture cleanly without drowning non-technical listeners in jargon.',
      'Use simple analogies and clear step-by-step data flow descriptions.',
      'Understand 3.5-minute architecture walkthroughs.',
    ],
    vocabulary: [
      { word: 'architecture', pronunciation: '/ˈɑːrkɪtektʃər/', meaning: 'kiến trúc hệ thống', example: 'Here is a simple view of our architecture.' },
      { word: 'gateway', pronunciation: '/ˈɡeɪtweɪ/', meaning: 'cổng điều phối trung gian', example: 'The API gateway checks user permissions.' },
      { word: 'decouple', pronunciation: '/ˌdiːˈkʌpl/', meaning: 'tách rời các thành phần', example: 'Queues decouple billing from checkout.' },
      { word: 'resilient', pronunciation: '/rɪˈzɪliənt/', meaning: 'chịu lỗi tốt, bền bỉ', example: 'This design makes the app more resilient.' },
      { word: 'single point of failure', pronunciation: '/ˈsɪŋɡl pɔɪnt əv ˈfeɪljər/', meaning: 'điểm yếu gây sập toàn hệ thống', example: 'We removed the single point of failure.' },
    ],
    expressions: [
      { sentence: 'Think of the API gateway as a security receptionist at the front door.', translation: 'Hãy hình dung API gateway như lễ tân kiểm soát an ninh ở cửa chính.', usage: 'Dùng ví dụ ẩn dụ đơn giản cho sếp không rành kỹ thuật.' },
      { sentence: 'In plain terms, separating these services stops one crash from spreading.', translation: 'Nói đơn giản thì việc tách các dịch vụ giúp một lỗi không kéo sập cả hệ thống.', usage: 'Giải thích giá trị kinh doanh của kiến trúc.' },
      { sentence: 'Data flows from the mobile app, through validation, into our main database.', translation: 'Dữ liệu đi từ ứng dụng di động, qua bước kiểm tra, vào cơ sở dữ liệu chính.', usage: 'Mô tả luồng dữ liệu theo thứ tự.' },
    ],
    grammar: {
      topic: 'Plain-English Analogies & Flow ("Think of X as...", "In plain terms...", "From X, through Y, into Z")',
      explanation: 'Kết hợp giới từ đường đi ("from... through... into...") và cụm chuyển ngữ đời thường ("In plain terms") giúp bài nói kỹ thuật cực kỳ dễ nghe.',
      examples: [
        'Requests travel from the browser, through the cache, into storage.',
        'Think of a message queue as an inbox that never drops orders.',
        'In plain terms, backup regions keep us online during outages.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to an IT Manager explaining microservices vs monolith to a COO using plain-English analogies.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 clear architecture explanation lines.'],
      target: '5 plain-English architecture sentences',
      sentences: [
        'Think of the gateway as security.',
        'In plain terms, this prevents outages.',
        'Data flows through our validation layer.',
        'Separating services removes single failure points.',
        'This makes peak traffic much smoother.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the calm, educational tone of an IT leader briefing non-technical executives.'],
      target: '3.5-minute architecture explanation',
      connectedSpeechTip: '"Think of it as" links smoothly: /θɪŋk əv ɪt æz/.',
    },
    speaking: {
      questions: [
        'How would you explain "cloud failover" or "API integration" to a Finance Director in 30 seconds?',
      ],
      tasks: [
        'Explain your company’s main software or network flow in 2 minutes using 1 plain-English analogy and "from... through... into...".',
      ],
    },
    parroto: {
      grammar: 'Plain-English Analogies & Flow Prepositions.',
      dictation: 'Transcribe 5 architecture explanation sentences.',
      shadowing: 'Shadow a 3.5-minute executive architecture walkthrough.',
      speaking: 'Explain an IT system flow simply in 2 minutes.',
    },
    outcome: 'You can explain technical architecture clearly to both engineers and business executives.',
  },
  {
    day: 158,
    phase: 6,
    title: 'Discussing AI Transformation Strategy',
    topic: 'Aligning practical AI use cases, governance, ROI & staff readiness',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Lead strategic conversations on practical enterprise AI adoption (beyond hype).',
      'Explain data governance, staff training, and measurable ROI clearly.',
      'Understand 4-minute executive AI strategy discussions.',
    ],
    vocabulary: [
      { word: 'governance', pronunciation: '/ˈɡʌvərnəns/', meaning: 'quản trị và kiểm soát quy chuẩn', example: 'AI governance protects customer privacy.' },
      { word: 'adoption', pronunciation: '/əˈdɑːpʃn/', meaning: 'mức độ ứng dụng thực tế', example: 'Team adoption depends on simple workflows.' },
      { word: 'use case', pronunciation: '/juːs keɪs/', meaning: 'bài toán ứng dụng cụ thể', example: 'Start with two high-impact use cases.' },
      { word: 'guardrail', pronunciation: '/ˈɡɑːrdreɪl/', meaning: 'hành lang an toàn kiểm soát', example: 'Clear guardrails prevent data leaks.' },
      { word: 'measurable', pronunciation: '/ˈmeʒərəbl/', meaning: 'đo lường được', example: 'Every pilot needs measurable time savings.' },
    ],
    expressions: [
      { sentence: 'Rather than chasing hype, we’re targeting use cases with clear measurable ROI.', translation: 'Thay vì chạy theo trào lưu, chúng tôi nhắm tới các bài toán có hiệu quả đo lường được.', usage: 'Thể hiện tư duy lãnh đạo thực tế.' },
      { sentence: 'Strong data guardrails must come before company-wide AI rollout.', translation: 'Các quy tắc bảo vệ dữ liệu chặt chẽ phải đi trước khi triển khai AI toàn công ty.', usage: 'Nhấn mạnh bảo mật doanh nghiệp.' },
      { sentence: 'Training staff on prompt hygiene matters just as much as the software.', translation: 'Đào tạo nhân viên cách dùng an toàn cũng quan trọng ngang với phần mềm.', usage: 'Nói về yếu tố con người trong chuyển đổi AI.' },
    ],
    grammar: {
      topic: 'Contrastive Strategy ("Rather than + V-ing, we...", "Just as important as...")',
      explanation: 'Dùng "Rather than + V-ing" để bác bỏ cách làm cảm tính và nêu định hướng chiến lược rõ ràng.',
      examples: [
        'Rather than buying ten tools, we’re piloting one secure workspace.',
        'Rather than replacing staff, AI handles repetitive summaries.',
        'Data privacy is just as important as speed.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to an IT Director discussing a 6-month AI roadmap with senior leadership.',
        'Note the 2 approved use cases and 2 mandatory guardrails.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 AI strategy sentences accurately.'],
      target: '5 AI transformation strategy lines',
      sentences: [
        'Rather than chasing hype, prioritize real value.',
        'Start with two measurable support use cases.',
        'Customer data never leaves approved environments.',
        'Clear guardrails build leadership confidence early.',
        'Team training drives long-term adoption.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the strategic discussion focusing on measured pace and strong contrast stress.'],
      target: '4-minute AI strategy conversation',
      connectedSpeechTip: 'Contrast "Rather than X" (rising slightly) with the main clause (falling confidently).',
    },
    speaking: {
      questions: [
        'What are the top 2 AI guardrails your department needs before deploying internal tools?',
      ],
      tasks: [
        'Present a 2-minute AI transformation strategy for your department covering: 2 practical use cases, 2 security guardrails, and how you measure success.',
      ],
    },
    parroto: {
      grammar: 'Strategic Contrast ("Rather than + V-ing...").',
      dictation: 'Transcribe 5 AI transformation lines.',
      shadowing: 'Shadow a 4-minute executive AI roadmap discussion.',
      speaking: 'Pitch a practical 2-minute AI transformation roadmap aloud.',
    },
    outcome: 'You can discuss enterprise AI strategy, ROI, and governance confidently in English.',
  },
  {
    day: 159,
    phase: 6,
    title: 'Presenting Workflow Automation Ideas',
    topic: 'Quantifying manual hours saved & pitching low-risk automation',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Pitch practical IT and cross-department workflow automations clearly.',
      'Quantify manual hours saved, error reduction, and payback time in English.',
      'Understand 3.5-minute automation proposal reviews.',
    ],
    vocabulary: [
      { word: 'repetitive', pronunciation: '/rɪˈpetətɪv/', meaning: 'lặp đi lặp lại thủ công', example: 'Automate repetitive weekly spreadsheet checks.' },
      { word: 'streamline', pronunciation: '/ˈstriːmlaɪn/', meaning: 'tinh gọn quy trình', example: 'This workflow streamlines invoice approvals.' },
      { word: 'manual entry', pronunciation: '/ˈmænjuəl ˈentri/', meaning: 'nhập liệu thủ công', example: 'Manual entry causes avoidable typos.' },
      { word: 'payback', pronunciation: '/ˈpeɪbæk/', meaning: 'thời gian hoàn vốn', example: 'The script pays back in six weeks.' },
      { word: 'audit trail', pronunciation: '/ˈɔːdɪt treɪl/', meaning: 'lịch sử truy vết kiểm toán', example: 'Automation creates a clean audit trail.' },
    ],
    expressions: [
      { sentence: 'Currently, the ops team spends twelve hours a week copying reports manually.', translation: 'Hiện tại, đội vận hành mất 12 giờ mỗi tuần chỉ để sao chép báo cáo thủ công.', usage: 'Nêu số liệu lãng phí hiện tại.' },
      { sentence: 'By automating this handoff, we eliminate typos and save 50 hours monthly.', translation: 'Khi tự động hóa khâu chuyển giao này, chúng ta bỏ được lỗi gõ nhầm và tiết kiệm 50 giờ/tháng.', usage: 'Chứng minh lợi ích rõ ràng.' },
      { sentence: 'It connects our existing tools via API with zero new license fees.', translation: 'Giải pháp kết nối các công cụ sẵn có qua API mà không tốn thêm phí bản quyền.', usage: 'Giảm rào cản phê duyệt chi phí.' },
    ],
    grammar: {
      topic: 'Quantifying Impact ("Currently, X spends [time]...", "By automating..., we save...")',
      explanation: 'Kết hợp con số thời gian cụ thể với cấu trúc "By + V-ing" giúp bài thuyết trình tự động hóa rất thuyết phục.',
      examples: [
        'Currently, IT spends 6 hours weekly provisioning accounts.',
        'By automating onboarding, setup drops from two days to ten minutes.',
        'That frees up our engineers for higher-value security work.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to an IT Manager pitching automated employee onboarding to HR and Finance.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 workflow automation pitch lines.'],
      target: '5 automation ROI lines',
      sentences: [
        'Manual entry wastes twelve hours weekly.',
        'By automating approvals, errors drop sharply.',
        'The integration uses existing API connections.',
        'It builds a clean audit trail.',
        'Staff can focus on higher-value work.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the automation pitch emphasizing numbers ("twelve hours", "ten minutes", "zero cost").'],
      target: '3.5-minute automation proposal pitch',
      connectedSpeechTip: '"Higher-value work" stresses "higher" and "work" cleanly without rushing.',
    },
    speaking: {
      questions: [
        'Which repetitive manual process in your company should be automated first, and why?',
      ],
      tasks: [
        'Pitch a 2-minute workflow automation idea covering current manual hours wasted, the automated trigger/action, audit benefits, and time saved.',
      ],
    },
    parroto: {
      grammar: 'Impact Quantification ("Currently... / By automating...").',
      dictation: 'Transcribe 5 workflow automation pitch lines.',
      shadowing: 'Shadow a 3.5-minute automation ROI presentation.',
      speaking: 'Deliver a 2-minute workflow automation pitch with clear numbers.',
    },
    outcome: 'You can pitch practical workflow automation ideas backed by concrete time and error savings.',
  },
  {
    day: 160,
    phase: 6,
    title: 'Discussing Business Requirements with Stakeholders',
    topic: 'Turning vague wishes into clear acceptance criteria & priorities',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Elicit clear business requirements from Sales, Finance, or Operations leaders.',
      'Ask probing questions that uncover real needs beneath feature requests.',
      'Understand 4-minute requirement discovery calls.',
    ],
    vocabulary: [
      { word: 'requirement', pronunciation: '/rɪˈkwaɪərmənt/', meaning: 'yêu cầu nghiệp vụ/kỹ thuật', example: 'Let’s clarify the core reporting requirements.' },
      { word: 'must-have', pronunciation: '/mʌst hæv/', meaning: 'tính năng bắt buộc phải có', example: 'Exporting PDFs is a must-have for Friday.' },
      { word: 'nice-to-have', pronunciation: '/naɪs tuː hæv/', meaning: 'có thêm thì tốt (chưa gấp)', example: 'Custom themes are nice-to-have for Phase 2.' },
      { word: 'acceptance criteria', pronunciation: '/əkˈseptəns kraɪˈtɪriə/', meaning: 'tiêu chí nghiệm thu đạt yêu cầu', example: 'Define clear acceptance criteria first.' },
      { word: 'edge case', pronunciation: '/edʒ keɪs/', meaning: 'trường hợp ngoại lệ ít gặp', example: 'How should we handle refund edge cases?' },
    ],
    expressions: [
      { sentence: 'Help me understand the business goal behind this dashboard request.', translation: 'Anh/chị giúp tôi hiểu mục tiêu kinh doanh đằng sau yêu cầu dashboard này nhé.', usage: 'Tìm nhu cầu thật thay vì chỉ nhận danh sách tính năng.' },
      { sentence: 'Which three fields are absolute must-haves for the initial launch?', translation: 'Ba trường thông tin nào là bắt buộc phải có cho đợt ra mắt đầu tiên?', usage: 'Tách must-have khỏi nice-to-have.' },
      { sentence: 'So if a manager clicks Export, it succeeds when a clean CSV downloads in under five seconds?', translation: 'Vậy nếu quản lý bấm Xuất file, tiêu chí đạt là tải về file CSV chuẩn dưới 5 giây phải không ạ?', usage: 'Chốt tiêu chí nghiệm thu cụ thể.' },
    ],
    grammar: {
      topic: 'Discovery Questions ("Help me understand...", "What happens if...", "How often would...")',
      explanation: 'Câu hỏi khám phá nhu cầu giúp kỹ sư và quản lý IT tránh hiểu sai yêu cầu trước khi code.',
      examples: [
        'What problem happens today if this report arrives one hour late?',
        'How many people will actually use this feature each week?',
        'If we launch without filters first, can your team still operate?',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a requirement discovery call between an IT Manager and a Sales Director.',
        'Separate the 2 must-haves from the 2 Phase-2 nice-to-haves.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 requirement discovery sentences accurately.'],
      target: '5 stakeholder discovery lines',
      sentences: [
        'Help me understand the underlying business goal.',
        'Which features are must-haves for launch?',
        'Custom charts sound like a nice-to-have.',
        'Let’s define clear acceptance criteria upfront.',
        'How should the system handle edge cases?',
      ],
    },
    shadowing: {
      instructions: ['Shadow the curious, collaborative tone used when probing business stakeholders.'],
      target: '4-minute requirement discovery call',
      connectedSpeechTip: 'Soften questions with "Help me understand..." rather than blunt "Why do you want this?".',
    },
    speaking: {
      questions: [
        'Why is asking "What problem does this solve?" better than immediately saying "No, that’s too hard"?',
      ],
      tasks: [
        'Role-play a 90-second discovery call: ask 3 clarifying questions to narrow a vague "We need a better sales portal" request into concrete MVP criteria.',
      ],
    },
    parroto: {
      grammar: 'Stakeholder Discovery Questions & Criteria Confirmation.',
      dictation: 'Transcribe 5 requirement discovery sentences.',
      shadowing: 'Shadow a 4-minute IT–Business requirement call.',
      speaking: 'Turn a vague feature request into clear MVP requirements aloud.',
    },
    outcome: 'You can gather, clarify, and prioritize business requirements smoothly in English.',
  },
  {
    day: 161,
    phase: 6,
    title: 'Weekly Review: Presentations & Requirements',
    topic: 'Week 23 Assessment — Executive Reports, Proposals & Discovery',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Demonstrate fluent delivery of executive reports, architecture summaries, and automation pitches.',
      'Confirm strong listening across 4-minute stakeholder presentations.',
      'Check pronunciation and dictation accuracy ≥ 90%.',
    ],
    vocabulary: [
      { word: 'executive summary', pronunciation: '/ɪɡˈzekjətɪv ˈsʌməri/', meaning: 'tóm tắt cho lãnh đạo', example: 'Lead with an executive summary.' },
      { word: 'pilot', pronunciation: '/ˈpaɪlət/', meaning: 'thử nghiệm nhỏ', example: 'Approve a low-risk pilot first.' },
      { word: 'guardrail', pronunciation: '/ˈɡɑːrdreɪl/', meaning: 'hành lang kiểm soát', example: 'Set strict data guardrails.' },
      { word: 'streamline', pronunciation: '/ˈstriːmlaɪn/', meaning: 'tinh gọn', example: 'Streamline manual approvals.' },
      { word: 'must-have', pronunciation: '/mʌst hæv/', meaning: 'bắt buộc có', example: 'Focus on must-have requirements.' },
    ],
    expressions: [
      { sentence: 'At a high level, the rollout is green with zero budget variance.', translation: 'Nhìn tổng thể, tiến độ triển khai đang xanh và không lệch ngân sách.', usage: 'Báo cáo điều hành.' },
      { sentence: 'Rather than chasing AI hype, we’re automating repetitive ticket triage first.', translation: 'Thay vì chạy theo trào lưu AI, ta tự động hóa việc phân loại ticket lặp lại trước.', usage: 'Thuyết trình chiến lược.' },
      { sentence: 'Which three outputs are true must-haves before go-live?', translation: 'Ba kết quả đầu ra nào thật sự bắt buộc trước khi go-live?', usage: 'Chốt yêu cầu.' },
    ],
    grammar: {
      topic: 'Week 23 Presentation & Strategy Review',
      explanation: 'Ôn lại cụm dẫn BLUF ("At a high level"), ẩn dụ ("Think of X as..."), tương phản ("Rather than..."), và lượng hóa ("By automating..., we save...").',
      examples: [
        'In plain terms, decoupling services prevents cascading outages.',
        'If approved today, our pilot starts Monday.',
      ],
    },
    listening: {
      duration: '15 minutes (Weekly Listening Check)',
      audioLength: '4 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen twice without subtitles to a 4-minute executive IT proposal Q&A and summarize problem, recommendation, security guardrail, and budget.',
      ],
    },
    dictation: {
      instructions: ['Complete 5 strategic presentation sentences accurately.'],
      target: 'Weekly Assessment: 5 executive presentation lines',
      sentences: [
        'At a high level, timeline stays green.',
        'In plain terms, backups prevent downtime.',
        'Rather than waiting, start a pilot.',
        'By automating checks, teams save hours.',
        'Clear acceptance criteria prevent scope drift.',
      ],
    },
    shadowing: {
      instructions: ['Shadow a 2.5-minute executive pitch excerpt without looking at text.'],
      target: '2.5-minute executive presentation flow',
      connectedSpeechTip: 'Vary your pacing: slow down slightly on key numbers and ROI claims for impact.',
    },
    speaking: {
      questions: [
        'How do you tailor the same IT project update differently for developers vs the CEO?',
      ],
      tasks: [
        'Give a 2.5-minute mini-presentation pitching one automation or AI improvement using BLUF, 1 plain-English analogy, ROI numbers, and 1 security guardrail.',
      ],
    },
    parroto: {
      grammar: 'Week 23 Executive Presentation Grammar Review.',
      dictation: 'Complete 5 presentation dictation sentences.',
      shadowing: 'Shadow a 4-minute executive IT briefing.',
      speaking: 'Deliver a 2.5-minute executive IT solution pitch.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Extract core metrics, security guardrails, and next steps from a 4-minute pitch.',
      dictationTest: 'Score ≥ 90% accuracy on executive presentation dictation.',
      shadowingCheck: 'Maintain clear emphasis, natural pauses, and steady confidence.',
      speakingTest: 'Present a structured 2.5-minute proposal without losing structure.',
      vocabularyGrammarReview: 'Use "pilot", "guardrail", "streamline", and "acceptance criteria" fluently.',
      selfEvaluation: [
        'I can explain technical solutions simply to non-technical stakeholders.',
        'I can quantify time/cost savings clearly in English.',
      ],
    },
    outcome: 'You can present technical architectures, automation ROI, and business proposals clearly.',
  },
  {
    day: 162,
    phase: 6,
    title: 'Communicating with Foreign Managers',
    topic: 'Proactive updates, clear ownership & low-context global style',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Communicate directly, proactively, and respectfully with foreign managers.',
      'Avoid vague "yes" answers when expectations or timelines are unclear.',
      'Understand 3.5–4 minute 1-on-1 check-ins with US/EU managers.',
    ],
    vocabulary: [
      { word: 'proactive', pronunciation: '/proʊˈæktɪv/', meaning: 'chủ động báo sớm', example: 'Foreign managers value proactive risk updates.' },
      { word: 'bandwidth', pronunciation: '/ˈbændwɪdθ/', meaning: 'khả năng/quỹ thời gian xử lý', example: 'Our team has bandwidth for one extra task.' },
      { word: 'upfront', pronunciation: '/ˌʌpˈfrʌnt/', meaning: 'thẳng thắn ngay từ đầu', example: 'Be upfront about realistic delivery dates.' },
      { word: 'expectation', pronunciation: '/ˌekspekˈteɪʃn/', meaning: 'kỳ vọng', example: 'Let’s align expectations for Q3.' },
      { word: 'push back', pronunciation: '/pʊʃ bæk/', meaning: 'phản hồi lại/đề xuất điều chỉnh', example: 'It is okay to push back with data.' },
    ],
    expressions: [
      { sentence: 'I want to flag a risk early while we still have time to adjust.', translation: 'Tôi muốn báo sớm một rủi ro khi chúng ta vẫn còn thời gian điều chỉnh.', usage: 'Thể hiện sự chủ động chuyên nghiệp với sếp nước ngoài.' },
      { sentence: 'To be realistic about our bandwidth, Friday is tight—Tuesday is solid.', translation: 'Thực tế theo quỹ thời gian của team, thứ Sáu rất gấp—thứ Ba thì chắc chắn.', usage: 'Từ chối lịch quá gấp một cách xây dựng.' },
      { sentence: 'My recommendation is X—does that align with your priorities?', translation: 'Đề xuất của tôi là X—điều này có khớp với ưu tiên của anh/chị không?', usage: 'Đem giải pháp đi kèm khi hỏi sếp.' },
    ],
    grammar: {
      topic: 'Low-Context Directness ("I want to flag...", "To be realistic...", "My recommendation is...")',
      explanation: 'Quản lý phương Tây ưa giao tiếp rõ ràng (low-context): nêu vấn đề sớm, nói thẳng khả năng thực tế, và đề xuất phương án thay vì vòng vo.',
      examples: [
        'I want to flag that two engineers are out next week.',
        'To be upfront, we need clearer specs before starting.',
        'Here is the issue, and here are two ways we can handle it.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a 1-on-1 sync between a Vietnamese IT Manager and an American VP of Engineering.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 1-on-1 manager communication lines.'],
      target: '5 global manager communication lines',
      sentences: [
        'I want to flag a timeline risk.',
        'To be upfront, our bandwidth is stretched.',
        'Here are two options I recommend.',
        'Let’s align expectations before Friday’s call.',
        'Thanks for flagging that so early.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the confident, peer-level tone used with a foreign manager.'],
      target: '3.5-minute 1-on-1 manager sync',
      connectedSpeechTip: '"Want to" smoothly reduces to /ˈwɑːnə/ in casual US 1-on-1s, or stays clear /ˈwɑːnt tə/ for emphasis.',
    },
    speaking: {
      questions: [
        'Why do foreign managers prefer hearing "Friday is risky, Tuesday is safe" today rather than hearing "Yes" today and missing Friday?',
      ],
      tasks: [
        'Role-play a 90-second 1-on-1 update to an American manager: proactively flag a staffing constraint, propose 2 reprioritization options, and confirm expectations.',
      ],
    },
    parroto: {
      grammar: 'Direct & Proactive 1-on-1 Framing.',
      dictation: 'Transcribe 5 1-on-1 manager update sentences.',
      shadowing: 'Shadow a 3.5-minute US manager 1-on-1 check-in.',
      speaking: 'Deliver a proactive 90-second manager update with options.',
    },
    outcome: 'You can communicate proactively, transparently, and at peer level with foreign managers.',
  },
  {
    day: 163,
    phase: 6,
    title: 'Talking with International Customers',
    topic: 'Building trust, active listening, reassurance & clear follow-ups',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Greet, reassure, and guide international clients professionally on English calls.',
      'Translate internal progress into customer-friendly confidence without exposing chaos.',
      'Understand 4-minute client check-in conversations.',
    ],
    vocabulary: [
      { word: 'reassure', pronunciation: '/ˌriːəˈʃʊr/', meaning: 'trấn an, tạo sự yên tâm', example: 'Let’s reassure the client with clear steps.' },
      { word: 'turnaround', pronunciation: '/ˈtɜːrnəraʊnd/', meaning: 'thời gian hoàn tất xử lý', example: 'We guarantee a 24-hour turnaround.' },
      { word: 'point of contact', pronunciation: '/pɔɪnt əv ˈkɑːntækt/', meaning: 'đầu mối liên hệ chính', example: 'I’ll be your direct point of contact.' },
      { word: 'keep posted', pronunciation: '/kiːp ˈpoʊstɪd/', meaning: 'cập nhật thường xuyên cho ai', example: 'We’ll keep you posted every afternoon.' },
      { word: 'smooth', pronunciation: '/smuːð/', meaning: 'suôn sẻ, trôi chảy', example: 'Expect a smooth cutover this weekend.' },
    ],
    expressions: [
      { sentence: 'Thank you for bringing this to our attention—our team is already investigating.', translation: 'Cảm ơn anh/chị đã phản ánh—đội ngũ chúng tôi đang kiểm tra ngay rồi ạ.', usage: 'Trấn an khách hàng ngay giây đầu tiên.' },
      { sentence: 'You have my word we’ll keep you posted before 4 PM your time.', translation: 'Tôi cam kết chúng tôi sẽ cập nhật cho anh/chị trước 4 giờ chiều giờ bên anh/chị.', usage: 'Cam kết thời điểm phản hồi theo múi giờ khách.' },
      { sentence: 'To ensure a smooth rollout, we’ll test everything in staging with your team first.', translation: 'Để đảm bảo triển khai suôn sẻ, chúng tôi sẽ kiểm thử trên staging cùng đội anh/chị trước.', usage: 'Thể hiện sự cẩn trọng chuyên nghiệp.' },
    ],
    grammar: {
      topic: 'Client Reassurance ("Thank you for...", "Rest assured...", "Before [time] your time")',
      explanation: 'Khi nói chuyện với khách hàng quốc tế, luôn kết hợp ghi nhận + hành động đang làm + mốc thời gian quy đổi theo múi giờ khách.',
      examples: [
        'Rest assured, your production data remained completely safe.',
        'I’ll send a written summary within two hours.',
        'Does 9 AM Singapore time work for your operations lead?',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to an IT Manager handling a nervous international enterprise client call about a migration delay.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 client reassurance lines accurately.'],
      target: '5 international customer call lines',
      sentences: [
        'Thanks for bringing this to our attention.',
        'Rest assured, customer data remains completely safe.',
        'I’ll remain your direct point of contact.',
        'We’ll keep you posted every two hours.',
        'Expect a written recap shortly after this.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the warm, steady, reassuring customer-facing voice.'],
      target: '4-minute client care & update call',
      connectedSpeechTip: '"Point of contact" flows smoothly with light /əv/: /pɔɪnt əv ˈkɑːntækt/.',
    },
    speaking: {
      questions: [
        'Why does mentioning "your time" (e.g., 3 PM Tokyo time) build trust with international customers?',
      ],
      tasks: [
        'Role-play a 2-minute call with an international client worried about an upcoming system migration: acknowledge concern, explain 2 safeguards, and promise an exact update time.',
      ],
    },
    parroto: {
      grammar: 'Client Empathy, Timezones & Reassurance Commitments.',
      dictation: 'Transcribe 5 international customer call sentences.',
      shadowing: 'Shadow a 4-minute global customer update call.',
      speaking: 'Deliver a calm, reassuring 2-minute international client update.',
    },
    outcome: 'You can build rapport, reassure concerns, and commit clear follow-ups with international clients.',
  },
  {
    day: 164,
    phase: 6,
    title: 'Running Cross-Cultural Online Calls',
    topic: 'Checking accents, slow internet recovery & clear meeting hygiene',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Handle audio glitches, fast accents, and overlapping speakers gracefully on Zoom/Teams.',
      'Paraphrase decisions in chat/speech so non-native and native speakers stay 100% aligned.',
      'Understand mixed-accent 4-minute international calls.',
    ],
    vocabulary: [
      { word: 'break up', pronunciation: '/breɪk ʌp/', meaning: 'âm thanh bị giật, đứt quãng', example: 'Sorry, your audio is breaking up slightly.' },
      { word: 'catch', pronunciation: '/kætʃ/', meaning: 'nghe kịp, nắm được', example: 'I didn’t quite catch that last number.' },
      { word: 'mute', pronunciation: '/mjuːt/', meaning: 'tắt micro', example: 'Could everyone go on mute briefly?' },
      { word: 'type in chat', pronunciation: '/taɪp ɪn tʃæt/', meaning: 'gõ vào khung chat', example: 'I’ll type that deadline in chat.' },
      { word: 'time zone', pronunciation: '/taɪm zoʊn/', meaning: 'múi giờ', example: 'Let’s double-check the time zone.' },
    ],
    expressions: [
      { sentence: 'Sorry, you broke up for a second—could you repeat the last sentence?', translation: 'Xin lỗi, tiếng bên bạn vừa bị giật một chút—bạn nhắc lại câu cuối được không?', usage: 'Xử lý rớt mạng tự nhiên không ngại ngùng.' },
      { sentence: 'Just to confirm I caught that right, you need the API keys by Monday?', translation: 'Để chắc tôi nghe đúng, bên bạn cần bộ khóa API trước thứ Hai đúng không?', usage: 'Xác nhận lại khi đối tác nói nhanh hoặc có giọng vùng miền.' },
      { sentence: 'I’m dropping the exact date and time zone in the chat now.', translation: 'Tôi đang gõ chính xác ngày giờ kèm múi giờ vào khung chat ngay đây.', usage: 'Tránh nhầm lẫn giữa các quốc gia.' },
    ],
    grammar: {
      topic: 'Graceful Repair Phrases ("Sorry, I didn’t quite catch...", "Would you mind repeating...")',
      explanation: 'Người chuyên nghiệp quốc tế luôn hỏi lại ngay khi nghe không rõ bằng mẫu câu lịch sự thay vì đoán mò.',
      examples: [
        'Sorry, my connection lagged—could you say that date again?',
        'Would you mind speaking a touch slower on the legal terms?',
        'Let me recap in chat so we’re all on the same page.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Natural international English (US + non-native speakers)',
      instructions: [
        'Listen once to a multi-timezone online call with minor connection drops and verify how speakers confirm dates and owners.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 online call recovery and confirmation lines.'],
      target: '5 virtual call hygiene sentences',
      sentences: [
        'Sorry, your audio broke up briefly.',
        'I didn’t quite catch that figure.',
        'Could you repeat the last point?',
        'Let me drop that in chat.',
        'Let’s confirm the exact time zone.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the natural, unhurried clarification lines twice.'],
      target: '4-minute cross-cultural Zoom/Teams dialogue',
      connectedSpeechTip: '"Didn’t quite catch" links smoothly: /ˈdɪdnt kwaɪt kætʃ/.',
    },
    speaking: {
      questions: [
        'What should you immediately do on an international call if you miss a key deadline or technical number?',
      ],
      tasks: [
        'Practice 4 live call recovery moves aloud: ask to repeat after audio lag, confirm a fast-spoken number, ask someone to mute background noise, and read back a chat confirmation.',
      ],
    },
    parroto: {
      grammar: 'Polite Clarification & Audio Recovery Phrases.',
      dictation: 'Transcribe 5 virtual meeting hygiene sentences.',
      shadowing: 'Shadow a 4-minute cross-cultural video call.',
      speaking: 'Handle 4 virtual call interruptions smoothly in 90 seconds.',
    },
    outcome: 'You can handle fast speakers, audio issues, and timezone alignment confidently on global calls.',
  },
  {
    day: 165,
    phase: 6,
    title: 'Handling Difficult Stakeholder Questions',
    topic: 'Staying calm under tough executive or customer pushback',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Handle blunt or skeptical questions ("Why did this happen again?") without getting defensive.',
      'Use Pause → Acknowledge → Answer Directly → Next Step structure.',
      'Understand intense 4-minute Q&A sessions.',
    ],
    vocabulary: [
      { word: 'accountability', pronunciation: '/əˌkaʊntəˈbɪləti/', meaning: 'trách nhiệm giải trình rõ ràng', example: 'We take full accountability for the delay.' },
      { word: 'defensive', pronunciation: '/dɪˈfensɪv/', meaning: 'phòng thủ, biện minh', example: 'Stay factual and avoid sounding defensive.' },
      { word: 'preventive', pronunciation: '/prɪˈventɪv/', meaning: 'phòng ngừa tái diễn', example: 'Here are two preventive measures already live.' },
      { word: 'transparent', pronunciation: '/trænsˈpærənt/', meaning: 'minh bạch', example: 'Let’s be transparent about current gaps.' },
      { word: 'fair question', pronunciation: '/fer ˈkwestʃən/', meaning: 'câu hỏi hoàn toàn hợp lý', example: 'That’s a very fair question.' },
    ],
    expressions: [
      { sentence: 'That’s a fair question, and I take full accountability for missing that check.', translation: 'Đó là câu hỏi rất xác đáng, và tôi nhận hoàn toàn trách nhiệm vì đã để sót bước kiểm tra đó.', usage: 'Hạ nhiệt căng thẳng bằng sự thẳng thắn.' },
      { sentence: 'Rather than making excuses, here is the concrete fix we put in place today.', translation: 'Thay vì giải thích vòng vo, đây là biện pháp cụ thể chúng tôi đã áp dụng hôm nay.', usage: 'Chuyển nhanh sang hành động khắc phục.' },
      { sentence: 'I don’t want to guess that metric live—I’ll verify and send it within an hour.', translation: 'Tôi không muốn đoán con số này ngay tại đây—tôi sẽ kiểm tra lại và gửi trong một giờ.', usage: 'Xử lý câu hỏi khi chưa có sẵn số liệu chính xác.' },
    ],
    grammar: {
      topic: 'Composure Bridging ("That’s a fair question...", "What we changed is...", "I’ll verify...")',
      explanation: 'Cụm cầu nối giúp bạn có 2 giây lấy bình tĩnh và lái câu trả lời sang giải pháp thực tế.',
      examples: [
        'You’re right to ask about testing—here is our new gate.',
        'I hear your frustration; here is how we prevent a repeat.',
        'Let me confirm the exact count after the call.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a tough executive Q&A after a missed release window and note how the IT Manager avoids sounding defensive.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 composed Q&A response lines.'],
      target: '5 tough Q&A handling sentences',
      sentences: [
        'That is a completely fair question.',
        'We take full accountability for that gap.',
        'Here are two concrete preventive controls.',
        'I don’t want to guess exact figures.',
        'I will verify and follow up shortly.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the slow, grounded, non-defensive delivery on tough questions.'],
      target: '4-minute tough stakeholder Q&A',
      connectedSpeechTip: 'Take a 1-second silent breath before answering—never rush out a defensive reply.',
    },
    speaking: {
      questions: [
        'How should you respond in English if a director asks for a metric you do not remember off the top of your head?',
      ],
      tasks: [
        'Answer 3 tough prompts aloud (30s each): (1) "Why did this bug reach production again?", (2) "Why is your team behind schedule?", (3) "What exact percentage failed?" (when you need to verify).',
      ],
    },
    parroto: {
      grammar: 'Non-Defensive Composure & Accountability Bridges.',
      dictation: 'Transcribe 5 tough Q&A response sentences.',
      shadowing: 'Shadow a 4-minute high-pressure stakeholder Q&A.',
      speaking: 'Respond calmly to 3 tough stakeholder questions in 90 seconds.',
    },
    outcome: 'You can handle skeptical, urgent, or tough stakeholder questions with poise and credibility.',
  },
  {
    day: 166,
    phase: 6,
    title: 'Explaining Project Risks to Leadership',
    topic: 'Presenting probability, impact, mitigation & decision options',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Brief senior leaders on project risks clearly without causing panic.',
      'Pair every risk with impact, mitigation plan, and clear owner.',
      'Understand 3.5-minute executive risk reviews.',
    ],
    vocabulary: [
      { word: 'likelihood', pronunciation: '/ˈlaɪklihʊd/', meaning: 'khả năng xảy ra', example: 'The likelihood of delay is moderate.' },
      { word: 'contingency', pronunciation: '/kənˈtɪndʒənsi/', meaning: 'phương án dự phòng', example: 'We prepared a solid contingency plan.' },
      { word: 'mitigate', pronunciation: '/ˈmɪtɪɡeɪt/', meaning: 'giảm thiểu tác động', example: 'Extra QA shifts mitigate launch risk.' },
      { word: 'exposure', pronunciation: '/ɪkˈspoʊʒər/', meaning: 'mức độ phơi bày rủi ro', example: 'Limit security exposure during migration.' },
      { word: 'go/no-go', pronunciation: '/ɡoʊ noʊ ɡoʊ/', meaning: 'quyết định cho chạy hay hoãn', example: 'We hold a go/no-go review Thursday.' },
    ],
    expressions: [
      { sentence: 'I want to highlight one medium-likelihood risk around third-party data migration.', translation: 'Tôi muốn nhấn mạnh một rủi ro xác suất trung bình liên quan đến chuyển đổi dữ liệu bên thứ ba.', usage: 'Mở đầu trình bày rủi ro có định lượng.' },
      { sentence: 'If that occurs, our contingency plan keeps legacy billing live for 48 hours.', translation: 'Nếu điều đó xảy ra, phương án dự phòng sẽ giữ hệ thống cũ chạy song song 48 giờ.', usage: 'Cho lãnh đạo thấy bạn đã có lưới an toàn.' },
      { sentence: 'To mitigate this upfront, we’re running a dry run on Wednesday.', translation: 'Để giảm thiểu từ đầu, chúng tôi sẽ chạy diễn tập thử vào thứ Tư.', usage: 'Nêu hành động phòng ngừa chủ động.' },
    ],
    grammar: {
      topic: 'Conditional Risk Planning ("If X occurs, our contingency...", "To mitigate this...")',
      explanation: 'Kết hợp mệnh đề điều kiện loại 1 với cụm chỉ mục đích ("To mitigate...") giúp phần báo cáo rủi ro mạch lạc và đáng tin cậy.',
      examples: [
        'If load spikes above 5x, auto-scaling handles the burst.',
        'To reduce exposure, we restrict rollout to 10% first.',
        'Unless approval arrives tomorrow, testing shifts to Monday.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '3.5 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a pre-launch risk review and write down: the risk, its impact, the mitigation action, and the contingency fallback.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 executive risk communication lines.'],
      target: '5 risk & mitigation sentences',
      sentences: [
        'Likelihood is medium, while impact stays high.',
        'To mitigate risk, we run dry runs.',
        'Our contingency plan prevents customer disruption.',
        'Limit exposure with a phased rollout.',
        'Our go/no-go gate sits on Thursday.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the calm, structured risk briefing twice.'],
      target: '3.5-minute executive risk review',
      connectedSpeechTip: '"Go/no-go" carries clear rhythm on both "go" words: /ˈɡoʊ ˈnoʊ ɡoʊ/.',
    },
    speaking: {
      questions: [
        'Why should you never present a major project risk to leadership without also bringing a mitigation or contingency option?',
      ],
      tasks: [
        'Present 1 realistic IT project risk aloud in 90 seconds covering: risk description, likelihood/impact, mitigation step, and contingency fallback.',
      ],
    },
    parroto: {
      grammar: 'Risk Conditionals & Mitigation Infinitives.',
      dictation: 'Transcribe 5 project risk communication lines.',
      shadowing: 'Shadow a 3.5-minute go/no-go risk review.',
      speaking: 'Brief leadership on 1 project risk + mitigation + contingency in 90s.',
    },
    outcome: 'You can communicate project risks, impact, and contingency plans calmly to leadership.',
  },
  {
    day: 167,
    phase: 6,
    title: 'Giving Strategic Recommendations',
    topic: 'Making clear executive recommendations backed by trade-offs',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'State clear managerial recommendations instead of dumping raw options.',
      'Summarize why Option A beats Option B across cost, speed, and reliability.',
      'Understand 4-minute leadership decision meetings.',
    ],
    vocabulary: [
      { word: 'recommend', pronunciation: '/ˌrekəˈmend/', meaning: 'khuyến nghị, đề xuất', example: 'I recommend delaying non-critical features.' },
      { word: 'decisive', pronunciation: '/dɪˈsaɪsɪv/', meaning: 'dứt khoát, rõ ràng', example: 'Leaders appreciate decisive guidance.' },
      { word: 'sustainable', pronunciation: '/səˈsteɪnəbl/', meaning: 'bền vững lâu dài', example: 'Pick a sustainable support model.' },
      { word: 'alignment', pronunciation: '/əˈlaɪnmənt/', meaning: 'sự thống nhất định hướng', example: 'We need leadership alignment today.' },
      { word: 'path forward', pronunciation: '/pæθ ˈfɔːrwərd/', meaning: 'hướng đi tiếp theo', example: 'Here is our cleanest path forward.' },
    ],
    expressions: [
      { sentence: 'Looking at cost, speed, and team health, our strongest path forward is Option A.', translation: 'Xét trên chi phí, tốc độ và sức bền của đội ngũ, hướng đi tốt nhất là Phương án A.', usage: 'Đưa ra khuyến nghị dựa trên 3 tiêu chí.' },
      { sentence: 'While Option B looks cheaper upfront, maintenance doubles within a year.', translation: 'Dù Phương án B trông rẻ lúc đầu, chi phí bảo trì sẽ tăng gấp đôi sau một năm.', usage: 'Giải thích lý do không chọn phương án kia.' },
      { sentence: 'I’m asking for your green light today to lock in the Q3 schedule.', translation: 'Tôi xin ý kiến duyệt hôm nay để chốt lịch trình Quý 3.', usage: 'Chốt yêu cầu phê duyệt dứt khoát.' },
    ],
    grammar: {
      topic: 'Decision Advocacy ("Looking at X, our strongest path...", "While..., in reality...")',
      explanation: 'Dùng "Looking at + [criteria]" để chứng minh khuyến nghị có cân nhắc đa chiều, không cảm tính.',
      examples: [
        'Looking at total three-year cost, cloud hosting wins.',
        'I strongly advise starting with core security first.',
        'Unless there are objections, we’ll proceed with Plan A.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to an IT Manager guiding a leadership team to pick between two infrastructure paths.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 decisive recommendation lines accurately.'],
      target: '5 strategic recommendation lines',
      sentences: [
        'Here is our cleanest path forward.',
        'Looking at reliability, Option A wins.',
        'Cheap shortcuts rarely stay sustainable long-term.',
        'We seek executive alignment before Friday.',
        'Unless objected, we proceed on Monday.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the confident, decisive closing statements twice.'],
      target: '4-minute strategic decision briefing',
      connectedSpeechTip: 'Avoid rising pitch at the end of recommendation statements; use firm falling intonation.',
    },
    speaking: {
      questions: [
        'What is the difference between listing 3 options passively vs giving a clear managerial recommendation?',
      ],
      tasks: [
        'Deliver a 90-second recommendation on a realistic IT choice (e.g., buy vs build, cloud vs on-prem, or hire vs outsource) and ask for a clear decision.',
      ],
    },
    parroto: {
      grammar: 'Recommendation Framing & Criterion Evaluation.',
      dictation: 'Transcribe 5 strategic recommendation lines.',
      shadowing: 'Shadow a 4-minute executive decision call.',
      speaking: 'Deliver a 90-second strategic recommendation and decision ask.',
    },
    outcome: 'You can give clear, confident, criteria-backed recommendations to senior leadership.',
  },
  {
    day: 168,
    phase: 6,
    title: 'Weekly Review: Global & Executive Communication',
    topic: 'Week 24 Assessment — Foreign Managers, Clients, Tough Q&A & Risks',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Test listening resilience across international speakers, virtual call glitches, and tough Q&A.',
      'Practice switching effortlessly between empathetic client care and crisp executive directness.',
      'Score ≥ 90% on weekly dictation check.',
    ],
    vocabulary: [
      { word: 'proactive', pronunciation: '/proʊˈæktɪv/', meaning: 'chủ động', example: 'Send proactive risk flags.' },
      { word: 'reassure', pronunciation: '/ˌriːəˈʃʊr/', meaning: 'trấn an', example: 'Reassure clients with clear timelines.' },
      { word: 'accountability', pronunciation: '/əˌkaʊntəˈbɪləti/', meaning: 'trách nhiệm giải trình', example: 'Show clear ownership and accountability.' },
      { word: 'contingency', pronunciation: '/kənˈtɪndʒənsi/', meaning: 'kế hoạch dự phòng', example: 'Always prepare a contingency.' },
      { word: 'path forward', pronunciation: '/pæθ ˈfɔːrwərd/', meaning: 'hướng đi tiếp', example: 'Recommend the cleanest path forward.' },
    ],
    expressions: [
      { sentence: 'I want to flag this bandwidth constraint early and propose two options.', translation: 'Tôi muốn báo sớm giới hạn nhân lực này và đề xuất hai phương án.', usage: 'Báo sếp nước ngoài.' },
      { sentence: 'Rest assured, we’ll keep you posted before 3 PM your time.', translation: 'Xin yên tâm, chúng tôi sẽ cập nhật trước 3 giờ chiều giờ bên anh/chị.', usage: 'Trấn an khách quốc tế.' },
      { sentence: 'That’s a fair question—here is the preventive fix already in place.', translation: 'Câu hỏi rất hợp lý—đây là biện pháp phòng ngừa chúng tôi đã triển khai.', usage: 'Xử lý chất vấn khó.' },
    ],
    grammar: {
      topic: 'Week 24 Global Communication Review',
      explanation: 'Kiểm tra các cấu trúc giao tiếp xuyên văn hóa: báo sớm với sếp ("I want to flag..."), xử lý nghẽn mạng ("Sorry, you broke up..."), kiểm soát chất vấn ("That’s a fair question..."), và khuyến nghị rủi ro.',
      examples: [
        'Sorry, I didn’t quite catch that—could you type it in chat?',
        'Looking at risk and timeline, our strongest path forward is Plan B.',
      ],
    },
    listening: {
      duration: '15 minutes (Weekly Listening Check)',
      audioLength: '4 minutes',
      speed: 'Natural international English',
      instructions: [
        'Listen twice without subtitles to a 4-minute cross-cultural client escalation call and extract: client concern, time zone commitment, risk mitigation, and final decision.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 global communication sentences accurately.'],
      target: 'Weekly Assessment: 5 global workplace sentences',
      sentences: [
        'I want to flag a risk upfront.',
        'Sorry, your audio broke up slightly.',
        'We’ll keep you posted your time.',
        'We take full accountability for fixes.',
        'Here is our cleanest path forward.',
      ],
    },
    shadowing: {
      instructions: ['Shadow a 2.5-minute global client escalation recovery without transcript.'],
      target: '2.5-minute international escalation dialogue',
      connectedSpeechTip: 'Keep your tone calm, warm, and unhurried—rushing signals nervousness in English.',
    },
    speaking: {
      questions: [
        'How does your English communication style change between a US manager 1-on-1 and an upset enterprise customer?',
      ],
      tasks: [
        'Complete a 2.5-minute dual role-play: (1) flag a risk + recommend a fix to a foreign VP (75s), then (2) reassure a foreign client with timezone follow-up (75s).',
      ],
    },
    parroto: {
      grammar: 'Week 24 Cross-Cultural & Risk Grammar Review.',
      dictation: 'Complete 5 global workplace dictation sentences.',
      shadowing: 'Shadow a 4-minute international escalation call.',
      speaking: 'Deliver a 2.5-minute foreign manager + customer role-play.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Follow fast mixed-accent virtual calls and accurately capture timezone commitments.',
      dictationTest: 'Achieve ≥ 90% accuracy on cross-cultural and Q&A phrases.',
      shadowingCheck: 'Maintain composed, grounded American rhythm under simulated pressure.',
      speakingTest: 'Respond cleanly to tough questions without defensive fillers or panic.',
      vocabularyGrammarReview: 'Use "flag early", "bandwidth", "reassure", "contingency", and "path forward" smoothly.',
      selfEvaluation: [
        'I am comfortable asking foreign speakers to repeat or confirm in chat.',
        'I can communicate risks and recommendations transparently to global managers.',
      ],
    },
    outcome: 'You can collaborate seamlessly with foreign managers and international customers.',
  },
  {
    day: 169,
    phase: 6,
    title: 'Negotiating Project Priorities & Trade-offs',
    topic: 'Balancing urgent executive asks against team capacity & quality',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Negotiate competing stakeholder priorities calmly using capacity trade-offs.',
      'Turn "Do everything now" requests into clear A-before-B commitments.',
      'Understand 4-minute prioritization meetings.',
    ],
    vocabulary: [
      { word: 'trade-off', pronunciation: '/ˈtreɪd ɔːf/', meaning: 'sự đánh đổi giữa các lựa chọn', example: 'Every new rush request has a trade-off.' },
      { word: 'deprioritize', pronunciation: '/ˌdiːpraɪˈɔːrətaɪz/', meaning: 'tạm hoãn việc ít gấp hơn', example: 'Which item should we deprioritize first?' },
      { word: 'capacity', pronunciation: '/kəˈpæsəti/', meaning: 'công suất thực hiện của đội', example: 'Adding this exceeds sprint capacity.' },
      { word: 'zero-sum', pronunciation: '/ˈzɪroʊ sʌm/', meaning: 'được cái này phải bớt cái kia', example: 'Sprint hours are fixed right now.' },
      { word: 'sequence', pronunciation: '/ˈsiːkwəns/', meaning: 'sắp xếp thứ tự trước sau', example: 'Let’s sequence these two releases cleanly.' },
    ],
    expressions: [
      { sentence: 'We can certainly pull this urgent report forward if we pause the UI refresh.', translation: 'Chúng tôi chắc chắn đẩy báo cáo khẩn này lên được nếu tạm dừng phần làm mới giao diện.', usage: 'Đàm phán đánh đổi rõ ràng thay vì nhận bừa.' },
      { sentence: 'Both tasks matter—which one delivers greater revenue impact this month?', translation: 'Cả hai việc đều quan trọng—việc nào mang lại tác động doanh thu lớn hơn trong tháng này?', usage: 'Đưa quyền chọn ưu tiên về phía kinh doanh.' },
      { sentence: 'Trying to ship both simultaneously puts production stability at risk.', translation: 'Cố đẩy cả hai cùng lúc sẽ khiến độ ổn định hệ thống gặp rủi ro.', usage: 'Bảo vệ chất lượng kỹ thuật bằng lý lẽ kinh doanh.' },
    ],
    grammar: {
      topic: 'Conditional Trade-off Negotiation ("We can do X if we pause Y", "Trying to... puts...")',
      explanation: 'Dùng cấu trúc "We can [do X] if we [adjust Y]" giúp bạn luôn tỏ ra hợp tác ("Yes, if...") mà vẫn bảo vệ team khỏi quá tải.',
      examples: [
        'We can launch Friday if we limit mobile filters to Phase 2.',
        'If security audit takes priority, marketing widgets move to next week.',
        'Between A and B, which would you prefer first?',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a priority negotiation between Product, Sales, and IT Management.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 priority negotiation lines accurately.'],
      target: '5 trade-off negotiation sentences',
      sentences: [
        'Every urgent request carries clear trade-offs.',
        'We can pull that forward safely.',
        'Which item can we deprioritize temporarily?',
        'Shipping both simultaneously risks stability.',
        'Let’s sequence delivery across two sprints.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the cooperative, firm "Yes, if..." negotiation tone.'],
      target: '4-minute priority alignment meeting',
      connectedSpeechTip: 'Stress "if" slightly in "We can pull this forward if we pause..." so the condition is crystal clear.',
    },
    speaking: {
      questions: [
        'Why is "Yes, we can do X if we pause Y" far more effective than simply saying "No, we’re too busy"?',
      ],
      tasks: [
        'Handle 2 pushy priority scenarios aloud (45s each): Sales demands a new dashboard mid-sprint, and Marketing demands a landing page migration before Friday.',
      ],
    },
    parroto: {
      grammar: 'Cooperative Trade-Off Conditionals ("We can... if we...").',
      dictation: 'Transcribe 5 priority negotiation lines.',
      shadowing: 'Shadow a 4-minute cross-team prioritization call.',
      speaking: 'Negotiate 2 competing priority conflicts aloud cleanly.',
    },
    outcome: 'You can negotiate project priorities professionally using clear scope and capacity trade-offs.',
  },
  {
    day: 170,
    phase: 6,
    title: 'Discussing Team Performance & KPIs',
    topic: 'Reviewing SLA metrics, velocity, quality & coaching conversations',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Present and interpret IT KPIs (uptime, MTTR, ticket SLA, sprint predictability) clearly.',
      'Discuss team strengths and improvement areas constructively.',
      'Understand 4-minute KPI & performance reviews.',
    ],
    vocabulary: [
      { word: 'SLA', pronunciation: '/ˌes el ˈeɪ/', meaning: 'cam kết thời gian phản hồi/xử lý', example: 'Support met 97% of SLA targets.' },
      { word: 'uptime', pronunciation: '/ˈʌptaɪm/', meaning: 'thời gian hệ thống chạy ổn định', example: 'Core uptime reached 99.95% last quarter.' },
      { word: 'resolution time', pronunciation: '/ˌrezəˈluːʃn taɪm/', meaning: 'thời gian xử lý xong sự cố', example: 'Average resolution time dropped by 30%.' },
      { word: 'predictability', pronunciation: '/prɪˌdɪktəˈbɪləti/', meaning: 'độ ổn định giữ đúng cam kết', example: 'Sprint predictability improved steadily.' },
      { word: 'coaching', pronunciation: '/ˈkoʊtʃɪŋ/', meaning: 'kèm cặp phát triển nhân sự', example: 'Focused coaching lifted code quality.' },
    ],
    expressions: [
      { sentence: 'Ticket SLA compliance climbed from 89% to 96% this quarter.', translation: 'Tỷ lệ đạt chuẩn SLA xử lý ticket tăng từ 89% lên 96% trong quý này.', usage: 'Báo cáo chỉ số cải thiện kèm mốc so sánh.' },
      { sentence: 'While delivery speed is strong, post-release bug counts remain slightly above target.', translation: 'Dù tốc độ bàn giao rất tốt, số lỗi sau phát hành vẫn hơi cao hơn mục tiêu.', usage: 'Đánh giá cân bằng giữa điểm mạnh và điểm cần sửa.' },
      { sentence: 'Our focus next month is pairing junior devs with seniors during code review.', translation: 'Trọng tâm tháng tới là ghép cặp dev trẻ với senior khi duyệt code.', usage: 'Nêu giải pháp nâng chất lượng đội ngũ.' },
    ],
    grammar: {
      topic: 'Trend & KPI Reporting ("climbed from X to Y", "dropped by %", "remained steady at...")',
      explanation: 'Sử dụng đúng giới từ số liệu ("from... to..." cho mốc đầu cuối; "by..." cho mức chênh lệch; "at..." cho mức giữ nguyên).',
      examples: [
        'Average response time fell by 18 minutes.',
        'Uptime remained steady at 99.9%.',
        'Sprint completion rose from 75% to 92%.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a quarterly IT KPI review and write down all 4 metric figures and the 2 improvement actions.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 KPI review lines with exact numbers and prepositions.'],
      target: '5 KPI metric lines',
      sentences: [
        'System uptime remained steady at 99.95%.',
        'Ticket SLA climbed from 89% to 96%.',
        'Mean resolution time dropped by 25%.',
        'Post-release bugs stayed slightly above target.',
        'Peer reviews will strengthen overall quality.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the KPI briefing focusing on crisp reading of decimals and percentages.'],
      target: '4-minute quarterly KPI review',
      connectedSpeechTip: 'Read decimals clearly: "ninety-nine point nine five percent" with brief pause before the metric name.',
    },
    speaking: {
      questions: [
        'Which 3 IT KPIs best reflect both system reliability and team delivery health?',
      ],
      tasks: [
        'Present a 2-minute quarterly IT performance & KPI summary covering 3 metrics (1 positive trend, 1 flat, 1 needing improvement) plus 1 coaching action.',
      ],
    },
    parroto: {
      grammar: 'Metric Prepositions ("from... to...", "by...", "at...").',
      dictation: 'Transcribe 5 KPI metric sentences accurately.',
      shadowing: 'Shadow a 4-minute IT KPI review session.',
      speaking: 'Deliver a 2-minute quarterly KPI & team review aloud.',
    },
    outcome: 'You can present IT KPIs accurately and discuss team performance constructively in English.',
  },
  {
    day: 171,
    phase: 6,
    title: 'Presenting Project Achievements & ROI',
    topic: 'Showcasing team wins, business value & lessons learned proudly',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Present completed project achievements in business outcomes, not just technical tasks.',
      'Credit your engineering team clearly while demonstrating managerial impact.',
      'Understand 4-minute project wrap-up showcases.',
    ],
    vocabulary: [
      { word: 'deliverable', pronunciation: '/dɪˈlɪvərəbl/', meaning: 'sản phẩm bàn giao hoàn chỉnh', example: 'We shipped every major deliverable on time.' },
      { word: 'cost avoidance', pronunciation: '/kɔːst əˈvɔɪdəns/', meaning: 'khoản chi phí tránh được', example: 'Consolidation delivered $30k in cost avoidance.' },
      { word: 'credit', pronunciation: '/ˈkredɪt/', meaning: 'ghi nhận công lao', example: 'Huge credit goes to our QA engineers.' },
      { word: 'adoption rate', pronunciation: '/əˈdɑːpʃn reɪt/', meaning: 'tỷ lệ người dùng sử dụng thực tế', example: 'Internal adoption rate hit 94%.' },
      { word: 'lesson learned', pronunciation: '/ˈlesn lɜːrnd/', meaning: 'bài học kinh nghiệm rút ra', example: 'One key lesson learned was early testing.' },
    ],
    expressions: [
      { sentence: 'Over the past quarter, our team delivered the portal migration two weeks early.', translation: 'Trong quý vừa qua, đội ngũ chúng tôi đã bàn giao chuyển đổi cổng thông tin sớm hơn 2 tuần.', usage: 'Mở đầu tổng kết thành tựu nổi bật.' },
      { sentence: 'More importantly, Finance closed month-end books three days faster.', translation: 'Quan trọng hơn, phòng Tài chính khóa sổ cuối tháng nhanh hơn hẳn 3 ngày.', usage: 'Quy đổi thành tựu kỹ thuật sang giá trị kinh doanh.' },
      { sentence: 'Full credit goes to the engineers who worked closely with operations.', translation: 'Toàn bộ lời khen xứng đáng dành cho các kỹ sư đã phối hợp sát sao với vận hành.', usage: 'Tôn vinh đội ngũ khi làm quản lý.' },
    ],
    grammar: {
      topic: 'Business Outcome Framing ("More importantly...", "As a direct result...", "Full credit goes to...")',
      explanation: 'Dùng "More importantly..." để nâng tầm từ câu chuyện hoàn thành code sang giá trị thực mà các phòng ban nhận được.',
      examples: [
        'We retired 4 legacy servers; more importantly, annual hosting dropped 30%.',
        'As a direct result, support calls fell by half.',
        'One key lesson we’re carrying forward is earlier client UAT.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to an all-hands showcase where an IT Manager highlights Q2 wins and lessons learned.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 achievement & ROI showcase lines.'],
      target: '5 project achievement showcase lines',
      sentences: [
        'We delivered every core milestone early.',
        'More importantly, checkout speed doubled noticeably.',
        'License consolidation saved thirty thousand dollars.',
        'Full credit goes to our team.',
        'We’re carrying two lessons into Q4.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the upbeat, proud, yet grounded all-hands presentation voice.'],
      target: '4-minute project showcase presentation',
      connectedSpeechTip: 'Lift energy slightly on "More importantly..." and "Full credit goes to..." for engaging delivery.',
    },
    speaking: {
      questions: [
        'Why does saying "Finance closed books 3 days faster" impress executives more than "We upgraded PostgreSQL"?',
      ],
      tasks: [
        'Give a 2-minute showcase of a recent IT achievement (real or realistic): state what shipped, 2 measurable business outcomes, team credit, and 1 lesson learned.',
      ],
    },
    parroto: {
      grammar: 'Outcome Elevation & Team Recognition Phrases.',
      dictation: 'Transcribe 5 project achievement showcase sentences.',
      shadowing: 'Shadow a 4-minute all-hands project win showcase.',
      speaking: 'Present a 2-minute project ROI & achievement summary.',
    },
    outcome: 'You can showcase IT project achievements and ROI persuasively in global meetings.',
  },
  {
    day: 172,
    phase: 6,
    title: 'Conducting Vendor & Partner Reviews',
    topic: 'Evaluating vendor SLAs, pricing renewals & holding partners accountable',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Lead quarterly business reviews (QBRs) with external software/cloud vendors in English.',
      'Question fee increases, review missed SLAs, and negotiate renewal terms.',
      'Understand 4-minute vendor QBR recordings.',
    ],
    vocabulary: [
      { word: 'renewal', pronunciation: '/rɪˈnuːəl/', meaning: 'gia hạn hợp đồng', example: 'Our annual SaaS renewal comes up next month.' },
      { word: 'benchmark', pronunciation: '/ˈbentʃmɑːrk/', meaning: 'mức chuẩn đối chiếu thị trường', example: 'That pricing sits above market benchmarks.' },
      { word: 'tier', pronunciation: '/tɪr/', meaning: 'gói phân cấp dịch vụ', example: 'We only use features in the Standard tier.' },
      { word: 'credit', pronunciation: '/ˈkredɪt/', meaning: 'khoản bù trừ phí do vi phạm SLA', example: 'Request service credits for the April outage.' },
      { word: 'escalation path', pronunciation: '/ˌeskəˈleɪʃn pæθ/', meaning: 'quy trình leo thang hỗ trợ khẩn', example: 'Define a clearer 24/7 escalation path.' },
    ],
    expressions: [
      { sentence: 'Looking at your Q2 SLA report, response times slipped twice during critical tickets.', translation: 'Nhìn vào báo cáo SLA Quý 2, thời gian phản hồi đã bị trễ 2 lần ở các ticket khẩn.', usage: 'Đánh giá nhà cung cấp dựa trên số liệu.' },
      { sentence: 'Given those gaps, we aren’t comfortable accepting a 15% renewal increase.', translation: 'Với những lỗ hổng đó, chúng tôi chưa thể chấp nhận mức tăng giá gia hạn 15%.', usage: 'Từ chối tăng giá hợp đồng hợp lý.' },
      { sentence: 'If we commit to a two-year term, can you lock current rates and waive onboarding fees?', translation: 'Nếu chúng tôi ký 2 năm, bên bạn có giữ nguyên giá hiện tại và miễn phí cài đặt không?', usage: 'Đàm phán điều kiện hai bên cùng có lợi.' },
    ],
    grammar: {
      topic: 'Vendor Negotiation ("Given [fact], we aren’t comfortable...", "If we commit to...")',
      explanation: 'Dùng "Given + [sự kiện thực tế]" để neo vị thế đàm phán vào chất lượng dịch vụ thay vì mặc cả cảm tính.',
      examples: [
        'Given our reduced seat count, let’s adjust the contract tier.',
        'We expect guaranteed four-hour turnaround on Severity-1 issues.',
        'What incentives can you offer for an early renewal?',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a vendor QBR call where an IT Manager challenges a price hike and secures better support terms.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 vendor review & negotiation lines.'],
      target: '5 vendor QBR sentences',
      sentences: [
        'Response times slipped during two outages.',
        'We cannot justify a 15% increase.',
        'Compare your quote against market benchmarks.',
        'Include clearer SLA credits upon downtime.',
        'Locking two-year rates makes renewal feasible.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the calm, firm commercial buyer tone used with account executives.'],
      target: '4-minute vendor QBR negotiation',
      connectedSpeechTip: 'Keep numbers ("15%", "two-year", "four-hour") crisp and unhurried during commercial discussions.',
    },
    speaking: {
      questions: [
        'What data should an IT Manager prepare before entering a software vendor renewal negotiation?',
      ],
      tasks: [
        'Role-play a 2-minute vendor QBR opener: praise 1 working area, cite 1 missed SLA metric, push back on a 12% price increase, and propose a multi-year flat-rate alternative.',
      ],
    },
    parroto: {
      grammar: 'Commercial Negotiation & Conditional Concessions.',
      dictation: 'Transcribe 5 vendor QBR lines.',
      shadowing: 'Shadow a 4-minute vendor contract renewal call.',
      speaking: 'Lead a 2-minute vendor SLA & renewal negotiation aloud.',
    },
    outcome: 'You can lead vendor QBRs, review SLAs, and negotiate renewals professionally in English.',
  },
  {
    day: 173,
    phase: 6,
    title: 'Handling Unexpected Questions Under Pressure',
    topic: 'Thinking on your feet without freezing or translating word-for-word',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Buy thinking time naturally using professional English filler-bridges ("Good question—let me break that down").',
      'Respond coherently to surprise questions using the 3-step Direct Answer → Reason → Example rule.',
      'Understand rapid-fire 4-minute Q&A exchanges.',
    ],
    vocabulary: [
      { word: 'off the cuff', pronunciation: '/ɔːf ðə kʌf/', meaning: 'ứng biến ngay không chuẩn bị trước', example: 'Answer off-the-cuff questions smoothly.' },
      { word: 'break down', pronunciation: '/breɪk daʊn/', meaning: 'chia nhỏ ra để trả lời', example: 'Let me break that into two parts.' },
      { word: 'bottom line', pronunciation: '/ˈbɑːtəm laɪn/', meaning: 'điểm cốt lõi nhất', example: 'The bottom line is speed versus safety.' },
      { word: 'circle back', pronunciation: '/ˈsɜːrkl bæk/', meaning: 'quay lại bổ sung sau', example: 'I’ll circle back with exact logs.' },
      { word: 'at its core', pronunciation: '/æt ɪts kɔːr/', meaning: 'về bản chất cốt lõi', example: 'At its core, this is a staffing issue.' },
    ],
    expressions: [
      { sentence: 'Great question—let me break my answer into two quick parts.', translation: 'Câu hỏi hay đấy—để tôi chia câu trả lời thành hai ý ngắn nhé.', usage: 'Mua thêm 3 giây sắp xếp ý tưởng tự nhiên.' },
      { sentence: 'Short answer: yes, we can support it—here’s the condition.', translation: 'Trả lời ngắn gọn là có, chúng tôi hỗ trợ được—nhưng với điều kiện sau.', usage: 'Trả lời thẳng ngay câu đầu tiên trước khi giải thích.' },
      { sentence: 'I don’t have that exact number in front of me, so let me circle back by 3 PM.', translation: 'Tôi chưa có con số chính xác ngay trước mặt, nên để tôi kiểm tra và phản hồi lại trước 3 giờ chiều nhé.', usage: 'Thoát tình huống bí số liệu đầy bản lĩnh.' },
    ],
    grammar: {
      topic: 'Spontaneous Structuring ("Short answer: ...", "First..., second...", "To sum up...")',
      explanation: 'Khi bị hỏi bất ngờ, đừng cố nghĩ hết cả đoạn văn tiếng Việt. Nói ngay "Short answer: yes/no/it depends", rồi thêm đúng 1 lý do và 1 ví dụ.',
      examples: [
        'Short answer: it depends on user volume. First, ... Second, ...',
        'At its core, upgrading now avoids double work later.',
        'So to recap, we’re ready once vendor testing finishes.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4 minutes',
      speed: 'Fast-natural American Q&A',
      instructions: [
        'Listen once to 6 rapid-fire executive questions and notice how the speaker opens every reply within 1–2 seconds using clean structure bridges.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 rapid Q&A opening bridges cleanly.'],
      target: '5 spontaneous Q&A bridge lines',
      sentences: [
        'Let me break that into two parts.',
        'Short answer: yes, with one condition.',
        'At its core, capacity limits speed.',
        'I’ll circle back with exact figures.',
        'The bottom line is customer safety.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the brisk, calm Q&A openings to build automatic reflex muscle memory.'],
      target: '4-minute rapid-fire executive Q&A',
      connectedSpeechTip: 'Replace "uh/um" silences with steady phrases like "Great question—let me break that down."',
    },
    speaking: {
      questions: [
        'Why is "Short answer: ..." one of the most powerful tools for non-native English leaders?',
      ],
      tasks: [
        'Timed Reflex Drill (5 surprise prompts, 30s each, zero prep): (1) Can we cut IT budget 15%? (2) Why use cloud over local servers? (3) Should interns get admin access? (4) What if AI gives wrong answers? (5) Can we ship 1 week earlier?',
      ],
    },
    parroto: {
      grammar: 'Spontaneous Q&A Frameworks & Thinking Bridges.',
      dictation: 'Transcribe 5 Q&A opening bridge lines.',
      shadowing: 'Shadow a 4-minute rapid-fire leadership Q&A.',
      speaking: 'Answer 5 surprise workplace questions back-to-back in 30s each.',
    },
    outcome: 'You can handle unexpected English questions calmly on your feet without freezing.',
  },
  {
    day: 174,
    phase: 6,
    title: 'Participating in Longer Strategic Discussions',
    topic: 'Contributing naturally in 30–60 minute cross-department strategy meetings',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Enter ongoing fast English conversations smoothly without waiting for an awkward pause.',
      'Build on other speakers’ points ("Building on Sarah’s point...") and summarize multi-angle debates.',
      'Maintain focus across 4.5–5 minute extended discussions.',
    ],
    vocabulary: [
      { word: 'build on', pronunciation: '/bɪld ɑːn/', meaning: 'phát triển tiếp ý của người trước', example: 'Building on Mark’s point, consider training.' },
      { word: 'jump in', pronunciation: '/dʒʌmp ɪn/', meaning: 'chen vào góp ý khéo léo', example: 'May I jump in with one quick angle?' },
      { word: 'zoom out', pronunciation: '/zuːm aʊt/', meaning: 'nhìn bức tranh tổng thể rộng hơn', example: 'Let’s zoom out to our 12-month goal.' },
      { word: 'interconnected', pronunciation: '/ˌɪntərkəˈnektɪd/', meaning: 'liên kết chặt với nhau', example: 'Billing and CRM are deeply interconnected.' },
      { word: 'bring back to', pronunciation: '/brɪŋ bæk tuː/', meaning: 'kéo câu chuyện quay lại trọng tâm', example: 'Let’s bring this back to user impact.' },
    ],
    expressions: [
      { sentence: 'Building on what Lisa just said, we’ll also need extra QA support in July.', translation: 'Tiếp nối ý Lisa vừa chia sẻ, chúng ta cũng sẽ cần thêm hỗ trợ QA vào tháng 7.', usage: 'Nối ý tự nhiên vào cuộc thảo luận đang diễn ra.' },
      { sentence: 'Quickly jumping in here—have we checked how this affects regional offices?', translation: 'Xin phép góp nhanh một ý ở đây—mình đã kiểm tra xem việc này ảnh hưởng các chi nhánh vùng chưa?', usage: 'Tham gia vào cuộc họp nói nhanh một cách lịch sự.' },
      { sentence: 'If we zoom out for a moment, our real goal is faster order fulfillment.', translation: 'Nếu nhìn rộng ra một chút, mục tiêu thật sự của chúng ta là xử lý đơn hàng nhanh hơn.', usage: 'Định hướng lại cuộc tranh luận dài.' },
    ],
    grammar: {
      topic: 'Conversational Entry & Synthesis ("Building on...", "Quickly jumping in...", "If we zoom out...")',
      explanation: 'Trong họp chiến lược dài, người nghe đánh giá cao khả năng liên kết ý giữa các phòng ban chứ không chỉ nói ý riêng lẻ.',
      examples: [
        'To echo Finance’s concern, licensing needs tighter tracking.',
        'Bridging those two ideas, what if we pilot in one branch first?',
        'Bringing it back to timeline, we decide by Friday.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '5 minutes',
      speed: 'Natural American conversational debate',
      instructions: [
        'Listen once straight through to a 5-minute cross-department strategy roundtable without stopping.',
        'Track how each speaker references earlier speakers before adding their view.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 strategic roundtable entry & synthesis lines.'],
      target: '5 roundtable contribution lines',
      sentences: [
        'Building on Lisa’s point, add QA time.',
        'May I quickly jump in one second?',
        'Let’s zoom out to annual business goals.',
        'Bridging both views reduces overall risk.',
        'Let’s bring discussion back to customers.',
      ],
    },
    shadowing: {
      instructions: ['Shadow a 4.5-minute multi-speaker roundtable excerpt focusing on natural turn-taking.'],
      target: '5-minute strategic roundtable discussion',
      connectedSpeechTip: '"Building on what" flows smoothly with light /d/: /ˈbɪldɪŋ ɑːn wʌt/.',
    },
    speaking: {
      questions: [
        'What phrase lets you join a fast English meeting smoothly while showing you were listening carefully?',
      ],
      tasks: [
        'Listen to a short opinion statement, pause, and jump in for 60 seconds using "Building on...", adding one IT constraint, and zooming out to the business goal.',
      ],
    },
    parroto: {
      grammar: 'Roundtable Entry & Synthesis Bridges.',
      dictation: 'Transcribe 5 roundtable participation lines.',
      shadowing: 'Shadow a full 5-minute strategic roundtable.',
      speaking: 'Contribute 60-second synthesis interventions to ongoing discussions.',
    },
    outcome: 'You can enter, contribute naturally, and synthesize ideas in extended 5-minute strategic discussions.',
  },
  {
    day: 175,
    phase: 6,
    title: 'Weekly Review: Negotiation, KPIs & Spontaneous Fluency',
    topic: 'Week 25 Assessment — Priorities, KPIs, Vendors & Pressure Q&A',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Confirm mastery of priority trade-offs, KPI reporting, vendor QBRs, and surprise Q&A.',
      'Check stamina across full 5-minute multi-speaker listening passages.',
      'Prepare smoothly for the final 5-day graduation sprint.',
    ],
    vocabulary: [
      { word: 'trade-off', pronunciation: '/ˈtreɪd ɔːf/', meaning: 'đánh đổi', example: 'Explain priority trade-offs calmly.' },
      { word: 'uptime', pronunciation: '/ˈʌptaɪm/', meaning: 'thời gian hoạt động ổn định', example: 'Uptime stayed at 99.95%.' },
      { word: 'cost avoidance', pronunciation: '/kɔːst əˈvɔɪdəns/', meaning: 'chi phí tránh được', example: 'Highlight measurable cost avoidance.' },
      { word: 'renewal', pronunciation: '/rɪˈnuːəl/', meaning: 'gia hạn hợp đồng', example: 'Negotiate fair renewal pricing.' },
      { word: 'zoom out', pronunciation: '/zuːm aʊt/', meaning: 'nhìn tổng thể', example: 'Zoom out to company objectives.' },
    ],
    expressions: [
      { sentence: 'We can pull this forward if we temporarily pause the secondary dashboard.', translation: 'Chúng ta có thể đẩy việc này lên nếu tạm hoãn dashboard phụ.', usage: 'Đàm phán ưu tiên.' },
      { sentence: 'Ticket SLA rose from 89% to 96%, and more importantly, customer complaints fell.', translation: 'SLA ticket tăng từ 89% lên 96%, và quan trọng hơn, khiếu nại giảm hẳn.', usage: 'Báo cáo KPI gắn giá trị.' },
      { sentence: 'Short answer: yes—and building on Mark’s point, let’s pilot first.', translation: 'Trả lời ngắn gọn là có—và tiếp nối ý Mark, mình thử nghiệm trước nhé.', usage: 'Ứng biến thảo luận dài.' },
    ],
    grammar: {
      topic: 'Week 25 Fluency & Executive Negotiation Review',
      explanation: 'Ôn lại toàn bộ khung giao tiếp cấp quản lý: đánh đổi ("We can... if we..."), báo cáo số liệu ("from... to... / by..."), đàm phán nhà cung cấp ("Given..."), và ứng biến nhanh ("Short answer... / Building on...").',
      examples: [
        'Given two missed SLAs, we expect flat renewal pricing.',
        'Let me break that answer into two concise parts.',
      ],
    },
    listening: {
      duration: '15 minutes (Weekly Listening Check)',
      audioLength: '5 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen twice without subtitles to a 5-minute executive quarterly review & vendor decision call and summarize all KPIs, trade-offs, and final actions.',
      ],
    },
    dictation: {
      instructions: ['Complete the 5-sentence executive fluency dictation check.'],
      target: 'Weekly Assessment: 5 Week-25 executive sentences',
      sentences: [
        'We can ship early if scope shrinks.',
        'Ticket SLA climbed from 89% to 96%.',
        'Given SLA gaps, flat rates make sense.',
        'Short answer: yes, with clearer guardrails.',
        'Building on that, let’s zoom out.',
      ],
    },
    shadowing: {
      instructions: ['Shadow a 3-minute mixed negotiation + Q&A audio without transcript.'],
      target: '3-minute executive Q&A and negotiation',
      connectedSpeechTip: 'Notice how natural breathing between thought groups keeps your voice steady for 5 full minutes.',
    },
    speaking: {
      questions: [
        'Which skill improved most for you this week: negotiating priorities, quoting KPIs, or handling surprise questions?',
      ],
      tasks: [
        'Deliver a 3-minute unscripted executive update combining 2 KPIs, 1 priority trade-off, 1 vendor stance, and 2 rapid 20-second Q&A responses.',
      ],
    },
    parroto: {
      grammar: 'Week 25 Executive Fluency Grammar Review.',
      dictation: 'Complete 5 Week-25 executive dictation checks.',
      shadowing: 'Shadow a 5-minute executive quarterly & vendor call.',
      speaking: 'Deliver a 3-minute executive KPI + negotiation + Q&A run.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Sustain full comprehension across 5-minute natural multi-speaker meetings.',
      dictationTest: 'Achieve ≥ 90% accuracy across numbers, metrics, and fast Q&A bridges.',
      shadowingCheck: 'Speak with confident rhythm, clear numeric emphasis, and zero panic fillers.',
      speakingTest: 'Handle spontaneous questions and priority pushback smoothly for 3 minutes.',
      vocabularyGrammarReview: 'Use "trade-off", "SLA", "cost avoidance", "renewal", and "building on" naturally.',
      selfEvaluation: [
        'I can report IT KPIs and negotiate realistic trade-offs calmly.',
        'I am ready for the final 5-day mastery & full simulation sprint.',
      ],
    },
    outcome: 'You have built executive-grade listening stamina and spontaneous B1 workplace speaking skills.',
  },
  {
    day: 176,
    phase: 6,
    title: 'Managing Executive Escalations Smoothly',
    topic: 'High-stakes crisis calls, clear command & post-incident leadership',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Lead a tense executive escalation call during a major service disruption.',
      'Project calm authority: state impact, active containment, update cadence, and ETA.',
      'Understand 4.5-minute high-urgency conference bridges.',
    ],
    vocabulary: [
      { word: 'war room', pronunciation: '/wɔːr ruːm/', meaning: 'phòng/kênh họp khẩn xử lý sự cố', example: 'We opened an active incident war room.' },
      { word: 'containment', pronunciation: '/kənˈteɪnmənt/', meaning: 'khoanh vùng ngăn lan rộng', example: 'Focus on containment before deep debugging.' },
      { word: 'cadence', pronunciation: '/ˈkeɪdns/', meaning: 'tần suất nhịp cập nhật', example: 'We will keep a 30-minute update cadence.' },
      { word: 'standby', pronunciation: '/ˈstændbaɪ/', meaning: 'túc trực sẵn sàng', example: 'Database specialists are on standby.' },
      { word: 'all-clear', pronunciation: '/ɔːl klɪr/', meaning: 'tín hiệu hệ thống đã an toàn', example: 'Wait for QA verification before calling all-clear.' },
    ],
    expressions: [
      { sentence: 'Right now, our top priority is restoring checkout—our senior engineers are actively rolling back.', translation: 'Ngay lúc này, ưu tiên số một là khôi phục thanh toán—các kỹ sư senior đang khẩn trương rollback.', usage: 'Thể hiện sự kiểm soát ngay đầu cuộc gọi khẩn.' },
      { sentence: 'I’ll post verified updates in this channel every thirty minutes until we give the all-clear.', translation: 'Tôi sẽ gửi cập nhật đã kiểm chứng tại kênh này mỗi 30 phút cho đến khi hệ thống an toàn hoàn toàn.', usage: 'Giữ lãnh đạo yên tâm không phải hỏi dồn.' },
      { sentence: 'Once service stabilizes, we’ll share a full root-cause report within 24 hours.', translation: 'Ngay khi dịch vụ ổn định, chúng tôi sẽ gửi báo cáo nguyên nhân gốc đầy đủ trong 24 giờ.', usage: 'Tách xử lý khẩn khỏi phân tích sau sự cố.' },
    ],
    grammar: {
      topic: 'Crisis Command Sequencing ("Right now...", "Meanwhile...", "Once [stable]...")',
      explanation: 'Trong khủng hoảng, lãnh đạo cần nghe 3 mốc thời gian rõ rệt: đang làm gì lúc này ("Right now"), song song có ai ("Meanwhile"), và sau khi ổn định làm gì ("Once...").',
      examples: [
        'Right now, we’re isolating the failing payment node.',
        'Meanwhile, customer support has a clear banner message.',
        'Once traffic normalizes, we’ll publish the timeline.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4.5 minutes',
      speed: 'Fast-natural American conference call',
      instructions: [
        'Listen once to an escalation bridge between a CEO, Customer Success Lead, and IT Manager.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 crisis leadership lines accurately.'],
      target: '5 escalation bridge lines',
      sentences: [
        'Senior engineers opened the war room.',
        'Containment remains our top immediate priority.',
        'Meanwhile, support is updating affected clients.',
        'Expect verified updates every thirty minutes.',
        'We’ll deliver root causes within 24 hours.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the calm, steady crisis commander voice even when the CEO sounds urgent.'],
      target: '4.5-minute escalation bridge',
      connectedSpeechTip: 'Lower your pitch slightly when stating update cadence ("every thirty minutes") to sound anchored.',
    },
    speaking: {
      questions: [
        'What 4 facts must an IT Manager state in the first 45 seconds of a major outage escalation call?',
      ],
      tasks: [
        'Deliver a 90-second live escalation briefing to an anxious executive covering: affected scope, containment action, 30-minute update cadence, and post-incident RCA commitment.',
      ],
    },
    parroto: {
      grammar: 'Crisis Command Sequencing ("Right now / Meanwhile / Once").',
      dictation: 'Transcribe 5 escalation leadership lines.',
      shadowing: 'Shadow a 4.5-minute outage war-room bridge.',
      speaking: 'Lead a calm 90-second executive escalation update.',
    },
    outcome: 'You can project calm leadership and clear communication during high-stakes IT escalations.',
  },
  {
    day: 177,
    phase: 6,
    title: 'Aligning Roadmap & Quarterly OKRs',
    topic: 'Connecting engineering work to company quarterly goals',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Present quarterly IT OKRs (Objectives & Key Results) in clear business English.',
      'Connect infrastructure and security work directly to company growth or cost goals.',
      'Understand 4.5-minute quarterly roadmap planning sessions.',
    ],
    vocabulary: [
      { word: 'objective', pronunciation: '/əbˈdʒektɪv/', meaning: 'mục tiêu định hướng chính', example: 'Our first objective targets system reliability.' },
      { word: 'key result', pronunciation: '/kiː rɪˈzʌlt/', meaning: 'kết quả đo lường cụ thể', example: 'Cut onboarding wait time under one hour.' },
      { word: 'cross-functional', pronunciation: '/krɔːs ˈfʌŋkʃənl/', meaning: 'liên phòng ban', example: 'Success depends on cross-functional alignment.' },
      { word: 'quarterly', pronunciation: '/ˈkwɔːrtərli/', meaning: 'theo từng quý', example: 'Review quarterly milestones every four weeks.' },
      { word: 'stretch goal', pronunciation: '/stretʃ ɡoʊl/', meaning: 'mục tiêu phấn đấu cao', example: 'Zero critical incidents is a stretch goal.' },
    ],
    expressions: [
      { sentence: 'Our top Q3 objective is making daily operations effortless for branch teams.', translation: 'Mục tiêu hàng đầu Quý 3 là giúp vận hành hằng ngày của các chi nhánh trở nên nhẹ nhàng.', usage: 'Diễn đạt mục tiêu IT bằng ngôn ngữ kinh doanh.' },
      { sentence: 'We’ll measure that through three key results, starting with 99.95% uptime.', translation: 'Chúng tôi sẽ đo bằng ba kết quả then chốt, bắt đầu từ mức ổn định 99,95%.', usage: 'Gắn mục tiêu với con số đo lường được.' },
      { sentence: 'To hit that target, IT and HR need to co-own the onboarding workflow.', translation: 'Để đạt mục tiêu đó, IT và Nhân sự cần đồng sở hữu quy trình tiếp nhận nhân viên mới.', usage: 'Xác lập phối hợp liên phòng ban.' },
    ],
    grammar: {
      topic: 'Goal & Measurement Framing ("Our top objective is...", "We’ll measure that through...", "To hit that...")',
      explanation: 'Dùng cấu trúc 3 tầng rõ ràng: Objective (ý nghĩa) → Key Results (số liệu) → Cross-team Need (phối hợp).',
      examples: [
        'Objective 2 focuses on cutting manual data entry across Finance.',
        'Key Result 1 is automating 80% of monthly invoice checks.',
        'Success requires weekly syncs between Product and DevOps.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4.5 minutes',
      speed: 'Natural American English',
      instructions: [
        'Listen once to an IT Manager presenting 2 quarterly OKRs at a leadership planning workshop.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 OKR & roadmap alignment lines.'],
      target: '5 quarterly OKR presentation lines',
      sentences: [
        'Our top objective prioritizes operational speed.',
        'Measure success through three key results.',
        'Cut branch setup time under hours.',
        'IT and Operations co-own this goal.',
        'Review quarterly progress every four weeks.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the forward-looking, inspiring leadership planning delivery.'],
      target: '4.5-minute quarterly OKR briefing',
      connectedSpeechTip: 'Stress action words: "effortless", "measure", "co-own", "quarterly".',
    },
    speaking: {
      questions: [
        'How do you justify a behind-the-scenes database or security OKR to Sales and Marketing leaders?',
      ],
      tasks: [
        'Present 2 quarterly IT OKRs aloud in 2 minutes: state each business-friendly Objective, 2 measurable Key Results, and 1 cross-functional dependency.',
      ],
    },
    parroto: {
      grammar: 'OKR Goal & Metric Alignment Framing.',
      dictation: 'Transcribe 5 quarterly OKR lines.',
      shadowing: 'Shadow a 4.5-minute quarterly planning session.',
      speaking: 'Present 2 quarterly IT OKRs cleanly in 2 minutes.',
    },
    outcome: 'You can align IT roadmaps and quarterly OKRs clearly with senior leadership.',
  },
  {
    day: 178,
    phase: 6,
    title: 'Mentoring Engineers & Reviewing Proposals in English',
    topic: 'Giving encouraging, sharp technical feedback & coaching team leads',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Review technical proposals from international or senior engineers constructively in English.',
      'Ask coaching questions that guide engineers to spot gaps themselves.',
      'Understand 4.5-minute design review discussions.',
    ],
    vocabulary: [
      { word: 'well thought out', pronunciation: '/wel θɔːt aʊt/', meaning: 'được suy tính kỹ lưỡng', example: 'This caching proposal is very well thought out.' },
      { word: 'blind spot', pronunciation: '/blaɪnd spɑːt/', meaning: 'điểm mù dễ bị bỏ sót', example: 'Let’s check one potential blind spot.' },
      { word: 'scale', pronunciation: '/skeɪl/', meaning: 'mở rộng quy mô chịu tải', example: 'How does this design scale at 10x?' },
      { word: 'fallback', pronunciation: '/ˈfɔːlbæk/', meaning: 'cơ chế lùi an toàn khi lỗi', example: 'Add a simple fallback if Redis restarts.' },
      { word: 'ownership', pronunciation: '/ˈoʊnərʃɪp/', meaning: 'tinh thần làm chủ công việc', example: 'Great ownership on this architecture doc.' },
    ],
    expressions: [
      { sentence: 'Overall this design is very well thought out—especially the retry queue.', translation: 'Nhìn chung bản thiết kế này rất chỉn chu—đặc biệt là hàng đợi thử lại.', usage: 'Ghi nhận điểm mạnh trước khi góp ý.' },
      { sentence: 'One blind spot to test: what happens if traffic spikes 5x on payday?', translation: 'Một điểm cần kiểm tra thêm: chuyện gì xảy ra nếu lượng truy cập tăng gấp 5 ngày trả lương?', usage: 'Đặt câu hỏi gợi mở thay vì chê bai.' },
      { sentence: 'How would you simplify this so a junior engineer can debug it at 2 AM?', translation: 'Bạn sẽ đơn giản hóa phần này thế nào để một dev mới cũng xử lý được lúc 2 giờ sáng?', usage: 'Câu hỏi coaching chuẩn IT Manager.' },
    ],
    grammar: {
      topic: 'Coaching Questions ("Overall X is strong; one thing to test...", "How would you...")',
      explanation: 'Kết hợp lời khen cụ thể ("especially...") với câu hỏi mở ("What happens if... / How would you...") giúp kỹ sư phát triển tư duy hệ thống.',
      examples: [
        'What is the simplest fallback if the external API times out?',
        'Where do you see the biggest maintenance burden in six months?',
        'With a fallback added, you have my full approval to start.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '4.5 minutes',
      speed: 'Natural American engineering review',
      instructions: [
        'Listen once to an IT Manager mentoring a tech lead through a technical RFC/design doc review.',
      ],
    },
    dictation: {
      instructions: ['Transcribe 5 engineering coaching & review lines.'],
      target: '5 tech lead mentoring lines',
      sentences: [
        'This proposal is very well thought out.',
        'One blind spot involves peak failover.',
        'How does this scale under heavy load?',
        'Add a simple fallback upon timeout.',
        'I appreciate your strong technical ownership.',
      ],
    },
    shadowing: {
      instructions: ['Shadow the encouraging, sharp mentor voice carefully.'],
      target: '4.5-minute technical design mentoring call',
      connectedSpeechTip: '"Well thought out" links across words: /wel θɔːt aʊt/.',
    },
    speaking: {
      questions: [
        'Why is asking "What happens at 2 AM if this fails?" better coaching than rewriting the engineer’s design yourself?',
      ],
      tasks: [
        'Deliver a 90-second design review feedback monologue: praise 1 solid architectural choice, ask 2 coaching questions (scale + 2 AM supportability), and approve next steps.',
      ],
    },
    parroto: {
      grammar: 'Technical Coaching & Constructive Review Questions.',
      dictation: 'Transcribe 5 design review coaching sentences.',
      shadowing: 'Shadow a 4.5-minute tech lead mentoring session.',
      speaking: 'Deliver a 90-second constructive engineering design review.',
    },
    outcome: 'You can mentor engineers and conduct sharp, supportive technical design reviews in English.',
  },
  {
    day: 179,
    phase: 6,
    title: 'Full Workplace Communication Simulation',
    topic: 'End-to-End 60-Minute Dress Rehearsal Across All IT Manager Scenarios',
    level: 'B1 Operational Readiness',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Simulate a full realistic international IT workday in English without Vietnamese mental translation.',
      'Chain listening comprehension, fast dictation, shadowing, and 4 back-to-back speaking tasks smoothly.',
      'Identify any last small pronunciation or phrasing habits to polish on Day 180.',
    ],
    vocabulary: [
      { word: 'end-to-end', pronunciation: '/end tuː end/', meaning: 'xuyên suốt từ đầu tới cuối', example: 'Run an end-to-end workplace simulation.' },
      { word: 'composure', pronunciation: '/kəmˈpoʊʒər/', meaning: 'sự điềm tĩnh bản lĩnh', example: 'Keep composure across shifting topics.' },
      { word: 'pivot', pronunciation: '/ˈpɪvət/', meaning: 'chuyển hướng nhanh sang chủ đề mới', example: 'Pivot cleanly from tech to budget.' },
      { word: 'clarity', pronunciation: '/ˈklærəti/', meaning: 'sự rõ ràng mạch lạc', example: 'Prioritize clarity over fancy vocabulary.' },
      { word: 'readiness', pronunciation: '/ˈredinəs/', meaning: 'sự sẵn sàng thực chiến', example: 'Test full operational readiness today.' },
    ],
    expressions: [
      { sentence: 'Let’s kick off stand-up—any blockers before we move into the client check-in?', translation: 'Mình bắt đầu stand-up nhé—có vướng mắc nào trước khi sang cuộc gọi khách hàng không?', usage: 'Chuyển mạch mượt giữa các cuộc họp trong ngày.' },
      { sentence: 'To give leadership the bottom line, uptime is 99.95% and our pilot saves 40 hours monthly.', translation: 'Tóm lại cho ban lãnh đạo, uptime đạt 99,95% và bản thử nghiệm tiết kiệm 40 giờ mỗi tháng.', usage: 'Kết hợp báo cáo kỹ thuật và ROI.' },
      { sentence: 'That’s a fair question—short answer is yes, provided we keep data guardrails strict.', translation: 'Câu hỏi rất hay—trả lời ngắn gọn là có, miễn chúng ta giữ chặt hành lang bảo mật dữ liệu.', usage: 'Xử lý chất vấn tự tin.' },
    ],
    grammar: {
      topic: 'Seamless Register Switching (Team → Technical → Client → Executive)',
      explanation: 'Ngày tổng duyệt giúp bạn chuyển đổi linh hoạt 4 sắc thái tiếng Anh trong công việc: thân mật rõ ràng với team, chính xác với kỹ sư, trấn an với khách hàng, và ngắn gọn hướng kết quả với lãnh đạo.',
      examples: [
        'Team: Let’s take deep debugging offline right after stand-up.',
        'Client: Rest assured, we’ll update you before 4 PM your time.',
        'Exec: Looking at cost and speed, Option A is our strongest path forward.',
      ],
    },
    listening: {
      duration: '15 minutes (Full Workday Listening Dress Rehearsal)',
      audioLength: '5 minutes',
      speed: 'Natural American & international workplace speed',
      instructions: [
        'Listen once straight through to a 5-minute 4-scene workplace audio (Stand-up → Incident Escalation → Client Call → Executive Proposal) with zero pauses or transcript.',
        'Write down the core decision from all 4 scenes immediately afterward.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 6 multi-register sentences spanning Phases 1–6 accurately.',
      ],
      target: '6 full-simulation workplace sentences',
      sentences: [
        'Let’s kick off today’s morning sync.',
        'Bulk exports triggered intermittent database timeouts.',
        'We can pull forward if paused.',
        'Rest assured, updates arrive your time.',
        'By automating triage, teams save hours.',
        'Here is our cleanest path forward.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow a full 3-minute continuous American English workplace monologue without transcript, matching rhythm, linking, and calm executive pacing.',
      ],
      target: '3-minute continuous workplace monologue',
      connectedSpeechTip: 'Trust your 179 days of ear training—shadow the whole thought group in one smooth breath instead of individual words.',
    },
    speaking: {
      questions: [
        'Which workplace scenario now feels completely natural to you compared to Day 1?',
      ],
      tasks: [
        'Complete the 4-Station Simulation aloud (60s each, continuous): (1) Lead stand-up & unblock QA, (2) Explain a root cause + mitigation to a client, (3) Pitch an AI/automation proposal with ROI, (4) Answer 2 tough executive pushback questions.',
      ],
    },
    parroto: {
      grammar: 'Full 180-Day Register Switching & Fluency Check.',
      dictation: 'Transcribe 6 cross-phase workplace sentences.',
      shadowing: 'Shadow a 5-minute multi-scenario workplace dialogue.',
      speaking: 'Complete all 4 continuous simulation stations aloud.',
    },
    outcome: 'You have rehearsed an entire English IT workday from stand-up to executive Q&A without freezing.',
  },
  {
    day: 180,
    phase: 6,
    title: 'Final 180-Day Assessment & Full Simulation',
    topic: 'Capstone Workplace Evaluation (A1+ → Strong A2 / B1 Ready)',
    level: 'B1 Operational Readiness Achieved',
    duration: 60,
    lessonType: 'final_assessment',
    objectives: [
      'Demonstrate practical B1 listening comprehension across normal-speed 5-minute American IT workplace conversations without subtitles.',
      'Prove speaking reflex and fluency across daily stand-ups, technical explanations, project negotiations, client care, and executive Q&A.',
      'Lock in a sustainable post-180-day maintenance habit for continued workplace growth.',
    ],
    vocabulary: [
      { word: 'milestone', pronunciation: '/ˈmaɪlstoʊn/', meaning: 'cột mốc lớn đã chinh phục', example: 'Day 180 marks a major communication milestone.' },
      { word: 'proficiency', pronunciation: '/prəˈfɪʃənsi/', meaning: 'năng lực sử dụng thành thạo', example: 'You built practical workplace proficiency.' },
      { word: 'spontaneous', pronunciation: '/spɑːnˈteɪniəs/', meaning: 'tự nhiên, phản xạ tức thì', example: 'Respond with spontaneous confidence in meetings.' },
      { word: 'credibility', pronunciation: '/ˌkredəˈbɪləti/', meaning: 'uy tín chuyên môn', example: 'Clear English amplifies your technical credibility.' },
      { word: 'lifelong habit', pronunciation: '/ˈlaɪflɔːŋ ˈhæbɪt/', meaning: 'thói quen duy trì lâu dài', example: 'Keep listening as a light lifelong habit.' },
    ],
    expressions: [
      { sentence: 'Good morning everyone—let’s align on today’s priorities, unblock QA, and confirm our launch timeline.', translation: 'Chào mọi người—hãy thống nhất ưu tiên hôm nay, gỡ vướng cho QA và xác nhận lịch ra mắt nhé.', usage: 'Điều hành đội ngũ tự nhiên.' },
      { sentence: 'The root cause was a config oversight; we mitigated risk with dry runs and have a full contingency plan.', translation: 'Nguyên nhân gốc là sơ suất cấu hình; chúng tôi đã giảm thiểu bằng chạy thử và có sẵn phương án dự phòng.', usage: 'Giải thích kỹ thuật và quản trị rủi ro.' },
      { sentence: 'Looking at total cost and reliability, we recommend a two-week pilot starting Monday—does that align with your goals?', translation: 'Xét tổng chi phí và độ ổn định, chúng tôi đề xuất thử nghiệm 2 tuần từ thứ Hai—có khớp với mục tiêu của anh/chị không ạ?', usage: 'Thuyết trình và chốt quyết định với lãnh đạo.' },
    ],
    grammar: {
      topic: 'Complete 180-Day Practical Grammar Synthesis',
      explanation: 'Tổng kết toàn bộ hệ thống ngữ pháp ứng dụng đã làm chủ qua 6 giai đoạn: Hiện tại/Quá khứ/Tương lai rõ ràng (Phase 1–2), Bị động & Khuyết thiếu kỹ thuật (Phase 3), Điều kiện & Báo cáo tiến độ (Phase 4), Chuỗi nhân quả & So sánh đàm phán (Phase 5), và Ngôn ngữ điều phối lãnh đạo (Phase 6).',
      examples: [
        'At a high level, delivery is on track with 99.95% uptime.',
        'We can pull that feature forward if we pause non-critical reporting.',
        'Building on your point, strong data guardrails keep our AI pilot safe.',
      ],
    },
    listening: {
      duration: '15 minutes (Final 180-Day Listening Exam)',
      audioLength: '5 minutes',
      speed: 'Natural American & global business pace',
      instructions: [
        'Listen once (no pause, no subtitles) to a full 5-minute capstone scenario: an IT Manager runs morning sync, handles a foreign VP escalation on an API outage, reassures an international client, and pitches an automation ROI update.',
        'Score yourself on understanding main ideas (≥ 90%) and specific numbers/deadlines/owners (≥ 85%).',
      ],
    },
    dictation: {
      instructions: [
        'Complete the Final Dictation Benchmark: 6 realistic sentences covering daily office, technical RCA, project trade-offs, client care, AI governance, and executive alignment.',
        'Target ≥ 92% word accuracy.',
      ],
      target: 'Final Assessment: 6 Capstone IT Manager Sentences',
      sentences: [
        'Let’s kick off and clear blockers.',
        'Timeout spikes triggered a brief outage.',
        'We can accelerate if scope adjusts.',
        'Rest assured, updates arrive your time.',
        'By automating triage, teams save hours.',
        'Looking at ROI, Option A wins.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow a complete 4-minute executive IT leadership dialogue without transcript.',
        'Compare a short voice recording today against how you sounded on Day 1—notice your clarity, linking, rhythm, and confidence.',
      ],
      target: '4-minute Final Shadowing Benchmark',
      connectedSpeechTip: 'Connected speech ("let’s kick off", "look at", "could you", "going to") now comes naturally when you speak in meaningful phrases.',
    },
    speaking: {
      questions: [
        'Scenario 1 (Stand-up & Technical): Open a team meeting and explain an intermittent bug’s root cause + prevention in 60 seconds.',
        'Scenario 2 (Client & Global Manager): Reassure an international customer on a timeline delay and flag a bandwidth constraint to your foreign VP in 60 seconds.',
        'Scenario 3 (Proposal & Q&A): Pitch an AI or automation improvement with ROI, guardrails, and answer 2 tough pushback questions in 90 seconds.',
      ],
      tasks: [
        'Final Capstone Simulation (5 minutes total): Complete all 3 Scenarios back-to-back aloud in complete, natural sentences without reading a script.',
      ],
    },
    parroto: {
      grammar: 'Complete 180-Day Workplace Grammar Mastery Check.',
      dictation: 'Complete 1 full 5-minute realistic executive meeting dictation exam.',
      shadowing: 'Shadow 1 full 4–5 minute global IT leadership simulation without transcript.',
      speaking: 'Complete the 5-minute Capstone Workplace Simulation & celebrate finishing 180 days!',
    },
    assessment: {
      type: 'final',
      listeningTest: 'Understand 85–90%+ of normal-speed 3–5 minute American English IT workplace conversations, meetings, and Q&A without subtitles.',
      dictationTest: 'Achieve ≥ 92% accuracy across connected speech, technical collocations, numbers, and executive phrasing.',
      shadowingCheck: 'Speak in smooth American rhythm with natural linking, word stress, and calm executive pausing.',
      speakingTest: 'Complete a 5-minute multi-scenario workplace simulation covering stand-ups, root causes, priority trade-offs, foreign clients, and leadership Q&A without translating word-for-word.',
      vocabularyGrammarReview: 'Actively command 1,000+ workplace IT & management words/expressions and practical A2–B1 sentence structures.',
      selfEvaluation: [
        'I can understand common American English conversations, stand-ups, and technical calls without relying on subtitles.',
        'I can explain IT issues, project timelines, risks, KPIs, and AI/automation proposals in clear, complete sentences.',
        'I can communicate calmly and professionally with engineers, foreign managers, and international customers.',
        'I have transformed daily English practice from hesitation into a confident professional habit.',
      ],
      nextPhaseRecommendation:
        'Post-180-Day Maintenance Plan (15–20 min/day): Keep 10 minutes of Parroto natural-speed shadowing 3x/week, conduct real weekly English syncs or 1-on-1 summaries at work, and review key architecture/executive phrases before major client calls to push smoothly from B1 into strong B2.',
    },
    outcome: 'Congratulations! You have completed all 180 days—you are ready to listen, lead, and communicate confidently in an English-speaking IT workplace.',
  },
];
