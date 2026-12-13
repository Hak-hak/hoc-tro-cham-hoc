import { DiagramId, Question, RemedialQuestion } from '../types';

interface PartB2McqSeed {
  num: number;
  part: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  memoryTip: string;
  svgDiagram?: DiagramId;
  drills: [
    { prompt: string; options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3; explanation: string },
    { prompt: string; options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3; explanation: string },
    { prompt: string; options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3; explanation: string },
  ];
}

function buildMcq(seed: PartB2McqSeed): Question {
  const remedial: [RemedialQuestion, RemedialQuestion, RemedialQuestion] = [
    { id: `en-b${seed.num}-r1`, ...seed.drills[0] },
    { id: `en-b${seed.num}-r2`, ...seed.drills[1] },
    { id: `en-b${seed.num}-r3`, ...seed.drills[2] },
  ];
  return {
    id: `en-b${seed.num}`,
    outlineNumber: `Câu ${seed.num}`,
    partLabel: seed.part,
    type: 'mcq',
    prompt: seed.prompt,
    options: seed.options,
    correctIndex: seed.correctIndex,
    explanation: seed.explanation,
    studyTip: seed.memoryTip,
    svgDiagram: seed.svgDiagram,
    remedial,
  };
}

const PART_B2_MCQ_SEEDS: PartB2McqSeed[] = [
  // ==================== EXCHANGES (65 - 69) ====================
  {
    num: 65,
    part: 'Part B · Everyday English Exchanges (Câu 65–69)',
    prompt: '– “Would you like to have dinner with me?”\n– “____________”',
    options: ['Yes, I’d love to.', 'Yes, so do I.', 'I’m very happy.', 'Yes, it is.'],
    correctIndex: 0,
    explanation:
      'Đáp lại lời mời lịch sự “Would you like to…?” khi đồng ý dùng “Yes, I’d love to.” (Vâng, tôi rất thích!).',
    memoryTip: 'Would you like to…? → Đồng ý: Yes, I’d love to! / Từ chối: I’d love to, but…',
    drills: [
      {
        prompt: '– “Would you like to go to the zoo with us?” – “______”',
        options: ['Yes, I’d love to.', 'Yes, I do.', 'Yes, it is.', 'No, I am not.'],
        correctIndex: 0,
        explanation: 'Lời mời “Would you like to…?” → Yes, I’d love to.',
      },
      {
        prompt: '“I’d love to” là viết tắt của cụm từ nào?',
        options: ['I would love to', 'I had love to', 'I did love to', 'I should love to'],
        correctIndex: 0,
        explanation: 'I’d = I would.',
      },
      {
        prompt: 'Nếu muốn từ chối lịch sự lời mời đi xem phim, bạn nói thế nào?',
        options: ['I’d love to, but I’m busy.', 'No, I don’t.', 'Yes, it is.', 'You’re welcome.'],
        correctIndex: 0,
        explanation: 'Từ chối lịch sự: I’d love to, but… (Mình thích lắm, nhưng…).',
      },
    ],
  },
  {
    num: 66,
    part: 'Part B · Everyday English Exchanges (Câu 65–69)',
    prompt: '– “Would you like something to eat?”\n– “__________ I’m not hungry now.”',
    options: ['Yes, I would.', 'No, thanks.', 'No, no problem.', 'Yes, it is.'],
    correctIndex: 1,
    explanation:
      'Vế sau là “I’m not hungry now.” (Bây giờ tôi không đói) → từ chối lời mời đồ ăn một cách lịch sự bằng “No, thanks.” (Không, cảm ơn).',
    memoryTip: 'Từ chối lời mời đồ ăn/uống lịch sự: No, thanks!',
    drills: [
      {
        prompt: '– “Would you like a cup of tea?” – “______. I just had one.”',
        options: ['No, thanks.', 'Yes, please.', 'You’re welcome.', 'Good idea.'],
        correctIndex: 0,
        explanation: 'Vừa uống rồi nên từ chối → No, thanks.',
      },
      {
        prompt: 'Nếu ĐỒNG Ý nhận lời mời “Would you like some water?”, ta đáp ngắn gọn thế nào?',
        options: ['Yes, please.', 'No, thanks.', 'Fine, thanks.', 'Not at all.'],
        correctIndex: 0,
        explanation: 'Đồng ý nhận đồ ăn/uống: Yes, please.',
      },
      {
        prompt: 'Khi ai đó nói “Thank you very much!”, bạn đáp lại thế nào?',
        options: ['You’re welcome.', 'No, thanks.', 'Good idea.', 'Yes, I’d love to.'],
        correctIndex: 0,
        explanation: 'You’re welcome = Không có gì đâu.',
      },
    ],
  },
  {
    num: 67,
    part: 'Part B · Everyday English Exchanges (Câu 65–69)',
    prompt: 'Mary: “Let’s buy some fish and vegetables for dinner!”\nTom: “_____”',
    options: ['Yes, you’re right.', 'Fine, thanks.', 'No, it suits her.', 'Good idea.'],
    correctIndex: 3,
    explanation:
      'Unit 2 – Everyday English: Đáp lại lời đề nghị “Let’s…” dùng “Good idea.” / “That’s a great idea.” / “Sure!”.',
    memoryTip: 'Let’s… / How about…? → Good idea! / That’s a great idea!',
    drills: [
      {
        prompt: '– “How about playing badminton?” – “______”',
        options: ['Good idea!', 'Fine, thanks.', 'Yes, it is.', 'You’re welcome.'],
        correctIndex: 0,
        explanation: 'Tán thành lời rủ → Good idea!',
      },
      {
        prompt: 'Câu “Fine, thanks.” dùng để đáp lại câu hỏi nào?',
        options: ['How are you?', 'Let’s go out!', 'What’s your name?', 'Where do you live?'],
        correctIndex: 0,
        explanation: 'How are you? → Fine, thanks.',
      },
      {
        prompt: '– “Let’s put a picture on this wall.” – “______”',
        options: ['Great! It will look nicer.', 'No, it isn’t.', 'Yes, I do.', 'See you later.'],
        correctIndex: 0,
        explanation: 'Đồng ý với lời gợi ý trang trí phòng.',
      },
    ],
  },
  {
    num: 68,
    part: 'Part B · Everyday English Exchanges (Câu 65–69)',
    prompt: '“Excuse me. Where is the nearest gym, please?”\n“__________”',
    options: [
      'Yes, there’s one next to the supermarket.',
      'Cross the road. Then go straight. It’s right on your left.',
      'Oh, I am sorry. I can’t go to the gym.',
      'So when you go there, what will you do?',
    ],
    correctIndex: 1,
    explanation:
      'Unit 4 – Asking for and giving directions: Câu hỏi “Where is the nearest gym, please?” (Hỏi đường) không phải câu hỏi Yes/No → phải chỉ đường cụ thể: “Cross the road. Then go straight. It’s right on your left.”',
    memoryTip: 'Hỏi “Where is…?” KHÔNG trả lời “Yes/No” → chỉ đường thẳng: Go straight, turn left/right!',
    drills: [
      {
        prompt: '– “Could you tell me the way to the post office?” – “______”',
        options: [
          'Go straight and take the second left.',
          'Yes, I live near here.',
          'No, I don’t like letters.',
          'It’s 5 o’clock.',
        ],
        correctIndex: 0,
        explanation: 'Chỉ đường trực tiếp: Go straight and take the second left.',
      },
      {
        prompt: 'Câu hỏi nào dùng để trả lời bằng “Yes, there is one near here”?',
        options: [
          'Is there a gym near here?',
          'Where is the nearest gym?',
          'How can I get to the gym?',
          'What is the gym like?',
        ],
        correctIndex: 0,
        explanation: 'Câu hỏi Yes/No “Is there…?” mới trả lời “Yes, there is…”.',
      },
      {
        prompt: 'Cụm từ “Cross the road” có nghĩa là gì?',
        options: ['Băng qua đường', 'Đi thẳng', 'Rẽ phải', 'Quay lại'],
        correctIndex: 0,
        explanation: 'cross the road = sang đường / băng qua đường.',
      },
    ],
  },
  {
    num: 69,
    part: 'Part B · Everyday English Exchanges (Câu 65–69)',
    prompt: '“Let’s go to Chua Cau!”\n“__________”',
    options: [
      'Go straight and turn right.',
      'That’s a great idea.',
      'I think we’re lost.',
      'There’s a girl. Let’s ask her.',
    ],
    correctIndex: 1,
    explanation:
      'Đáp lại lời rủ “Let’s go to Chua Cau!” (Unit 4 – Getting Started: A visit to Hoi An) dùng “That’s a great idea.” (Ý kiến hay đấy!).',
    memoryTip: 'Let’s go to… → That’s a great idea / OK, sure!',
    drills: [
      {
        prompt: '– “Shall we visit Hoi An Ancient Town first?” – “______”',
        options: ['OK, sure!', 'Turn left here.', 'Yes, I am.', 'No, it isn’t.'],
        correctIndex: 0,
        explanation: 'OK, sure! dùng để đồng ý lời rủ.',
      },
      {
        prompt: 'Chua Cau (Chùa Cầu) là địa danh nổi tiếng ở đâu (Unit 4)?',
        options: ['Hội An', 'Hà Nội', 'Hạ Long', 'Phú Quốc'],
        correctIndex: 0,
        explanation: 'Chùa Cầu nằm ở Phố cổ Hội An.',
      },
      {
        prompt: 'Khi bị lạc đường (We’re lost), chúng ta nên làm gì?',
        options: ['Ask someone for directions.', 'Go to sleep.', 'Close our eyes.', 'Run away.'],
        correctIndex: 0,
        explanation: 'ask for directions = hỏi đường.',
      },
    ],
  },

  // ==================== ERROR CORRECTION (70 - 79) ====================
  {
    num: 70,
    part: 'Part B · Error Correction (Câu 70–79)',
    prompt: 'Indicate the underlined part that needs correction:\nI [can](A) see [there](B) is a [vase](C) behind [of](D) the light.',
    options: ['A. can', 'B. there', 'C. vase', 'D. of'],
    correctIndex: 3,
    explanation:
      'Unit 2 – Prepositions of place: Giới từ “behind” (đằng sau) đứng trực tiếp trước danh từ, KHÔNG có “of” → bỏ “of” (“behind the light”). (Chỉ “in front of” mới có “of”).',
    memoryTip: 'IN FRONT OF (có of) ≠ BEHIND (KHÔNG có of)!',
    drills: [
      {
        prompt: 'Chọn câu ĐÚNG ngữ pháp:',
        options: [
          'The cat is behind the sofa.',
          'The cat is behind of the sofa.',
          'The cat is in front the sofa.',
          'The cat is next the sofa.',
        ],
        correctIndex: 0,
        explanation: 'behind + N (không có of); in front of + N; next to + N.',
      },
      {
        prompt: 'Tìm lỗi sai: “There is a garden in front my house.”',
        options: ['Thiếu “of” sau “in front”', 'Sai “There is”', 'Sai “a garden”', 'Sai “my house”'],
        correctIndex: 0,
        explanation: 'Phải là “in front of my house”.',
      },
      {
        prompt: 'My school is next ______ the bookstore.',
        options: ['to', 'of', 'in', 'at'],
        correctIndex: 0,
        explanation: 'next to = bên cạnh.',
      },
    ],
  },
  {
    num: 71,
    part: 'Part B · Error Correction (Câu 70–79)',
    prompt: 'Indicate the underlined part that needs correction:\n[The air](A) in the [country](B) is [more clean](C) than [the city](D) air.',
    options: ['A. The air', 'B. country', 'C. more clean', 'D. the city'],
    correctIndex: 2,
    explanation:
      'Unit 4 – Comparative adjectives: “clean” là tính từ ngắn (1 âm tiết) → so sánh hơn phải là “cleaner” (không dùng “more clean”).',
    memoryTip: 'Tính từ 1 âm tiết (clean, cheap, tall, big) → thêm -er (cleaner), KHÔNG dùng “more”!',
    drills: [
      {
        prompt: 'Sửa lỗi “more clean” thành dạng đúng:',
        options: ['cleaner', 'more cleaner', 'cleanest', 'most clean'],
        correctIndex: 0,
        explanation: 'clean → cleaner.',
      },
      {
        prompt: 'Chọn câu so sánh hơn ĐÚNG:',
        options: [
          'This river is wider than that one.',
          'This river is more wide than that one.',
          'This river is more wider than that one.',
          'This river is wide than that one.',
        ],
        correctIndex: 0,
        explanation: 'wide (1 âm tiết) → wider than.',
      },
      {
        prompt: 'Tính từ nào sau đây dùng “more + adj” khi so sánh hơn?',
        options: ['modern', 'small', 'fast', 'clean'],
        correctIndex: 0,
        explanation: 'modern (2 âm tiết) → more modern than.',
      },
    ],
  },
  {
    num: 72,
    part: 'Part B · Error Correction (Câu 70–79)',
    prompt: 'Indicate the underlined part that needs correction:\nCan you [telling](A) me [the way](B) [to](C) the railway [station](D)?',
    options: ['A. telling', 'B. the way', 'C. to', 'D. station'],
    correctIndex: 0,
    explanation:
      'Sau động từ khuyết thiếu “Can / Could + S” phải là động từ nguyên thể không “to” → sửa “telling” thành “tell” (“Can you tell me…”).',
    memoryTip: 'Can / Could / Must / Should / Will + V nguyên thể!',
    drills: [
      {
        prompt: 'Could you ______ me the way to the museum?',
        options: ['tell', 'telling', 'to tell', 'tells'],
        correctIndex: 0,
        explanation: 'Could + S + V nguyên thể → tell.',
      },
      {
        prompt: 'Can your brother ______ the guitar?',
        options: ['play', 'playing', 'plays', 'to play'],
        correctIndex: 0,
        explanation: 'Can + S + V nguyên thể → play.',
      },
      {
        prompt: 'Sửa lỗi câu: “She can swims very fast.”',
        options: ['swims → swim', 'can → is', 'very → much', 'fast → fastly'],
        correctIndex: 0,
        explanation: 'Sau “can” không thêm -s → swim.',
      },
    ],
  },
  {
    num: 73,
    part: 'Part B · Error Correction (Câu 70–79)',
    prompt: 'Indicate the underlined part that needs correction:\n[Take](A) the [one](B) left and [the market](C) is on [your right](D).',
    options: ['A. Take', 'B. one', 'C. the market', 'D. your right'],
    correctIndex: 1,
    explanation:
      'Unit 4 – Giving directions: Khi chỉ ngã rẽ thứ nhất/thứ hai, phải dùng SỐ THỨ TỰ (“first, second, third”) chứ không dùng số đếm (“one”) → sửa “one” thành “first” (“Take the first left”).',
    memoryTip: 'Take the FIRST / SECOND turning on the left (dùng số thứ tự)!',
    drills: [
      {
        prompt: 'Take the ______ right and you will see the cinema.',
        options: ['second', 'two', 'twice', 'pair'],
        correctIndex: 0,
        explanation: 'Số thứ tự: first (1st), second (2nd), third (3rd).',
      },
      {
        prompt: 'Go straight, then ______ left at the traffic lights.',
        options: ['turn', 'take', 'get', 'cross'],
        correctIndex: 0,
        explanation: 'turn left / turn right = rẽ trái / rẽ phải.',
      },
      {
        prompt: 'Số thứ tự của “three” (3) là gì?',
        options: ['third', 'threeth', 'thirth', 'second'],
        correctIndex: 0,
        explanation: '1st first – 2nd second – 3rd third.',
      },
    ],
  },
  {
    num: 74,
    part: 'Part B · Error Correction (Câu 70–79)',
    prompt: 'Indicate the underlined part that needs correction:\nHo Chi Minh [City](A) is [crowdeder](B) [than](C) Da Nang [City](D).',
    options: ['A. City', 'B. crowdeder', 'C. than', 'D. City'],
    correctIndex: 1,
    explanation:
      'Unit 4: “crowded” là tính từ 2 âm tiết không tận cùng bằng -y/-ow/-er/-et/-le nên chia như tính từ dài → sửa “crowdeder” thành “more crowded”.',
    memoryTip: 'More crowded, more peaceful, more modern, more famous (KHÔNG thêm -er)!',
    drills: [
      {
        prompt: 'My street is ______ than your street.',
        options: ['more crowded', 'crowdeder', 'most crowded', 'crowded'],
        correctIndex: 0,
        explanation: 'crowded → more crowded than.',
      },
      {
        prompt: 'Chọn dạng so sánh hơn ĐÚNG của “peaceful”:',
        options: ['more peaceful', 'peacefuler', 'peacefuller', 'most peaceful'],
        correctIndex: 0,
        explanation: 'peaceful → more peaceful.',
      },
      {
        prompt: 'Chọn dạng so sánh hơn ĐÚNG của “noisy”:',
        options: ['noisier', 'more noisy', 'noisyier', 'noisiest'],
        correctIndex: 0,
        explanation: 'Tính từ 2 âm tiết tận cùng -y đổi y → ier: noisy → noisier.',
      },
    ],
  },
  {
    num: 75,
    part: 'Part B · Error Correction (Câu 70–79)',
    prompt: 'Indicate the underlined part that needs correction:\nHow [much](A) tables [are](B) there [in](C) the [classroom](D)?',
    options: ['A. much', 'B. are', 'C. in', 'D. classroom'],
    correctIndex: 0,
    explanation:
      'Unit 5: “tables” là danh từ đếm được số nhiều → phải dùng “How many” (sửa “much” thành “many”). “How much” chỉ dùng với danh từ không đếm được.',
    memoryTip: 'How MANY + N đếm được số nhiều ↔ How MUCH + N không đếm được!',
    drills: [
      {
        prompt: 'How ______ chairs are there in the kitchen?',
        options: ['many', 'much', 'any', 'some'],
        correctIndex: 0,
        explanation: '“chairs” đếm được số nhiều → many.',
      },
      {
        prompt: 'How ______ water do you drink every day?',
        options: ['much', 'many', 'few', 'a few'],
        correctIndex: 0,
        explanation: '“water” không đếm được → much.',
      },
      {
        prompt: 'Tìm lỗi sai: “How many sugar do we need?”',
        options: ['many → much', 'do → does', 'need → needs', 'we → us'],
        correctIndex: 0,
        explanation: '“sugar” không đếm được nên phải dùng “How much”.',
      },
    ],
  },
  {
    num: 76,
    part: 'Part B · Error Correction (Câu 70–79)',
    prompt: 'Indicate the underlined part that needs correction:\nIs [there](A) a [bus stop](B) [to](C) the [right](D) your school?',
    options: ['A. there', 'B. bus stop', 'C. to', 'D. right'],
    correctIndex: 3,
    explanation:
      'Cấu trúc giới từ chỉ vị trí đầy đủ: “to the right OF + N” (ở bên phải của…). Câu thiếu “of” sau “right” → sửa “right” thành “right of”.',
    memoryTip: 'To the left OF + N / To the right OF + N (nhớ có OF khi có danh từ phía sau)!',
    drills: [
      {
        prompt: 'There is a tall tree to the left ______ my house.',
        options: ['of', 'to', 'in', 'at'],
        correctIndex: 0,
        explanation: 'to the left of + N.',
      },
      {
        prompt: 'The bakery is ______ the right of the bookstore.',
        options: ['to', 'in', 'at', 'under'],
        correctIndex: 0,
        explanation: 'to the right of (hoặc on the right of).',
      },
      {
        prompt: 'Chọn câu đúng: “The park is ______ the post office.”',
        options: ['in front of', 'in front', 'next', 'to the right'],
        correctIndex: 0,
        explanation: 'in front of + N đầy đủ giới từ.',
      },
    ],
  },
  {
    num: 77,
    part: 'Part B · Error Correction (Câu 70–79)',
    prompt: 'Indicate the underlined part that needs correction:\nYou must [taking](A) off [your](B) shoes [before](C) entering [this](D) room.',
    options: ['A. taking', 'B. your', 'C. before', 'D. this'],
    correctIndex: 0,
    explanation:
      'Unit 5 – Modal verb “must”: Sau “must” luôn dùng động từ nguyên thể không “to” → sửa “taking” thành “take” (“You must take off…”).',
    memoryTip: 'Must / Mustn’t + V nguyên thể (KHÔNG thêm -ing hay -s)!',
    drills: [
      {
        prompt: 'You must ______ quiet in the hospital.',
        options: ['keep', 'keeping', 'to keep', 'keeps'],
        correctIndex: 0,
        explanation: 'must + V nguyên thể → keep.',
      },
      {
        prompt: 'Students mustn’t ______ litter in the schoolyard.',
        options: ['drop', 'dropping', 'to drop', 'drops'],
        correctIndex: 0,
        explanation: 'mustn’t + V nguyên thể → drop.',
      },
      {
        prompt: 'Sửa lỗi: “We must to arrive before 7 a.m.”',
        options: ['to arrive → arrive', 'must → musts', 'before → after', 'We → Us'],
        correctIndex: 0,
        explanation: 'Sau “must” không dùng “to”.',
      },
    ],
  },
  {
    num: 78,
    part: 'Part B · Error Correction (Câu 70–79)',
    prompt: 'Indicate the underlined part that needs correction:\nShall [we](A) [going](B) [camping](C) next [Sunday](D)?',
    options: ['A. we', 'B. going', 'C. camping', 'D. Sunday'],
    correctIndex: 1,
    explanation:
      'Cấu trúc đề nghị: “Shall we + V (nguyên thể)?” → sửa “going” thành “go” (“Shall we go camping next Sunday?”).',
    memoryTip: 'Shall we + V nguyên thể? = Let’s + V nguyên thể!',
    drills: [
      {
        prompt: 'Shall we ______ to the beach tomorrow?',
        options: ['go', 'going', 'to go', 'goes'],
        correctIndex: 0,
        explanation: 'Shall we + go.',
      },
      {
        prompt: 'How about ______ camping this weekend?',
        options: ['going', 'go', 'to go', 'goes'],
        correctIndex: 0,
        explanation: 'How about + V-ing → going.',
      },
      {
        prompt: 'Cấu trúc nào sau đây ĐÚNG ngữ pháp?',
        options: [
          'Shall we play football?',
          'Shall we playing football?',
          'Shall we to play football?',
          'Shall we plays football?',
        ],
        correctIndex: 0,
        explanation: 'Shall we + V nguyên thể.',
      },
    ],
  },
  {
    num: 79,
    part: 'Part B · Error Correction (Câu 70–79)',
    prompt: 'Indicate the underlined part that needs correction:\n[The](A) seafood here [is](B) more [delicious](C) [as](D) the seafood in my hometown.',
    options: ['A. The', 'B. is', 'C. delicious', 'D. as'],
    correctIndex: 3,
    explanation:
      'Unit 4 – Comparative adjectives: So sánh hơn luôn dùng liên từ “than” (không dùng “as”) → sửa “as” thành “than” (“more delicious than”).',
    memoryTip: 'So sánh hơn: -er / more + adj + THAN (KHÔNG dùng “as”)!',
    drills: [
      {
        prompt: 'Life in the city is more convenient ______ in the countryside.',
        options: ['than', 'as', 'that', 'like'],
        correctIndex: 0,
        explanation: 'more + adj + than.',
      },
      {
        prompt: 'This mountain is higher ______ that hill.',
        options: ['than', 'as', 'to', 'of'],
        correctIndex: 0,
        explanation: 'higher than.',
      },
      {
        prompt: 'Sửa lỗi: “My bag is heavier as yours.”',
        options: ['as → than', 'heavier → more heavy', 'is → are', 'yours → your'],
        correctIndex: 0,
        explanation: 'So sánh hơn dùng “than”.',
      },
    ],
  },

  // ==================== SENTENCE ORDERING & ENDING (80 - 81) ====================
  {
    num: 80,
    part: 'Part B · Reading & Ordering (Câu 80–81)',
    prompt:
      'Put the sentences (a–c) in the correct order to fill in the blank:\n“My family loves spending time together at the weekend. We often visit our grandparents or go for a walk in the park near our house. Last Sunday, we decided to have a picnic by the river. ______”\n\na. We played some fun games, took photos, and enjoyed the fresh air during the picnic.\nb. My mother prepared sandwiches, fruit, and some drinks before we left home.\nc. We all had a great time because the weather was perfect that day.',
    options: ['b – a – c', 'c – b – a', 'a – c – b', 'a – b – c'],
    correctIndex: 0,
    explanation:
      'Sắp xếp theo trình tự thời gian tự nhiên của chuyến dã ngoại: (b) Chuẩn bị đồ ăn trước khi rời nhà (“before we left home”) → (a) Các hoạt động trong buổi dã ngoại (“during the picnic”) → (c) Tổng kết cảm nhận vui vẻ (“We all had a great time…”).',
    memoryTip: 'Mẹo sắp xếp đoạn văn: Trước khi đi (before) → Trong lúc đi (during) → Cảm nhận kết thúc!',
    drills: [
      {
        prompt: 'Cụm từ nào trong câu (b) cho thấy nó phải đứng đầu tiên?',
        options: ['before we left home', 'during the picnic', 'that day', 'near our house'],
        correctIndex: 0,
        explanation: '“before we left home” (trước khi rời nhà) diễn ra đầu tiên.',
      },
      {
        prompt: 'Cụm từ nào trong câu (a) cho thấy nó diễn ra ở giữa chuyến đi?',
        options: ['during the picnic', 'before we left home', 'next Sunday', 'last year'],
        correctIndex: 0,
        explanation: '“during the picnic” = trong suốt chuyến dã ngoại.',
      },
      {
        prompt: 'Câu (c) “We all had a great time…” thường giữ vai trò gì trong đoạn kể chuyện?',
        options: ['Tổng kết cảm nhận vui vẻ về chuyến đi', 'Mở đầu giới thiệu địa điểm', 'Chuẩn bị hành lí', 'Đặt câu hỏi'],
        correctIndex: 0,
        explanation: 'Câu cảm nhận chung thường nằm ở cuối chuỗi sự việc.',
      },
    ],
  },
  {
    num: 81,
    part: 'Part B · Reading & Ordering (Câu 80–81)',
    prompt:
      'Choose the sentence that can END THE TEXT (the family river picnic story in Question 80) most appropriately:',
    options: [
      'I hope we can have another picnic soon!',
      'My school has many interesting clubs.',
      'I don’t enjoy going outdoors at the weekend.',
      'The river is very long and beautiful.',
    ],
    correctIndex: 0,
    explanation:
      'Cả đoạn văn kể về buổi dã ngoại cuối tuần tuyệt vời của gia đình → câu kết tự nhiên, khớp mạch cảm xúc nhất là “I hope we can have another picnic soon!” (Tôi hi vọng chúng tôi sớm có thêm một chuyến dã ngoại nữa!). (Lưu ý: Đề cương in nhầm “in question 81” thay vì “in question 80”).',
    memoryTip: 'Câu kết đoạn luôn nối tiếp cảm xúc tích cực và chủ đề chính của cả đoạn!',
    drills: [
      {
        prompt: 'Vì sao đáp án C (“I don’t enjoy going outdoors…”) bị loại?',
        options: [
          'Trái ngược với câu đầu đoạn (“My family loves spending time together… go for a walk in the park”).',
          'Sai chính tả tiếng Anh.',
          'Quá dài.',
          'Dùng thì tương lai.',
        ],
        correctIndex: 0,
        explanation: 'Câu kết không được mâu thuẫn với ý chính của đoạn.',
      },
      {
        prompt: 'Vì sao đáp án B (“My school has many interesting clubs.”) bị loại?',
        options: ['Lạc đề (đoạn văn nói về gia đình đi dã ngoại, không nói về trường học).', 'Sai ngữ pháp.', 'Thiếu chủ ngữ.', 'Quá ngắn.'],
        correctIndex: 0,
        explanation: 'Câu kết phải cùng chủ đề với đoạn văn.',
      },
      {
        prompt: 'Cụm từ “another picnic” có nghĩa là gì?',
        options: ['một chuyến dã ngoại khác nữa', 'chuyến dã ngoại đầu tiên', 'không đi dã ngoại nữa', 'dã ngoại ở trường'],
        correctIndex: 0,
        explanation: 'another = một cái/chuyến khác nữa.',
      },
    ],
  },

  // ==================== CLOZE PASSAGE (82 - 87; PDF passage blanks printed as 83-88) ====================
  {
    num: 82,
    part: 'Part B · Cloze Reading (Câu 82–87)',
    prompt:
      'Choose the correct answer for the 1st blank (printed as (83) in the PDF passage):\n“I live with my grandparents in a small house by the river. Our house (1) ________ old, but it is clean and bright.”',
    options: ['am', 'is', 'are', 'be'],
    correctIndex: 1,
    explanation:
      'Chủ ngữ “Our house” là danh từ số ít ở thì hiện tại đơn → động từ “to be” là “is”. (Lưu ý nhỏ: Trong file PDF gốc, số thứ tự các ô trống trong đoạn bị đánh lệch 1 số từ (83)–(88) thay vì (82)–(87); app đã đối chiếu khớp từng vị trí!).',
    memoryTip: 'Our house (số ít) + IS + tính từ (old, clean, bright)!',
    drills: [
      {
        prompt: 'My bedroom ______ small, but it has a big window.',
        options: ['is', 'are', 'am', 'be'],
        correctIndex: 0,
        explanation: '“My bedroom” số ít → is.',
      },
      {
        prompt: 'The rooms in this flat ______ very bright.',
        options: ['are', 'is', 'am', 'be'],
        correctIndex: 0,
        explanation: '“The rooms” số nhiều → are.',
      },
      {
        prompt: 'I ______ happy to live with my grandparents.',
        options: ['am', 'is', 'are', 'be'],
        correctIndex: 0,
        explanation: 'Chủ ngữ “I” đi với “am”.',
      },
    ],
  },
  {
    num: 83,
    part: 'Part B · Cloze Reading (Câu 82–87)',
    prompt:
      'Choose the correct answer for the 2nd blank (printed as (84) in the PDF passage):\n“In the evening, I (2) ________ watch TV in the living room if I have free time.”',
    options: ['sometimes', 'always', 'rarely', 'never'],
    correctIndex: 0,
    explanation:
      'Vế điều kiện “if I have free time” (nếu tôi có thời gian rảnh) cho biết hành động không xảy ra mọi lúc (loại always) và cũng có thực hiện (loại rarely/never) → chọn “sometimes” (thỉnh thoảng).',
    memoryTip: 'If I have free time (nếu rảnh) → sometimes (thỉnh thoảng)!',
    drills: [
      {
        prompt: 'Thứ tự giảm dần của trạng từ tần suất nào ĐÚNG?',
        options: [
          'always → usually → often → sometimes → rarely → never',
          'never → sometimes → always',
          'sometimes → always → never',
          'rarely → always → often',
        ],
        correctIndex: 0,
        explanation: 'always (100%) > usually > often > sometimes (50%) > rarely > never (0%).',
      },
      {
        prompt: 'I ______ brush my teeth twice a day. (100% mỗi ngày)',
        options: ['always', 'never', 'rarely', 'sometimes'],
        correctIndex: 0,
        explanation: 'Làm đều đặn mọi ngày → always.',
      },
      {
        prompt: 'He hates coffee, so he ______ drinks it.',
        options: ['never', 'always', 'usually', 'often'],
        correctIndex: 0,
        explanation: 'Ghét cà phê → never (không bao giờ).',
      },
    ],
  },
  {
    num: 84,
    part: 'Part B · Cloze Reading (Câu 82–87)',
    prompt:
      'Choose the correct answer for the 3rd blank (printed as (85) in the PDF passage):\n“My cat likes to hide (3) ________ the sofa when it is scared of loud noises.”',
    options: ['under', 'on', 'between', 'in front of'],
    correctIndex: 0,
    explanation:
      'Unit 2 – Prepositions of place: Mèo sợ tiếng ồn thường trốn (“hide”) ở DƯỚI ghế sô-pha → “under the sofa”. (“between” cần 2 vật, “on” là ngồi trên không phải trốn).',
    memoryTip: 'Hide UNDER the sofa/bed = trốn dưới gầm ghế/giường!',
    drills: [
      {
        prompt: 'The dog is sleeping ______ the table.',
        options: ['under', 'between', 'in front', 'next'],
        correctIndex: 0,
        explanation: 'under the table = dưới gầm bàn.',
      },
      {
        prompt: 'Where is the clock? – It’s ______ the wall.',
        options: ['on', 'under', 'between', 'in'],
        correctIndex: 0,
        explanation: 'on the wall = treo trên tường.',
      },
      {
        prompt: 'The lamp is ______ the sofa and the bookshelf.',
        options: ['between', 'under', 'on', 'in'],
        correctIndex: 0,
        explanation: 'between A and B = ở giữa hai vật.',
      },
    ],
  },
  {
    num: 85,
    part: 'Part B · Cloze Reading (Câu 82–87)',
    prompt:
      'Choose the correct answer for the 4th blank (printed as (86) in the PDF passage):\n“My grandmother spends most of her time in the (4) ________ because she enjoys cooking for the family.”',
    options: ['garden', 'living room', 'kitchen', 'balcony'],
    correctIndex: 2,
    explanation:
      'Unit 2 – Rooms in the house: Cụm “enjoys cooking for the family” (thích nấu ăn cho gia đình) → căn phòng phù hợp là “kitchen” (nhà bếp).',
    memoryTip: 'Cooking → kitchen · Watching TV → living room · Sleeping → bedroom!',
    drills: [
      {
        prompt: 'We usually have a shower in the ______.',
        options: ['bathroom', 'kitchen', 'garden', 'hall'],
        correctIndex: 0,
        explanation: 'bathroom = phòng tắm.',
      },
      {
        prompt: 'My father grows flowers and vegetables in the ______.',
        options: ['garden', 'bathroom', 'attic', 'hall'],
        correctIndex: 0,
        explanation: 'garden = khu vườn.',
      },
      {
        prompt: 'There is a cooker and a fridge in the ______.',
        options: ['kitchen', 'bedroom', 'balcony', 'bathroom'],
        correctIndex: 0,
        explanation: 'Bếp nấu (cooker) và tủ lạnh (fridge) ở trong nhà bếp (kitchen).',
      },
    ],
  },
  {
    num: 86,
    part: 'Part B · Cloze Reading (Câu 82–87)',
    prompt:
      'Choose the correct answer for the 5th blank (printed as (87) in the PDF passage):\n“We sometimes have dinner in the garden (5) ________ we can enjoy the fresh air.”',
    options: ['because', 'but', 'or', 'so'],
    correctIndex: 3,
    explanation:
      'Liên từ “so” (rút gọn của “so that” = để mà / vì vậy) kết nối hành động “have dinner in the garden” với mục đích/kết quả “we can enjoy the fresh air” (để chúng tôi có thể tận hưởng không khí trong lành).',
    memoryTip: 'S + V + so (that) + S + can + V = làm gì đó để có thể…!',
    drills: [
      {
        prompt: 'She gets up early ______ she can catch the first bus.',
        options: ['so', 'but', 'or', 'and'],
        correctIndex: 0,
        explanation: 'so (that) she can… = để cô ấy có thể…',
      },
      {
        prompt: 'The flat is small, ______ it is very cozy and bright.',
        options: ['but', 'because', 'so', 'or'],
        correctIndex: 0,
        explanation: 'Hai ý tương phản (nhỏ ↔ ấm cúng, sáng sủa) → dùng “but”.',
      },
      {
        prompt: 'I love my neighbourhood ______ the people here are friendly.',
        options: ['because', 'but', 'so', 'or'],
        correctIndex: 0,
        explanation: 'Nêu nguyên nhân → dùng “because”.',
      },
    ],
  },
  {
    num: 87,
    part: 'Part B · Cloze Reading (Câu 82–87)',
    prompt:
      'Choose the correct answer for the 6th blank (printed as (88) in the PDF passage):\n“The house is not perfect, but it is very (6) ________ to me.”',
    options: ['awful', 'special', 'dangerous', 'noisy'],
    correctIndex: 1,
    explanation:
      'Liên từ “but” (nhưng) chuyển sang ý tích cực: “Ngôi nhà không hoàn hảo, nhưng nó rất ĐẶC BIỆT đối với tôi” → “special”. Ba từ còn lại (awful, dangerous, noisy) đều mang nghĩa tiêu cực.',
    memoryTip: 'Not perfect, BUT very special to me (chuyển sang nghĩa tích cực)!',
    drills: [
      {
        prompt: 'Từ nào mang nghĩa TÍCH CỰC trong nhóm: awful, dangerous, special, noisy?',
        options: ['special', 'awful', 'dangerous', 'noisy'],
        correctIndex: 0,
        explanation: 'special = đặc biệt, quý giá.',
      },
      {
        prompt: 'Từ “dangerous” có nghĩa là gì?',
        options: ['nguy hiểm', 'an toàn', 'yên bình', 'rộng rãi'],
        correctIndex: 0,
        explanation: 'dangerous = nguy hiểm (trái nghĩa với safe).',
      },
      {
        prompt: 'My hometown is small, but it is very ______ to my heart.',
        options: ['special', 'awful', 'boring', 'dangerous'],
        correctIndex: 0,
        explanation: 'special = đặc biệt.',
      },
    ],
  },

  // ==================== SIGNS & NOTICES (88 - 91) ====================
  {
    num: 88,
    part: 'Part B · Signs & Notices (Câu 88–91)',
    prompt: 'What does the sign say?',
    svgDiagram: 'en-sign-88',
    options: [
      'Never use water here.',
      'Don’t turn on the tap.',
      'Close the tap after using.',
      'Don’t drink water here.',
    ],
    correctIndex: 2,
    explanation:
      'Biển báo ghi “PLEASE TURN OFF THE TAPS AFTER USE. SAVE WATER!” → “turn off the tap” tương đương “close the tap after using” (Khoá vòi nước sau khi sử dụng).',
    memoryTip: 'Turn off the tap = Close the tap (khoá vòi nước để tiết kiệm nước)!',
    drills: [
      {
        prompt: 'Cụm từ “turn off” trái nghĩa với cụm nào?',
        options: ['turn on', 'switch off', 'close', 'put away'],
        correctIndex: 0,
        explanation: 'turn off (tắt/khoá) ≠ turn on (bật/mở).',
      },
      {
        prompt: '“Save water!” mang thông điệp gì?',
        options: ['Hãy tiết kiệm nước!', 'Đừng uống nước!', 'Nước bị bẩn!', 'Không rửa tay!'],
        correctIndex: 0,
        explanation: 'save = tiết kiệm / bảo vệ.',
      },
      {
        prompt: 'Biển báo “TURN OFF THE LIGHTS WHEN LEAVING” có nghĩa là gì?',
        options: [
          'Tắt đèn khi rời khỏi phòng.',
          'Bật đèn cả ngày.',
          'Không được vào phòng.',
          'Chỉ dùng đèn pin.',
        ],
        correctIndex: 0,
        explanation: 'turn off the lights = tắt đèn.',
      },
    ],
  },
  {
    num: 89,
    part: 'Part B · Signs & Notices (Câu 88–91)',
    prompt: 'What does the sign say?',
    svgDiagram: 'en-sign-89',
    options: [
      'You can bring your lunch into this room.',
      'You must not eat or drink here.',
      'You should buy snacks at the shop inside.',
      'You must clean the tables after eating.',
    ],
    correctIndex: 1,
    explanation:
      'Biển cấm hình tròn đỏ gạch chéo cùng dòng chữ “NO FOOD OR DRINK IN THIS AREA” → “You must not eat or drink here.” (Bạn không được ăn hoặc uống ở đây).',
    memoryTip: 'Biển đỏ gạch chéo + NO… = You must not / mustn’t…!',
    drills: [
      {
        prompt: 'Biển báo “NO SMOKING” nghĩa là gì?',
        options: ['You must not smoke here.', 'You can smoke here.', 'You should buy cigarettes.', 'Smoking is free.'],
        correctIndex: 0,
        explanation: 'No + V-ing = cấm làm việc đó (must not).',
      },
      {
        prompt: 'Biển báo “NO PARKING” nghĩa là gì?',
        options: ['You mustn’t park your car here.', 'You can park here for free.', 'Park slowly.', 'Only buses can go.'],
        correctIndex: 0,
        explanation: 'No parking = cấm đỗ xe.',
      },
      {
        prompt: '“In this area” nghĩa là gì?',
        options: ['Trong khu vực này', 'Ngoài công viên', 'Trên tầng hai', 'Bên cạnh cửa'],
        correctIndex: 0,
        explanation: 'area = khu vực.',
      },
    ],
  },
  {
    num: 90,
    part: 'Part B · Signs & Notices (Câu 88–91)',
    prompt: 'What does the notice say?',
    svgDiagram: 'en-sign-90',
    options: [
      'You must keep this place clean.',
      'You must not enter this place at any time.',
      'This place is cleaned by staff every hour.',
      'You should throw rubbish on the ground.',
    ],
    correctIndex: 0,
    explanation:
      'Thông báo “NOTICE – KEEP AREA CLEAN” yêu cầu mọi người giữ vệ sinh khu vực này → “You must keep this place clean.”',
    memoryTip: 'Keep area clean = Keep this place clean (giữ gìn vệ sinh nơi này)!',
    drills: [
      {
        prompt: 'Hành động nào phù hợp với biển “KEEP AREA CLEAN”?',
        options: ['Put rubbish in the bin.', 'Throw litter on the floor.', 'Draw on the wall.', 'Leave bottles everywhere.'],
        correctIndex: 0,
        explanation: 'Bỏ rác vào thùng rác giúp giữ khu vực sạch sẽ.',
      },
      {
        prompt: 'Từ “rubbish” đồng nghĩa với từ nào?',
        options: ['litter / trash', 'water', 'book', 'broom'],
        correctIndex: 0,
        explanation: 'rubbish = litter = trash (rác thải).',
      },
      {
        prompt: '“Notice” trên biển báo có nghĩa là gì?',
        options: ['Thông báo', 'Lối thoát hiểm', 'Cấm vào', 'Quảng cáo bán hàng'],
        correctIndex: 0,
        explanation: 'notice = bảng thông báo.',
      },
    ],
  },
  {
    num: 91,
    part: 'Part B · Signs & Notices (Câu 88–91)',
    prompt: 'What does the notice mean?',
    svgDiagram: 'en-sign-91',
    options: [
      'You must not make loud noises here.',
      'You can chat loudly with your friends here.',
      'You must answer phone calls inside the library.',
      'You should play music while reading books.',
    ],
    correctIndex: 0,
    explanation:
      'Thông báo “PLEASE KEEP QUIET IN THE LIBRARY” (Xin giữ yên lặng trong thư viện) có nghĩa tương đương “You must not make loud noises here.” (Bạn không được gây tiếng ồn lớn ở đây).',
    memoryTip: 'Keep quiet = Must not make loud noises (không gây ồn ào)!',
    drills: [
      {
        prompt: 'Ở đâu thường có biển “PLEASE KEEP QUIET”?',
        options: ['In a library or hospital.', 'At a rock concert.', 'In a noisy stadium.', 'At a street market.'],
        correctIndex: 0,
        explanation: 'Thư viện và bệnh viện cần sự yên tĩnh.',
      },
      {
        prompt: 'Cụm từ “make loud noises” nghĩa là gì?',
        options: ['gây ra tiếng ồn lớn', 'đọc sách thầm', 'mượn sách mới', 'viết bài cẩn thận'],
        correctIndex: 0,
        explanation: 'loud noise = tiếng ồn lớn.',
      },
      {
        prompt: 'Khi ở trong thư viện, câu nào đúng nội quy?',
        options: [
          'You mustn’t talk loudly.',
          'You must shout to your friends.',
          'You should play loud music.',
          'You can run around.',
        ],
        correctIndex: 0,
        explanation: 'Không được nói chuyện ồn ào trong thư viện.',
      },
    ],
  },
];

const PART_B2_WRITING: Question[] = [
  // ==================== MAKE UP SENTENCES (92 - 96) ====================
  {
    id: 'en-b92',
    outlineNumber: 'Câu 92',
    partLabel: 'Part B · Writing – Make up sentences (Câu 92–96)',
    type: 'essay',
    prompt: 'Make up a complete sentence with the suggested words:\na poster / next to / bookshelf?',
    modelAnswer: ['Is there a poster next to the bookshelf?'],
    rubricPoints: [
      { label: 'Dùng câu hỏi “Is there a poster”', keywords: ['is there', 'poster'] },
      { label: 'Đủ cụm “next to the bookshelf?”', keywords: ['next to', 'bookshelf'] },
    ],
    explanation:
      'Unit 2 – There is / There are & Prepositions of place: Câu hỏi về sự tồn tại của 1 vật số ít dùng “Is there + a/an N + giới từ + the N?”.',
    studyTip: 'Cuối câu có dấu “?” + danh từ số ít “a poster” → mở đầu bằng “Is there…”!',
    remedial: [
      {
        id: 'en-b92-r1',
        prompt: 'Viết câu hỏi từ gợi ý: “two chairs / near / window?”',
        options: [
          'Are there two chairs near the window?',
          'Is there two chairs near the window?',
          'Do there two chairs near the window?',
          'There are two chairs near the window?',
        ],
        correctIndex: 0,
        explanation: '“two chairs” số nhiều → Are there…?',
      },
      {
        id: 'en-b92-r2',
        prompt: 'Cụm từ “next to” có nghĩa là gì?',
        options: ['bên cạnh', 'ở dưới', 'ở giữa', 'đằng sau'],
        correctIndex: 0,
        explanation: 'next to = bên cạnh.',
      },
      {
        id: 'en-b92-r3',
        prompt: 'Chọn câu đúng ngữ pháp:',
        options: [
          'Is there a lamp on the desk?',
          'Is there a lamp on desk?',
          'Are there a lamp on the desk?',
          'There is a lamp on the desk?',
        ],
        correctIndex: 0,
        explanation: 'Is there + a lamp + on the desk?',
      },
    ],
  },
  {
    id: 'en-b93',
    outlineNumber: 'Câu 93',
    partLabel: 'Part B · Writing – Make up sentences (Câu 92–96)',
    type: 'essay',
    prompt: 'Make up complete sentences with the suggested words:\nTrung / not / watch / TV. He / read / a comic.',
    modelAnswer: [
      'Trung is not watching TV. He is reading a comic.',
      '(Hoặc viết tắt: Trung isn’t watching TV. He’s reading a comic.)',
    ],
    rubricPoints: [
      { label: 'Vế 1: Trung is not watching / isn’t watching TV', keywords: ['watching', 'tv'] },
      { label: 'Vế 2: He is reading / He’s reading a comic', keywords: ['reading', 'comic'] },
    ],
    explanation:
      'Unit 3 – Present continuous: Hai câu đối chiếu việc đang không làm và việc đang làm ngay lúc nói → S + is not + V-ing. S + is + V-ing.',
    studyTip: 'Đối chiếu 2 hành động đang xảy ra (không xem TV / đang đọc truyện tranh) → Hiện tại tiếp diễn (is not V-ing / is V-ing)!',
    remedial: [
      {
        id: 'en-b93-r1',
        prompt: 'Chọn câu đúng từ gợi ý: “Mai / not / sleep. She / do / her homework.”',
        options: [
          'Mai isn’t sleeping. She is doing her homework.',
          'Mai not sleeping. She doing her homework.',
          'Mai doesn’t sleeping. She is do her homework.',
          'Mai isn’t sleep. She is doing her homework.',
        ],
        correctIndex: 0,
        explanation: 'Hiện tại tiếp diễn: isn’t sleeping / is doing.',
      },
      {
        id: 'en-b93-r2',
        prompt: 'Phủ định của “He is reading” là gì?',
        options: ['He is not reading.', 'He doesn’t reading.', 'He not is reading.', 'He isn’t read.'],
        correctIndex: 0,
        explanation: 'Thêm “not” ngay sau “is”: is not reading / isn’t reading.',
      },
      {
        id: 'en-b93-r3',
        prompt: 'Từ “a comic” nghĩa là gì?',
        options: ['một cuốn truyện tranh', 'một bộ phim', 'một bài hát', 'một chiếc máy ảnh'],
        correctIndex: 0,
        explanation: 'comic / comic book = truyện tranh.',
      },
    ],
  },
  {
    id: 'en-b94',
    outlineNumber: 'Câu 94',
    partLabel: 'Part B · Writing – Make up sentences (Câu 92–96)',
    type: 'essay',
    prompt: 'Make up a complete sentence with the suggested words:\nLet’s / decorate / our classroom / some balloons.',
    modelAnswer: ['Let’s decorate our classroom with some balloons.'],
    rubricPoints: [
      { label: 'Giữ “Let’s decorate our classroom”', keywords: ['decorate', 'classroom'] },
      { label: 'Thêm giới từ “with” trước “some balloons”', keywords: ['with', 'balloons'] },
    ],
    explanation:
      'Cấu trúc: “Let’s + V (nguyên thể)” và cụm động từ “decorate + sth + with + sth” (trang trí cái gì bằng cái gì).',
    studyTip: 'Decorate + [nơi chốn] + WITH + [vật trang trí]!',
    remedial: [
      {
        id: 'en-b94-r1',
        prompt: 'We decorate our house ______ peach blossoms at Tet.',
        options: ['with', 'for', 'at', 'on'],
        correctIndex: 0,
        explanation: 'decorate sth with sth = trang trí cái gì bằng cái gì.',
      },
      {
        id: 'en-b94-r2',
        prompt: 'Let’s ______ our room before guests arrive.',
        options: ['tidy', 'tidying', 'to tidy', 'tidies'],
        correctIndex: 0,
        explanation: 'Let’s + V nguyên thể.',
      },
      {
        id: 'en-b94-r3',
        prompt: 'Từ “balloons” nghĩa là gì?',
        options: ['bóng bay', 'hoa đào', 'đèn lồng', 'bức tranh'],
        correctIndex: 0,
        explanation: 'balloons = những quả bóng bay.',
      },
    ],
  },
  {
    id: 'en-b95',
    outlineNumber: 'Câu 95',
    partLabel: 'Part B · Writing – Make up sentences (Câu 92–96)',
    type: 'essay',
    prompt: 'Make up a complete sentence with the suggested words:\nHow many / close friends / Lan / have?',
    modelAnswer: ['How many close friends does Lan have?'],
    rubricPoints: [
      { label: 'Đúng cụm “How many close friends”', keywords: ['how many', 'close friends'] },
      { label: 'Dùng trợ động từ “does Lan have?”', keywords: ['does', 'lan', 'have'] },
    ],
    explanation:
      'Cấu trúc câu hỏi số lượng ở thì Hiện tại đơn: “How many + N (số nhiều) + do/does + S + have?”. Chủ ngữ “Lan” → “does Lan have?”.',
    studyTip: 'How many + N số nhiều + DOES + tên riêng + HAVE?',
    remedial: [
      {
        id: 'en-b95-r1',
        prompt: 'How many rooms ______ your house have?',
        options: ['does', 'do', 'is', 'are'],
        correctIndex: 0,
        explanation: '“your house” là số ít → does.',
      },
      {
        id: 'en-b95-r2',
        prompt: 'How many brothers ______ you have?',
        options: ['do', 'does', 'are', 'have'],
        correctIndex: 0,
        explanation: 'Chủ ngữ “you” → do.',
      },
      {
        id: 'en-b95-r3',
        prompt: 'Chọn câu viết ĐÚNG:',
        options: [
          'How many books does Phong have?',
          'How many books does Phong has?',
          'How many book does Phong have?',
          'How many books do Phong have?',
        ],
        correctIndex: 0,
        explanation: 'books (số nhiều) + does + Phong + have (nguyên thể).',
      },
    ],
  },
  {
    id: 'en-b96',
    outlineNumber: 'Câu 96',
    partLabel: 'Part B · Writing – Make up sentences (Câu 92–96)',
    type: 'essay',
    prompt: 'Make up a complete sentence with the suggested words:\nMy father / friendly / and / he / short black hair.',
    modelAnswer: [
      'My father is friendly, and he has short black hair.',
      '(Hoặc không cần dấu phẩy trước “and”: My father is friendly and he has short black hair.)',
    ],
    rubricPoints: [
      { label: 'Vế 1 dùng “is friendly”', keywords: ['is friendly'] },
      { label: 'Vế 2 dùng “he has short black hair”', keywords: ['has', 'short black hair'] },
    ],
    explanation:
      'Unit 3 – Verbs “be” and “have” for description: Dùng “is” với tính từ (“friendly”) và “has” với danh từ chỉ đặc điểm ngoại hình (“short black hair”).',
    studyTip: 'BE + tính từ (is friendly) · HAVE/HAS + đặc điểm cơ thể (has short black hair)!',
    remedial: [
      {
        id: 'en-b96-r1',
        prompt: 'Hoàn thành câu: “My sister ______ kind and she ______ long straight hair.”',
        options: ['is – has', 'has – is', 'is – have', 'are – has'],
        correctIndex: 0,
        explanation: 'is + kind (tính từ); has + long straight hair (danh từ).',
      },
      {
        id: 'en-b96-r2',
        prompt: 'Chọn câu đúng ngữ pháp:',
        options: [
          'He is tall and he has big brown eyes.',
          'He has tall and he is big brown eyes.',
          'He is tall and he have big brown eyes.',
          'He tall and he has big brown eyes.',
        ],
        correctIndex: 0,
        explanation: 'is + tall; he + has + big brown eyes.',
      },
      {
        id: 'en-b96-r3',
        prompt: 'Vì sao không viết “a short black hair”?',
        options: [
          'Vì “hair” (mái tóc nói chung) là danh từ không đếm được.',
          'Vì “short” là tính từ.',
          'Vì “hair” là danh từ số nhiều.',
          'Vì có chữ “black”.',
        ],
        correctIndex: 0,
        explanation: 'hair (tóc) không dùng mạo từ a/an.',
      },
    ],
  },

  // ==================== SENTENCE TRANSFORMATION (97 - 102) ====================
  {
    id: 'en-b97',
    outlineNumber: 'Câu 97',
    partLabel: 'Part B · Writing – Rewrite Sentences (Câu 97–102)',
    type: 'essay',
    prompt: 'Write the second sentence so that it stays the same meaning:\nBen’s room is smaller than Tom’s room.\n→ Tom’s room ________________________________________________',
    modelAnswer: [
      'Tom’s room is bigger than Ben’s room.',
      '(Hoặc: Tom’s room is larger than Ben’s room.)',
    ],
    rubricPoints: [
      { label: 'Dùng so sánh hơn “is bigger than” hoặc “is larger than”', keywords: ['bigger than', 'larger than'] },
      { label: 'Giữ đúng sở hữu cách “Ben’s room” (hoặc “Ben’s”)', keywords: ['ben'] },
    ],
    explanation:
      'Unit 4 – Comparative adjectives: A is smaller than B ⇔ B is bigger / larger than A. Lưu ý gấp đôi phụ âm cuối “g” trong “big” → “bigger”.',
    studyTip: 'A smaller than B ⇔ B bigger / larger than A (nhớ gấp đôi chữ g: biGGer)!',
    remedial: [
      {
        id: 'en-b97-r1',
        prompt: '“My school is newer than your school.” Viết lại bằng “Your school…”:',
        options: [
          'Your school is older than my school.',
          'Your school is more old than my school.',
          'Your school is newer than my school.',
          'Your school is oldest than my school.',
        ],
        correctIndex: 0,
        explanation: 'new ≠ old → older than.',
      },
      {
        id: 'en-b97-r2',
        prompt: '“This road is narrower than that road.” Viết lại bằng “That road…”:',
        options: [
          'That road is wider than this road.',
          'That road is more wide than this road.',
          'That road is narrower than this road.',
          'That road is widest than this road.',
        ],
        correctIndex: 0,
        explanation: 'narrow ≠ wide → wider than.',
      },
      {
        id: 'en-b97-r3',
        prompt: 'Dạng so sánh hơn đúng chính tả của “big” là gì?',
        options: ['bigger', 'biger', 'more big', 'biggest'],
        correctIndex: 0,
        explanation: '1 nguyên âm + 1 phụ âm cuối → gấp đôi phụ âm: bigger, hotter, slimmer.',
      },
    ],
  },
  {
    id: 'en-b98',
    outlineNumber: 'Câu 98',
    partLabel: 'Part B · Writing – Rewrite Sentences (Câu 97–102)',
    type: 'essay',
    prompt: 'Write the second sentence so that it stays the same meaning:\nI don’t have any pens in my pencil case.\n→ There ________________________________________________',
    modelAnswer: [
      'There aren’t any pens in my pencil case.',
      '(Hoặc: There are no pens in my pencil case.)',
    ],
    rubricPoints: [
      { label: 'Dùng “There aren’t any pens” (hoặc “There are no pens”)', keywords: ['aren', 'no pens'] },
      { label: 'Giữ nguyên “in my pencil case”', keywords: ['pencil case'] },
    ],
    explanation:
      'Chuyển đổi tương đương giữa “S + don’t/doesn’t have + any N + in…” sang “There isn’t/aren’t + any N + in…”. Vì “pens” là số nhiều nên dùng “There aren’t any pens”.',
    studyTip: 'Don’t have any + N số nhiều ⇔ There aren’t any + N số nhiều!',
    remedial: [
      {
        id: 'en-b98-r1',
        prompt: '“My room doesn’t have a TV.” Viết lại bằng “There…”:',
        options: [
          'There isn’t a TV in my room.',
          'There aren’t a TV in my room.',
          'There isn’t a TV on my room.',
          'There is a TV in my room.',
        ],
        correctIndex: 0,
        explanation: '“a TV” số ít → There isn’t a TV in my room.',
      },
      {
        id: 'en-b98-r2',
        prompt: '“My school has 30 classrooms.” Viết lại bằng “There…”:',
        options: [
          'There are 30 classrooms in my school.',
          'There is 30 classrooms in my school.',
          'There have 30 classrooms in my school.',
          'There aren’t 30 classrooms in my school.',
        ],
        correctIndex: 0,
        explanation: '“30 classrooms” số nhiều → There are… in my school.',
      },
      {
        id: 'en-b98-r3',
        prompt: 'Trong câu “There aren’t ______ rulers on the desk”, điền từ nào?',
        options: ['any', 'some', 'a', 'much'],
        correctIndex: 0,
        explanation: 'Câu phủ định với danh từ số nhiều dùng “any”.',
      },
    ],
  },
  {
    id: 'en-b99',
    outlineNumber: 'Câu 99',
    partLabel: 'Part B · Writing – Rewrite Sentences (Câu 97–102)',
    type: 'essay',
    prompt: 'Write the second sentence so that it stays the same meaning:\nRemember to do your homework before going to school.\n→ You must ________________________________________________',
    modelAnswer: ['You must do your homework before going to school.'],
    rubricPoints: [
      { label: 'Dùng “You must do” (nguyên thể không “to”)', keywords: ['must do'] },
      { label: 'Giữ nguyên “your homework before going to school”', keywords: ['homework', 'before going to school'] },
    ],
    explanation:
      'Unit 5 – Modal verb “must”: “Remember to + V” / “It’s necessary for you to + V” viết lại tương đương bằng “You must + V (nguyên thể, KHÔNG có to)”.',
    studyTip: 'Remember to V / It’s necessary to V ⇔ You MUST + V (bỏ “to”)!',
    remedial: [
      {
        id: 'en-b99-r1',
        prompt: '“Remember to bring a compass.” Viết lại với “You must…”:',
        options: [
          'You must bring a compass.',
          'You must to bring a compass.',
          'You must bringing a compass.',
          'You mustn’t bring a compass.',
        ],
        correctIndex: 0,
        explanation: 'must + V nguyên thể (không “to”).',
      },
      {
        id: 'en-b99-r2',
        prompt: '“Don’t pick flowers in the garden.” Viết lại với “You mustn’t…”:',
        options: [
          'You mustn’t pick flowers in the garden.',
          'You mustn’t to pick flowers in the garden.',
          'You must pick flowers in the garden.',
          'You mustn’t picking flowers in the garden.',
        ],
        correctIndex: 0,
        explanation: 'Don’t + V (cấm) ⇔ You mustn’t + V.',
      },
      {
        id: 'en-b99-r3',
        prompt: '“It’s necessary for you to wear warm clothes.” tương đương câu nào?',
        options: [
          'You must wear warm clothes.',
          'You mustn’t wear warm clothes.',
          'You must wearing warm clothes.',
          'You don’t have to wear warm clothes.',
        ],
        correctIndex: 0,
        explanation: 'It’s necessary to V = You must + V.',
      },
    ],
  },
  {
    id: 'en-b100',
    outlineNumber: 'Câu 100',
    partLabel: 'Part B · Writing – Rewrite Sentences (Câu 97–102)',
    type: 'essay',
    prompt: 'Write the second sentence so that it stays the same meaning:\nJenny’s hair is blonde and her cheeks are chubby.\n→ Jenny has ________________________________________________',
    modelAnswer: ['Jenny has blonde hair and chubby cheeks.'],
    rubricPoints: [
      { label: 'Đặt tính từ trước danh từ: “blonde hair”', keywords: ['blonde hair'] },
      { label: 'Đặt tính từ trước danh từ: “chubby cheeks”', keywords: ['chubby cheeks'] },
    ],
    explanation:
      'Unit 3 – Describing appearance: Chuyển từ cấu trúc “S’s + N + be + adj” sang “S + have/has + adj + N” → “Jenny has blonde hair and chubby cheeks.”',
    studyTip: 'Her hair is blonde ⇔ She has blonde hair (đưa tính từ lên trước danh từ)!',
    remedial: [
      {
        id: 'en-b100-r1',
        prompt: '“Nam’s eyes are big and black.” Viết lại với “Nam has…”:',
        options: [
          'Nam has big black eyes.',
          'Nam has eyes big and black.',
          'Nam has a big black eyes.',
          'Nam is big black eyes.',
        ],
        correctIndex: 0,
        explanation: 'have/has + tính từ + danh từ (eyes số nhiều không dùng a).',
      },
      {
        id: 'en-b100-r2',
        prompt: '“Lan’s face is round.” Viết lại với “Lan has…”:',
        options: [
          'Lan has a round face.',
          'Lan has round face.',
          'Lan has face round.',
          'Lan is a round face.',
        ],
        correctIndex: 0,
        explanation: '“face” là danh từ đếm được số ít → cần mạo từ “a” (a round face).',
      },
      {
        id: 'en-b100-r3',
        prompt: '“His nose is small.” Viết lại với “He has…”:',
        options: ['He has a small nose.', 'He has small nose.', 'He has nose small.', 'He is small nose.'],
        correctIndex: 0,
        explanation: '“nose” đếm được số ít → a small nose.',
      },
    ],
  },
  {
    id: 'en-b101',
    outlineNumber: 'Câu 101',
    partLabel: 'Part B · Writing – Rewrite Sentences (Câu 97–102)',
    type: 'essay',
    prompt: 'Write the second sentence so that it stays the same meaning:\nThe bookstore is on the left of my house, and the bakery is on the right of my house.\n→ My house ________________________________________________',
    modelAnswer: ['My house is between the bookstore and the bakery.'],
    rubricPoints: [
      { label: 'Dùng “is between … and …”', keywords: ['between', 'and'] },
      { label: 'Nêu đủ “the bookstore” và “the bakery”', keywords: ['bookstore', 'bakery'] },
    ],
    explanation:
      'Unit 2 & 4 – Prepositions of place: Hiệu sách ở bên trái nhà và tiệm bánh ở bên phải nhà ⇔ Ngôi nhà nằm Ở GIỮA hiệu sách và tiệm bánh → “My house is between the bookstore and the bakery.”',
    studyTip: 'A bên trái + B bên phải ⇔ Ở GIỮA A và B (between A and B)!',
    remedial: [
      {
        id: 'en-b101-r1',
        prompt: '“The bank is to the left of the cinema, and the hotel is to the right of the cinema.” → The cinema ______.',
        options: [
          'is between the bank and the hotel.',
          'is in front of the bank and the hotel.',
          'is behind the bank and the hotel.',
          'is under the bank and the hotel.',
        ],
        correctIndex: 0,
        explanation: 'between A and B = ở giữa A và B.',
      },
      {
        id: 'en-b101-r2',
        prompt: '“The garden is behind the house.” Viết lại bằng “The house…”:',
        options: [
          'The house is in front of the garden.',
          'The house is behind the garden.',
          'The house is between the garden.',
          'The house is under the garden.',
        ],
        correctIndex: 0,
        explanation: 'A behind B ⇔ B in front of A.',
      },
      {
        id: 'en-b101-r3',
        prompt: 'Giới từ nào luôn đi thành cặp “______ A and B”?',
        options: ['between', 'behind', 'opposite', 'under'],
        correctIndex: 0,
        explanation: 'between A and B.',
      },
    ],
  },
  {
    id: 'en-b102',
    outlineNumber: 'Câu 102',
    partLabel: 'Part B · Writing – Rewrite Sentences (Câu 97–102)',
    type: 'essay',
    prompt: 'Write the second sentence so that it stays the same meaning:\nLet’s go to the beach this summer vacation.\n→ How about ________________________________________________',
    modelAnswer: ['How about going to the beach this summer vacation?'],
    rubricPoints: [
      { label: 'Đổi “go” thành V-ing “going” sau “How about”', keywords: ['going'] },
      { label: 'Đủ cụm “to the beach this summer vacation?”', keywords: ['beach', 'summer vacation'] },
    ],
    explanation:
      'Unit 2 – Everyday English (Giving suggestions): “Let’s + V (nguyên thể).” ⇔ “How about + V-ing?” → “How about going to the beach this summer vacation?” (nhớ dấu hỏi chấm!).',
    studyTip: 'Let’s + V. ⇔ How about + V-ing? (Nhớ thêm -ing và dấu hỏi chấm ?)!',
    remedial: [
      {
        id: 'en-b102-r1',
        prompt: '“Let’s visit Ha Long Bay!” Viết lại bằng “How about…”:',
        options: [
          'How about visiting Ha Long Bay?',
          'How about visit Ha Long Bay?',
          'How about to visit Ha Long Bay?',
          'How about visits Ha Long Bay?',
        ],
        correctIndex: 0,
        explanation: 'How about + V-ing? → visiting.',
      },
      {
        id: 'en-b102-r2',
        prompt: '“How about playing chess?” Viết lại bằng “Let’s…”:',
        options: [
          'Let’s play chess.',
          'Let’s playing chess.',
          'Let’s to play chess.',
          'Let’s plays chess.',
        ],
        correctIndex: 0,
        explanation: 'Let’s + V nguyên thể.',
      },
      {
        id: 'en-b102-r3',
        prompt: 'Cụm từ nào có cấu trúc giống hệt “How about + V-ing?”?',
        options: ['What about + V-ing?', 'Let’s + V-ing?', 'Why don’t we + V-ing?', 'Shall we + V-ing?'],
        correctIndex: 0,
        explanation: 'How about / What about đều đi với V-ing.',
      },
    ],
  },
];

export const ENGLISH_PART_B2: Question[] = [
  ...PART_B2_MCQ_SEEDS.map(buildMcq),
  ...PART_B2_WRITING,
];
