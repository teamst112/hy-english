import type { Lesson } from '../types/curriculum';

export const PHASE_2_LESSONS: Lesson[] = [
  {
    day: 31,
    phase: 2,
    title: 'Daily Stand-Up Conversations',
    topic: 'Giving concise 3-part stand-up updates (Yesterday / Today / Blockers)',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Deliver a crisp 3-part daily stand-up update in 5–10 word sentences.',
      'Understand teammates’ stand-up updates at natural clear American speed.',
      'Spot blockers when listening to short team updates.',
    ],
    vocabulary: [
      { word: 'stand-up', pronunciation: '/ˈstænd ʌp/', meaning: 'cuộc họp nhanh đầu ngày', example: 'Our daily stand-up starts at nine fifteen.' },
      { word: 'blocker', pronunciation: '/ˈblɑːkər/', meaning: 'trở ngại gây tắc việc', example: 'Do you have any blockers today?' },
      { word: 'move forward', pronunciation: '/muːv ˈfɔːrwərd/', meaning: 'tiến hành tiếp', example: 'We can move forward after testing.' },
      { word: 'wrap up', pronunciation: '/ræp ʌp/', meaning: 'hoàn tất, chốt lại', example: 'Yesterday I wrapped up the login screen.' },
      { word: 'focus on', pronunciation: '/ˈfoʊkəs ɑːn/', meaning: 'tập trung vào', example: 'Today I am focusing on bug fixes.' },
      { word: 'no blockers', pronunciation: '/noʊ ˈblɑːkərz/', meaning: 'không có vướng mắc gì', example: 'I have no blockers right now.' },
    ],
    expressions: [
      { sentence: 'Yesterday I finished setting up the test server.', translation: 'Hôm qua tôi đã cài đặt xong máy chủ thử nghiệm.', usage: 'Phần 1 của stand-up: báo cáo việc đã xong hôm qua.' },
      { sentence: 'Today I am working on user permissions.', translation: 'Hôm nay tôi đang làm phần phân quyền người dùng.', usage: 'Phần 2 của stand-up: việc đang làm hôm nay.' },
      { sentence: 'I’m blocked by a missing API key.', translation: 'Tôi đang bị kẹt vì thiếu khóa API.', usage: 'Phần 3 của stand-up: nêu rõ vướng mắc cần hỗ trợ.' },
      { sentence: 'No blockers on my side, thanks.', translation: 'Bên tôi không có vướng mắc gì, cảm ơn.', usage: 'Kết thúc phần cập nhật khi mọi thứ trôi chảy.' },
    ],
    grammar: {
      topic: 'Tense Switching in Stand-Ups (Past Simple → Present Continuous)',
      explanation: 'Trong buổi stand-up, luôn tách rạch ròi 2 thì: việc hôm qua dùng Past Simple (I finished / fixed / reviewed), việc hôm nay dùng Present Continuous (I am working on / testing).',
      examples: [
        'Yesterday I reviewed three pull requests.',
        'Today I am testing the payment module.',
        'I don’t have any blockers today.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '65 seconds',
      speed: 'Natural clear American English',
      instructions: [
        'Listen once without transcript to a 3-person stand-up and identify who has a blocker.',
        'Listen again and write down what each person did yesterday and is doing today.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 stand-up sentences (6–9 words each).',
        'Pay attention to "-ed" endings and "no blockers".',
      ],
      target: '5 stand-up update sentences',
      sentences: [
        'Yesterday I completed the database backup.',
        'Today I am reviewing team tickets.',
        'I am waiting for client access.',
        'We can move forward this afternoon.',
        'There are no blockers on my side.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep a crisp, energetic morning meeting tone.',
        'Shadow all 5 sentences twice without looking at the script.',
      ],
      target: '60-second stand-up monologue practice',
      connectedSpeechTip: 'Link "yesterday I" smoothly and keep "on my side" steady with stress on "MY side".',
    },
    speaking: {
      questions: [
        'What did you finish at work yesterday?',
        'What are you focusing on today?',
        'Do you have any blockers right now?',
      ],
      tasks: [
        'Deliver a complete 45-second daily stand-up update for your real IT work.',
      ],
    },
    parroto: {
      grammar: 'Past Simple vs Present Continuous in Daily Updates.',
      dictation: 'Transcribe 5 stand-up sentences at natural clear speed.',
      shadowing: 'Shadow a 60-second team stand-up recording.',
      speaking: 'Give a 45-second 3-part stand-up update aloud.',
    },
    outcome: 'You can deliver structured daily stand-up updates and catch blockers when teammates speak.',
  },
  {
    day: 32,
    phase: 2,
    title: 'Asking Colleagues About Progress',
    topic: 'Checking status politely without sounding pushy',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Ask colleagues how their tasks are going using polite, natural English.',
      'Understand casual and formal progress replies.',
      'Use "How is ... going?" and "Have you had a chance to...?"',
    ],
    vocabulary: [
      { word: 'check in', pronunciation: '/tʃek ɪn/', meaning: 'hỏi thăm tiến độ', example: 'I just wanted to check in on the ticket.' },
      { word: 'status', pronunciation: '/ˈstætəs/', meaning: 'trạng thái, tình hình', example: 'What is the status of the report?' },
      { word: 'chance', pronunciation: '/tʃæns/', meaning: 'cơ hội, dịp', example: 'Did you have a chance to test it?' },
      { word: 'any updates', pronunciation: '/ˈeni ˈʌpdeɪts/', meaning: 'có cập nhật mới nào không', example: 'Are there any updates on the server?' },
      { word: 'so far', pronunciation: '/soʊ fɑːr/', meaning: 'tính đến lúc này', example: 'Everything looks good so far.' },
      { word: 'almost ready', pronunciation: '/ˈɔːlmoʊst ˈredi/', meaning: 'gần xong / gần sẵn sàng', example: 'The build is almost ready for QA.' },
    ],
    expressions: [
      { sentence: 'How is the login feature coming along?', translation: 'Tính năng đăng nhập tiến triển thế nào rồi?', usage: 'Hỏi tiến độ tự nhiên, thân thiện hơn "Is it done?".' },
      { sentence: 'Just checking in on yesterday’s request.', translation: 'Tôi hỏi thăm nhanh về yêu cầu hôm qua một chút.', usage: 'Nhắc khéo đồng nghiệp qua chat hoặc gặp mặt.' },
      { sentence: 'Have you had a chance to review my email?', translation: 'Bạn đã kịp xem email của tôi chưa?', usage: 'Hỏi rất lịch sự khi chưa thấy phản hồi.' },
      { sentence: 'Any updates from the vendor yet?', translation: 'Đã có phản hồi gì từ nhà cung cấp chưa?', usage: 'Hỏi thông tin cập nhật từ bên thứ ba.' },
    ],
    grammar: {
      topic: 'Polite Check-In Questions ("How is ... going?" & "Did you get a chance to...?")',
      explanation: 'Để tránh hỏi cụt lủn gây áp lực cho nhân viên hoặc đồng nghiệp, thay vì "Did you finish?", hãy dùng "How is ... coming along?" hoặc "Did you have a chance to...?".',
      examples: [
        'How is the migration going so far?',
        'Did you get a chance to look at the log?',
        'When do you think it will be ready?',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '65 seconds',
      speed: 'Natural clear American English',
      instructions: [
        'Listen once and note how the manager asks two developers about their progress.',
        'Listen again and catch the phrase "so far" and "almost ready".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 polite progress-check questions and answers.',
        'Check spelling of "status", "chance", and "updates".',
      ],
      target: '5 polite check-in questions',
      sentences: [
        'How is the new portal going?',
        'Just checking in on your task.',
        'Did you have a chance to test?',
        'Are there any updates so far?',
        'It is almost ready for review.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep a supportive, collaborative tone—not impatient.',
        'Shadow "check in on" smoothly as /tʃek ɪn ɑːn/.',
      ],
      target: '5 polite progress check-in lines',
      connectedSpeechTip: '"Did you" in American speech often blends to /ˈdɪdʒuː/. Practice hearing "Did you have a chance" at normal speed.',
    },
    speaking: {
      questions: [
        'How do you politely ask a developer if they checked a bug?',
        'How do you ask a vendor for an update without sounding rude?',
      ],
      tasks: [
        'Ask 3 different check-in questions for: a developer’s code, QA’s test results, and HR’s approval.',
      ],
    },
    parroto: {
      grammar: 'Polite Question Forms in Workplace Check-ins.',
      dictation: 'Transcribe 5 progress-check questions.',
      shadowing: 'Shadow a 65-second manager-developer check-in conversation.',
      speaking: 'Role-play checking in on 2 ongoing team tasks politely.',
    },
    outcome: 'You can follow up on colleagues’ work politely and sound like a supportive IT Manager.',
  },
  {
    day: 33,
    phase: 2,
    title: 'Giving Clear Work Updates',
    topic: 'Structuring concise updates with percentages and next steps',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Give structured updates stating current percentage, what is done, and next step.',
      'Understand clear progress numbers and milestones in listening.',
      'Use "about 80% done" and "next, we will..." naturally.',
    ],
    vocabulary: [
      { word: 'roughly', pronunciation: '/ˈrʌfli/', meaning: 'khoảng chừng, xấp xỉ', example: 'The task is roughly eighty percent done.' },
      { word: 'next step', pronunciation: '/nekst step/', meaning: 'bước tiếp theo', example: 'Our next step is security testing.' },
      { word: 'smoothly', pronunciation: '/ˈsmuːðli/', meaning: 'trôi chảy, suôn sẻ', example: 'The rollout is going smoothly.' },
      { word: 'ahead of schedule', pronunciation: '/əˈhed əv ˈskedʒuːl/', meaning: 'vượt tiến độ', example: 'We are two days ahead of schedule.' },
      { word: 'remaining', pronunciation: '/rɪˈmeɪnɪŋ/', meaning: 'còn lại', example: 'Only two remaining bugs need fixing.' },
      { word: 'expect to', pronunciation: '/ɪkˈspekt tuː/', meaning: 'dự kiến sẽ', example: 'We expect to finish by Thursday.' },
    ],
    expressions: [
      { sentence: 'We are about seventy percent done with the setup.', translation: 'Chúng tôi đã hoàn thành khoảng 70% phần cài đặt.', usage: 'Ước lượng tiến độ bằng phần trăm.' },
      { sentence: 'Everything is moving smoothly so far.', translation: 'Mọi thứ đến giờ đang diễn ra suôn sẻ.', usage: 'Trấn an quản lý hoặc khách hàng về tiến độ.' },
      { sentence: 'Our next step is to run user testing.', translation: 'Bước tiếp theo của chúng tôi là chạy kiểm thử người dùng.', usage: 'Chốt hành động tiếp theo sau khi báo cáo.' },
      { sentence: 'We expect to finish by tomorrow afternoon.', translation: 'Chúng tôi dự kiến sẽ xong trước chiều mai.', usage: 'Đưa mốc hoàn thành dự kiến.' },
    ],
    grammar: {
      topic: '"Expect to + Verb" & Approximation ("about / roughly")',
      explanation: 'Dùng "expect to + động từ" để nói dự kiến hoàn thành một cách chuyên nghiệp thay vì hứa chắc chắn 100%. Dùng "about" hoặc "roughly" trước con số phần trăm.',
      examples: [
        'We expect to launch next Monday.',
        'The migration is roughly 60% complete.',
        'There are three remaining items.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '70 seconds',
      speed: 'Natural clear American English',
      instructions: [
        'Listen once and write down the completion percentage and expected finish day.',
        'Listen again and catch what the speaker says is the "next step".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 structured update sentences including numbers and "expect to".',
        'Check spelling of "roughly", "smoothly", and "remaining".',
      ],
      target: '5 structured progress update lines',
      sentences: [
        'We are roughly eighty percent done.',
        'The server setup is going smoothly.',
        'Only two remaining tasks are left.',
        'Our next step is final testing.',
        'We expect to finish by Friday.',
      ],
    },
    shadowing: {
      instructions: [
        'Pause lightly before "Our next step" to separate current status from future action.',
        'Shadow all 5 sentences cleanly.',
      ],
      target: '5 clear management update sentences',
      connectedSpeechTip: 'In "expect to", the /t/ of "expect" merges cleanly into "to": /ɪkˈspek tə/.',
    },
    speaking: {
      questions: [
        'How complete is your main project at work right now?',
        'What is the next step after you finish your current task?',
        'When do you expect to complete this week’s work?',
      ],
      tasks: [
        'Deliver a 45-second structured update: % complete + what is going well + next step + expected finish time.',
      ],
    },
    parroto: {
      grammar: 'Future Expectations ("expect to") & Progress Expressions.',
      dictation: 'Transcribe 5 workplace update sentences with percentages.',
      shadowing: 'Shadow a 70-second project update call.',
      speaking: 'Record a 45-second progress update for a senior manager.',
    },
    outcome: 'You can give crisp, quantitative work updates with clear next steps.',
  },
  {
    day: 34,
    phase: 2,
    title: 'Discussing Weekly Schedules',
    topic: 'Planning team calendars, shifts, and leave days',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Discuss team availability, time off, and weekly meeting slots.',
      'Understand spoken schedule conflicts and alternative time slots.',
      'Use "out of office", "available", and "overlap" correctly.',
    ],
    vocabulary: [
      { word: 'out of office', pronunciation: '/aʊt əv ˈɔːfɪs/', meaning: 'vắng mặt / nghỉ phép', example: 'Nam is out of office on Wednesday.' },
      { word: 'conflict', pronunciation: '/ˈkɑːnflɪkt/', meaning: 'trùng lịch, xung đột', example: 'I have a schedule conflict at two.' },
      { word: 'time slot', pronunciation: '/taɪm slɑːt/', meaning: 'khung giờ', example: 'Let’s pick an open time slot.' },
      { word: 'back-to-back', pronunciation: '/ˌbæk tə ˈbæk/', meaning: 'liên tiếp sát giờ nhau', example: 'I have back-to-back meetings today.' },
      { word: 'cover for', pronunciation: '/ˈkʌvər fɔːr/', meaning: 'làm thay, hỗ trợ thay', example: 'Lan will cover for him tomorrow.' },
      { word: 'take a day off', pronunciation: '/teɪk ə deɪ ɔːf/', meaning: 'xin nghỉ một ngày', example: 'He is taking a day off Friday.' },
    ],
    expressions: [
      { sentence: 'I have back-to-back calls until three p.m.', translation: 'Tôi có các cuộc gọi liên tiếp đến 3 giờ chiều.', usage: 'Giải thích lý do không rảnh trong ngày.' },
      { sentence: 'Tuan is out of office tomorrow, so I’ll cover for him.', translation: 'Tuấn nghỉ phép ngày mai nên tôi sẽ hỗ trợ thay anh ấy.', usage: 'Báo kế hoạch trực thay khi đồng nghiệp nghỉ.' },
      { sentence: 'That time slot conflicts with our sprint review.', translation: 'Khung giờ đó bị trùng với buổi review sprint của chúng tôi.', usage: 'Từ chối khung giờ họp bị trùng.' },
      { sentence: 'Let’s look for an open slot on Thursday.', translation: 'Hãy tìm một khung giờ trống vào thứ Năm nhé.', usage: 'Đề xuất tìm giờ họp khác.' },
    ],
    grammar: {
      topic: 'Present Continuous for Fixed Future Plans (Tomorrow / Next Week)',
      explanation: 'Ngoài việc đang diễn ra, Present Continuous còn dùng cho lịch trình đã chốt chắc chắn trong tương lai gần (He is taking Friday off / We are meeting at 10 tomorrow).',
      examples: [
        'I am working from home tomorrow.',
        'She is taking two days off next week.',
        'We are hosting a training session on Thursday.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '70 seconds',
      speed: 'Natural clear American English',
      instructions: [
        'Listen once and identify who is out of office and who is covering.',
        'Listen again and catch which day and time slot both speakers agree on.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 schedule-planning sentences.',
        'Check hyphens in "back-to-back" and spelling of "schedule conflict".',
      ],
      target: '5 team scheduling sentences',
      sentences: [
        'I have back-to-back calls this morning.',
        'Linh is out of office tomorrow.',
        'Who will cover for her today?',
        'There is a conflict at three.',
        'We are meeting Thursday morning instead.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "back-to-back" crisply with equal stress on both "back" words.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 natural calendar coordination lines',
      connectedSpeechTip: 'In "out of office", "of" reduces to /ə/, sounding like /aʊɾəv ˈɔːfɪs/.',
    },
    speaking: {
      questions: [
        'Do you have many back-to-back meetings this week?',
        'Who covers for you when you take a day off?',
        'What do you say when someone invites you to a conflicting time slot?',
      ],
      tasks: [
        'Describe your team’s schedule this week, including one busy day and one person taking time off or working remotely.',
      ],
    },
    parroto: {
      grammar: 'Present Continuous for Scheduled Future Arrangements.',
      dictation: 'Transcribe 5 sentences about calendar conflicts and time off.',
      shadowing: 'Shadow a 70-second team calendar planning call.',
      speaking: 'Explain a schedule conflict and propose two open time slots aloud.',
    },
    outcome: 'You can coordinate weekly team schedules, leave coverage, and meeting conflicts naturally.',
  },
  {
    day: 35,
    phase: 2,
    title: 'Weekly Review and Speaking Test',
    topic: 'Week 5 Consolidation: Stand-Ups, Check-Ins, Updates & Schedules',
    level: 'A2',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Consolidate Days 31–34: stand-up structure, polite check-ins, percentage updates, and weekly schedules.',
      'Understand a 75-second natural workplace dialogue without subtitles.',
      'Deliver a fluent 60-second stand-up and schedule check.',
    ],
    vocabulary: [
      { word: 'blocker', pronunciation: '/ˈblɑːkər/', meaning: 'trở ngại', example: 'We have one blocker right now.' },
      { word: 'check in', pronunciation: '/tʃek ɪn/', meaning: 'hỏi thăm tiến độ', example: 'Just checking in on the update.' },
      { word: 'roughly', pronunciation: '/ˈrʌfli/', meaning: 'khoảng chừng', example: 'It is roughly seventy percent complete.' },
      { word: 'back-to-back', pronunciation: '/ˌbæk tə ˈbæk/', meaning: 'liên tiếp', example: 'I have back-to-back calls today.' },
      { word: 'expect to', pronunciation: '/ɪkˈspekt tuː/', meaning: 'dự kiến sẽ', example: 'We expect to finish tomorrow.' },
    ],
    expressions: [
      { sentence: 'Yesterday I wrapped up testing, and today I’m checking logs.', translation: 'Hôm qua tôi đã chốt kiểm thử, hôm nay tôi đang kiểm tra log.', usage: 'Mở đầu stand-up mượt mà.' },
      { sentence: 'Have you had a chance to look at the schedule?', translation: 'Bạn đã kịp xem qua lịch làm việc chưa?', usage: 'Hỏi thăm lịch sự.' },
      { sentence: 'I have a conflict at two, so let’s meet at four.', translation: 'Tôi bị trùng lịch lúc 2 giờ, nên mình gặp lúc 4 giờ nhé.', usage: 'Giải quyết trùng lịch.' },
    ],
    grammar: {
      topic: 'Week 5 Grammar Check: Past Simple + Present Continuous (Now & Fixed Future)',
      explanation: 'Ôn lại cách chuyển thì linh hoạt trong 1 lượt nói: quá khứ (yesterday), hiện tại đang làm (today), và lịch cố định tuần này (tomorrow/Thursday).',
      examples: [
        'Yesterday we fixed two bugs.',
        'Today we are preparing the release.',
        'Tomorrow Linh is working from home.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 5 Listening Test)',
      audioLength: '75 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen twice without transcript to a Monday morning team sync.',
        'Extract: (1) One blocker, (2) Completion percentage, (3) Who is out of office.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 Week 5 review sentences (6–9 words each) with high accuracy.',
      ],
      target: 'Week 5 accuracy test (5 sentences)',
      sentences: [
        'Yesterday I wrapped up the server setup.',
        'Today I am checking in with QA.',
        'We are roughly eighty percent done now.',
        'That time slot conflicts with my call.',
        'We expect to move forward tomorrow.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 75-second team sync audio matching pace and linking.',
      ],
      target: '75-second morning stand-up & calendar check',
      connectedSpeechTip: 'Smoothly connect "wrapped up" (/ræpt ʌp/) and "checking in on" (/tʃekɪŋ ɪn ɑːn/).',
    },
    speaking: {
      questions: [
        'What did you finish yesterday and what are you working on today?',
        'How do you politely check on a colleague’s task?',
        'How is your calendar looking tomorrow?',
      ],
      tasks: [
        'Week 5 Speaking Test: Record a 60–75 second spoken update covering your stand-up, a check-in question, and your schedule availability.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Tense Switching & Future Arrangements.',
      dictation: 'Complete 1 Week 5 dictation test.',
      shadowing: 'Shadow 1 full 75-second stand-up meeting.',
      speaking: 'Record a 75-second daily sync monologue.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Catch blockers, percentages, and calendar conflicts in a 75s dialogue.',
      dictationTest: 'Score ≥ 90% on 5 longer (6–9 word) sentences.',
      shadowingCheck: 'Switch cleanly between past and present tenses without dropping endings.',
      speakingTest: 'Deliver a fluent 60–75 second stand-up + schedule update.',
      vocabularyGrammarReview: 'Use "expect to", "roughly", and "have a chance to" accurately.',
      selfEvaluation: [
        'I can give a 3-part stand-up update smoothly without reading notes.',
        'I understand natural progress check-ins at normal clear speed.',
      ],
    },
    outcome: 'You have mastered Week 5 stand-ups, check-ins, and weekly scheduling.',
  },
  {
    day: 36,
    phase: 2,
    title: 'Explaining Delays Politely',
    topic: 'Giving clear reasons for delays and proposing new timelines',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Explain why a task is delayed politely and professionally without making excuses.',
      'Use "due to" and "because of" plus a noun phrase accurately.',
      'Propose a revised completion date clearly.',
    ],
    vocabulary: [
      { word: 'delayed', pronunciation: '/dɪˈleɪd/', meaning: 'bị trễ, bị hoãn', example: 'The release is delayed by one day.' },
      { word: 'behind schedule', pronunciation: '/bɪˈhaɪnd ˈskedʒuːl/', meaning: 'chậm tiến độ', example: 'We are slightly behind schedule.' },
      { word: 'due to', pronunciation: '/duː tuː/', meaning: 'do, bởi vì (+ danh từ)', example: 'It is delayed due to a server bug.' },
      { word: 'unexpected', pronunciation: '/ˌʌnɪkˈspektɪd/', meaning: 'bất ngờ, ngoài dự kiến', example: 'We found an unexpected error.' },
      { word: 'push back', pronunciation: '/pʊʃ bæk/', meaning: 'lùi lại (lịch/hạn)', example: 'We need to push back the launch.' },
      { word: 'revised', pronunciation: '/rɪˈvaɪzd/', meaning: 'được điều chỉnh lại', example: 'Here is our revised timeline.' },
    ],
    expressions: [
      { sentence: 'Unfortunately, the update is delayed by two days.', translation: 'Rất tiếc là bản cập nhật bị trễ mất hai ngày.', usage: 'Mở đầu thông báo trễ hạn lịch sự.' },
      { sentence: 'We are behind schedule due to an unexpected bug.', translation: 'Chúng tôi bị chậm tiến độ do một lỗi phát sinh ngoài dự kiến.', usage: 'Giải thích nguyên nhân ngắn gọn, chuyên nghiệp.' },
      { sentence: 'We need to push the deadline back to Monday.', translation: 'Chúng tôi cần lùi hạn chót sang thứ Hai.', usage: 'Đề xuất dời hạn cụ thể.' },
      { sentence: 'Thank you for your patience while we fix this.', translation: 'Cảm ơn bạn đã kiên nhẫn trong lúc chúng tôi xử lý việc này.', usage: 'Câu chốt giữ thiện cảm với quản lý hoặc khách hàng.' },
    ],
    grammar: {
      topic: '"Because + Subject + Verb" vs "Due to / Because of + Noun"',
      explanation: 'Dùng "because" trước một mệnh đề đầy đủ (because the server crashed). Dùng "due to" hoặc "because of" trước cụm danh từ (due to a server crash / due to heavy workload).',
      examples: [
        'We are delayed because the API failed.',
        'We are delayed due to an API failure.',
        'We pushed it back because of missing data.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '70 seconds',
      speed: 'Natural clear American English',
      instructions: [
        'Listen once to catch what was delayed, why, and the new deadline.',
        'Listen again and notice how the speaker softens bad news with "Unfortunately".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 delay-explanation sentences carefully.',
        'Check spelling of "unfortunately", "unexpected", and "schedule".',
      ],
      target: '5 polite delay & rescheduling sentences',
      sentences: [
        'We are slightly behind schedule today.',
        'The release is delayed due to bugs.',
        'We found an unexpected network error.',
        'Can we push it back to Friday?',
        'Thank you for your patience.',
      ],
    },
    shadowing: {
      instructions: [
        'Use a calm, accountable tone—steady and honest, never panicked.',
        'Shadow "due to" and "push it back" smoothly.',
      ],
      target: '5 calm delay-reporting sentences',
      connectedSpeechTip: '"Push it back" links smoothly as /pʊʃ ɪt bæk/ with a soft stop on /t/ before /b/.',
    },
    speaking: {
      questions: [
        'How do you inform your manager when a task will be late?',
        'What is the difference between using "because" and "due to"?',
      ],
      tasks: [
        'Explain a 2-day project delay in 4 sentences: state the delay, give the reason using "due to", propose a new date, and thank them for their patience.',
      ],
    },
    parroto: {
      grammar: 'Cause Expressions: "because" vs "due to / because of".',
      dictation: 'Transcribe 5 sentences explaining workplace delays.',
      shadowing: 'Shadow a 70-second call explaining a release delay.',
      speaking: 'Role-play informing a stakeholder that UAT is delayed until Wednesday.',
    },
    outcome: 'You can explain delays transparently, state root causes cleanly, and propose revised dates.',
  },
  {
    day: 37,
    phase: 2,
    title: 'Requesting Information from Teammates',
    topic: 'Asking for data, files, logs & specifics clearly',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Ask colleagues for exact details, logs, screenshots, or documents.',
      'Use indirect polite openings ("Could you let me know...", "Do you know if...").',
      'Understand information requests during fast workplace exchanges.',
    ],
    vocabulary: [
      { word: 'details', pronunciation: '/ˈdiːteɪlz/', meaning: 'thông tin chi tiết', example: 'Could you share more details?' },
      { word: 'screenshot', pronunciation: '/ˈskriːnʃɑːt/', meaning: 'ảnh chụp màn hình', example: 'Please send a screenshot of the error.' },
      { word: 'requirements', pronunciation: '/rɪˈkwaɪərmənts/', meaning: 'yêu cầu kỹ thuật / nghiệp vụ', example: 'Do we have the final requirements?' },
      { word: 'document', pronunciation: '/ˈdɑːkjumənt/', meaning: 'tài liệu', example: 'Where can I find that document?' },
      { word: 'version', pronunciation: '/ˈvɜːrʒn/', meaning: 'phiên bản', example: 'Which version are you testing?' },
      { word: 'as soon as possible', pronunciation: '/æz suːn æz ˈpɑːsəbl/', meaning: 'càng sớm càng tốt', example: 'Please send the log as soon as possible.' },
    ],
    expressions: [
      { sentence: 'Could you send me a screenshot of that error?', translation: 'Bạn gửi giúp tôi ảnh chụp màn hình lỗi đó được không?', usage: 'Yêu cầu bằng chứng kỹ thuật khi hỗ trợ.' },
      { sentence: 'Do you happen to have the latest version?', translation: 'Bạn có sẵn phiên bản mới nhất ở đó không?', usage: 'Hỏi xin tài liệu hoặc bản build mới lịch sự.' },
      { sentence: 'Could you let me know which server failed?', translation: 'Bạn cho tôi biết máy chủ nào bị lỗi được không?', usage: 'Hỏi thông tin cụ thể bằng câu gián tiếp.' },
      { sentence: 'Please send those details when you have a moment.', translation: 'Khi nào tiện bạn gửi giúp tôi các chi tiết đó nhé.', usage: 'Nhờ gửi thông tin không gây áp lực.' },
    ],
    grammar: {
      topic: 'Indirect Questions ("Could you tell me where / what / which...")',
      explanation: 'Khi nối câu hỏi sau "Could you tell me..." hoặc "Do you know...", KHÔNG đảo trợ động từ nữa mà giữ trật tự Chủ ngữ + Động từ như câu bình thường (Could you tell me where it is? — KHÔNG nói where is it).',
      examples: [
        'Do you know where the log file is?',
        'Could you tell me which version we use?',
        'Can you check when the client replied?',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '70 seconds',
      speed: 'Natural clear American English',
      instructions: [
        'Listen once and list the 3 pieces of information the manager requests.',
        'Listen again and notice the word order after "Could you tell me...".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 information-request sentences cleanly.',
        'Verify word order in indirect questions.',
      ],
      target: '5 specific information-request sentences',
      sentences: [
        'Could you share the error details?',
        'Please send a clear screenshot today.',
        'Do you know which version failed?',
        'Could you tell me where it is?',
        'Please reply as soon as possible.',
      ],
    },
    shadowing: {
      instructions: [
        'Practice "Do you know where..." and "Could you tell me..." smoothly without pausing mid-sentence.',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 polite indirect information requests',
      connectedSpeechTip: '"As soon as possible" flows quickly with reduced "as" (/əz suːn əz ˈpɑːsəbl/).',
    },
    speaking: {
      questions: [
        'What details do you ask for when a user reports a bug?',
        'How do you politely ask where a shared file is stored?',
      ],
      tasks: [
        'Ask 4 indirect questions starting with "Could you tell me..." or "Do you know..." to gather missing project info.',
      ],
    },
    parroto: {
      grammar: 'Indirect Questions for Polite Information Requests.',
      dictation: 'Transcribe 5 sentences requesting files, versions, and error logs.',
      shadowing: 'Shadow a 70-second support ticket information-gathering call.',
      speaking: 'Role-play requesting error screenshots and system details from a colleague.',
    },
    outcome: 'You can request exact workplace information politely using indirect question patterns.',
  },
  {
    day: 38,
    phase: 2,
    title: 'Making Practical Suggestions',
    topic: 'Proposing solutions with Why don’t we / How about / We could',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Offer practical ideas and alternatives during team discussions.',
      'Use "How about + V-ing?", "Why don’t we + V?", and "We could + V" accurately.',
      'Evaluate suggestions in a short workplace audio.',
    ],
    vocabulary: [
      { word: 'suggest', pronunciation: '/səˈdʒest/', meaning: 'đề xuất, gợi ý', example: 'I suggest testing this tonight.' },
      { word: 'option', pronunciation: '/ˈɑːpʃn/', meaning: 'lựa chọn, phương án', example: 'We have two good options.' },
      { word: 'instead of', pronunciation: '/ɪnˈsted əv/', meaning: 'thay vì', example: 'Let’s call instead of texting.' },
      { word: 'try', pronunciation: '/traɪ/', meaning: 'thử', example: 'How about trying a simpler tool?' },
      { word: 'split', pronunciation: '/splɪt/', meaning: 'chia nhỏ ra', example: 'We could split the task in two.' },
      { word: 'save time', pronunciation: '/seɪv taɪm/', meaning: 'tiết kiệm thời gian', example: 'This shortcut will save time.' },
    ],
    expressions: [
      { sentence: 'Why don’t we split this task between two devs?', translation: 'Sao mình không chia đầu việc này cho hai bạn dev nhỉ?', usage: 'Đề xuất giải pháp nhẹ nhàng, mang tính hợp tác.' },
      { sentence: 'How about holding a quick sync tomorrow?', translation: 'Ngày mai mình họp đồng bộ nhanh một chút thì sao?', usage: 'Đề nghị ý tưởng dùng "How about + V-ing".' },
      { sentence: 'We could test the backup server first.', translation: 'Chúng ta có thể thử máy chủ dự phòng trước.', usage: 'Đưa phương án mở bằng "We could".' },
      { sentence: 'I suggest keeping the interface simple.', translation: 'Tôi đề xuất giữ giao diện thật đơn giản.', usage: 'Đề xuất chính thức hơn với "suggest + V-ing".' },
    ],
    grammar: {
      topic: 'Suggestion Patterns: Why don’t we + V / We could + V / How about + V-ing',
      explanation: 'Nhớ công thức đi kèm: "Why don’t we / We could + động từ nguyên thể", nhưng "How about / I suggest + V-ing" (How about calling him? / I suggest waiting).',
      examples: [
        'Why don’t we ask QA to double-check?',
        'How about meeting at 10:30 instead?',
        'We could automate this weekly report.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '70 seconds',
      speed: 'Natural clear American English',
      instructions: [
        'Listen once and list the 3 suggestions made during the discussion.',
        'Listen again and note which suggestion the team chooses.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 suggestion sentences paying attention to verb forms (V vs V-ing).',
      ],
      target: '5 team suggestion sentences',
      sentences: [
        'Why don’t we try Option B?',
        'How about testing it tomorrow morning?',
        'We could split the work evenly.',
        'I suggest using a shared checklist.',
        'That idea would save us time.',
      ],
    },
    shadowing: {
      instructions: [
        'Use an open, inviting tone on "Why don’t we..." and "How about...".',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 collaborative team suggestions',
      connectedSpeechTip: '"Why don’t we" often drops the /t/ softly before "we": /waɪ doʊn wiː/.',
    },
    speaking: {
      questions: [
        'A task is too big for one developer. What do you suggest?',
        'A meeting is running too long. What could you propose?',
      ],
      tasks: [
        'Make 3 different workplace suggestions using "Why don’t we...", "How about...", and "We could...".',
      ],
    },
    parroto: {
      grammar: 'Making Suggestions (Why don’t we / How about / Suggest).',
      dictation: 'Transcribe 5 sentences proposing team ideas.',
      shadowing: 'Shadow a 70-second brainstorming dialogue.',
      speaking: 'Propose 3 practical process improvements for your IT team aloud.',
    },
    outcome: 'You can suggest practical workplace solutions naturally using varied structures.',
  },
  {
    day: 39,
    phase: 2,
    title: 'Handling Simple Disagreements',
    topic: 'Finding middle ground respectfully in IT discussions',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Respond constructively when you disagree with a colleague’s timeline or approach.',
      'Ask why someone prefers their approach before rejecting it.',
      'Propose a compromise ("What if we...").',
    ],
    vocabulary: [
      { word: 'concern', pronunciation: '/kənˈsɜːrn/', meaning: 'mối lo ngại', example: 'My main concern is system stability.' },
      { word: 'risk', pronunciation: '/rɪsk/', meaning: 'rủi ro', example: 'Deploying Friday carries some risk.' },
      { word: 'compromise', pronunciation: '/ˈkɑːmprəmaɪz/', meaning: 'sự thỏa hiệp / phương án dung hòa', example: 'Let’s find a good compromise.' },
      { word: 'perspective', pronunciation: '/pərˈspektɪv/', meaning: 'góc nhìn', example: 'I understand your perspective.' },
      { word: 'on the other hand', pronunciation: '/ɑːn ði ˈʌðər hænd/', meaning: 'mặt khác', example: 'On the other hand, users need it soon.' },
      { word: 'meet halfway', pronunciation: '/miːt ˌhæfˈweɪ/', meaning: 'nhượng bộ nhau một bước', example: 'Can we meet halfway on this?' },
    ],
    expressions: [
      { sentence: 'I understand your point, but I have one concern.', translation: 'Tôi hiểu ý bạn, nhưng tôi có một băn khoăn.', usage: 'Mở đầu phản biện rất chuyên nghiệp.' },
      { sentence: 'My main concern is the tight deadline.', translation: 'Mối lo chính của tôi là hạn chót hơi gấp.', usage: 'Nêu lý do thực tế khi phản đối.' },
      { sentence: 'What if we release part one this week?', translation: 'Hay là mình phát hành phần 1 tuần này thì sao?', usage: 'Đề xuất giải pháp dung hòa cho cả hai bên.' },
      { sentence: 'Let’s look at both pros and cons.', translation: 'Hãy cùng xem cả ưu và nhược điểm nhé.', usage: 'Giữ cuộc thảo luận khách quan.' },
    ],
    grammar: {
      topic: '"What if we + Present Simple...?" & Contrasting with "Although / However"',
      explanation: 'Dùng "What if we..." để đưa ra phương án trung gian nhẹ nhàng. Dùng "However," ở đầu câu mới để chuyển sang ý kiến trái chiều một cách lịch sự.',
      examples: [
        'It looks fast. However, it may cause bugs.',
        'What if we test it on staging first?',
        'I see the benefit, though the cost is high.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '75 seconds',
      speed: 'Natural clear American English',
      instructions: [
        'Listen once to identify the disagreement between the product lead and IT Manager.',
        'Listen again and write down the compromise they agree on.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 disagreement & compromise sentences.',
        'Check punctuation around "However," and spelling of "concern" and "compromise".',
      ],
      target: '5 respectful disagreement phrases',
      sentences: [
        'I understand your perspective clearly.',
        'However, my concern is stability.',
        'Doing it tonight has high risk.',
        'What if we wait until Monday?',
        'That sounds like a fair compromise.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep your voice calm and respectful—avoid sharp stress on "but" or "no".',
        'Shadow all 5 sentences cleanly.',
      ],
      target: '5 balanced negotiation lines',
      connectedSpeechTip: 'In "What if we", link "What if" with a soft flap /t/: /wʌɾɪf wiː/.',
    },
    speaking: {
      questions: [
        'A colleague wants to skip testing to save time. How do you disagree politely?',
        'How do you propose a compromise during a tense discussion?',
      ],
      tasks: [
        'Respond to: "Let’s launch the new system on Friday at 5 p.m." Acknowledge their goal, state your concern, and offer a compromise.',
      ],
    },
    parroto: {
      grammar: 'Contrast Connectors (However / Though) & "What if".',
      dictation: 'Transcribe 5 polite workplace disagreement sentences.',
      shadowing: 'Shadow a 75-second discussion resolving a release timing disagreement.',
      speaking: 'Practice acknowledging a viewpoint, stating a concern, and proposing a middle-ground plan.',
    },
    outcome: 'You can handle workplace disagreements calmly and guide colleagues toward practical compromises.',
  },
  {
    day: 40,
    phase: 2,
    title: 'Talking About Workload',
    topic: 'Discussing capacity, overload, and balancing tasks',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Describe when your team is overloaded or has spare capacity.',
      'Use "too much / too many" and "enough" accurately.',
      'Rebalance work across team members in simple English.',
    ],
    vocabulary: [
      { word: 'workload', pronunciation: '/ˈwɜːrkloʊd/', meaning: 'khối lượng công việc', example: 'Our team workload is very heavy.' },
      { word: 'overloaded', pronunciation: '/ˌoʊvərˈloʊdɪd/', meaning: 'bị quá tải', example: 'Two backend devs are overloaded.' },
      { word: 'capacity', pronunciation: '/kəˈpæsəti/', meaning: 'năng lực, sức chứa công việc', example: 'We don’t have capacity this week.' },
      { word: 'swamped', pronunciation: '/swɑːmpt/', meaning: 'ngập đầu trong việc', example: 'I am swamped with support tickets.' },
      { word: 'rebalance', pronunciation: '/ˌriːˈbæləns/', meaning: 'cân bằng lại', example: 'Let’s rebalance the tasks today.' },
      { word: 'take on', pronunciation: '/teɪk ɑːn/', meaning: 'nhận thêm (việc)', example: 'Can Nam take on one more ticket?' },
    ],
    expressions: [
      { sentence: 'My team is overloaded this week.', translation: 'Nhóm tôi tuần này đang bị quá tải.', usage: 'Báo động khối lượng công việc với cấp trên.' },
      { sentence: 'We don’t have enough capacity for a new project.', translation: 'Chúng tôi không đủ nguồn lực để nhận thêm dự án mới.', usage: 'Từ chối nhận thêm việc dựa trên năng lực thực tế.' },
      { sentence: 'He has too many urgent tickets right now.', translation: 'Anh ấy đang có quá nhiều ticket khẩn cấp lúc này.', usage: 'Nêu tình trạng quá tải của cá nhân.' },
      { sentence: 'Let’s shift two tasks to next week.', translation: 'Hãy dời hai đầu việc sang tuần sau nhé.', usage: 'Giải pháp giảm tải công việc.' },
    ],
    grammar: {
      topic: 'Quantifiers: "too much" (uncountable), "too many" (countable) & "enough"',
      explanation: 'Dùng "too many + danh từ đếm được số nhiều" (too many tasks/meetings), "too much + danh từ không đếm được" (too much work/pressure), và "enough + danh từ" (enough time/capacity).',
      examples: [
        'We have too many meetings on Mondays.',
        'There is too much work for one person.',
        'Do we have enough time to test?',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '75 seconds',
      speed: 'Natural clear American English',
      instructions: [
        'Listen once to identify who is overloaded and which task gets reassigned.',
        'Listen again and catch "too many", "capacity", and "shift".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 sentences about team workload and capacity.',
        'Check "too much" vs "too many".',
      ],
      target: '5 workload & capacity statements',
      sentences: [
        'Our workload is heavy this week.',
        'She has too many open tickets.',
        'We lack enough time for testing.',
        'Can you take on this task?',
        'Let’s rebalance the team’s tasks.',
      ],
    },
    shadowing: {
      instructions: [
        'Stress "TOO many" and "eNOUGH" cleanly for natural emphasis.',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 clear capacity-management sentences',
      connectedSpeechTip: 'In "take on", link /k/ into "on" as /teɪ kɑːn/. Keep "enough" ending with a crisp /f/ sound.',
    },
    speaking: {
      questions: [
        'How is your team’s workload this week?',
        'What do you do when one developer has too many tasks?',
        'Can your team take on a new project right now? Why or why not?',
      ],
      tasks: [
        'Explain your team’s current capacity in 4–5 sentences and suggest how to balance two heavy tasks.',
      ],
    },
    parroto: {
      grammar: 'Too much / Too many / Enough in Work Contexts.',
      dictation: 'Transcribe 5 sentences describing team workload.',
      shadowing: 'Shadow a 75-second conversation about shifting deadlines due to capacity.',
      speaking: 'Explain politely to a manager why your team cannot take on an extra request this week.',
    },
    outcome: 'You can discuss team capacity, overload, and task rebalancing clearly.',
  },
  {
    day: 41,
    phase: 2,
    title: 'Discussing Team Responsibilities',
    topic: 'Clarifying ownership, roles, and who handles what',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Clarify who owns a task, system, or decision inside your team.',
      'Use "in charge of", "responsible for", and "own" naturally.',
      'Avoid confusion over overlapping duties.',
    ],
    vocabulary: [
      { word: 'in charge of', pronunciation: '/ɪn tʃɑːrdʒ əv/', meaning: 'phụ trách chính về', example: 'Minh is in charge of security.' },
      { word: 'ownership', pronunciation: '/ˈoʊnərʃɪp/', meaning: 'quyền sở hữu / trách nhiệm chính', example: 'Who has ownership of this service?' },
      { word: 'point of contact', pronunciation: '/pɔɪnt əv ˈkɑːntækt/', meaning: 'đầu mối liên hệ', example: 'Lan is our point of contact.' },
      { word: 'hand over', pronunciation: '/hænd ˈoʊvər/', meaning: 'bàn giao', example: 'He will hand over the files Friday.' },
      { word: 'assist with', pronunciation: '/əˈsɪst wɪð/', meaning: 'hỗ trợ về', example: 'QA will assist with the checks.' },
      { word: 'oversee', pronunciation: '/ˌoʊvərˈsiː/', meaning: 'giám sát, bao quát', example: 'I oversee daily IT operations.' },
    ],
    expressions: [
      { sentence: 'Who is in charge of the database backup?', translation: 'Ai là người phụ trách chính việc sao lưu cơ sở dữ liệu?', usage: 'Hỏi xác định người chịu trách nhiệm.' },
      { sentence: 'Huy is our main point of contact for network issues.', translation: 'Huy là đầu mối chính của chúng tôi về các vấn đề mạng.', usage: 'Giới thiệu đầu mối phụ trách cho phòng ban khác.' },
      { sentence: 'I oversee the whole IT team and vendor contracts.', translation: 'Tôi giám sát toàn bộ nhóm IT và hợp đồng nhà cung cấp.', usage: 'Mô tả vai trò quản lý.' },
      { sentence: 'Let’s hand over this task to the support team.', translation: 'Hãy bàn giao đầu việc này cho nhóm hỗ trợ nhé.', usage: 'Chuyển giao trách nhiệm rõ ràng.' },
    ],
    grammar: {
      topic: 'Prepositions After Responsibility Phrases ("in charge of + N/V-ing", "responsible for + N/V-ing")',
      explanation: 'Sau giới từ "of" và "for", luôn dùng Danh từ hoặc V-ing (in charge of managing..., responsible for testing...).',
      examples: [
        'She is responsible for updating the docs.',
        'He is in charge of server maintenance.',
        'They oversee customer onboarding.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '75 seconds',
      speed: 'Natural clear American English',
      instructions: [
        'Listen once and match each of the 3 team members to their area of responsibility.',
        'Listen again and catch "point of contact" and "hand over".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 sentences defining roles and ownership.',
        'Check "-ing" forms after "of" and "for".',
      ],
      target: '5 role-ownership sentences',
      sentences: [
        'Who is in charge of deployment?',
        'I oversee all IT operations.',
        'Lan is our point of contact.',
        'He is responsible for user support.',
        'Please hand over the access keys.',
      ],
    },
    shadowing: {
      instructions: [
        'Link "in charge of" smoothly as /ɪn tʃɑːrdʒ əv/ and "hand over" as /hænd ˈoʊvər/.',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 clear responsibility statements',
      connectedSpeechTip: '"Point of contact" drops the heavy vowel in "of", sounding like /pɔɪnt əv ˈkɑːntækt/.',
    },
    speaking: {
      questions: [
        'What systems or processes are you personally in charge of?',
        'Who is the point of contact for user support in your company?',
        'How do you hand over tasks when someone leaves or changes projects?',
      ],
      tasks: [
        'Describe the ownership map of your IT team in 5 sentences using "oversee", "in charge of", "responsible for", and "point of contact".',
      ],
    },
    parroto: {
      grammar: 'Gerunds (-ing) after "in charge of" & "responsible for".',
      dictation: 'Transcribe 5 sentences clarifying team ownership.',
      shadowing: 'Shadow a 75-second onboarding overview explaining who handles what.',
      speaking: 'Explain your team’s roles and main points of contact in 45–60 seconds.',
    },
    outcome: 'You can define team ownership, points of contact, and handovers with precision.',
  },
  {
    day: 42,
    phase: 2,
    title: 'Weekly Review and Listening Test',
    topic: 'Week 6 Consolidation: Delays, Info Requests, Suggestions, Workload & Roles',
    level: 'A2',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Review explaining delays, requesting details, making suggestions, balancing workload, and defining ownership from Days 36–41.',
      'Pass a 75-second workplace listening & dictation test.',
      'Handle a realistic 60-second manager-team negotiation aloud.',
    ],
    vocabulary: [
      { word: 'due to', pronunciation: '/duː tuː/', meaning: 'do, bởi vì', example: 'It is delayed due to a bug.' },
      { word: 'screenshot', pronunciation: '/ˈskriːnʃɑːt/', meaning: 'ảnh chụp màn hình', example: 'Send a screenshot of the error.' },
      { word: 'compromise', pronunciation: '/ˈkɑːmprəmaɪz/', meaning: 'phương án dung hòa', example: 'Let’s agree on a fair compromise.' },
      { word: 'overloaded', pronunciation: '/ˌoʊvərˈloʊdɪd/', meaning: 'quá tải', example: 'Our QA team is overloaded.' },
      { word: 'point of contact', pronunciation: '/pɔɪnt əv ˈkɑːntækt/', meaning: 'đầu mối liên hệ', example: 'Minh is the point of contact.' },
    ],
    expressions: [
      { sentence: 'We are behind schedule due to an unexpected bug.', translation: 'Chúng tôi bị chậm tiến độ do một lỗi ngoài dự kiến.', usage: 'Giải thích trễ hạn.' },
      { sentence: 'Could you tell me which version failed?', translation: 'Bạn cho tôi biết phiên bản nào bị lỗi được không?', usage: 'Hỏi thông tin gián tiếp.' },
      { sentence: 'Why don’t we rebalance the workload tomorrow?', translation: 'Sao ngày mai mình không cân bằng lại khối lượng việc nhỉ?', usage: 'Đề xuất giải pháp.' },
    ],
    grammar: {
      topic: 'Week 6 Grammar Check: Due to, Indirect Questions, Suggestions & Quantifiers',
      explanation: 'Ôn lại 4 cấu trúc tuần 6: due to + danh từ, câu hỏi gián tiếp không đảo ngữ (Could you tell me where it is?), How about + V-ing / Why don’t we + V, và too many / too much.',
      examples: [
        'We delayed due to heavy workload.',
        'Do you know who is in charge of this?',
        'How about shifting two tasks to Monday?',
      ],
    },
    listening: {
      duration: '15 minutes (Week 6 Listening Test)',
      audioLength: '75 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen twice without transcript to a conversation about an overloaded sprint.',
        'Identify: (1) Why the task is delayed, (2) What information is requested, (3) The agreed compromise.',
      ],
    },
    dictation: {
      instructions: [
        'Write all 5 Week 6 test sentences without transcript assistance.',
      ],
      target: 'Week 6 accuracy test (5 sentences)',
      sentences: [
        'The rollout is delayed due to testing.',
        'Could you tell me who owns this?',
        'Why don’t we push it back?',
        'We have too many tickets today.',
        'Lan is in charge of support.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 75-second negotiation clip focusing on calm, diplomatic intonation.',
      ],
      target: '75-second team problem-solving dialogue',
      connectedSpeechTip: 'Maintain smooth rhythm across indirect questions without stopping before "who" or "which".',
    },
    speaking: {
      questions: [
        'Why is a project sometimes behind schedule, and how do you explain it?',
        'What do you suggest when your team has too many tasks?',
        'Who is in charge of daily support on your team?',
      ],
      tasks: [
        'Week 6 Speaking Test: Speak for 60–75 seconds explaining a delay due to overload, proposing a compromise, and assigning a point of contact.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Indirect Questions, Quantifiers & Cause Phrases.',
      dictation: 'Complete 1 Week 6 dictation check.',
      shadowing: 'Shadow 1 full 75-second team negotiation dialogue.',
      speaking: 'Record a 75-second explanation of a delay and rebalancing plan.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Identify delay causes, indirect questions, and compromises in a 75s clip.',
      dictationTest: 'Score ≥ 90% on 5 Week 6 sentences.',
      shadowingCheck: 'Speak with calm, diplomatic tone during disagreements and delays.',
      speakingTest: 'Deliver a 75-second delay explanation and workload solution.',
      vocabularyGrammarReview: 'Use "due to", "too many", and "in charge of + V-ing" properly.',
      selfEvaluation: [
        'I can explain bad news calmly without blaming others.',
        'I use indirect questions naturally when asking for info.',
      ],
    },
    outcome: 'You have completed Week 6 and can manage delays, suggestions, workload, and role clarity in English.',
  },
  {
    day: 43,
    phase: 2,
    title: 'Talking to Senior Managers',
    topic: 'Upward communication: concise, outcome-focused reporting',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Give short, executive-friendly answers to senior managers (bottom line first).',
      'Understand direct questions from leadership at normal speaking speed.',
      'Use polite, respectful phrasing ("To summarize...", "I recommend...").',
    ],
    vocabulary: [
      { word: 'overview', pronunciation: '/ˈoʊvərvjuː/', meaning: 'tổng quan, tóm tắt', example: 'Here is a quick overview.' },
      { word: 'impact', pronunciation: '/ˈɪmpækt/', meaning: 'tác động, ảnh hưởng', example: 'This has zero impact on users.' },
      { word: 'recommend', pronunciation: '/ˌrekəˈmend/', meaning: 'đề xuất, khuyến nghị', example: 'I recommend upgrading this month.' },
      { word: 'budget', pronunciation: '/ˈbʌdʒɪt/', meaning: 'ngân sách', example: 'It fits within our current budget.' },
      { word: 'bottom line', pronunciation: '/ˈbɑːtəm laɪn/', meaning: 'điểm cốt lõi nhất', example: 'The bottom line is we are ready.' },
      { word: 'approve', pronunciation: '/əˈpruːv/', meaning: 'phê duyệt', example: 'Could you approve this purchase?' },
    ],
    expressions: [
      { sentence: 'Here is a quick overview of our IT progress.', translation: 'Đây là tóm tắt nhanh về tiến độ IT của chúng tôi.', usage: 'Mở đầu báo cáo ngắn cho sếp.' },
      { sentence: 'The main impact is faster system speed.', translation: 'Tác động chính là tốc độ hệ thống nhanh hơn.', usage: 'Nêu lợi ích kinh doanh thay vì chi tiết kỹ thuật.' },
      { sentence: 'I recommend Option A because it saves money.', translation: 'Tôi đề xuất Phương án A vì nó tiết kiệm chi phí.', usage: 'Đưa khuyến nghị rõ ràng cho lãnh đạo.' },
      { sentence: 'It stays within our quarterly budget.', translation: 'Chi phí nằm trong ngân sách quý của chúng ta.', usage: 'Trấn an sếp về vấn đề chi phí.' },
    ],
    grammar: {
      topic: 'Concise Executive Framing: "To summarize..." & "I recommend + V-ing / Option"',
      explanation: 'Khi nói với lãnh đạo cấp cao, đi thẳng vào kết luận trước (Bottom line first). Sau "recommend", dùng trực tiếp danh từ hoặc V-ing (I recommend buying... — KHÔNG dùng "recommend to buy").',
      examples: [
        'I recommend upgrading our cloud plan.',
        'To summarize, all systems are stable.',
        'This change improves daily security.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '75 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen once to an IT Manager briefing a Director and catch the budget and recommendation.',
        'Listen again and note how concise the answers are.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 executive-briefing sentences accurately.',
        'Check "recommend + V-ing" structure.',
      ],
      target: '5 concise leadership reporting lines',
      sentences: [
        'Here is a brief project overview.',
        'Our systems are ninety percent ready.',
        'There is minimal impact on operations.',
        'I recommend choosing the cloud option.',
        'It fits within our Q2 budget.',
      ],
    },
    shadowing: {
      instructions: [
        'Speak with calm authority and steady pacing—do not rush when talking to senior leaders.',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 confident upward-reporting statements',
      connectedSpeechTip: 'Stress "REcommend", "IMpact", and "BUDget" clearly. Pause briefly after "To summarize,".',
    },
    speaking: {
      questions: [
        'How do you give your boss a 30-second update on a busy week?',
        'What do you recommend when a tool is slow but expensive to replace?',
      ],
      tasks: [
        'Brief a foreign Director in 45 seconds: state system status, business impact, your recommendation, and budget fit.',
      ],
    },
    parroto: {
      grammar: 'Verb Patterns with "recommend" & Summary Transitions.',
      dictation: 'Transcribe 5 sentences from a manager-director briefing.',
      shadowing: 'Shadow a 75-second executive status check-in.',
      speaking: 'Record a 45-second bottom-line-first update for senior leadership.',
    },
    outcome: 'You can brief senior managers concisely with clear recommendations and business focus.',
  },
  {
    day: 44,
    phase: 2,
    title: 'Communicating with Other Departments',
    topic: 'Collaborating with HR, Finance, and Sales in plain English',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Explain IT requests and support steps to non-technical departments (HR, Finance, Sales).',
      'Avoid confusing technical jargon when speaking to business teams.',
      'Understand non-IT requests clearly when listening.',
    ],
    vocabulary: [
      { word: 'onboarding', pronunciation: '/ˈɑːnbɔːrdɪŋ/', meaning: 'quy trình tiếp nhận nhân viên mới', example: 'HR sent three onboarding requests.' },
      { word: 'invoice', pronunciation: '/ˈɪnvɔɪs/', meaning: 'hóa đơn thanh toán', example: 'Finance needs the software invoice.' },
      { word: 'account setup', pronunciation: '/əˈkaʊnt ˈsetʌp/', meaning: 'tạo tài khoản', example: 'We finished account setup for Sales.' },
      { word: 'in plain English', pronunciation: '/ɪn pleɪn ˈɪŋɡlɪʃ/', meaning: 'nói bằng ngôn ngữ dễ hiểu', example: 'Let me explain in plain English.' },
      { word: 'process', pronunciation: '/ˈprɑːses/', meaning: 'quy trình', example: 'The new process takes ten minutes.' },
      { word: 'coordinate', pronunciation: '/koʊˈɔːrdɪneɪt/', meaning: 'phối hợp', example: 'We coordinate closely with HR.' },
    ],
    expressions: [
      { sentence: 'We set up the new employee accounts for HR.', translation: 'Chúng tôi đã tạo tài khoản cho nhân viên mới giúp bên Nhân sự.', usage: 'Báo hoàn thành yêu cầu liên phòng ban.' },
      { sentence: 'I will forward the software invoice to Finance.', translation: 'Tôi sẽ chuyển hóa đơn phần mềm sang phòng Tài chính.', usage: 'Phối hợp thanh toán với kế toán/tài chính.' },
      { sentence: 'Let me explain this simply without tech terms.', translation: 'Để tôi giải thích đơn giản, không dùng thuật ngữ kỹ thuật nhé.', usage: 'Giúp phòng ban khác dễ hiểu vấn đề IT.' },
      { sentence: 'How can IT support your team this week?', translation: 'Tuần này bộ phận IT có thể hỗ trợ nhóm bạn việc gì?', usage: 'Chủ động phối hợp liên phòng ban.' },
    ],
    grammar: {
      topic: 'Clear Active Voice ("We set up...", "Finance approved...") for Cross-Team Clarity',
      explanation: 'Khi giao tiếp với phòng ban khác, dùng câu chủ động ngắn (Ai + làm gì + cho ai) để tránh hiểu nhầm trách nhiệm.',
      examples: [
        'HR sends new hire details on Monday.',
        'IT prepares laptops two days before.',
        'Finance reviews all tool invoices monthly.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '75 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a conversation between HR and IT and note what the new hire needs.',
        'Listen again and catch the timeline before the start date.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 cross-department coordination sentences.',
        'Check spelling of "onboarding", "invoice", and "coordinate".',
      ],
      target: '5 cross-team communication lines',
      sentences: [
        'HR sent two onboarding requests today.',
        'We need to prepare new laptops.',
        'Please send the invoice to Finance.',
        'Sales asked for CRM access.',
        'We coordinate with them every week.',
      ],
    },
    shadowing: {
      instructions: [
        'Pronounce "coordinate" clearly in 4 syllables: co-OR-di-nate.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 cross-functional office coordination lines',
      connectedSpeechTip: 'In "set up", link /t/ into "up" with a soft flap /d/ sound: /seɾʌp/.',
    },
    speaking: {
      questions: [
        'Which departments does your IT team work with most often?',
        'What does IT prepare when HR hires a new employee?',
        'How do you explain a technical delay to Sales or Finance?',
      ],
      tasks: [
        'Explain in 5 simple sentences how IT coordinates with HR for new employee onboarding.',
      ],
    },
    parroto: {
      grammar: 'Active Voice Clarity for Cross-Department Workflows.',
      dictation: 'Transcribe 5 sentences about HR, Finance, and Sales coordination.',
      shadowing: 'Shadow a 75-second HR-to-IT onboarding conversation.',
      speaking: 'Describe how your IT team supports another department in 45–60 seconds.',
    },
    outcome: 'You can communicate smoothly with HR, Finance, and Sales without confusing technical jargon.',
  },
  {
    day: 45,
    phase: 2,
    title: 'Handling Office Phone Calls',
    topic: 'Answering, transferring, and taking short phone messages',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Answer work phone calls politely and identify who is calling.',
      'Ask someone to hold, leave a message, or call back later.',
      'Hear phone numbers, names, and extensions clearly without visual cues.',
    ],
    vocabulary: [
      { word: 'speaking', pronunciation: '/ˈspiːkɪŋ/', meaning: 'tôi đang nghe máy đây', example: 'Hi, this is Minh speaking.' },
      { word: 'hold on', pronunciation: '/hoʊld ɑːn/', meaning: 'giữ máy chờ một chút', example: 'Please hold on for one moment.' },
      { word: 'take a message', pronunciation: '/teɪk ə ˈmesɪdʒ/', meaning: 'nhận lời nhắn', example: 'Can I take a message for him?' },
      { word: 'call back', pronunciation: '/kɔːl bæk/', meaning: 'gọi lại', example: 'I will call you back at four.' },
      { word: 'transfer', pronunciation: '/trænsˈfɜːr/', meaning: 'chuyển máy', example: 'Let me transfer you to support.' },
      { word: 'bad connection', pronunciation: '/bæd kəˈnekʃn/', meaning: 'đường truyền kém, rè', example: 'Sorry, we have a bad connection.' },
    ],
    expressions: [
      { sentence: 'Hello, IT Department, Minh speaking.', translation: 'Xin chào, đây là Phòng IT, tôi là Minh đang nghe máy.', usage: 'Câu chào chuẩn khi nhấc điện thoại công ty.' },
      { sentence: 'May I ask who is calling, please?', translation: 'Xin hỏi ai đang ở đầu dây bên kia ạ?', usage: 'Hỏi tên người gọi lịch sự.' },
      { sentence: 'He stepped away from his desk. Can I take a message?', translation: 'Anh ấy vừa rời bàn. Tôi có thể nhắn lại giúp bạn không?', usage: 'Khi đồng nghiệp không có mặt để nghe máy.' },
      { sentence: 'Sorry, the line is breaking up. Could you call back?', translation: 'Xin lỗi, đường dây đang bị chập chờn. Bạn gọi lại giúp mình nhé?', usage: 'Xử lý khi nghe điện thoại bị rè/mất tiếng.' },
    ],
    grammar: {
      topic: 'Polite Phone Expressions: "This is..." & "May I ask..."',
      explanation: 'Trên điện thoại, người Mỹ tự xưng là "This is Minh" (KHÔNG nói "I am Minh"). Hỏi người gọi dùng "Who is calling?" hoặc lịch sự hơn: "May I ask who’s calling?".',
      examples: [
        'Hi, this is Minh from IT.',
        'May I speak with Mr. David?',
        'I’ll have him call you back.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '75 seconds',
      speed: 'Natural American English (phone-call audio style)',
      instructions: [
        'Listen once and write down the caller’s name and phone extension.',
        'Listen again and catch the message left for the colleague.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 telephone phrases and numbers accurately.',
        'Check phrasing: "This is..." and "hold on".',
      ],
      target: '5 workplace telephone phrases',
      sentences: [
        'Hello, IT Department, Minh speaking.',
        'May I ask who is calling?',
        'Please hold on one second.',
        'He will call you back soon.',
        'Sorry, we have a bad connection.',
      ],
    },
    shadowing: {
      instructions: [
        'Speak slightly slower and clearer than face-to-face talk—phone audio drops crispness!',
        'Shadow all 5 phone lines twice.',
      ],
      target: '5 clear telephone etiquette lines',
      connectedSpeechTip: '"Hold on" links as /hoʊl dɑːn/. In "call you back", speak clearly so "back" is never clipped.',
    },
    speaking: {
      questions: [
        'How do you answer a work phone call in English?',
        'What do you say when the person they want is in a meeting?',
        'How do you report a bad phone connection?',
      ],
      tasks: [
        'Role-play a 45-second phone call: answer, ask who is calling, say your teammate is in a meeting, and take a callback number.',
      ],
    },
    parroto: {
      grammar: 'Telephone English ("This is...", "May I...").',
      dictation: 'Transcribe 5 short phone call sentences and numbers.',
      shadowing: 'Shadow a 75-second office phone call.',
      speaking: 'Practice answering a call, taking a message, and promising a callback.',
    },
    outcome: 'You can handle office phone calls professionally even without seeing the speaker.',
  },
  {
    day: 46,
    phase: 2,
    title: 'Participating in Online Meetings',
    topic: 'Zoom/Teams etiquette: interrupting politely, screen sharing & turn-taking',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Manage common Zoom/Teams moments (audio lag, screen share, jumping in politely).',
      'Use polite interruption phrases ("Sorry to jump in...", "Can I add something?").',
      'Catch rapid turn-taking cues in online calls.',
    ],
    vocabulary: [
      { word: 'screen sharing', pronunciation: '/skriːn ˈʃerɪŋ/', meaning: 'chia sẻ màn hình', example: 'Can you see my screen sharing?' },
      { word: 'cut out', pronunciation: '/kʌt aʊt/', meaning: 'bị ngắt tiếng, mất âm', example: 'Your audio cut out for a second.' },
      { word: 'jump in', pronunciation: '/dʒʌmp ɪn/', meaning: 'xen vào góp ý', example: 'Sorry to jump in here.' },
      { word: 'on mute', pronunciation: '/ɑːn mjuːt/', meaning: 'đang tắt mic', example: 'Hey Mark, you are on mute.' },
      { word: 'chat box', pronunciation: '/tʃæt bɑːks/', meaning: 'khung chat', example: 'I dropped the link in the chat box.' },
      { word: 'go ahead', pronunciation: '/ɡoʊ əˈhed/', meaning: 'mời bạn nói tiếp', example: 'Sorry, please go ahead.' },
    ],
    expressions: [
      { sentence: 'Can everyone see my screen right now?', translation: 'Mọi người có thấy màn hình của tôi lúc này không?', usage: 'Kiểm tra ngay sau khi bấm chia sẻ màn hình.' },
      { sentence: 'Sorry to jump in, may I add one point?', translation: 'Xin lỗi đã ngắt lời, tôi bổ sung một ý được không?', usage: 'Xin phát biểu lịch sự khi họp online.' },
      { sentence: 'You’re on mute—we can’t hear you.', translation: 'Bạn đang tắt mic đấy—bọn mình không nghe thấy bạn.', usage: 'Nhắc đồng nghiệp bật mic khi họp Zoom/Teams.' },
      { sentence: 'I’ll drop the link in the chat box.', translation: 'Tôi sẽ gửi đường link vào khung chat nhé.', usage: 'Chia sẻ tài liệu nhanh trong cuộc gọi.' },
    ],
    grammar: {
      topic: 'Turn-Taking & Polite Interruption Phrases',
      explanation: 'Trong cuộc họp online có độ trễ âm thanh, nếu 2 người nói cùng lúc, nhường bằng "Oh, sorry, please go ahead." Nếu muốn xin nói, mở bằng "Sorry to jump in, ...".',
      examples: [
        'Sorry, you broke up for a moment.',
        'Go ahead, I’ll speak after you.',
        'Can I quickly add something here?',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '80 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a 3-person online meeting and note the two technical glitches that happen.',
        'Listen again and catch the polite turn-taking phrases.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 online meeting phrases accurately.',
        'Check phrasal verbs: "jump in", "cut out", "go ahead".',
      ],
      target: '5 Zoom/Teams meeting lines',
      sentences: [
        'Hey, you are still on mute.',
        'Can everyone see my shared screen?',
        'Your voice cut out just now.',
        'Sorry to jump in really quick.',
        'I pasted the link in chat.',
      ],
    },
    shadowing: {
      instructions: [
        'Practice "go ahead" smoothly (/ɡoʊ əˈhed/) and "cut out" (/kʌt aʊt/).',
        'Shadow all 5 sentences naturally.',
      ],
      target: '5 natural remote-call expressions',
      connectedSpeechTip: 'In "Sorry to jump in", "to" reduces to /tə/ and "jump in" links as /dʒʌm pɪn/.',
    },
    speaking: {
      questions: [
        'What do you say when someone starts talking while muted?',
        'How do you politely ask to speak during a busy video call?',
        'What do you say when someone’s internet freezes?',
      ],
      tasks: [
        'Simulate 4 common Zoom/Teams moments aloud in sequence (screen share check, mute reminder, polite interruption, chat link).',
      ],
    },
    parroto: {
      grammar: 'Polite Interruption & Online Meeting Etiquette.',
      dictation: 'Transcribe 5 phrases from a remote video call.',
      shadowing: 'Shadow an 80-second online team meeting clip.',
      speaking: 'Practice 4 online-meeting turn-taking responses aloud.',
    },
    outcome: 'You can participate actively and handle common audio/screen issues in online meetings.',
  },
  {
    day: 47,
    phase: 2,
    title: 'Confirming Key Information',
    topic: 'Verifying dates, numbers, action owners & agreements',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Confirm critical details (dates, counts, owners) before ending a conversation.',
      'Use confirmation tags and recap statements ("Just to confirm...", "So we agreed...").',
      'Spot subtle number or date discrepancies while listening.',
    ],
    vocabulary: [
      { word: 'just to confirm', pronunciation: '/dʒʌst tə kənˈfɜːrm/', meaning: 'chỉ để xác nhận lại', example: 'Just to confirm, we launch Thursday.' },
      { word: 'make sure', pronunciation: '/meɪk ʃʊr/', meaning: 'đảm bảo chắc chắn', example: 'I want to make sure we agree.' },
      { word: 'double-check', pronunciation: '/ˌdʌbl ˈtʃek/', meaning: 'kiểm tra kỹ lại lần nữa', example: 'Let me double-check the numbers.' },
      { word: 'accurate', pronunciation: '/ˈækjərət/', meaning: 'chính xác', example: 'Yes, those figures are accurate.' },
      { word: 'on the same page', pronunciation: '/ɑːn ðə seɪm peɪdʒ/', meaning: 'hiểu giống nhau, thống nhất', example: 'Are we all on the same page?' },
      { word: 'correct', pronunciation: '/kəˈrekt/', meaning: 'đúng, chuẩn xác', example: 'Yes, that is completely correct.' },
    ],
    expressions: [
      { sentence: 'Just to confirm, the deadline is May fifteenth.', translation: 'Xác nhận lại chút nhé, hạn chót là ngày 15 tháng 5.', usage: 'Kiểm tra lại ngày tháng quan trọng.' },
      { sentence: 'Let me double-check that before I reply.', translation: 'Để tôi kiểm tra kỹ lại rồi mới trả lời bạn.', usage: 'Tránh trả lời sai số liệu.' },
      { sentence: 'So just to make sure we’re on the same page...', translation: 'Vậy để chắc chắn chúng ta hiểu thống nhất với nhau...', usage: 'Mở đầu phần tóm tắt chốt thông tin.' },
      { sentence: 'Yes, you’ve got it—fifteen, not fifty.', translation: 'Đúng rồi bạn hiểu chuẩn đấy—15 chứ không phải 50.', usage: 'Xác nhận tránh nhầm số (15 vs 50).' },
    ],
    grammar: {
      topic: 'Recap Statements ("So + Subject + Verb..., right?") & Number Clarity',
      explanation: 'Để tránh nhầm 13/30, 14/40, 15/50 trong tiếng Anh Mỹ, nhấn mạnh âm tiết sau ở -teen (fifTEEN) và âm tiết đầu ở -ty (FIFty), rồi xác nhận lại bằng "Just to confirm...".',
      examples: [
        'We need 15 licenses, not 50, correct?',
        'So Nam handles testing, right?',
        'Let’s make sure everyone agrees.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '75 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen once and catch the 2 numbers and 1 date confirmed at the end of the call.',
        'Listen again and notice stress difference between "-teen" and "-ty" numbers.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 confirmation sentences paying close attention to numbers and dates.',
      ],
      target: '5 confirmation & verification lines',
      sentences: [
        'Just to confirm, we meet Friday.',
        'Let me double-check those numbers.',
        'We need fourteen, not forty licenses.',
        'Are we on the same page?',
        'Yes, that timeline is accurate.',
      ],
    },
    shadowing: {
      instructions: [
        'Practice clear stress contrast: fourTEEN vs FORty, fifTEEN vs FIFty.',
        'Shadow "on the same page" smoothly.',
      ],
      target: '5 accurate confirmation statements',
      connectedSpeechTip: '"Just to confirm" often drops the /t/ in "just", sounding like /dʒʌs tə kənˈfɜːrm/.',
    },
    speaking: {
      questions: [
        'Why is it important to confirm dates and numbers at the end of a call?',
        'How do you ask if everyone agrees before ending a meeting?',
      ],
      tasks: [
        'Summarize and confirm 3 details aloud (a deadline, a headcount/license number, and a responsible person) using "Just to confirm..." and "on the same page".',
      ],
    },
    parroto: {
      grammar: 'Confirmation Questions & Number Stress (-teen vs -ty).',
      dictation: 'Transcribe 5 confirmation sentences with numbers and dates.',
      shadowing: 'Shadow a 75-second meeting wrap-up confirming final numbers.',
      speaking: 'Practice confirming 3 critical details aloud without hesitating.',
    },
    outcome: 'You can verify numbers, dates, and agreements accurately to prevent costly misunderstandings.',
  },
  {
    day: 48,
    phase: 2,
    title: 'Clarifying Misunderstandings',
    topic: 'Fixing confusion politely when two people understood differently',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Spot and fix a misunderstanding politely without blaming the other person.',
      'Use "I thought...", "Actually, what I meant was...", and "My mistake".',
      'Understand repair phrases in natural workplace dialogues.',
    ],
    vocabulary: [
      { word: 'misunderstanding', pronunciation: '/ˌmɪsʌndərˈstændɪŋ/', meaning: 'sự hiểu nhầm', example: 'I think there was a misunderstanding.' },
      { word: 'what I meant', pronunciation: '/wʌt aɪ ment/', meaning: 'ý tôi muốn nói là', example: 'What I meant was next Tuesday.' },
      { word: 'actually', pronunciation: '/ˈæktʃuəli/', meaning: 'thực ra thì', example: 'Actually, we only changed step two.' },
      { word: 'my mistake', pronunciation: '/maɪ mɪˈsteɪk/', meaning: 'lỗi của tôi', example: 'Oh, my mistake—I wrote the wrong date.' },
      { word: 'clear up', pronunciation: '/klɪr ʌp/', meaning: 'làm sáng tỏ, giải tỏa hiểu nhầm', example: 'Let’s clear this up right away.' },
      { word: 'mixed up', pronunciation: '/mɪkst ʌp/', meaning: 'bị nhầm lẫn (hai thứ với nhau)', example: 'I got the two tickets mixed up.' },
    ],
    expressions: [
      { sentence: 'I think there was a small misunderstanding.', translation: 'Tôi nghĩ có một chút hiểu nhầm ở đây.', usage: 'Nêu sự cố hiểu nhầm một cách nhẹ nhàng, không đổ lỗi.' },
      { sentence: 'Oh, I thought we were testing today.', translation: 'Ồ, tôi cứ tưởng hôm nay chúng ta kiểm thử chứ.', usage: 'Nói ra điều bạn đã hiểu nhầm bằng thì Quá khứ.' },
      { sentence: 'Actually, what I meant was the staging server.', translation: 'Thực ra, ý tôi muốn nói là máy chủ staging.', usage: 'Đính chính lại ý mình nói.' },
      { sentence: 'Thanks for clearing that up!', translation: 'Cảm ơn vì đã làm rõ việc đó!', usage: 'Kết thúc tích cực sau khi giải tỏa hiểu nhầm.' },
    ],
    grammar: {
      topic: '"I thought + Past Tense..." for Previous Assumptions',
      explanation: 'Khi nói "Tôi cứ tưởng...", tiếng Anh dùng "I thought..." kèm mệnh đề lùi về quá khứ (I thought it was due Friday / I thought you sent it).',
      examples: [
        'I thought the meeting was at 10.',
        'I thought we agreed on Option B.',
        'Sorry, I mixed up those two files.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '80 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen once to identify what caused the confusion between the developer and manager.',
        'Listen again and catch the phrase "I thought..." and "what I meant was...".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 repair/clarification sentences accurately.',
        'Check spelling of "misunderstanding", "actually", and "thought".',
      ],
      target: '5 misunderstanding-repair lines',
      sentences: [
        'There was a small misunderstanding earlier.',
        'I thought the meeting was today.',
        'Actually, what I meant was Friday.',
        'Sorry, I mixed up the files.',
        'Glad we could clear that up.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep a friendly, problem-solving tone—never defensive.',
        'Shadow "clear that up" and "mixed up" cleanly.',
      ],
      target: '5 diplomatic repair statements',
      connectedSpeechTip: '"Actually" in American English is often 3 quick syllables (/ˈæktʃəli/), and "mixed up" links as /mɪkst ʌp/.',
    },
    speaking: {
      questions: [
        'What do you say when you realize you and a colleague meant different dates?',
        'How do you politely admit you mixed up two files or tickets?',
      ],
      tasks: [
        'Role-play a 45-second exchange clearing up a confusion between "this Friday" and "next Friday" politely.',
      ],
    },
    parroto: {
      grammar: '"I thought + Past" for Correcting Assumptions.',
      dictation: 'Transcribe 5 sentences clarifying workplace confusion.',
      shadowing: 'Shadow an 80-second dialogue resolving a scheduling/task mix-up.',
      speaking: 'Explain a past mix-up politely and confirm the real plan aloud.',
    },
    outcome: 'You can resolve workplace misunderstandings calmly and clarify intent without tension.',
  },
  {
    day: 49,
    phase: 2,
    title: 'Weekly Review and Speaking Test',
    topic: 'Week 7 Consolidation: Senior Managers, Cross-Team, Calls, Confirmation & Repair',
    level: 'A2',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Review upward reporting, cross-department coordination, phone/video etiquette, confirmation, and repair from Days 43–48.',
      'Complete a 80-second listening and dictation verification.',
      'Role-play a smooth cross-team online call.',
    ],
    vocabulary: [
      { word: 'recommend', pronunciation: '/ˌrekəˈmend/', meaning: 'đề xuất', example: 'I recommend Option A.' },
      { word: 'onboarding', pronunciation: '/ˈɑːnbɔːrdɪŋ/', meaning: 'tiếp nhận nhân sự mới', example: 'HR sent an onboarding ticket.' },
      { word: 'hold on', pronunciation: '/hoʊld ɑːn/', meaning: 'giữ máy chờ', example: 'Please hold on a moment.' },
      { word: 'on mute', pronunciation: '/ɑːn mjuːt/', meaning: 'đang tắt mic', example: 'You are on mute right now.' },
      { word: 'clear up', pronunciation: '/klɪr ʌp/', meaning: 'làm rõ hiểu nhầm', example: 'Let’s clear that up quickly.' },
    ],
    expressions: [
      { sentence: 'Here is a quick overview and my recommendation.', translation: 'Đây là tóm tắt nhanh và đề xuất của tôi.', usage: 'Báo cáo lên cấp trên.' },
      { sentence: 'Sorry to jump in, just to confirm the date...', translation: 'Xin lỗi đã xen vào, cho tôi xác nhận lại ngày...', usage: 'Họp online & xác nhận thông tin.' },
      { sentence: 'I thought we meant staging—thanks for clearing that up.', translation: 'Tôi cứ tưởng ý là môi trường staging—cảm ơn đã làm rõ.', usage: 'Sửa hiểu nhầm nhẹ nhàng.' },
    ],
    grammar: {
      topic: 'Week 7 Grammar Check: Recommend + V-ing, Active Voice & "I thought + Past"',
      explanation: 'Ôn lại cấu trúc "I recommend + V-ing", dùng câu chủ động khi phối hợp phòng ban, và "I thought..." khi đính chính hiểu nhầm.',
      examples: [
        'I recommend testing it before launch.',
        'Finance approved the software invoice.',
        'I thought the call started at two.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 7 Listening Test)',
      audioLength: '80 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen twice without transcript to an online cross-team call.',
        'Note: (1) What IT recommends, (2) Which department asked for help, (3) What misunderstanding was fixed.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 Week 7 review sentences without reading ahead.',
      ],
      target: 'Week 7 accuracy test (5 sentences)',
      sentences: [
        'I recommend upgrading our system.',
        'HR requested three new laptops.',
        'Sorry, you are on mute now.',
        'Just to confirm, it costs fifteen.',
        'I thought we met next Tuesday.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 80-second cross-team call smoothly with clear turn-taking.',
      ],
      target: '80-second cross-department online meeting',
      connectedSpeechTip: 'Practice smooth transitions on "Sorry to jump in" and "Just to confirm".',
    },
    speaking: {
      questions: [
        'How do you summarize a project update for a senior director?',
        'What do you say when someone is on mute during a call?',
        'How do you fix a misunderstanding about a deadline?',
      ],
      tasks: [
        'Week 7 Speaking Test: Deliver a 75-second simulation covering a director update, an online meeting confirmation, and fixing a date mix-up.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Recommend Patterns & Past Assumptions.',
      dictation: 'Complete 1 Week 7 dictation check.',
      shadowing: 'Shadow 1 full 80-second cross-team meeting.',
      speaking: 'Record a 75-second executive & cross-team communication simulation.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Catch recommendations, cross-team needs, and repaired mix-ups in an 80s call.',
      dictationTest: 'Score ≥ 90% on 5 Week 7 sentences.',
      shadowingCheck: 'Use polite interruption and confirmation intonation naturally.',
      speakingTest: 'Perform a 75-second multi-situation spoken review.',
      vocabularyGrammarReview: 'Avoid "recommend to + V" errors and handle "-teen/-ty" stress cleanly.',
      selfEvaluation: [
        'I can give concise bottom-line-first updates to senior leaders.',
        'I feel comfortable speaking up on Zoom/Teams calls.',
      ],
    },
    outcome: 'You have completed Week 7 and can handle leadership briefings, cross-team calls, and confirmations.',
  },
  {
    day: 50,
    phase: 2,
    title: 'Giving Constructive Feedback',
    topic: 'Praising good work and suggesting improvements tactfully',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Give balanced, constructive feedback to team members (praise + improvement).',
      'Soften suggestions using "Next time, try..." or "It would help if...".',
      'Hear tone and positive/constructive structure in feedback dialogues.',
    ],
    vocabulary: [
      { word: 'feedback', pronunciation: '/ˈfiːdbæk/', meaning: 'phản hồi, góp ý', example: 'Can I share some quick feedback?' },
      { word: 'well-structured', pronunciation: '/ˌwel ˈstrʌktʃərd/', meaning: 'bố cục rõ ràng, chặt chẽ', example: 'Your report was well-structured.' },
      { word: 'improve', pronunciation: '/ɪmˈpruːv/', meaning: 'cải thiện', example: 'Here is one area to improve.' },
      { word: 'helpful', pronunciation: '/ˈhelpfəl/', meaning: 'hữu ích', example: 'Adding screenshots would be helpful.' },
      { word: 'detail', pronunciation: '/ˈdiːteɪl/', meaning: 'chi tiết', example: 'Next time, add a bit more detail.' },
      { word: 'keep it up', pronunciation: '/kiːp ɪt ʌp/', meaning: 'tiếp tục phát huy nhé', example: 'Great work this sprint, keep it up.' },
    ],
    expressions: [
      { sentence: 'Great job on finishing the update early.', translation: 'Làm tốt lắm vì đã hoàn thành bản cập nhật sớm.', usage: 'Khen ngợi cụ thể trước khi góp ý.' },
      { sentence: 'Your slides look very clear and well-structured.', translation: 'Slide của bạn rất rõ ràng và bố cục chặt chẽ.', usage: 'Ghi nhận điểm mạnh trong công việc.' },
      { sentence: 'Next time, it would help to add test steps.', translation: 'Lần tới, sẽ rất hữu ích nếu bạn thêm các bước kiểm thử.', usage: 'Góp ý nhẹ nhàng không gây tự ái.' },
      { sentence: 'Overall, you handled the ticket very well.', translation: 'Nhìn chung bạn đã xử lý ticket đó rất tốt.', usage: 'Chốt lại phản hồi bằng nhận xét tích cực.' },
    ],
    grammar: {
      topic: 'Softening Feedback: "It would help to..." & "Great job on + V-ing"',
      explanation: 'Khi khen dùng "Great job on + V-ing" (Great job on fixing the bug). Khi góp ý cải thiện, tránh dùng "You forgot..." quá nặng, thay bằng "Next time, let’s..." hoặc "It would help to...".',
      examples: [
        'Great job on leading today’s stand-up.',
        'It would help to include error logs.',
        'Next time, try sending a short summary.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '80 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a manager giving 1-on-1 feedback and note two strengths and one area to improve.',
        'Listen again and catch the softening phrases used.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 constructive feedback sentences accurately.',
      ],
      target: '5 balanced feedback statements',
      sentences: [
        'Great job on the weekly report.',
        'Your summary was very clear.',
        'Next time, add a short timeline.',
        'It would help to test earlier.',
        'Overall, keep up the good work.',
      ],
    },
    shadowing: {
      instructions: [
        'Use an encouraging, warm tone—managers build trust through tone of voice.',
        'Shadow all 5 lines smoothly.',
      ],
      target: '5 supportive manager feedback lines',
      connectedSpeechTip: 'In "keep up the good work", link "keep up" as /kiː pʌp/ and "good work" smoothly without pausing.',
    },
    speaking: {
      questions: [
        'How do you start a feedback conversation with a developer?',
        'How do you ask someone to write clearer bug tickets without sounding angry?',
      ],
      tasks: [
        'Give 4-sentence constructive feedback to a junior developer who fixed a bug fast but forgot to update the ticket notes.',
      ],
    },
    parroto: {
      grammar: 'Polite Suggestions & "Great job on + V-ing".',
      dictation: 'Transcribe 5 workplace feedback sentences.',
      shadowing: 'Shadow an 80-second 1-on-1 feedback conversation.',
      speaking: 'Deliver a balanced praise + improvement feedback comment aloud.',
    },
    outcome: 'You can give constructive, motivating feedback to your IT team in natural English.',
  },
  {
    day: 51,
    phase: 2,
    title: 'Receiving Feedback Professionally',
    topic: 'Listening openly, thanking, and committing to action',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Respond calmly and professionally when receiving feedback from a manager or client.',
      'Ask clarifying follow-up questions about feedback ("Could you give an example?").',
      'Commit to a clear improvement action.',
    ],
    vocabulary: [
      { word: 'appreciate', pronunciation: '/əˈpriːʃieɪt/', meaning: 'trân trọng, cảm kích', example: 'I appreciate your honest feedback.' },
      { word: 'fair point', pronunciation: '/fer pɔɪnt/', meaning: 'ý kiến xác đáng', example: 'That is a very fair point.' },
      { word: 'keep in mind', pronunciation: '/kiːp ɪn maɪnd/', meaning: 'ghi nhớ để áp dụng', example: 'I will keep that in mind.' },
      { word: 'example', pronunciation: '/ɪɡˈzæmpl/', meaning: 'ví dụ', example: 'Could you share a quick example?' },
      { word: 'work on', pronunciation: '/wɜːrk ɑːn/', meaning: 'cải thiện, rèn thêm', example: 'I will work on faster replies.' },
      { word: 'adjust', pronunciation: '/əˈdʒʌst/', meaning: 'điều chỉnh', example: 'I can adjust the format today.' },
    ],
    expressions: [
      { sentence: 'Thanks for the feedback—I really appreciate it.', translation: 'Cảm ơn vì góp ý—tôi thực sự trân trọng điều đó.', usage: 'Câu mở đầu chuyên nghiệp khi nhận góp ý.' },
      { sentence: 'That’s a fair point. I’ll keep that in mind.', translation: 'Điểm đó rất xác đáng. Tôi sẽ ghi nhớ.', usage: 'Thể hiện sự cầu thị khi lắng nghe.' },
      { sentence: 'Could you give me an example so I can improve?', translation: 'Bạn cho tôi một ví dụ để tôi cải thiện được không?', usage: 'Hỏi thêm để hiểu đúng điều cần sửa.' },
      { sentence: 'I will work on that starting this week.', translation: 'Tôi sẽ cải thiện việc đó ngay từ tuần này.', usage: 'Cam kết hành động sau khi nhận góp ý.' },
    ],
    grammar: {
      topic: 'Future Commitment with "I will + Verb" & Polite Follow-Up Questions',
      explanation: 'Khi nhận góp ý, tránh phản ứng phòng thủ. Dùng "I will keep that in mind" hoặc "I’ll work on + danh từ/V-ing" để thể hiện sự chuyên nghiệp.',
      examples: [
        'I’ll adjust the report layout today.',
        'I will work on giving shorter updates.',
        'Could you show me which part was unclear?',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '80 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen once and note what feedback the speaker receives and how they respond.',
        'Listen again and catch "appreciate", "fair point", and "keep in mind".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 responses to workplace feedback.',
        'Check spelling of "appreciate" and "adjust".',
      ],
      target: '5 professional feedback-receiving lines',
      sentences: [
        'Thanks for sharing that feedback.',
        'I really appreciate your advice.',
        'That is a very fair point.',
        'I will keep that in mind.',
        'I can adjust the plan today.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep a steady, open tone showing confidence rather than defensiveness.',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 calm feedback-acceptance responses',
      connectedSpeechTip: '"Keep that in mind" links smoothly across all 4 words; keep the final /d/ on "mind" soft.',
    },
    speaking: {
      questions: [
        'What do you say when your manager suggests making your emails shorter?',
        'How do you ask for a specific example after receiving feedback?',
      ],
      tasks: [
        'Respond in 4 sentences to a director saying: "Your technical work is great, but your weekly updates are sometimes too detailed."',
      ],
    },
    parroto: {
      grammar: 'Accepting Feedback & Making Commitments (will).',
      dictation: 'Transcribe 5 sentences responding professionally to feedback.',
      shadowing: 'Shadow an 80-second feedback response dialogue.',
      speaking: 'Role-play receiving feedback and committing to an action plan.',
    },
    outcome: 'You can receive feedback gracefully, clarify expectations, and commit to improvements.',
  },
  {
    day: 52,
    phase: 2,
    title: 'Making Team Decisions Together',
    topic: 'Comparing options, voting, and finalizing group decisions',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Guide a team from discussion to a clear final decision.',
      'Use comparatives (faster, safer, easier, more reliable) to compare two choices.',
      'State the final group agreement clearly.',
    ],
    vocabulary: [
      { word: 'decide', pronunciation: '/dɪˈsaɪd/', meaning: 'quyết định', example: 'Let’s decide before noon.' },
      { word: 'final decision', pronunciation: '/ˈfaɪnl dɪˈsɪʒn/', meaning: 'quyết định cuối cùng', example: 'Here is our final decision.' },
      { word: 'pros and cons', pronunciation: '/proʊz ənd kɑːnz/', meaning: 'ưu điểm và nhược điểm', example: 'We listed the pros and cons.' },
      { word: 'reliable', pronunciation: '/rɪˈlaɪəbl/', meaning: 'đáng tin cậy, ổn định', example: 'Tool A is more reliable.' },
      { word: 'cost-effective', pronunciation: '/ˌkɔːst ɪˈfektɪv/', meaning: 'hiệu quả về chi phí', example: 'Plan B is more cost-effective.' },
      { word: 'go with', pronunciation: '/ɡoʊ wɪð/', meaning: 'chọn (phương án nào)', example: 'Let’s go with Option One.' },
    ],
    expressions: [
      { sentence: 'Tool A is faster, while Tool B is cheaper.', translation: 'Công cụ A nhanh hơn, trong khi Công cụ B rẻ hơn.', usage: 'So sánh nhanh 2 phương án.' },
      { sentence: 'Are we ready to make a final decision?', translation: 'Chúng ta đã sẵn sàng chốt quyết định cuối cùng chưa?', usage: 'Thúc đẩy nhóm chốt phương án khi họp.' },
      { sentence: 'Let’s go with Option A for this quarter.', translation: 'Hãy chọn Phương án A cho quý này nhé.', usage: 'Công bố lựa chọn cuối cùng.' },
      { sentence: 'Does everyone agree with this plan?', translation: 'Mọi người đều đồng ý với kế hoạch này chứ?', usage: 'Xác nhận đồng thuận của cả nhóm.' },
    ],
    grammar: {
      topic: 'Comparatives (-er vs more + Adjective) for Decision Making',
      explanation: 'Tính từ ngắn thêm "-er" (faster, easier, safer, cheaper). Tính từ dài (từ 2–3 âm tiết trở lên) dùng "more + tính từ" (more reliable, more flexible, more expensive).',
      examples: [
        'This server is faster than the old one.',
        'Cloud storage is more flexible.',
        'Let’s go with the safer option.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '80 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen once and write down the pros/cons of Option A and Option B.',
        'Listen again and catch which option the team decides to "go with".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 comparison & decision sentences accurately.',
        'Check comparative endings (-er vs more).',
      ],
      target: '5 decision-making sentences',
      sentences: [
        'Let’s compare the pros and cons.',
        'Option A is faster and safer.',
        'Option B is more cost-effective.',
        'Are we ready to decide now?',
        'Great, let’s go with Option A.',
      ],
    },
    shadowing: {
      instructions: [
        'Contrast the two choices clearly by stressing "FASTER" vs "CHEAPER".',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 decisive comparison lines',
      connectedSpeechTip: '"Pros and cons" reduces "and" to /ən/: /proʊz ən kɑːnz/.',
    },
    speaking: {
      questions: [
        'How do you compare two software tools in a team meeting?',
        'How do you announce the final decision so everyone is clear?',
      ],
      tasks: [
        'Compare two options (e.g., building a tool in-house vs buying SaaS) in 4–5 sentences and announce which one to go with.',
      ],
    },
    parroto: {
      grammar: 'Comparative Adjectives (-er / more) in Workplace Choices.',
      dictation: 'Transcribe 5 sentences comparing two IT solutions.',
      shadowing: 'Shadow an 80-second team decision meeting.',
      speaking: 'Compare two choices and state a final team decision in 45 seconds.',
    },
    outcome: 'You can compare options objectively and lead a team to a clear decision.',
  },
  {
    day: 53,
    phase: 2,
    title: 'Following Up After Meetings',
    topic: 'Sending/speaking post-meeting recaps & checking action items',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Recap key decisions and action items right after a meeting.',
      'Follow up politely on promised tasks a few days later.',
      'Use "following up on", "as discussed", and "action item" accurately.',
    ],
    vocabulary: [
      { word: 'follow up', pronunciation: '/ˈfɑːloʊ ʌp/', meaning: 'theo sát, nhắc lại tiến độ', example: 'I’m following up on yesterday’s call.' },
      { word: 'action item', pronunciation: '/ˈækʃn ˈaɪtəm/', meaning: 'đầu việc cần thực hiện sau họp', example: 'Here are our three action items.' },
      { word: 'as discussed', pronunciation: '/æz dɪˈskʌst/', meaning: 'như đã trao đổi', example: 'As discussed, we will test today.' },
      { word: 'summary', pronunciation: '/ˈsʌməri/', meaning: 'bản tóm tắt', example: 'I sent a quick meeting summary.' },
      { word: 'reminder', pronunciation: '/rɪˈmaɪndər/', meaning: 'lời nhắc', example: 'Just a friendly reminder about Friday.' },
      { word: 'owner', pronunciation: '/ˈoʊnər/', meaning: 'người phụ trách', example: 'Every action item needs an owner.' },
    ],
    expressions: [
      { sentence: 'I’m following up on our meeting from Monday.', translation: 'Tôi đang theo dõi tiếp nội dung buổi họp hôm thứ Hai.', usage: 'Mở đầu tin nhắn/cuộc gọi nhắc việc sau họp.' },
      { sentence: 'As discussed, Lan will share the test plan today.', translation: 'Như đã trao đổi, Lan sẽ chia sẻ kế hoạch kiểm thử hôm nay.', usage: 'Nhắc lại thỏa thuận rõ ràng.' },
      { sentence: 'Just a friendly reminder that the form is due tomorrow.', translation: 'Nhắc nhẹ bạn là biểu mẫu đến hạn vào ngày mai nhé.', usage: 'Nhắc hạn chót khéo léo.' },
      { sentence: 'Here is a quick recap of our action items.', translation: 'Đây là tóm tắt nhanh các đầu việc cần làm của chúng ta.', usage: 'Chốt action items sau cuộc họp.' },
    ],
    grammar: {
      topic: 'Follow-Up Phrases: "As discussed..." & "Following up on..."',
      explanation: 'Dùng "As discussed," (như đã bàn) hoặc "As agreed," (như đã thống nhất) để mở đầu lời nhắc, giúp người nghe nhớ lại cam kết mà không thấy bị làm phiền.',
      examples: [
        'As discussed, we will launch on Wednesday.',
        'I am following up on the server quote.',
        'Each item has one clear owner.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '80 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen once and write down the 3 action items and their owners.',
        'Listen again and catch "as discussed" and "friendly reminder".',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 follow-up sentences cleanly.',
        'Check spelling of "summary", "reminder", and "discussed".',
      ],
      target: '5 meeting follow-up statements',
      sentences: [
        'I am following up on Tuesday.',
        'Here is a quick meeting summary.',
        'As discussed, we start tomorrow morning.',
        'Every action item has an owner.',
        'Just a friendly reminder for Friday.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep a warm, helpful tone on "Just a friendly reminder".',
        'Shadow all 5 sentences twice.',
      ],
      target: '5 professional follow-up lines',
      connectedSpeechTip: '"Follow up on" links smoothly across the vowels and consonants: /ˈfɑːloʊ ʌp ɑːn/.',
    },
    speaking: {
      questions: [
        'How do you politely remind a teammate about a task from Monday’s meeting?',
        'Why should every action item have one clear owner?',
      ],
      tasks: [
        'Deliver a 45-second spoken follow-up recap of a meeting listing 2 decisions and 2 action items with owners.',
      ],
    },
    parroto: {
      grammar: 'Follow-Up Connectors ("As discussed" / "Following up on").',
      dictation: 'Transcribe 5 post-meeting follow-up sentences.',
      shadowing: 'Shadow an 80-second post-meeting check-in call.',
      speaking: 'Give a 45-second verbal summary of meeting action items.',
    },
    outcome: 'You can run effective post-meeting follow-ups and keep action items moving.',
  },
  {
    day: 54,
    phase: 2,
    title: 'Negotiating Small Schedule Changes',
    topic: 'Adjusting deadlines, scope, or priorities politely',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Negotiate realistic timeline adjustments when new tasks arrive.',
      'Use "If we add X, we will need..." (First Conditional) accurately.',
      'Protect your team from unrealistic last-minute changes.',
    ],
    vocabulary: [
      { word: 'adjust', pronunciation: '/əˈdʒʌst/', meaning: 'điều chỉnh', example: 'We need to adjust the timeline.' },
      { word: 'extra time', pronunciation: '/ˈekstrə taɪm/', meaning: 'thêm thời gian', example: 'This feature needs extra time.' },
      { word: 'trade-off', pronunciation: '/ˈtreɪd ɔːf/', meaning: 'sự đánh đổi (chọn A thì lùi B)', example: 'Let’s discuss the schedule trade-off.' },
      { word: 'realistic', pronunciation: '/ˌriːəˈlɪstɪk/', meaning: 'thực tế, khả thi', example: 'Thursday is a more realistic date.' },
      { word: 'urgent request', pronunciation: '/ˈɜːrdʒənt rɪˈkwest/', meaning: 'yêu cầu gấp', example: 'An urgent request came in today.' },
      { word: 'keep quality high', pronunciation: '/kiːp ˈkwɑːləti haɪ/', meaning: 'giữ chất lượng cao', example: 'We want to keep quality high.' },
    ],
    expressions: [
      { sentence: 'If we add this feature, we’ll need two extra days.', translation: 'Nếu thêm tính năng này, chúng tôi sẽ cần thêm hai ngày.', usage: 'Đàm phán thời gian khi phạm vi tăng.' },
      { sentence: 'To keep quality high, Friday is more realistic.', translation: 'Để giữ chất lượng tốt, thứ Sáu sẽ khả thi hơn.', usage: 'Đề xuất ngày thực tế dựa trên chất lượng.' },
      { sentence: 'Which task can we move if this becomes priority one?', translation: 'Nếu việc này thành ưu tiên số 1 thì mình dời việc nào?', usage: 'Đàm phán đánh đổi ưu tiên rất khéo.' },
      { sentence: 'Let’s agree on a realistic delivery date.', translation: 'Hãy cùng thống nhất một ngày bàn giao thực tế nhé.', usage: 'Chốt thỏa thuận lịch trình.' },
    ],
    grammar: {
      topic: 'First Conditional ("If + Present Simple, ... will + Verb") for Trade-Offs',
      explanation: 'Dùng câu điều kiện loại 1 để giải thích hệ quả thực tế khi đàm phán lịch: Vế "If" chia Hiện tại đơn, vế kết quả dùng "will" hoặc "need to" (If we do X today, we will finish Y tomorrow).',
      examples: [
        'If we start today, we will finish by Thursday.',
        'If you add two tasks, we will delay the launch.',
        'If we skip testing, bugs may happen.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '85 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen once to a sales manager asking IT for a faster launch and note the IT Manager’s trade-off.',
        'Listen again and catch the "If we..., we’ll..." sentence.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 schedule-negotiation sentences accurately.',
        'Verify that "will" is NOT placed inside the "If" clause.',
      ],
      target: '5 timeline negotiation sentences',
      sentences: [
        'If we add this, we need time.',
        'Wednesday is not realistic for testing.',
        'Let’s adjust the schedule by Friday.',
        'We want to keep quality high.',
        'Which task should we move first?',
      ],
    },
    shadowing: {
      instructions: [
        'Speak firmly yet politely—calm First Conditional sentences sound very professional.',
        'Shadow all 5 sentences cleanly.',
      ],
      target: '5 persuasive negotiation lines',
      connectedSpeechTip: '"We’ll" contracts smoothly as /wiːl/, and "realistic" stresses the third syllable: re-a-LIS-tic.',
    },
    speaking: {
      questions: [
        'Someone asks for an extra feature with the same deadline. What do you say?',
        'How do you propose a more realistic timeline politely?',
      ],
      tasks: [
        'Practice 2 First Conditional trade-offs aloud to negotiate a 2-day schedule extension.',
      ],
    },
    parroto: {
      grammar: 'First Conditional (If + Present, will) for Negotiations.',
      dictation: 'Transcribe 5 sentences negotiating deadlines and quality.',
      shadowing: 'Shadow an 85-second Sales-IT timeline negotiation call.',
      speaking: 'Respond aloud to a request for an urgent extra task without compromising quality.',
    },
    outcome: 'You can negotiate realistic schedules and explain trade-offs using First Conditional sentences.',
  },
  {
    day: 55,
    phase: 2,
    title: 'Summarizing Action Items',
    topic: 'Closing calls clearly with who does what by when',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Close any meeting with a crisp 3-point summary (Who, What, When).',
      'Catch rapid closing recaps at the end of 90-second conversations.',
      'Make sure no meeting ends without clear next steps.',
    ],
    vocabulary: [
      { word: 'recap', pronunciation: '/ˈriːkæp/', meaning: 'tóm tắt lại', example: 'Let’s do a quick recap.' },
      { word: 'before we end', pronunciation: '/bɪˈfɔːr wiː end/', meaning: 'trước khi kết thúc', example: 'Before we end, let’s review tasks.' },
      { word: 'take care of', pronunciation: '/teɪk ker əv/', meaning: 'lo liệu, phụ trách xử lý', example: 'Minh will take care of the backup.' },
      { word: 'by end of day', pronunciation: '/baɪ end əv deɪ/', meaning: 'trước cuối ngày', example: 'Send the update by end of day.' },
      { word: 'anything else', pronunciation: '/ˈeniθɪŋ els/', meaning: 'còn gì nữa không', example: 'Is there anything else to cover?' },
      { word: 'productive', pronunciation: '/prəˈdʌktɪv/', meaning: 'hiệu quả, năng suất', example: 'Thanks for a productive meeting.' },
    ],
    expressions: [
      { sentence: 'Before we wrap up, let’s do a quick recap.', translation: 'Trước khi kết thúc, mình điểm lại nhanh nhé.', usage: 'Mở đầu phần tổng kết cuối buổi họp.' },
      { sentence: 'To recap: Nam will fix the bug, and Lan will test.', translation: 'Tóm lại: Nam sẽ sửa lỗi, còn Lan sẽ kiểm thử.', usage: 'Chốt rõ người làm và việc làm.' },
      { sentence: 'Let’s aim to finish all items by end of day.', translation: 'Hãy cố gắng xong mọi mục trước cuối ngày nhé.', usage: 'Chốt mốc thời gian chung.' },
      { sentence: 'Is there anything else before we end?', translation: 'Còn vấn đề gì khác trước khi mình kết thúc không?', usage: 'Hỏi chốt trước khi tắt cuộc gọi.' },
    ],
    grammar: {
      topic: 'Parallel Future Statements ("Person A will..., and Person B will...")',
      explanation: 'Khi tóm tắt cuối họp, lặp lại cấu trúc song song "Tên + will + động từ + thời hạn" giúp mọi người nghe cực kỳ rõ ràng và dễ nhớ.',
      examples: [
        'Huy will check the logs by noon.',
        'I will email the client at two.',
        'We will meet again on Friday.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '80 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen once to the closing 80 seconds of a team sync and build a quick "Who / What / By When" list.',
        'Listen again and verify every deadline mentioned.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 meeting-closing summary sentences accurately.',
      ],
      target: '5 clear meeting wrap-up lines',
      sentences: [
        'Before we end, let’s recap quickly.',
        'Minh will take care of testing.',
        'Please update us by end of day.',
        'Is there anything else to discuss?',
        'Thanks everyone for a productive call.',
      ],
    },
    shadowing: {
      instructions: [
        'Keep an upbeat, decisive wrap-up tone.',
        'Shadow all 5 sentences smoothly.',
      ],
      target: '5 confident meeting-closing lines',
      connectedSpeechTip: '"End of day" reduces "of" to /ə/: /end ə deɪ/. "Take care of" flows as /teɪk ker əv/.',
    },
    speaking: {
      questions: [
        'What three pieces of information should every meeting summary include?',
        'How do you thank your team at the end of a good meeting?',
      ],
      tasks: [
        'Practice closing a meeting in 30–40 seconds: recap 2 action items (Who + What + By When), ask "Is there anything else?", and say goodbye.',
      ],
    },
    parroto: {
      grammar: 'Future "will" for Action Item Assignments.',
      dictation: 'Transcribe 5 meeting-closing sentences.',
      shadowing: 'Shadow an 80-second meeting wrap-up.',
      speaking: 'Record a crisp 40-second meeting summary assigning 2 tasks with deadlines.',
    },
    outcome: 'You can close meetings decisively with clear Who-What-When summaries.',
  },
  {
    day: 56,
    phase: 2,
    title: 'Weekly Review and Listening Test',
    topic: 'Week 8 Consolidation: Feedback, Decisions, Follow-Ups & Action Summaries',
    level: 'A2',
    duration: 60,
    lessonType: 'weekly_review',
    objectives: [
      'Review feedback, team decisions, follow-ups, schedule negotiation, and summaries from Days 50–55.',
      'Pass an 85-second workplace listening and dictation check.',
      'Demonstrate natural 60–90 second meeting leadership.',
    ],
    vocabulary: [
      { word: 'well-structured', pronunciation: '/ˌwel ˈstrʌktʃərd/', meaning: 'bố cục chặt chẽ', example: 'Your plan is well-structured.' },
      { word: 'fair point', pronunciation: '/fer pɔɪnt/', meaning: 'ý xác đáng', example: 'That is a fair point.' },
      { word: 'go with', pronunciation: '/ɡoʊ wɪð/', meaning: 'chọn phương án', example: 'Let’s go with Option B.' },
      { word: 'as discussed', pronunciation: '/æz dɪˈskʌst/', meaning: 'như đã bàn', example: 'As discussed, we test Friday.' },
      { word: 'realistic', pronunciation: '/ˌriːəˈlɪstɪk/', meaning: 'thực tế', example: 'Monday is more realistic.' },
    ],
    expressions: [
      { sentence: 'Great job on the summary; next time add owner names.', translation: 'Bản tóm tắt làm tốt lắm; lần tới thêm tên người phụ trách nhé.', usage: 'Góp ý xây dựng.' },
      { sentence: 'If we add this change, we’ll need one extra day.', translation: 'Nếu thêm thay đổi này, mình sẽ cần thêm một ngày.', usage: 'Thương lượng lịch.' },
      { sentence: 'Before we wrap up, let’s review our action items.', translation: 'Trước khi kết thúc, cùng điểm lại các đầu việc nhé.', usage: 'Tổng kết họp.' },
    ],
    grammar: {
      topic: 'Week 8 Grammar Check: Comparatives, First Conditional & Future Assignments',
      explanation: 'Ôn lại so sánh hơn (-er / more), câu điều kiện loại 1 (If + Hiện tại, will...), và cách chốt đầu việc bằng "will".',
      examples: [
        'Option A is safer than Option B.',
        'If we start now, we will finish by five.',
        'Lan will follow up with Finance.',
      ],
    },
    listening: {
      duration: '15 minutes (Week 8 Listening Test)',
      audioLength: '85 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen twice without subtitles to a team decision and feedback wrap-up.',
        'Identify: (1) One praise + one suggestion, (2) The chosen option, (3) Two closing action items.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 Week 8 review sentences cleanly with ≥ 90% accuracy.',
      ],
      target: 'Week 8 accuracy test (5 sentences)',
      sentences: [
        'Great job on finishing early.',
        'I will keep that in mind.',
        'Tool A is more reliable today.',
        'If we add it, we delay.',
        'Before we end, let’s recap.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 85-second audio smoothly, matching diplomatic and decisive shifts.',
      ],
      target: '85-second decision & recap call',
      connectedSpeechTip: 'Keep First Conditional phrasing smooth without unnatural pauses after "If we".',
    },
    speaking: {
      questions: [
        'How do you give constructive feedback politely?',
        'How do you negotiate one extra day when a scope changes?',
        'How do you summarize action items at the end of a call?',
      ],
      tasks: [
        'Week 8 Speaking Test: Speak for 75–90 seconds giving feedback on a plan, negotiating a timeline trade-off, and closing with 2 action items.',
      ],
    },
    parroto: {
      grammar: 'Review Quiz: Comparatives & First Conditional.',
      dictation: 'Complete 1 Week 8 dictation check.',
      shadowing: 'Shadow 1 full 85-second workplace discussion.',
      speaking: 'Record a 90-second feedback, negotiation, and recap summary.',
    },
    assessment: {
      type: 'weekly',
      listeningTest: 'Extract feedback points, chosen options, and action items from an 85s clip.',
      dictationTest: 'Score ≥ 90% across 5 Week 8 sentences.',
      shadowingCheck: 'Pronounce comparatives and First Conditional cleanly.',
      speakingTest: 'Deliver a 75–90 second structured feedback and closing summary.',
      vocabularyGrammarReview: 'Use "fair point", "go with", "as discussed", and "If..., will..." correctly.',
      selfEvaluation: [
        'I can compare options and close a meeting with clear ownership.',
        'I can give and receive workplace feedback politely.',
      ],
    },
    outcome: 'You have completed Week 8 and are ready for Phase 2 final workplace simulations.',
  },
  {
    day: 57,
    phase: 2,
    title: 'Cross-Team Coordination Role-Play',
    topic: 'Connecting IT updates with business department needs',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Handle a realistic 90-second coordination dialogue with a non-IT stakeholder.',
      'Balance polite firmness with helpful alternative timelines.',
      'Listen for unspoken priorities in another department’s request.',
    ],
    vocabulary: [
      { word: 'align', pronunciation: '/əˈlaɪn/', meaning: 'thống nhất, đồng bộ', example: 'Let’s align on the launch date.' },
      { word: 'priority', pronunciation: '/praɪˈɔːrəti/', meaning: 'mức độ ưu tiên', example: 'Sales has a high-priority event.' },
      { word: 'workaround', pronunciation: '/ˈwɜːrkəraʊnd/', meaning: 'giải pháp tạm thời', example: 'We have a quick workaround today.' },
      { word: 'dependency', pronunciation: '/dɪˈpendənsi/', meaning: 'sự phụ thuộc lẫn nhau', example: 'There is one dependency on Finance.' },
      { word: 'keep you posted', pronunciation: '/kiːp juː ˈpoʊstɪd/', meaning: 'cập nhật thông tin thường xuyên cho bạn', example: 'I will keep you posted daily.' },
      { word: 'target date', pronunciation: '/ˈtɑːrɡɪt deɪt/', meaning: 'ngày mục tiêu', example: 'Our target date is next Wednesday.' },
    ],
    expressions: [
      { sentence: 'Let’s align on the target date for the rollout.', translation: 'Hãy thống nhất ngày mục tiêu triển khai nhé.', usage: 'Mở đầu buổi điều phối liên phòng ban.' },
      { sentence: 'We can offer a temporary workaround this week.', translation: 'Chúng tôi có thể cung cấp giải pháp tạm thời trong tuần này.', usage: 'Giúp phòng ban khác chạy việc trong khi chờ bản chính.' },
      { sentence: 'This depends on getting approval from Finance first.', translation: 'Việc này phụ thuộc vào việc có phê duyệt từ Tài chính trước.', usage: 'Nêu rõ điều kiện phụ thuộc.' },
      { sentence: 'I will keep you posted as soon as we test it.', translation: 'Tôi sẽ báo bạn ngay khi chúng tôi kiểm thử xong.', usage: 'Cam kết giữ liên lạc.' },
    ],
    grammar: {
      topic: 'Connecting Time Clauses ("As soon as + Present, ... will")',
      explanation: 'Tương tự "If", sau "as soon as" (ngay khi) và "when" (khi) nói về tương lai vẫn dùng Hiện tại đơn (As soon as we finish—KHÔNG dùng "as soon as we will finish").',
      examples: [
        'I’ll message you as soon as it is ready.',
        'When HR sends the list, we will create accounts.',
        'We can launch once testing finishes.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '90 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen once to an IT-Sales coordination call and identify the workaround offered.',
        'Listen again and catch the dependency mentioned.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 cross-team alignment sentences cleanly.',
      ],
      target: '5 cross-team coordination lines',
      sentences: [
        'Let’s align on our target date.',
        'We have a simple workaround ready.',
        'There is a dependency on HR.',
        'I will keep you posted daily.',
        'We launch as soon as possible.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the 90-second coordination dialogue matching supportive, collaborative tone.',
      ],
      target: '90-second IT–business coordination call',
      connectedSpeechTip: '"Keep you posted" often sounds like /kiːp jə ˈpoʊstɪd/ with relaxed "you".',
    },
    speaking: {
      questions: [
        'What do you say when another department asks for something urgently, and you have a temporary workaround?',
        'How do you promise to keep a colleague updated?',
      ],
      tasks: [
        'Role-play a 60-second coordination response to a Sales Manager who needs a new reporting tool before a client demo.',
      ],
    },
    parroto: {
      grammar: 'Time Clauses (as soon as / when / once + Present Simple).',
      dictation: 'Transcribe 5 cross-team coordination sentences.',
      shadowing: 'Shadow a 90-second inter-departmental call.',
      speaking: 'Offer a workaround, explain a dependency, and promise updates in 60 seconds.',
    },
    outcome: 'You can coordinate deadlines, dependencies, and workarounds smoothly with other departments.',
  },
  {
    day: 58,
    phase: 2,
    title: 'Workplace Problem Quick-Check',
    topic: 'Reacting fast when small office problems happen',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Respond naturally in 2–3 sentences when unexpected office issues pop up.',
      'Practice rapid listening comprehension on short problem alerts.',
      'Avoid translating in your head by drilling quick reflex phrases.',
    ],
    vocabulary: [
      { word: 'heads-up', pronunciation: '/ˌhedz ˈʌp/', meaning: 'lời báo trước, cảnh báo sớm', example: 'Thanks for the quick heads-up.' },
      { word: 'look into', pronunciation: '/lʊk ˈɪntuː/', meaning: 'xem xét, kiểm tra kỹ', example: 'I will look into it right away.' },
      { word: 'figure out', pronunciation: '/ˈfɪɡjər aʊt/', meaning: 'tìm ra nguyên nhân/cách giải quyết', example: 'We are figuring out the cause.' },
      { word: 'affect', pronunciation: '/əˈfekt/', meaning: 'ảnh hưởng đến', example: 'Does this affect all office users?' },
      { word: 'resolved', pronunciation: '/rɪˈzɑːlvd/', meaning: 'đã được giải quyết', example: 'The issue is now fully resolved.' },
      { word: 'step in', pronunciation: '/step ɪn/', meaning: 'nhảy vào hỗ trợ', example: 'I can step in to help.' },
    ],
    expressions: [
      { sentence: 'Thanks for the heads-up—I’ll look into it now.', translation: 'Cảm ơn đã báo trước—tôi sẽ kiểm tra ngay bây giờ.', usage: 'Phản xạ tức thì khi ai đó báo sự cố.' },
      { sentence: 'Who else is affected by this problem?', translation: 'Còn ai khác bị ảnh hưởng bởi vấn đề này không?', usage: 'Đánh giá phạm vi sự cố nhanh.' },
      { sentence: 'We’re figuring out what caused the delay.', translation: 'Chúng tôi đang tìm hiểu nguyên nhân gây chậm trễ.', usage: 'Báo đang điều tra vấn đề.' },
      { sentence: 'Good news—the login issue is resolved.', translation: 'Tin vui đây—vấn đề đăng nhập đã được xử lý xong.', usage: 'Thông báo đã khắc phục.' },
    ],
    grammar: {
      topic: 'High-Frequency Workplace Phrasal Verbs (look into, figure out, step in)',
      explanation: 'Người Mỹ dùng cụm động từ rất nhiều trong giao tiếp công sở: "look into" = investigate (kiểm tra), "figure out" = solve/find (tìm ra), "step in" = help (hỗ trợ thay/vào cuộc).',
      examples: [
        'Let me look into that ticket.',
        'Did you figure out the bug?',
        'Thanks for stepping in today.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '85 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen once to 3 rapid workplace alerts and note the problem and immediate action for each.',
        'Listen again and catch every phrasal verb.',
      ],
    },
    dictation: {
      instructions: [
        'Write 5 rapid-response phrasal verb sentences.',
      ],
      target: '5 quick-reaction office lines',
      sentences: [
        'Thanks for the early heads-up.',
        'I will look into it immediately.',
        'Does this affect the whole team?',
        'We need to figure it out.',
        'The error is completely resolved now.',
      ],
    },
    shadowing: {
      instructions: [
        'Practice "look into it" and "figure it out" as smooth connected chunks.',
        'Shadow all 5 sentences quickly and clearly.',
      ],
      target: '5 fast-reflex workplace responses',
      connectedSpeechTip: '"Figure it out" links all 3 words into one smooth flow: /ˈfɪɡjər ɪɾ aʊt/.',
    },
    speaking: {
      questions: [
        'A user messages you: "The shared drive is down!" What is your immediate spoken reply?',
        'How do you tell your team you found and fixed a problem?',
      ],
      tasks: [
        'Drill quick 10-second spoken responses to 4 sudden alerts (Wi-Fi slow, wrong invoice, missing file, late vendor).',
      ],
    },
    parroto: {
      grammar: 'Essential Phrasal Verbs for Office Speed (look into, figure out).',
      dictation: 'Transcribe 5 fast-reaction office alerts.',
      shadowing: 'Shadow an 85-second rapid troubleshooting check-in.',
      speaking: 'Answer 4 sudden workplace alerts in 10–15 seconds each without pausing to translate.',
    },
    outcome: 'You have fast spoken reflexes using natural American phrasal verbs for everyday problems.',
  },
  {
    day: 59,
    phase: 2,
    title: 'Full Workplace Conversation Simulation',
    topic: 'Integrating stand-ups, delays, questions & summaries in one call',
    level: 'A2',
    duration: 60,
    lessonType: 'core',
    objectives: [
      'Sustain a 90-second multi-topic workplace conversation smoothly.',
      'Switch naturally between reporting progress, explaining a minor delay, and confirming next steps.',
      'Listen to a 90-second realistic meeting without subtitles.',
    ],
    vocabulary: [
      { word: 'status sync', pronunciation: '/ˈstætəs sɪŋk/', meaning: 'buổi đồng bộ tình hình', example: 'Thanks for joining this status sync.' },
      { word: 'bottleneck', pronunciation: '/ˈbɑːtlnek/', meaning: 'nút thắt cổ chai', example: 'Approval is our main bottleneck.' },
      { word: 'bandwidth', pronunciation: '/ˈbændwɪdθ/', meaning: 'quỹ thời gian / nguồn lực rảnh', example: 'Do you have bandwidth this week?' },
      { word: 'wrap up', pronunciation: '/ræp ʌp/', meaning: 'chốt kết thúc', example: 'Let’s wrap up with action items.' },
      { word: 'align on', pronunciation: '/əˈlaɪn ɑːn/', meaning: 'thống nhất về', example: 'We aligned on Friday’s deadline.' },
    ],
    expressions: [
      { sentence: 'Overall, we’re on track, except for one small bottleneck.', translation: 'Nhìn chung ta đang đúng tiến độ, trừ một nút thắt nhỏ.', usage: 'Báo cáo cân bằng giữa tích cực và vấn đề.' },
      { sentence: 'Do you have bandwidth to cover this while Nam is off?', translation: 'Bạn có đủ thời gian rảnh làm giúp việc này lúc Nam nghỉ không?', usage: 'Hỏi khéo khả năng nhận thêm việc.' },
      { sentence: 'Just to recap, we’ll review again on Thursday at ten.', translation: 'Chốt lại nhé, mình sẽ xem lại vào thứ Năm lúc 10 giờ.', usage: 'Kết thúc hội thoại chuyên nghiệp.' },
    ],
    grammar: {
      topic: 'Smooth Conversation Transitions (Overall / Actually / As discussed / To recap)',
      explanation: 'Dùng từ nối chuyển ý giúp bài nói 90 giây nghe mạch lạc như người bản xứ thay vì các câu rời rạc.',
      examples: [
        'Overall, this week went well.',
        'Actually, we need one more day for QA.',
        'To recap, Lan handles the client email.',
      ],
    },
    listening: {
      duration: '15 minutes (Combined Listening + Dictation)',
      audioLength: '90 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen to the complete 90-second Phase 2 simulation once without pausing.',
        'Write down 3 key takeaways before checking the transcript.',
      ],
    },
    dictation: {
      instructions: [
        'Transcribe 5 longer (7–10 word) realistic workplace lines.',
      ],
      target: '5 full-length Phase 2 conversation lines',
      sentences: [
        'Overall, our team is making steady progress.',
        'Approval has become a small bottleneck today.',
        'Do you have bandwidth for one review?',
        'If we test today, we launch Friday.',
        'To recap, I will keep you posted.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow the full 90-second simulation focusing on natural breathing pauses after transition words.',
      ],
      target: 'Full 90-second Phase 2 workplace call',
      connectedSpeechTip: 'Notice how transition words ("Overall,", "Actually,", "To recap,") have a slight pause and rising-steady tone.',
    },
    speaking: {
      questions: [
        'How is your team’s current project going overall?',
        'What is one bottleneck you are handling right now?',
        'What are your next steps for the rest of the week?',
      ],
      tasks: [
        'Complete a full 90-second simulated team sync answering all 3 questions plus a polite check-in and closing recap.',
      ],
    },
    parroto: {
      grammar: 'Discourse Markers & Conversation Transitions.',
      dictation: 'Transcribe 5 full-length workplace conversation sentences.',
      shadowing: 'Shadow a complete 90-second workplace sync.',
      speaking: 'Deliver a 90-second unscripted team update simulation.',
    },
    outcome: 'You can sustain a natural 90-second workplace conversation covering updates, delays, and next steps.',
  },
  {
    day: 60,
    phase: 2,
    title: 'Monthly Assessment: Phase 2 Complete',
    topic: 'Phase 2 Comprehensive Evaluation (Days 31–60)',
    level: 'Solid A2 Achieved',
    duration: 60,
    lessonType: 'monthly_assessment',
    objectives: [
      'Assess listening comprehension on 90-second natural-pace workplace dialogues.',
      'Verify dictation accuracy on 6–10 word sentences using Past, Present Continuous, and First Conditional.',
      'Confirm readiness for Phase 3: IT & Technical English (Days 61–90).',
    ],
    vocabulary: [
      { word: 'behind schedule', pronunciation: '/bɪˈhaɪnd ˈskedʒuːl/', meaning: 'chậm tiến độ', example: 'We are slightly behind schedule.' },
      { word: 'workaround', pronunciation: '/ˈwɜːrkəraʊnd/', meaning: 'giải pháp tạm thời', example: 'We provided a workaround.' },
      { word: 'look into', pronunciation: '/lʊk ˈɪntuː/', meaning: 'xem xét kiểm tra', example: 'I will look into the issue.' },
      { word: 'recommend', pronunciation: '/ˌrekəˈmend/', meaning: 'đề xuất', example: 'I recommend Option A.' },
      { word: 'action item', pronunciation: '/ˈækʃn ˈaɪtəm/', meaning: 'đầu việc cần làm', example: 'Let’s assign every action item.' },
    ],
    expressions: [
      { sentence: 'Yesterday we finished setup; today we’re testing with no blockers.', translation: 'Hôm qua đã cài xong; hôm nay đang test và không có vướng mắc.', usage: 'Stand-up chuẩn.' },
      { sentence: 'We’re delayed due to an unexpected issue, so Friday is more realistic.', translation: 'Chúng tôi bị trễ do sự cố ngoài dự kiến, nên thứ Sáu sẽ thực tế hơn.', usage: 'Báo trễ và thương lượng lịch.' },
      { sentence: 'Just to confirm, you’ll handle the invoice by end of day?', translation: 'Xác nhận lại là bạn sẽ xử lý hóa đơn trước cuối ngày nhé?', usage: 'Xác nhận liên phòng ban.' },
    ],
    grammar: {
      topic: 'Phase 2 Complete Grammar Review',
      explanation: 'Kiểm tra toàn bộ ngữ pháp Giai đoạn 2: chuyển thì trong Stand-up, câu hỏi gián tiếp, due to vs because, so sánh hơn, "I thought + Quá khứ", và câu điều kiện loại 1 (If..., will...).',
      examples: [
        'Could you tell me when the report is due?',
        'If we add more tests, we will need two extra days.',
        'I thought the call was on Wednesday.',
      ],
    },
    listening: {
      duration: '15 minutes (Phase 2 Listening Exam)',
      audioLength: '90 seconds',
      speed: 'Natural American English',
      instructions: [
        'Listen twice without subtitles to a 90-second cross-team meeting.',
        'Record: (1) Current status %, (2) Reason for delay, (3) Manager’s recommendation, (4) Final action items.',
      ],
    },
    dictation: {
      instructions: [
        'Complete the Monthly Dictation Test: 6 natural-pace workplace sentences (6–10 words).',
        'Target ≥ 90% accuracy.',
      ],
      target: 'Monthly Assessment: 6 Phase 2 sentences',
      sentences: [
        'Yesterday I wrapped up the client testing.',
        'We are delayed due to unexpected bugs.',
        'Could you tell me which version failed?',
        'If we add this, we need Friday.',
        'I recommend going with the safer option.',
        'Before we wrap up, let’s recap tasks.',
      ],
    },
    shadowing: {
      instructions: [
        'Shadow a 90-second workplace dialogue without reading the transcript.',
      ],
      target: 'Full 90-second natural-pace workplace dialogue',
      connectedSpeechTip: 'Notice how natural connected speech ("did you", "have to", "look into it", "due to") feels much easier to catch now!',
    },
    speaking: {
      questions: [
        'Give a 3-part stand-up update for your real team.',
        'Explain a 2-day delay politely to a director and propose a solution.',
        'Respond to feedback and summarize 2 closing action items.',
      ],
      tasks: [
        'Monthly Speaking Exam (2 minutes): Deliver an unscripted 90–120 second spoken workplace simulation covering status, delay negotiation, and meeting wrap-up.',
      ],
    },
    parroto: {
      grammar: 'Phase 2 Comprehensive Grammar Review (A2 Workplace).',
      dictation: 'Complete 1 full A2 workplace conversation dictation test.',
      shadowing: 'Shadow 1 full 90-second business call.',
      speaking: 'Complete a 2-minute workplace communication evaluation.',
    },
    assessment: {
      type: 'monthly',
      listeningTest: 'Understand 85%+ of 60–90 second natural-pace workplace dialogues without subtitles.',
      dictationTest: 'Achieve ≥ 90% accuracy on 6–10 word sentences using Past, Continuous, and Conditionals.',
      shadowingCheck: 'Maintain polite, natural American intonation in disagreements, feedback, and wrap-ups.',
      speakingTest: 'Speak for 90–120 seconds smoothly handling stand-ups, delays, and cross-team coordination.',
      vocabularyGrammarReview: 'Use phrasal verbs, indirect questions, comparatives, and First Conditional confidently.',
      selfEvaluation: [
        'I can join daily stand-ups and online calls without freezing.',
        'I know how to explain delays, check progress, and clarify mix-ups politely.',
        'I am ready to add core IT & technical English vocabulary in Phase 3.',
      ],
      nextPhaseRecommendation:
        'Advance to Phase 3 (Days 61–90: IT & Technical English). Prepare for 90–120 second dialogues at normal conversational speed covering infrastructure, servers, bugs, APIs, UAT, and production incidents.',
    },
    outcome: 'Congratulations on completing Phase 2! You have reached solid A2 workplace communication proficiency.',
  },
];
