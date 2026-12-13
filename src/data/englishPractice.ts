import { DiagramId, Question, RemedialQuestion } from '../types';

interface PracticeMcqSeed {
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

function buildPracticeMcq(seed: PracticeMcqSeed): Question {
  const remedial: [RemedialQuestion, RemedialQuestion, RemedialQuestion] = [
    { id: `en-p${seed.num}-r1`, ...seed.drills[0] },
    { id: `en-p${seed.num}-r2`, ...seed.drills[1] },
    { id: `en-p${seed.num}-r3`, ...seed.drills[2] },
  ];
  return {
    id: `en-p${seed.num}`,
    outlineNumber: `Practice Q${seed.num}`,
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

const HA_LONG_AD =
  '“Discover Ha Long Bay: A World of Wonders!\n' +
  'Ha Long Bay isn’t just a place to visit, it’s a place to explore! The bay has hundreds of (21) _______ and hidden caves to discover. You can go kayaking through crystal clear water, climb up to amazing viewpoints. The scenery is really beautiful, so you’ll want to (22) ______ all day long! Come and see one of the (23) _______ wonders of Viet Nam (24) _______ your family and friends!”';

const SCHOOL_AIR_PASSAGE =
  '“Many of us may be surprised to hear the name “School of the air”, but there are over ten of them in Australia. Alice Springs School of the Air is one of these in the North of the country. The school provides an educational service for about 120 children living in Central Australia.\n' +
  'Students at this school live far from each other, so they don’t have normal lessons in classrooms, but they study at their homes. They get lessons from their teachers through post or e-mail. They have to work five or six hours a day, five days a week. They send their work to the teachers and discuss it over the internet. They can borrow books from the school library, and the books arrive by post. They also take part in outside classroom activities such as sports and games.”';

const MIKE_BANGKOK_PASSAGE =
  '“I’m Mike. I live in an apartment in Bangkok, and I really like this area. It’s about two kilometres from the city centre, and (32) ______ buses to the centre every five minutes. The neighbourhood is nice. It has (33) ______. There are lots of trees and spaces in the park, so the air is very fresh. I and my friends (34) _____ around the park after school. There’s a bookstore (35) _____ a big supermarket. It’s a busy area, the street is always crowded. The only problem is that sometimes the traffic is noisy, (36) ____ it’s not too bad. We’ve got a bank, a cinema, a post office and there’s a great market on Sundays. It sells fresh fruit, vegetables from the local farmers. My neighbours are very helpful and friendly. I’m happy to live here.”';

const TET_PASSAGE =
  '(37) _________. Some weeks before the New Year, (38) __________. They also buy new clothes. One or two days before the festival, people make “banh chung” – the traditional cakes, and other goodies. On the New Year’s Eve, (39) ___________. Every member of the family should be present during the dinner. On the New Year morning, the young members of the family pay their respects to the elders. (40) ________. Then people go to visit their neighbours, some friends and relatives.';

const TET_OPTIONS: [string, string, string, string] = [
  'the whole family gets together for reunion dinner',
  'In return they receive lucky money wrapped in red tiny envelopes',
  'the Vietnamese clean their houses and repaint the walls',
  'People celebrate Tet on the first day of the Lunar New Year',
];

const PRACTICE_SEEDS: PracticeMcqSeed[] = [
  {
    num: 6,
    part: 'Part C · Practice Test (Q6–12)',
    prompt:
      'David is asking Mai the way to the bookstore.\nDavid: “Excuse me. How can I get to the nearest bookstore?”\nMai: “_________________”',
    options: [
      'What do you want to buy?',
      'You can take any books you like.',
      'Go inside the bookstore then turn left.',
      'Go straight ahead. Then turn left. It’s on your right.',
    ],
    correctIndex: 3,
    explanation:
      'Unit 4 – Giving directions: David đang hỏi đường đến hiệu sách gần nhất → câu chỉ đường hợp lí là “Go straight ahead. Then turn left. It’s on your right.” (Đi thẳng phía trước. Sau đó rẽ trái. Nó ở bên phải bạn).',
    memoryTip: 'How can I get to…? → Go straight ahead, turn left/right, it’s on your left/right!',
    drills: [
      {
        prompt: '“Go straight ahead” nghĩa là gì?',
        options: ['Đi thẳng về phía trước', 'Rẽ trái', 'Quay đầu lại', 'Đi vào bên trong'],
        correctIndex: 0,
        explanation: 'straight ahead = thẳng phía trước.',
      },
      {
        prompt: '– “Where’s the nearest post office?” – “______”',
        options: [
          'Take the first turning on the left. It’s opposite the bank.',
          'I want to buy some stamps.',
          'Yes, I like letters.',
          'It’s 20,000 dong.',
        ],
        correctIndex: 0,
        explanation: 'Trả lời trực tiếp bằng chỉ dẫn đường đi.',
      },
      {
        prompt: 'Giới từ nào đi trước “your right / your left”?',
        options: ['on', 'in', 'at', 'under'],
        correctIndex: 0,
        explanation: 'on your right / on your left.',
      },
    ],
  },
  {
    num: 7,
    part: 'Part C · Practice Test (Q6–12)',
    prompt: 'It’s very quiet. There aren’t ______ people on the street on the first day of the New Year.',
    options: ['a lot', 'many', 'some', 'much'],
    correctIndex: 1,
    explanation:
      'Unit 5: “people” là danh từ đếm được số nhiều (dạng số nhiều của person) và đây là câu phủ định (“aren’t”) → dùng “many” (“a lot” thiếu “of”; “some” không dùng trong câu phủ định; “much” dùng với không đếm được).',
    memoryTip: 'People = danh từ đếm được SỐ NHIỀU → dùng MANY (không dùng much)!',
    drills: [
      {
        prompt: 'There aren’t ______ cars on the road today.',
        options: ['many', 'much', 'a lot', 'some'],
        correctIndex: 0,
        explanation: '“cars” đếm được số nhiều, câu phủ định → many.',
      },
      {
        prompt: 'There isn’t ______ noise in this village.',
        options: ['much', 'many', 'a few', 'some'],
        correctIndex: 0,
        explanation: '“noise” không đếm được, câu phủ định → much.',
      },
      {
        prompt: '“a lot” muốn đứng trước danh từ thì phải có giới từ nào đi kèm?',
        options: ['of (a lot of)', 'to', 'in', 'for'],
        correctIndex: 0,
        explanation: 'a lot of + N (cả đếm được số nhiều và không đếm được).',
      },
    ],
  },
  {
    num: 8,
    part: 'Part C · Practice Test (Q6–12)',
    prompt: 'Vietnamese people often ____ their houses with different kinds of flowers to celebrate Tet.',
    options: ['perform', 'decorate', 'build', 'prepare'],
    correctIndex: 1,
    explanation:
      'Unit 6 – Our Tet Holiday: Cụm từ “decorate houses with flowers” (trang trí nhà cửa bằng hoa) là hoạt động quen thuộc dịp Tết.',
    memoryTip: 'Decorate the house with flowers = trang trí nhà bằng hoa!',
    drills: [
      {
        prompt: 'Before Tet, families clean and ______ their homes.',
        options: ['decorate', 'perform', 'swim', 'climb'],
        correctIndex: 0,
        explanation: 'clean and decorate = dọn dẹp và trang trí.',
      },
      {
        prompt: 'Từ “celebrate” nghĩa là gì?',
        options: ['kỉ niệm / ăn mừng', 'xây dựng', 'biểu diễn', 'mua sắm'],
        correctIndex: 0,
        explanation: 'celebrate Tet = đón Tết / ăn mừng Tết.',
      },
      {
        prompt: 'At Tet, children often receive ______ in red envelopes.',
        options: ['lucky money', 'homework', 'suncream', 'plasters'],
        correctIndex: 0,
        explanation: 'lucky money = tiền lì xì.',
      },
    ],
  },
  {
    num: 9,
    part: 'Part C · Practice Test (Q6–12)',
    prompt: 'She wants to buy a _________ to keep her clothes.',
    options: ['fridge', 'wardrobe', 'plaster', 'backpacks'],
    correctIndex: 1,
    explanation:
      'Unit 2 – Furniture: Tủ đựng quần áo (“to keep her clothes”) là “wardrobe”. (fridge = tủ lạnh, plaster = băng cá nhân, backpacks = ba lô số nhiều không đi với “a”).',
    memoryTip: 'Keep clothes → wardrobe; keep food cold → fridge!',
    drills: [
      {
        prompt: 'We put cold drinks and fresh fruit in the ______.',
        options: ['fridge', 'wardrobe', 'sofa', 'lamp'],
        correctIndex: 0,
        explanation: 'fridge = tủ lạnh.',
      },
      {
        prompt: 'Từ “wardrobe” thường đặt ở phòng nào trong nhà?',
        options: ['bedroom', 'kitchen', 'bathroom', 'garden'],
        correctIndex: 0,
        explanation: 'Tủ quần áo thường đặt trong phòng ngủ (bedroom).',
      },
      {
        prompt: 'Vì sao loại đáp án “backpacks” dù chưa cần dịch nghĩa?',
        options: ['Vì trước chỗ trống có mạo từ “a” (số ít), còn “backpacks” ở số nhiều.', 'Vì nó là động từ.', 'Vì nó là tính từ.', 'Vì nó không đếm được.'],
        correctIndex: 0,
        explanation: 'a + danh từ đếm được số ít.',
      },
    ],
  },
  {
    num: 10,
    part: 'Part C · Practice Test (Q6–12)',
    prompt: 'Look! Our new friend ______. Let’s invite him a drink.',
    options: ['are coming', 'comes', 'come', 'is coming'],
    correctIndex: 3,
    explanation:
      'Unit 3 – Present continuous: Dấu hiệu “Look!” báo hành động đang diễn ra ngay lúc nói. Chủ ngữ số ít “Our new friend” → “is coming”.',
    memoryTip: 'Look! + Chủ ngữ số ít → IS + V-ing (is coming)!',
    drills: [
      {
        prompt: 'Look! The bus ______.',
        options: ['is coming', 'comes', 'are coming', 'come'],
        correctIndex: 0,
        explanation: '“Look!” + “The bus” (số ít) → is coming.',
      },
      {
        prompt: 'Be quiet! The baby ______ in the bedroom.',
        options: ['is sleeping', 'sleeps', 'sleep', 'are sleeping'],
        correctIndex: 0,
        explanation: '“Be quiet!” là dấu hiệu thì Hiện tại tiếp diễn.',
      },
      {
        prompt: 'Quy tắc thêm -ing cho động từ tận cùng bằng -e câm như “come” là gì?',
        options: ['Bỏ -e rồi thêm -ing (coming)', 'Giữ nguyên -e (comeing)', 'Gấp đôi m (comming)', 'Đổi e thành y'],
        correctIndex: 0,
        explanation: 'come → coming; write → writing; make → making.',
      },
    ],
  },
  {
    num: 11,
    part: 'Part C · Practice Test (Q6–12)',
    prompt: 'When you are in the library, you ______ talk loudly.',
    options: ['can', 'should', 'must', 'shouldn’t'],
    correctIndex: 3,
    explanation:
      'Trong thư viện cần giữ yên lặng → bạn KHÔNG NÊN nói chuyện lớn tiếng: “shouldn’t” (Unit 6: should / shouldn’t cho lời khuyên/nên hay không nên làm).',
    memoryTip: 'In the library: shouldn’t / mustn’t talk loudly!',
    drills: [
      {
        prompt: 'At Tet, you ______ break things because people think it brings bad luck.',
        options: ['shouldn’t', 'should', 'must', 'can'],
        correctIndex: 0,
        explanation: 'Unit 6: Không nên làm vỡ đồ ngày Tết → shouldn’t.',
      },
      {
        prompt: 'You ______ behave well and help your parents.',
        options: ['should', 'shouldn’t', 'mustn’t', 'can’t'],
        correctIndex: 0,
        explanation: 'Nên cư xử ngoan và giúp đỡ bố mẹ → should.',
      },
      {
        prompt: 'Sau “should / shouldn’t”, động từ ở dạng nào?',
        options: ['V nguyên thể không “to”', 'V-ing', 'to + V', 'V-s'],
        correctIndex: 0,
        explanation: 'should / shouldn’t + V nguyên thể.',
      },
    ],
  },
  {
    num: 12,
    part: 'Part C · Practice Test (Q6–12)',
    prompt: 'Son Doong Cave is _____ other caves in Viet Nam.',
    options: ['large than', 'larger than', 'larger', 'the largest'],
    correctIndex: 1,
    explanation:
      'Unit 4 & 5: So sánh Hang Sơn Đoòng với “other caves in Viet Nam” (các hang động khác ở Việt Nam) → cần cấu trúc so sánh hơn đầy đủ gồm “larger than” (“large” tận cùng -e chỉ thêm -r).',
    memoryTip: 'So sánh A với “other + N” → dùng so sánh hơn: adj-er + THAN (larger than)!',
    drills: [
      {
        prompt: 'Mount Fansipan is ______ other mountains in Viet Nam.',
        options: ['higher than', 'high than', 'higher', 'the highest'],
        correctIndex: 0,
        explanation: 'So sánh hơn với “other mountains” → higher than.',
      },
      {
        prompt: 'Son Doong Cave is ______ cave in the world.',
        options: ['the largest', 'larger than', 'large', 'more large'],
        correctIndex: 0,
        explanation: 'So sánh nhất (không có “other”) → the largest cave.',
      },
      {
        prompt: 'Dạng so sánh hơn đúng chính tả của “large” là gì?',
        options: ['larger', 'largeer', 'more large', 'largger'],
        correctIndex: 0,
        explanation: 'Tính từ ngắn tận cùng bằng -e chỉ cần thêm -r (large → larger, wide → wider).',
      },
    ],
  },
  {
    num: 13,
    part: 'Part C · Signs & Notices (Q13–14)',
    prompt: 'What does this sign say?',
    svgDiagram: 'en-sign-13',
    options: [
      'Slow down because the kids are playing.',
      'Kids should play slowly in the area.',
      'Slow down and play with the kids in the area.',
      'Don’t need to drive slowly.',
    ],
    correctIndex: 0,
    explanation:
      'Biển cảnh báo giao thông màu vàng “SLOW – KIDS PLAYING” nhắc người lái xe giảm tốc độ vì có trẻ em đang chơi → “Slow down because the kids are playing.”',
    memoryTip: 'SLOW + KIDS PLAYING = Giảm tốc độ (Slow down) vì có trẻ em đang chơi!',
    drills: [
      {
        prompt: 'Cụm động từ “slow down” nghĩa là gì?',
        options: ['đi chậm lại / giảm tốc độ', 'chạy nhanh hơn', 'dừng hẳn lại', 'rẽ trái'],
        correctIndex: 0,
        explanation: 'slow down = giảm tốc độ.',
      },
      {
        prompt: 'Biển báo màu vàng hình chữ nhật/tam giác viền đen thường dùng để làm gì?',
        options: ['Cảnh báo chú ý an toàn (Warning/Caution)', 'Cho phép chạy thật nhanh', 'Quảng cáo đồ chơi', 'Chỉ đường ra sân bay'],
        correctIndex: 0,
        explanation: 'Màu vàng là màu cảnh báo cẩn thận.',
      },
      {
        prompt: 'Biển báo “SCHOOL ZONE – DRIVE SLOWLY” khuyên tài xế điều gì?',
        options: ['Lái xe chậm vì đang ở khu vực trường học.', 'Đỗ xe trong sân trường.', 'Bấm còi thật to.', 'Chạy nhanh qua trường.'],
        correctIndex: 0,
        explanation: 'school zone = khu vực trường học.',
      },
    ],
  },
  {
    num: 14,
    part: 'Part C · Signs & Notices (Q13–14)',
    prompt: 'What does the notice say?',
    svgDiagram: 'en-sign-14',
    options: [
      'The library closes early on Sunday.',
      'The library is open 5 days a week.',
      'The library closes on Saturday.',
      'The library is not open on Sunday.',
    ],
    correctIndex: 3,
    explanation:
      'Bảng thông báo ghi thư viện mở cửa vào các ngày trong tuần (WEEKDAYS = Thứ 2 đến Thứ 6: 5 ngày) và Thứ 7 (SATURDAY = ngày thứ 6, từ 9:30 sáng đến 1 giờ chiều), KHÔNG nhắc tới Chủ nhật → thư viện mở 6 ngày/tuần (loại B), mở sáng thứ 7 (loại C) và KHÔNG mở cửa vào Chủ nhật (chọn D).',
    memoryTip: 'WEEKDAYS = Thứ 2–Thứ 6 (5 ngày) + SATURDAY (Thứ 7) = mở 6 ngày, nghỉ CHỦ NHẬT!',
    drills: [
      {
        prompt: '“Weekdays” gồm những ngày nào trong tuần?',
        options: ['Từ Thứ Hai đến Thứ Sáu (5 ngày)', 'Thứ Bảy và Chủ Nhật', 'Cả 7 ngày trong tuần', 'Chỉ Thứ Hai'],
        correctIndex: 0,
        explanation: 'Weekdays = Monday to Friday; Weekend = Saturday and Sunday.',
      },
      {
        prompt: 'Theo bảng giờ, thứ Bảy thư viện đóng cửa lúc mấy giờ?',
        options: ['1 p.m. (1 giờ chiều)', '5:30 p.m.', '9:30 a.m.', 'Không mở cửa thứ Bảy'],
        correctIndex: 0,
        explanation: '9.30 A.M TILL 1 P.M SATURDAY → mở từ 9h30 sáng đến 1h chiều.',
      },
      {
        prompt: 'Từ “till” trên biển giờ mở cửa đồng nghĩa với từ nào?',
        options: ['until (cho đến khi)', 'after', 'before', 'without'],
        correctIndex: 0,
        explanation: 'till = until (đến tận).',
      },
    ],
  },
  {
    num: 15,
    part: 'Part C · Pronunciation & Stress (Q15–20)',
    prompt: 'Choose the word whose underlined part differs from the other three in pronunciation:',
    options: ['p[a]lace', 'fl[a]shlight', 'comp[a]ss', 'st[a]tue'],
    correctIndex: 2,
    explanation:
      'palace /ˈpæləs/, flashlight /ˈflæʃlaɪt/, statue /ˈstætʃuː/ đều có chữ “a” gạch chân đọc là /æ/; riêng compass /ˈkʌmpəs/ có chữ “a” ở âm tiết không nhấn đọc là âm yếu /ə/.',
    memoryTip: 'Palace – Flashlight – Statue = /æ/; Comp[a]ss = /ə/!',
    drills: [
      {
        prompt: 'Từ “compass” (la bàn) phát âm chuẩn là gì?',
        options: ['/ˈkʌmpəs/', '/ˈkæmpæs/', '/ˈkɒmpeɪs/', '/kəmˈpɑːs/'],
        correctIndex: 0,
        explanation: 'Chữ “o” đọc /ʌ/, chữ “a” đọc /ə/.',
      },
      {
        prompt: 'Từ nào có chữ “a” đọc là /æ/?',
        options: ['backpack', 'father', 'class', 'car'],
        correctIndex: 0,
        explanation: 'backpack /ˈbækpæk/ đọc /æ/.',
      },
      {
        prompt: 'Từ “statue” trong Unit 4 nghĩa là gì?',
        options: ['bức tượng', 'cung điện', 'đèn pin', 'la bàn'],
        correctIndex: 0,
        explanation: 'statue = bức tượng; palace = cung điện; flashlight = đèn pin.',
      },
    ],
  },
  {
    num: 16,
    part: 'Part C · Pronunciation & Stress (Q15–20)',
    prompt: 'Choose the word whose underlined part differs from the other three in pronunciation:',
    options: ['de[s]ert', '[s]andwich', '[s]ea', '[s]ubject'],
    correctIndex: 0,
    explanation:
      'sandwich /ˈsænwɪtʃ/, sea /siː/, subject /ˈsʌbdʒɪkt/ có “s” đầu đọc là /s/; riêng desert /ˈdezət/ (sa mạc) có chữ “s” giữa 2 nguyên âm đọc là /z/.',
    memoryTip: 'De[s]ert /ˈdezət/ đọc âm /z/ (giống busy, music)!',
    drills: [
      {
        prompt: 'Từ “desert” (sa mạc) có chữ “s” đọc là âm nào?',
        options: ['/z/', '/s/', '/ʃ/', '/tʃ/'],
        correctIndex: 0,
        explanation: 'desert = /ˈdezət/.',
      },
      {
        prompt: 'Chọn từ có âm “s” đọc KHÁC: sea, sun, sofa, desert.',
        options: ['desert', 'sea', 'sun', 'sofa'],
        correctIndex: 0,
        explanation: '“desert” đọc /z/, ba từ kia đọc /s/.',
      },
      {
        prompt: 'Từ “desert” trong Unit 5 nghĩa là gì?',
        options: ['sa mạc', 'bãi biển', 'khu rừng', 'thung lũng'],
        correctIndex: 0,
        explanation: 'desert = sa mạc (ví dụ: Sahara Desert).',
      },
    ],
  },
  {
    num: 17,
    part: 'Part C · Sentence Building (Q17–18)',
    prompt: 'Choose the sentence that is made from the given cues:\nOne/ thing/ not like/ new neighbourhood/ that/ it/ very/ noisy//.',
    options: [
      'One thing I like my new neighbourhood is that it is very noisy.',
      'One thing I not like about my new neighbourhood is that it is very noisy.',
      'One thing I don’t like about new neighbourhood that it is not very noisy.',
      'One thing I don’t like about my new neighbourhood is that it is very noisy.',
    ],
    correctIndex: 3,
    explanation:
      'Unit 4 – Skills 2 (Writing about a neighbourhood): Mẫu câu chuẩn SGK là “One thing I don’t like about my new neighbourhood is that it is very noisy.” (phủ định hiện tại đơn dùng “don’t like”, có giới từ “about” và động từ “is”).',
    memoryTip: 'Mẫu câu Unit 4: One thing I don’t like ABOUT my neighbourhood IS that it is…',
    drills: [
      {
        prompt: 'Điền giới từ đúng: “One thing I like ______ my neighbourhood is the friendly people.”',
        options: ['about', 'to', 'under', 'between'],
        correctIndex: 0,
        explanation: 'like / don’t like about + nơi chốn.',
      },
      {
        prompt: 'Phủ định của “I like” ở thì hiện tại đơn là gì?',
        options: ['I don’t like', 'I not like', 'I am not like', 'I doesn’t like'],
        correctIndex: 0,
        explanation: 'Dùng trợ động từ “don’t” trước động từ thường “like”.',
      },
      {
        prompt: 'Vì sao đáp án C sai?',
        options: ['Thiếu “my”, thiếu “is” trước “that”, và đảo ngược nghĩa thành “not very noisy”.', 'Vì dùng “don’t like”.', 'Vì dùng “about”.', 'Vì có dấu chấm cuối câu.'],
        correctIndex: 0,
        explanation: 'Cần đủ “about my new neighbourhood is that it is very noisy”.',
      },
    ],
  },
  {
    num: 18,
    part: 'Part C · Sentence Building (Q17–18)',
    prompt: 'Choose the sentence that is made from the given cues:\nHa Long Bay/ famous/ than/ Phu Quoc Island//?',
    options: [
      'Is Ha Long Bay more famous than Phu Quoc Island?',
      'Does Ha Long Bay more famous than Phu Quoc Island?',
      'Are Ha Long Bay more famous than Phu Quoc Island?',
      'Is Ha Long Bay famous than Phu Quoc Island?',
    ],
    correctIndex: 0,
    explanation:
      'Unit 4 – Comparative adjectives: “famous” là tính từ 2 âm tiết dài → so sánh hơn là “more famous than”. Câu hỏi Yes/No với tính từ dùng “to be” (số ít “Ha Long Bay” → “Is”) → “Is Ha Long Bay more famous than Phu Quoc Island?”.',
    memoryTip: 'Câu hỏi so sánh hơn với tính từ: Is/Are + A + adj-er / more adj + than + B?',
    drills: [
      {
        prompt: '______ Ho Chi Minh City bigger than Ha Noi?',
        options: ['Is', 'Does', 'Are', 'Do'],
        correctIndex: 0,
        explanation: 'Trước tính từ “bigger” dùng động từ to be “Is”.',
      },
      {
        prompt: 'Dạng so sánh hơn đúng của “famous” là gì?',
        options: ['more famous', 'famouser', 'most famous', 'famous than'],
        correctIndex: 0,
        explanation: 'famous → more famous than.',
      },
      {
        prompt: 'Chọn câu hỏi so sánh ĐÚNG:',
        options: [
          'Are the streets here wider than in the old town?',
          'Do the streets here wider than in the old town?',
          'Is the streets here wider than in the old town?',
          'Are the streets here more wide than in the old town?',
        ],
        correctIndex: 0,
        explanation: '“the streets” số nhiều → Are; “wide” ngắn → wider than.',
      },
    ],
  },
  {
    num: 19,
    part: 'Part C · Pronunciation & Stress (Q15–20)',
    prompt: 'Choose the word that differs from the other three in the position of primary stress:',
    options: ['restaurant', 'waterfall', 'grocery', 'delicious'],
    correctIndex: 3,
    explanation:
      'restaurant /ˈrestrɒnt/ (1), waterfall /ˈwɔːtəfɔːl/ (1), grocery /ˈɡrəʊsəri/ (1) đều nhấn âm 1; riêng delicious /dɪˈlɪʃəs/ có đuôi -ious nên trọng âm rơi ngay trước nó → âm 2.',
    memoryTip: 'Đuôi -ious (de-LI-cious) kéo trọng âm rơi vào âm tiết ngay trước nó (âm 2)!',
    drills: [
      {
        prompt: 'Từ “delicious” nhấn trọng âm vào âm tiết thứ mấy?',
        options: ['Âm 2 (de-LI-cious)', 'Âm 1', 'Âm 3', 'Không nhấn'],
        correctIndex: 0,
        explanation: 'de-LI-cious nhấn âm 2.',
      },
      {
        prompt: 'Từ “waterfall” nhấn trọng âm ở âm tiết nào?',
        options: ['Âm 1 (WA-ter-fall)', 'Âm 2', 'Âm 3', 'Không có'],
        correctIndex: 0,
        explanation: 'Danh từ ghép “waterfall” nhấn vào âm đầu tiên.',
      },
      {
        prompt: 'Từ nào có trọng âm rơi vào âm 1?',
        options: ['grocery', 'delicious', 'exciting', 'amazing'],
        correctIndex: 0,
        explanation: '“GRO-ce-ry” nhấn âm 1; ba tính từ kia nhấn âm 2.',
      },
    ],
  },
  {
    num: 20,
    part: 'Part C · Pronunciation & Stress (Q15–20)',
    prompt: 'Choose the word that differs from the other three in the position of primary stress:',
    options: ['fireworks', 'nature', 'around', 'forest'],
    correctIndex: 2,
    explanation:
      'fireworks /ˈfaɪəwɜːks/ (1), nature /ˈneɪtʃə/ (1), forest /ˈfɒrɪst/ (1) đều là danh từ nhấn âm 1; riêng giới từ/trạng từ around /əˈraʊnd/ có âm đầu /ə/ yếu nên nhấn âm 2.',
    memoryTip: 'Chữ “a-” đầu đọc /ə/ (a-ROUND, a-RRIVE, a-BOUT) luôn nhấn âm 2!',
    drills: [
      {
        prompt: 'Từ nào nhấn trọng âm rơi vào âm 2?',
        options: ['around', 'forest', 'nature', 'mountain'],
        correctIndex: 0,
        explanation: 'a-ROUND nhấn âm 2.',
      },
      {
        prompt: 'Từ “fireworks” trong Unit 6 nghĩa là gì?',
        options: ['pháo hoa', 'lửa trại', 'đèn lồng', 'bánh chưng'],
        correctIndex: 0,
        explanation: 'fireworks = pháo hoa (watch fireworks = xem pháo hoa).',
      },
      {
        prompt: 'Chọn từ khác trọng âm: nature, forest, island, about.',
        options: ['about', 'nature', 'forest', 'island'],
        correctIndex: 0,
        explanation: 'a-BOUT nhấn âm 2, ba danh từ kia nhấn âm 1.',
      },
    ],
  },

  // ==================== ADVERTISEMENT CLOZE (21 - 24) ====================
  {
    num: 21,
    part: 'Part C · Advertisement Reading (Q21–24)',
    prompt: `${HA_LONG_AD}\n\nChoose the best option for blank (21): “The bay has hundreds of (21) _______ and hidden caves to discover.”`,
    options: ['island', 'mountain', 'islands', 'deserts'],
    correctIndex: 2,
    explanation:
      'Sau “hundreds of” (hàng trăm) phải là danh từ đếm được SỐ NHIỀU (loại island, mountain). Vịnh Hạ Long nổi tiếng với hàng trăm HÒN ĐẢO (“islands”), không phải sa mạc (“deserts”).',
    memoryTip: 'Hundreds of / Thousands of + N số nhiều; Vịnh Hạ Long → islands & caves!',
    drills: [
      {
        prompt: 'There are thousands of ______ in Ha Long Bay.',
        options: ['islands', 'island', 'deserts', 'desert'],
        correctIndex: 0,
        explanation: 'thousands of + danh từ số nhiều → islands.',
      },
      {
        prompt: 'Từ “hidden caves” nghĩa là gì?',
        options: ['những hang động ẩn giấu', 'những ngọn núi cao', 'những con sông dài', 'những tòa nhà cổ'],
        correctIndex: 0,
        explanation: 'cave = hang động; hidden = ẩn mình.',
      },
      {
        prompt: 'Vịnh Hạ Long thuộc tỉnh nào của Việt Nam?',
        options: ['Quảng Ninh', 'Đà Nẵng', 'Khánh Hoà', 'Kiên Giang'],
        correctIndex: 0,
        explanation: 'Ha Long Bay is in Quang Ninh Province (SGK Unit 5).',
      },
    ],
  },
  {
    num: 22,
    part: 'Part C · Advertisement Reading (Q21–24)',
    prompt: `${HA_LONG_AD}\n\nChoose the best option for blank (22): “The scenery is really beautiful, so you’ll want to (22) ______ all day long!”`,
    options: ['decorate photos', 'do photos', 'take photos', 'make photos'],
    correctIndex: 2,
    explanation:
      'Cụm động từ cố định (collocation): “take photos” = chụp ảnh (không dùng decorate/do/make photos).',
    memoryTip: 'Chụp ảnh = TAKE photos / TAKE pictures!',
    drills: [
      {
        prompt: 'Tourists love to ______ photos of the sunset on the beach.',
        options: ['take', 'do', 'make', 'decorate'],
        correctIndex: 0,
        explanation: 'take photos = chụp ảnh.',
      },
      {
        prompt: 'Cụm từ “go kayaking” trong bài quảng cáo nghĩa là gì?',
        options: ['đi chèo thuyền kayak', 'đi leo núi', 'đi cắm trại', 'đi mua sắm'],
        correctIndex: 0,
        explanation: 'go kayaking = chèo thuyền kayak.',
      },
      {
        prompt: 'Từ “scenery” trong câu “The scenery is really beautiful” nghĩa là gì?',
        options: ['phong cảnh', 'thời tiết', 'đồ ăn', 'khách sạn'],
        correctIndex: 0,
        explanation: 'scenery = phong cảnh thiên nhiên.',
      },
    ],
  },
  {
    num: 23,
    part: 'Part C · Advertisement Reading (Q21–24)',
    prompt: `${HA_LONG_AD}\n\nChoose the best option for blank (23): “Come and see one of the (23) _______ wonders of Viet Nam…”`,
    options: ['unnatural', 'natural', 'nature', 'naturally'],
    correctIndex: 1,
    explanation:
      'Unit 5: Trước danh từ “wonders” cần tính từ “natural” → “natural wonders of Viet Nam” (những kì quan thiên nhiên của Việt Nam).',
    memoryTip: 'Natural wonders of Viet Nam = Kì quan thiên nhiên của Việt Nam!',
    drills: [
      {
        prompt: 'Sau “one of the + (tính từ)”, danh từ “wonders” luôn ở dạng nào?',
        options: ['Số nhiều (wonders)', 'Số ít (wonder)', 'Động từ', 'Trạng từ'],
        correctIndex: 0,
        explanation: 'one of the + N số nhiều (một trong những…).',
      },
      {
        prompt: 'Loại từ của “natural” là gì?',
        options: ['Tính từ (Adjective)', 'Danh từ (Noun)', 'Trạng từ (Adverb)', 'Động từ (Verb)'],
        correctIndex: 0,
        explanation: 'nature (N) → natural (Adj) → naturally (Adv).',
      },
      {
        prompt: 'Đâu KHÔNG phải là kì quan thiên nhiên của Việt Nam (Unit 5)?',
        options: ['Sahara Desert', 'Ha Long Bay', 'Ganh Da Dia', 'Tuan Chau Island'],
        correctIndex: 0,
        explanation: 'Sa mạc Sahara ở châu Phi.',
      },
    ],
  },
  {
    num: 24,
    part: 'Part C · Advertisement Reading (Q21–24)',
    prompt: `${HA_LONG_AD}\n\nChoose the best option for blank (24): “…of Viet Nam (24) _______ your family and friends!”`,
    options: ['for', 'with', 'in', 'to'],
    correctIndex: 1,
    explanation:
      '“with your family and friends” = cùng với gia đình và bạn bè của bạn (giới từ “with” chỉ sự đồng hành).',
    memoryTip: 'Go / Visit / See … WITH your family and friends (cùng với…)!',
    drills: [
      {
        prompt: 'I often play badminton ______ my brother after school.',
        options: ['with', 'in', 'to', 'at'],
        correctIndex: 0,
        explanation: 'play with someone = chơi cùng ai.',
      },
      {
        prompt: 'We are going on a picnic ______ our classmates this Sunday.',
        options: ['with', 'for', 'in', 'at'],
        correctIndex: 0,
        explanation: 'with our classmates = cùng các bạn cùng lớp.',
      },
      {
        prompt: '“Come and see” là dạng câu gì trong quảng cáo du lịch?',
        options: ['Câu mệnh lệnh mời gọi (Imperative)', 'Câu hỏi Yes/No', 'Câu phủ định', 'Câu bị động'],
        correctIndex: 0,
        explanation: 'Động từ nguyên thể đứng đầu câu mời gọi du khách.',
      },
    ],
  },

  // ==================== CLOSEST SENTENCE MEANING & DIALOGUE ORDER (25 - 27) ====================
  {
    num: 25,
    part: 'Part C · Closest Sentence & Dialogue (Q25–27)',
    prompt:
      'Choose the sentence that is closest in meaning to the original sentence:\n“Our neighbourhood has some beautiful camping sites.”',
    options: [
      'There are some beautiful camping sites in our neighbourhood.',
      'There are some beautiful camping sites on our neighbourhood.',
      'There is some beautiful camping sites in our neighbourhood.',
      'There have some beautiful camping sites on our neighbourhood.',
    ],
    correctIndex: 0,
    explanation:
      'Cấu trúc tương đương: “Place + has + N số nhiều” ⇔ “There are + N số nhiều + in + Place”. Vì “some beautiful camping sites” là số nhiều và khu phố dùng giới từ “in” → đáp án A đúng hoàn toàn (không bao giờ dùng “There have”).',
    memoryTip: 'A has + N số nhiều ⇔ There ARE + N số nhiều + IN A (KHÔNG bao giờ viết “There have”)!',
    drills: [
      {
        prompt: '“My town has a big museum.” tương đương câu nào?',
        options: [
          'There is a big museum in my town.',
          'There are a big museum in my town.',
          'There has a big museum in my town.',
          'There is a big museum on my town.',
        ],
        correctIndex: 0,
        explanation: '“a big museum” số ít → There is… in my town.',
      },
      {
        prompt: 'Lỗi sai kinh điển trong đáp án D (“There have…”) là gì?',
        options: ['Tiếng Anh không có cấu trúc “There have/has”, chỉ có “There is/are”.', 'Sai chữ “some”.', 'Sai chữ “beautiful”.', 'Sai chữ “camping”.'],
        correctIndex: 0,
        explanation: 'Luôn dùng There is / There are, tuyệt đối tránh dịch từng từ “There have”.',
      },
      {
        prompt: 'Giới từ đi với “our neighbourhood” là gì?',
        options: ['in', 'on', 'at', 'under'],
        correctIndex: 0,
        explanation: 'in our neighbourhood = trong khu phố của chúng tôi.',
      },
    ],
  },
  {
    num: 26,
    part: 'Part C · Closest Sentence & Dialogue (Q25–27)',
    prompt:
      'Choose the sentence that is closest in meaning to the original sentence:\n“It’s necessary for you to finish your homework before going to school.”',
    options: [
      'You mustn’t finish your homework before going to school.',
      'You must finish your homework before going to school.',
      'You must finishing your homework before going to school.',
      'You must to finish your homework before going to school.',
    ],
    correctIndex: 1,
    explanation:
      'Unit 5 – Modal verb “must”: “It’s necessary for you to + V” (Cần thiết cho bạn làm gì) tương đương “You must + V (nguyên thể, không to, không -ing)” → “You must finish your homework before going to school.”',
    memoryTip: 'It’s necessary for you to V ⇔ You MUST + V nguyên thể!',
    drills: [
      {
        prompt: '“It’s necessary for students to wear uniforms.” tương đương với:',
        options: [
          'Students must wear uniforms.',
          'Students mustn’t wear uniforms.',
          'Students must to wear uniforms.',
          'Students must wearing uniforms.',
        ],
        correctIndex: 0,
        explanation: 'must + wear (nguyên thể).',
      },
      {
        prompt: 'Vì sao đáp án C (“must finishing”) và D (“must to finish”) sai?',
        options: ['Vì sau động từ khuyết thiếu “must” phải là động từ nguyên thể không “to”.', 'Vì thiếu dấu hỏi.', 'Vì sai chữ “homework”.', 'Vì sai chủ ngữ “You”.'],
        correctIndex: 0,
        explanation: 'Modal verbs (must, can, should) + V nguyên thể.',
      },
      {
        prompt: '“You mustn’t…” mang nghĩa gì?',
        options: ['Bạn không được phép (cấm)', 'Bạn phải làm', 'Bạn nên làm', 'Bạn có thể làm'],
        correctIndex: 0,
        explanation: 'mustn’t = cấm tuyệt đối.',
      },
    ],
  },
  {
    num: 27,
    part: 'Part C · Closest Sentence & Dialogue (Q25–27)',
    prompt:
      'Mary and Lan are talking about Lan’s best friend. Choose the correct order of a logical dialogue:\n' +
      'a. Do you have a best friend?\n' +
      'b. She is slim. She has long blond hair and blue eyes.\n' +
      'c. Because she is friendly and nice.\n' +
      'd. Yes, I do. She is my classmate, Trang.\n' +
      'e. What does she look like?\n' +
      'f. Why do you like her?',
    options: ['a-c-b-d-f-e', 'e-b-a-d-f-c', 'f-d-a-b-c-e', 'a-d-e-b-f-c'],
    correctIndex: 3,
    explanation:
      'Ghép 3 cặp hỏi – đáp theo mạch tự nhiên: (a) Do you have a best friend? → (d) Yes, I do. She is my classmate, Trang. → (e) What does she look like? → (b) She is slim. She has long blond hair and blue eyes. → (f) Why do you like her? → (c) Because she is friendly and nice. Thứ tự chuẩn: a – d – e – b – f – c.',
    memoryTip: 'Mẹo sắp xếp hội thoại: Ghép từng cặp Hỏi–Đáp (Do you→Yes, I do; look like→slim/hair; Why→Because)!',
    drills: [
      {
        prompt: 'Câu trả lời khớp với “Why do you like her?” luôn bắt đầu bằng từ nào?',
        options: ['Because…', 'Yes, I do.', 'She is slim.', 'No, I don’t.'],
        correctIndex: 0,
        explanation: 'Hỏi “Why…?” → trả lời “Because…”.',
      },
      {
        prompt: 'Câu trả lời khớp với “Do you have a best friend?” là gì?',
        options: ['Yes, I do. She is my classmate, Trang.', 'Because she is friendly.', 'She has blue eyes.', 'What does she look like?'],
        correctIndex: 0,
        explanation: 'Câu hỏi Yes/No “Do you…?” → “Yes, I do.”',
      },
      {
        prompt: 'Câu trả lời khớp với “What does she look like?” mô tả yếu tố nào?',
        options: ['Ngoại hình (slim, long blond hair, blue eyes)', 'Tính cách', 'Nghề nghiệp', 'Địa chỉ nhà'],
        correctIndex: 0,
        explanation: 'look like = ngoại hình.',
      },
    ],
  },

  // ==================== READING COMPREHENSION: SCHOOL OF THE AIR (28 - 31) ====================
  {
    num: 28,
    part: 'Part C · Reading: School of the Air (Q28–31)',
    prompt: `${SCHOOL_AIR_PASSAGE}\n\nQuestion 28. Students get their lessons from their teachers ______.`,
    options: ['in classrooms', 'through their friends.', 'through post or e-mail', 'through TV network'],
    correctIndex: 2,
    explanation:
      'Dẫn chứng nguyên văn trong đoạn 2: “They get lessons from their teachers through post or e-mail.” → chọn C.',
    memoryTip: 'Gạch chân từ khoá “get lessons from their teachers” → đọc thẳng dòng chứa nó trong bài!',
    drills: [
      {
        prompt: 'Trường “Alice Springs School of the Air” nằm ở nước nào?',
        options: ['Australia (Úc)', 'Viet Nam', 'England', 'Canada'],
        correctIndex: 0,
        explanation: 'Đoạn 1: “…there are over ten of them in Australia.”',
      },
      {
        prompt: 'Học sinh trường “School of the Air” học bài ở đâu?',
        options: ['At their homes (ở nhà)', 'In normal classrooms', 'In a park', 'At the post office'],
        correctIndex: 0,
        explanation: 'Đoạn 2: “…they don’t have normal lessons in classrooms, but they study at their homes.”',
      },
      {
        prompt: 'Từ “through post” trong bài nghĩa là gì?',
        options: ['qua đường bưu điện', 'qua điện thoại', 'qua ti-vi', 'trực tiếp trên lớp'],
        correctIndex: 0,
        explanation: 'post = bưu điện / thư gửi qua bưu điện.',
      },
    ],
  },
  {
    num: 29,
    part: 'Part C · Reading: School of the Air (Q28–31)',
    prompt: `${SCHOOL_AIR_PASSAGE}\n\nQuestion 29. Which of the following is NOT true?`,
    options: [
      'Students can send their homework to the teachers over the internet.',
      'Students can play sports and games.',
      'Students can read books in the library.',
      'Students study five days a week.',
    ],
    correctIndex: 2,
    explanation:
      'Đối chiếu từng câu với đoạn 2:\n– A Đúng (“send their work to the teachers and discuss it over the internet”).\n– B Đúng (“take part in outside classroom activities such as sports and games”).\n– D Đúng (“work five or six hours a day, five days a week”).\n– C KHÔNG ĐÚNG vì học sinh ở xa, họ mượn sách thư viện và sách được gửi qua bưu điện về nhà (“the books arrive by post”), chứ không đến đọc trực tiếp trong thư viện.',
    memoryTip: 'Câu hỏi “NOT true”: Kiểm tra từng đáp án A–D trong bài để loại 3 câu ĐÚNG, tìm câu SAI!',
    drills: [
      {
        prompt: 'Theo bài đọc, sách từ thư viện trường đến tay học sinh bằng cách nào?',
        options: ['By post (qua đường bưu điện)', 'By bus', 'Students walk to the library every day', 'Teachers bring them by plane'],
        correctIndex: 0,
        explanation: '“They can borrow books from the school library, and the books arrive by post.”',
      },
      {
        prompt: 'Học sinh ở trường này học mấy ngày mỗi tuần?',
        options: ['Five days a week', 'Seven days a week', 'Two days a week', 'Three days a week'],
        correctIndex: 0,
        explanation: '“five or six hours a day, five days a week.”',
      },
      {
        prompt: 'Từ “borrow” trong “borrow books from the school library” nghĩa là gì?',
        options: ['mượn', 'bán', 'viết', 'vẽ'],
        correctIndex: 0,
        explanation: 'borrow = mượn (trái nghĩa với lend = cho mượn).',
      },
    ],
  },
  {
    num: 30,
    part: 'Part C · Reading: School of the Air (Q28–31)',
    prompt: `${SCHOOL_AIR_PASSAGE}\n\nQuestion 30. The phrase “take part in” in the passage is CLOSEST in meaning to ____.`,
    options: ['learn', 'study', 'teach', 'join'],
    correctIndex: 3,
    explanation:
      'Cụm động từ “take part in” = tham gia vào, đồng nghĩa trực tiếp với “join” / “participate in”.',
    memoryTip: 'Take part in = Join = Participate in (tham gia)!',
    drills: [
      {
        prompt: 'Students love to ______ in outdoor sports and games.',
        options: ['take part', 'look at', 'listen to', 'put on'],
        correctIndex: 0,
        explanation: 'take part in = tham gia vào.',
      },
      {
        prompt: 'Từ nào đồng nghĩa với “join an English club”?',
        options: ['take part in an English club', 'leave an English club', 'close an English club', 'forget an English club'],
        correctIndex: 0,
        explanation: 'join = take part in.',
      },
      {
        prompt: 'Trong bài đọc, học sinh tham gia hoạt động ngoài lớp học nào?',
        options: ['Sports and games', 'Cooking dinner', 'Watching movies', 'Shopping'],
        correctIndex: 0,
        explanation: '“outside classroom activities such as sports and games.”',
      },
    ],
  },
  {
    num: 31,
    part: 'Part C · Reading: School of the Air (Q28–31)',
    prompt: `${SCHOOL_AIR_PASSAGE}\n\nQuestion 31. What is the passage mainly about?`,
    options: ['A good way of learning', 'Online learning', 'Schools in Australia', 'A special kind of school'],
    correctIndex: 3,
    explanation:
      'Toàn bộ bài đọc giới thiệu về “School of the air” ở Úc — một mô hình trường học đặc biệt dành cho trẻ em sống xa nhau (học tại nhà, nhận bài qua thư/email, mượn sách qua bưu điện) → ý chính chuẩn xác nhất là “A special kind of school” (Một loại hình trường học đặc biệt).',
    memoryTip: 'Tìm ý chính (mainly about): Đọc câu mở đầu + bao quát cả 2 đoạn → “School of the air” = A special kind of school!',
    drills: [
      {
        prompt: 'Alice Springs School of the Air phục vụ khoảng bao nhiêu học sinh?',
        options: ['About 120 children', 'About 10 children', 'About 1,200 children', 'About 50 children'],
        correctIndex: 0,
        explanation: 'Đoạn 1: “…for about 120 children living in Central Australia.”',
      },
      {
        prompt: 'Vì sao học sinh ở trường này không học bình thường trong lớp?',
        options: ['Because they live far from each other.', 'Because they don’t like teachers.', 'Because there are no books.', 'Because it rains every day.'],
        correctIndex: 0,
        explanation: '“Students at this school live far from each other…”',
      },
      {
        prompt: 'Cụm từ “mainly about” trong câu hỏi đọc hiểu nghĩa là gì?',
        options: ['chủ yếu nói về điều gì', 'chi tiết nhỏ nhất là gì', 'từ nào sai chính tả', 'ai là tác giả'],
        correctIndex: 0,
        explanation: 'mainly about = nội dung chính / ý chính của đoạn văn.',
      },
    ],
  },

  // ==================== CLOZE PASSAGE: MIKE IN BANGKOK (32 - 36) ====================
  {
    num: 32,
    part: 'Part C · Cloze Reading: Mike in Bangkok (Q32–36)',
    prompt: `${MIKE_BANGKOK_PASSAGE}\n\nQuestion 32. “…and (32) ______ buses to the centre every five minutes.”`,
    options: ['there have', 'there is', 'there are', 'there has'],
    correctIndex: 2,
    explanation:
      '“buses” là danh từ đếm được số nhiều → dùng “there are” (tuyệt đối không dùng “there have/has”).',
    memoryTip: 'There are + danh từ số nhiều (buses)!',
    drills: [
      {
        prompt: '______ a cinema and a bank on this street.',
        options: ['There is', 'There are', 'There have', 'There has'],
        correctIndex: 0,
        explanation: 'Danh từ đứng gần nhất “a cinema” là số ít → There is.',
      },
      {
        prompt: '______ many buses going to the city centre.',
        options: ['There are', 'There is', 'There have', 'There has'],
        correctIndex: 0,
        explanation: '“many buses” số nhiều → There are.',
      },
      {
        prompt: 'Mike sống ở thành phố nào?',
        options: ['Bangkok', 'Ha Noi', 'London', 'Sydney'],
        correctIndex: 0,
        explanation: 'Câu đầu: “I live in an apartment in Bangkok.”',
      },
    ],
  },
  {
    num: 33,
    part: 'Part C · Cloze Reading: Mike in Bangkok (Q32–36)',
    prompt: `${MIKE_BANGKOK_PASSAGE}\n\nQuestion 33. “The neighbourhood is nice. It has (33) ______.”`,
    options: ['big park', 'beautiful park', 'a park big', 'a big park'],
    correctIndex: 3,
    explanation:
      '“park” là danh từ đếm được số ít nên BẮT BUỘC có mạo từ “a” (loại A, B), và tính từ “big” phải đứng TRƯỚC danh từ “park” (loại C) → “a big park”.',
    memoryTip: 'Trật tự cụm danh từ số ít: a/an + Tính từ + Danh từ (a big park)!',
    drills: [
      {
        prompt: 'Chọn cụm danh từ ĐÚNG trật tự tiếng Anh:',
        options: ['a nice apartment', 'nice apartment', 'an apartment nice', 'a apartment nice'],
        correctIndex: 0,
        explanation: 'a + tính từ (nice) + danh từ (apartment).',
      },
      {
        prompt: 'My school has ______.',
        options: ['a large playground', 'large playground', 'a playground large', 'an large playground'],
        correctIndex: 0,
        explanation: 'a + large + playground.',
      },
      {
        prompt: 'Vì sao đáp án C (“a park big”) sai?',
        options: ['Vì trong tiếng Anh tính từ phải đứng TRƯỚC danh từ, không đứng sau như tiếng Việt.', 'Vì thiếu chữ “the”.', 'Vì “big” là động từ.', 'Vì “park” không đếm được.'],
        correctIndex: 0,
        explanation: 'English order: Adjective + Noun (big park).',
      },
    ],
  },
  {
    num: 34,
    part: 'Part C · Cloze Reading: Mike in Bangkok (Q32–36)',
    prompt: `${MIKE_BANGKOK_PASSAGE}\n\nQuestion 34. “I and my friends (34) _____ around the park after school.”`,
    options: ['often goes cycling', 'go often cycling', 'often go cycling', 'often go cycle'],
    correctIndex: 2,
    explanation:
      'Chủ ngữ số nhiều “I and my friends” → động từ giữ nguyên “go” (loại A). Trạng từ tần suất “often” đứng TRƯỚC động từ thường “go” (loại B). Cụm hoạt động thể thao: “go + V-ing” → “go cycling” (loại D). Đáp án đúng: “often go cycling”.',
    memoryTip: 'Trạng từ tần suất (often) + GO + V-ing (often go cycling / swimming / camping)!',
    drills: [
      {
        prompt: 'My family ______ in the summer.',
        options: ['often goes swimming', 'goes often swimming', 'often go swim', 'often goes swim'],
        correctIndex: 0,
        explanation: 'often đứng trước goes + swimming.',
      },
      {
        prompt: 'Sau “go” chỉ hoạt động ngoài trời (cycling, camping, fishing), động từ thêm đuôi gì?',
        options: ['-ing', '-ed', '-s', 'to + V'],
        correctIndex: 0,
        explanation: 'go cycling, go camping, go hiking, go kayaking.',
      },
      {
        prompt: 'Chủ ngữ “I and my friends” tương đương với đại từ nào?',
        options: ['We (số nhiều)', 'He (số ít)', 'She (số ít)', 'It (số ít)'],
        correctIndex: 0,
        explanation: 'I and my friends = We → động từ không thêm -s/-es.',
      },
    ],
  },
  {
    num: 35,
    part: 'Part C · Cloze Reading: Mike in Bangkok (Q32–36)',
    prompt: `${MIKE_BANGKOK_PASSAGE}\n\nQuestion 35. “There’s a bookstore (35) _____ a big supermarket.”`,
    options: ['next', 'near', 'to', 'in front'],
    correctIndex: 1,
    explanation:
      'Unit 2 & 4 – Prepositions of place: “near” đứng trực tiếp trước danh từ (“near a big supermarket” = gần một siêu thị lớn). “next” thiếu “to”, “in front” thiếu “of” nên đều sai ngữ pháp.',
    memoryTip: 'NEAR + N (không cần to/of); NEXT TO + N; IN FRONT OF + N!',
    drills: [
      {
        prompt: 'My house is ______ a small park.',
        options: ['near', 'next', 'in front', 'between'],
        correctIndex: 0,
        explanation: 'near + a small park.',
      },
      {
        prompt: 'Muốn dùng “next” thay cho “near” trong câu trên, ta phải viết thế nào?',
        options: ['next to a big supermarket', 'next of a big supermarket', 'next in a big supermarket', 'next a big supermarket'],
        correctIndex: 0,
        explanation: 'next to = ngay bên cạnh.',
      },
      {
        prompt: 'Muốn dùng “in front” trong câu trên, ta cần thêm từ nào?',
        options: ['of (in front of)', 'to', 'at', 'with'],
        correctIndex: 0,
        explanation: 'in front of = ở phía trước.',
      },
    ],
  },
  {
    num: 36,
    part: 'Part C · Cloze Reading: Mike in Bangkok (Q32–36)',
    prompt: `${MIKE_BANGKOK_PASSAGE}\n\nQuestion 36. “The only problem is that sometimes the traffic is noisy, (36) ____ it’s not too bad.”`,
    options: ['but', 'so', 'and', 'because'],
    correctIndex: 0,
    explanation:
      'Hai vế có nghĩa tương phản nhẹ: “đôi khi giao thông ồn ào” (tiêu cực) ↔ “nhưng cũng không quá tệ” (tích cực hơn) → dùng liên từ “but” (nhưng).',
    memoryTip: 'Noisy (ồn ào) ↔ not too bad (không quá tệ) → Hai ý trái chiều dùng BUT!',
    drills: [
      {
        prompt: 'The street is narrow, ______ it is very peaceful.',
        options: ['but', 'so', 'because', 'or'],
        correctIndex: 0,
        explanation: 'Hẹp (nhược điểm) nhưng yên bình (ưu điểm) → but.',
      },
      {
        prompt: 'There are lots of trees, ______ the air is very fresh.',
        options: ['so', 'but', 'or', 'because'],
        correctIndex: 0,
        explanation: 'Chỉ kết quả (vì vậy) → so.',
      },
      {
        prompt: 'Mike có thích sống ở khu phố của mình tại Bangkok không?',
        options: ['Yes, he is happy to live there.', 'No, he hates it.', 'He wants to move away immediately.', 'The text doesn’t say.'],
        correctIndex: 0,
        explanation: 'Câu cuối bài: “I’m happy to live here.”',
      },
    ],
  },

  // ==================== REMOVED SENTENCES / PHRASES: TET PASSAGE (37 - 40) ====================
  {
    num: 37,
    part: 'Part C · Text Completion: Tet Holiday (Q37–40)',
    prompt: `Four phrases/sentences have been removed from the text below. Choose the best option for blank (37):\n\n${TET_PASSAGE}`,
    options: TET_OPTIONS,
    correctIndex: 3,
    explanation:
      'Ô trống (37) là câu mở đầu độc lập (viết hoa đầu câu, kết thúc bằng dấu chấm) giới thiệu chủ đề toàn đoạn là Tết Nguyên đán → chọn D: “People celebrate Tet on the first day of the Lunar New Year.”',
    memoryTip: 'Đầu câu có dấu chấm kết thúc → cần một CÂU HOÀN CHỈNH viết hoa giới thiệu chủ đề (D)!',
    drills: [
      {
        prompt: 'Dấu hiệu hình thức nào giúp nhận nhanh (37) không thể chọn A hay C?',
        options: ['Vì A và C không viết hoa chữ cái đầu (chỉ là mệnh đề sau dấu phẩy).', 'Vì A và C quá dài.', 'Vì A và C nói về mùa hè.', 'Vì A và C là câu hỏi.'],
        correctIndex: 0,
        explanation: 'Ô (37) đứng đầu đoạn văn nên bắt buộc viết hoa chữ đầu (chỉ có B hoặc D).',
      },
      {
        prompt: '“Lunar New Year” nghĩa là gì?',
        options: ['Tết Nguyên đán (Năm mới Âm lịch)', 'Tết Dương lịch', 'Tết Trung thu', 'Ngày Quốc khánh'],
        correctIndex: 0,
        explanation: 'Lunar = Âm lịch (theo chu kì Mặt Trăng).',
      },
      {
        prompt: 'Tết Nguyên đán được tổ chức vào ngày nào?',
        options: ['On the first day of the Lunar New Year (Mùng 1 Tết).', 'On December 25th.', 'On September 2nd.', 'On June 1st.'],
        correctIndex: 0,
        explanation: 'Mùng 1 tháng Giêng Âm lịch.',
      },
    ],
  },
  {
    num: 38,
    part: 'Part C · Text Completion: Tet Holiday (Q37–40)',
    prompt: `Choose the best option for blank (38):\n“Some weeks before the New Year, (38) __________. They also buy new clothes.”\n\n${TET_PASSAGE}`,
    options: TET_OPTIONS,
    correctIndex: 2,
    explanation:
      'Mốc thời gian “Some weeks before the New Year” (Vài tuần trước Tết) kết hợp câu liền sau “They also buy new clothes” → việc chuẩn bị nhà cửa trước Tết: C (“the Vietnamese clean their houses and repaint the walls”).',
    memoryTip: 'Some weeks before Tet (trước Tết vài tuần) → dọn dẹp & sơn sửa nhà cửa (C)!',
    drills: [
      {
        prompt: 'Câu “They also buy new clothes” nối tiếp ngay sau (38) giúp xác định chủ ngữ ở (38) là ai?',
        options: ['the Vietnamese (người Việt Nam – số nhiều → “They”)', 'the elders', 'lucky money', 'banh chung'],
        correctIndex: 0,
        explanation: '“They” thay thế cho “the Vietnamese”.',
      },
      {
        prompt: 'Cụm từ “repaint the walls” nghĩa là gì?',
        options: ['sơn lại tường nhà', 'mua quần áo mới', 'gói bánh chưng', 'đốt pháo hoa'],
        correctIndex: 0,
        explanation: 're- (làm lại) + paint (sơn) = sơn sửa lại.',
      },
      {
        prompt: 'Hoạt động nào thường diễn ra 1–2 ngày trước Tết theo bài đọc?',
        options: ['Making “banh chung” and other goodies.', 'Visiting relatives.', 'Receiving lucky money.', 'Going back to school.'],
        correctIndex: 0,
        explanation: '“One or two days before the festival, people make banh chung…”',
      },
    ],
  },
  {
    num: 39,
    part: 'Part C · Text Completion: Tet Holiday (Q37–40)',
    prompt: `Choose the best option for blank (39):\n“On the New Year’s Eve, (39) ___________. Every member of the family should be present during the dinner.”\n\n${TET_PASSAGE}`,
    options: TET_OPTIONS,
    correctIndex: 0,
    explanation:
      'Mốc thời gian “On the New Year’s Eve” (Đêm Giao thừa / Chiều 30 Tết) và câu tiếp theo nhắc tới “during the dinner” (trong bữa tối) → khớp hoàn hảo với A: “the whole family gets together for reunion dinner” (cả gia đình quây quần ăn bữa cơm tất niên/đoàn viên).',
    memoryTip: 'New Year’s Eve + “during the dinner” → reunion dinner (A)!',
    drills: [
      {
        prompt: 'Từ khoá nào ở câu sau (39) giúp khẳng định chắc chắn đáp án A?',
        options: ['during the dinner (trong bữa tối)', 'new clothes', 'red envelopes', 'local farmers'],
        correctIndex: 0,
        explanation: '“reunion dinner” ở (39) nối liền mạch với “the dinner” ở câu sau.',
      },
      {
        prompt: '“Reunion dinner” nghĩa là gì?',
        options: ['bữa cơm đoàn viên / tất niên', 'bữa sáng ở trường', 'bữa trưa ngoài công viên', 'tiệc sinh nhật'],
        correctIndex: 0,
        explanation: 'reunion = sự đoàn tụ, sum họp gia đình.',
      },
      {
        prompt: '“New Year’s Eve” là thời điểm nào?',
        options: ['Đêm Giao thừa (tối cuối cùng của năm cũ)', 'Sáng mùng 1 Tết', 'Mùng 3 Tết', 'Rằm tháng Giêng'],
        correctIndex: 0,
        explanation: 'New Year’s Eve = Đêm Giao thừa.',
      },
    ],
  },
  {
    num: 40,
    part: 'Part C · Text Completion: Tet Holiday (Q37–40)',
    prompt: `Choose the best option for blank (40):\n“On the New Year morning, the young members of the family pay their respects to the elders. (40) ________. Then people go to visit their neighbours, some friends and relatives.”\n\n${TET_PASSAGE}`,
    options: TET_OPTIONS,
    correctIndex: 1,
    explanation:
      'Sáng mùng 1 Tết, con cháu chúc Tết ông bà cha mẹ (“pay their respects to the elders”) → Đổi lại (“In return”), các em nhận được tiền lì xì trong phong bao đỏ → chọn B: “In return they receive lucky money wrapped in red tiny envelopes.”',
    memoryTip: 'Con cháu chúc Tết ông bà → Đổi lại (In return) nhận tiền lì xì phong bao đỏ (B)!',
    drills: [
      {
        prompt: 'Cụm từ “In return” nghĩa là gì?',
        options: ['Đổi lại / Đáp lại', 'Tuy nhiên', 'Trước hết', 'Cuối cùng'],
        correctIndex: 0,
        explanation: 'In return = để đáp lại (chúc Tết → được lì xì).',
      },
      {
        prompt: '“Pay their respects to the elders” nghĩa là gì?',
        options: ['Chúc Tết, bày tỏ lòng kính trọng với người lớn tuổi', 'Đi mua hoa đào', 'Dọn dẹp nhà cửa', 'Nấu bánh chưng'],
        correctIndex: 0,
        explanation: 'elders = ông bà, bậc trưởng bối trong gia đình.',
      },
      {
        prompt: 'Từ “relatives” trong câu cuối bài nghĩa là gì?',
        options: ['họ hàng, người thân', 'hàng xóm', 'bạn cùng lớp', 'khách du lịch'],
        correctIndex: 0,
        explanation: 'relatives = họ hàng; neighbours = hàng xóm.',
      },
    ],
  },
];

export const ENGLISH_PART_C_PRACTICE: Question[] = PRACTICE_SEEDS.map(buildPracticeMcq);
