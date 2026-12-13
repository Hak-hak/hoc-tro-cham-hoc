import { Question, RemedialQuestion } from '../types';

interface SimpleMcqSeed {
  num: number;
  part: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  memoryTip: string;
  drills: [
    { prompt: string; options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3; explanation: string },
    { prompt: string; options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3; explanation: string },
    { prompt: string; options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3; explanation: string },
  ];
}

function buildMcq(seed: SimpleMcqSeed): Question {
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
    remedial,
  };
}

const PART_B1_SEEDS: SimpleMcqSeed[] = [
  // ==================== PHONETICS (1 - 10) ====================
  {
    num: 1,
    part: 'Part B · Pronunciation (Câu 1–10)',
    prompt: 'Choose the word whose underlined part differs from the other three in pronunciation: (âm cuối -s)',
    options: ['rubber[s]', 'lamp[s]', 'book[s]', 'flat[s]'],
    correctIndex: 0,
    explanation:
      'Theo SGK Tiếng Anh 6 Global Success (Unit 2 – Sounds /s/ and /z/): Đuôi -s đọc là /s/ sau âm vô thanh /p, k, t, f, θ/ (lamps, books, flats). Trong “rubbers”, -s đứng sau âm hữu thanh nên đọc là /z/.',
    memoryTip: 'Mẹo đọc đuôi -s là /s/: “Phải Kính Trọng Pháp Thuật” (/p, k, t, f, θ/)!',
    drills: [
      {
        prompt: 'Từ nào có đuôi -s phát âm là /s/?',
        options: ['cats', 'dogs', 'pens', 'beds'],
        correctIndex: 0,
        explanation: '“cat” kết thúc bằng /t/ nên “cats” đọc đuôi /s/.',
      },
      {
        prompt: 'Từ nào có đuôi -s phát âm là /z/?',
        options: ['rulers', 'books', 'clocks', 'cups'],
        correctIndex: 0,
        explanation: '“rulers” có âm hữu thanh trước -s nên đọc /z/.',
      },
      {
        prompt: 'Chọn từ khác loại về cách phát âm đuôi -s: sinks, lamps, chairs, desks.',
        options: ['chairs', 'sinks', 'lamps', 'desks'],
        correctIndex: 0,
        explanation: '“chairs” đọc /z/, ba từ còn lại đọc /s/.',
      },
    ],
  },
  {
    num: 2,
    part: 'Part B · Pronunciation (Câu 1–10)',
    prompt: 'Choose the word whose underlined part differs from the other three in pronunciation: (nguyên âm a)',
    options: ['f[a]ther', 'sm[a]rt', 'cl[a]ss', 'sh[a]re'],
    correctIndex: 3,
    explanation:
      'SGK Tiếng Anh 6 Global Success (Unit 1): father /ˈfɑːðə/, smart /smɑːt/, class /klɑːs/ đều đọc âm /ɑː/; riêng share /ʃeə/ đọc âm /eə/.',
    memoryTip: 'Father – Smart – Class đều là /ɑː/ dài; Share đọc /eə/!',
    drills: [
      {
        prompt: 'Từ nào có chữ “a” phát âm là /ɑː/?',
        options: ['art', 'hat', 'cat', 'care'],
        correctIndex: 0,
        explanation: '“art” đọc /ɑːt/.',
      },
      {
        prompt: 'Từ nào có chữ “a” phát âm KHÁC với “class, fast, park”?',
        options: ['care', 'farm', 'start', 'arm'],
        correctIndex: 0,
        explanation: '“care” đọc /keə/, còn lại là /ɑː/.',
      },
      {
        prompt: 'Cặp âm trọng tâm Unit 1 Tiếng Anh 6 là gì?',
        options: ['/ɑː/ và /ʌ/', '/s/ và /z/', '/b/ và /p/', '/t/ và /d/'],
        correctIndex: 0,
        explanation: 'Unit 1 học phát âm /ɑː/ (smart, art) và /ʌ/ (subject, study).',
      },
    ],
  },
  {
    num: 3,
    part: 'Part B · Pronunciation (Câu 1–10)',
    prompt: 'Choose the word whose underlined part differs from the other three in pronunciation: (nguyên âm u)',
    options: ['comp[u]ter', 'l[u]nch', 'calc[u]lator', '[u]niform'],
    correctIndex: 1,
    explanation:
      'SGK Tiếng Anh 6 Global Success (Unit 1): computer /kəmˈpjuːtə/, calculator /ˈkælkjuleɪtə/, uniform /ˈjuːnɪfɔːm/ có “u” đọc là /juː/ hoặc /ju/; riêng lunch /lʌntʃ/ đọc là /ʌ/.',
    memoryTip: 'Lunch, study, subject, compass đều mang âm /ʌ/ (Unit 1)!',
    drills: [
      {
        prompt: 'Từ nào có “u” phát âm là /ʌ/?',
        options: ['subject', 'student', 'music', 'unit'],
        correctIndex: 0,
        explanation: '“subject” đọc /ˈsʌbdʒɪkt/ (âm /ʌ/).',
      },
      {
        prompt: 'Từ nào phát âm chữ “u” khác nhóm: sun, fun, study, uniform?',
        options: ['uniform', 'sun', 'fun', 'study'],
        correctIndex: 0,
        explanation: '“uniform” đọc /juː/, ba từ còn lại đọc /ʌ/.',
      },
      {
        prompt: 'Từ “rubber” có chữ “u” phát âm là âm nào?',
        options: ['/ʌ/', '/juː/', '/ɑː/', '/iː/'],
        correctIndex: 0,
        explanation: '“rubber” đọc /ˈrʌbə/ (âm /ʌ/).',
      },
    ],
  },
  {
    num: 4,
    part: 'Part B · Pronunciation (Câu 1–10)',
    prompt: 'Choose the word whose underlined part differs from the other three in pronunciation: (nguyên âm i)',
    options: ['p[i]cture', 'm[i]nute', 'b[i]cycle', 'l[i]sten'],
    correctIndex: 2,
    explanation:
      'picture /ˈpɪktʃə/, minute /ˈmɪnɪt/, listen /ˈlɪsn/ có “i” đọc là /ɪ/; riêng bicycle /ˈbaɪsɪkl/ có chữ “i” đầu tiên đọc là /aɪ/.',
    memoryTip: 'Picture – Minute – Listen = /ɪ/ ngắn; Bicycle = /aɪ/!',
    drills: [
      {
        prompt: 'Từ nào có chữ “i” phát âm là /aɪ/?',
        options: ['ride', 'big', 'sit', 'milk'],
        correctIndex: 0,
        explanation: '“ride” đọc /raɪd/.',
      },
      {
        prompt: 'Từ nào có chữ “i” phát âm là /ɪ/?',
        options: ['kitchen', 'nice', 'kite', 'bike'],
        correctIndex: 0,
        explanation: '“kitchen” đọc /ˈkɪtʃɪn/.',
      },
      {
        prompt: 'Chọn từ khác loại: live, river, city, island.',
        options: ['island', 'live', 'river', 'city'],
        correctIndex: 0,
        explanation: '“island” đọc /ˈaɪlənd/ (âm /aɪ/), các từ kia đọc /ɪ/.',
      },
    ],
  },
  {
    num: 5,
    part: 'Part B · Pronunciation (Câu 1–10)',
    prompt: 'Choose the word whose underlined part differs from the other three in pronunciation: (chữ s)',
    options: ['bu[s]y', '[s]uncream', '[s]econd', '[s]cissors'],
    correctIndex: 0,
    explanation:
      'suncream /ˈsʌnkriːm/, second /ˈsekənd/ và âm đầu sc- trong scissors /ˈsɪzəz/ đều đọc là /s/; riêng busy /ˈbɪzi/ có “s” đọc là /z/.',
    memoryTip: 'Busy /ˈbɪzi/ có “s” đọc thành /z/ (giống music, desert)!',
    drills: [
      {
        prompt: 'Từ nào có chữ “s” phát âm là /z/?',
        options: ['music', 'sofa', 'school', 'sun'],
        correctIndex: 0,
        explanation: '“music” đọc /ˈmjuːzɪk/.',
      },
      {
        prompt: 'Từ nào có chữ “s” đầu đọc là /s/?',
        options: ['suncream', 'busy', 'easy', 'noisy'],
        correctIndex: 0,
        explanation: '“suncream” bắt đầu bằng /s/, ba từ kia có -s- đọc /z/.',
      },
      {
        prompt: 'Từ “noisy” có chữ “s” phát âm là gì?',
        options: ['/z/', '/s/', '/ʃ/', '/tʃ/'],
        correctIndex: 0,
        explanation: '“noisy” đọc /ˈnɔɪzi/ (âm /z/).',
      },
    ],
  },
  {
    num: 6,
    part: 'Part B · Pronunciation (Câu 1–10)',
    prompt: 'Choose the word whose underlined part differs from the other three in pronunciation: (âm cuối -s)',
    options: ['lamp[s]', 'cat[s]', 'desk[s]', 'telephone[s]'],
    correctIndex: 3,
    explanation:
      'lamps /læmps/, cats /kæts/, desks /desks/ đều đọc đuôi /s/ (sau /p, t, k/); riêng telephones /ˈtelɪfəʊnz/ có âm /n/ hữu thanh nên đọc đuôi /z/.',
    memoryTip: 'Sau /n/ (telephones, pens, kitchens) đuôi -s luôn đọc /z/!',
    drills: [
      {
        prompt: 'Từ nào có đuôi -s đọc là /z/?',
        options: ['rooms', 'caps', 'hats', 'books'],
        correctIndex: 0,
        explanation: 'Sau /m/ hữu thanh đọc /z/.',
      },
      {
        prompt: 'Từ nào có đuôi -s đọc là /s/?',
        options: ['clocks', 'beds', 'tables', 'windows'],
        correctIndex: 0,
        explanation: 'Sau /k/ vô thanh đọc /s/.',
      },
      {
        prompt: 'Trong các từ sau, từ nào đuôi -s phát âm KHÁC: maps, desks, flats, bags?',
        options: ['bags', 'maps', 'desks', 'flats'],
        correctIndex: 0,
        explanation: '“bags” đọc /z/, ba từ còn lại đọc /s/.',
      },
    ],
  },
  {
    num: 7,
    part: 'Part B · Pronunciation (Câu 1–10)',
    prompt: 'Choose the word whose underlined part differs from the other three in pronunciation: (đuôi -s/-es)',
    options: ['table[s]', 'fridg[es]', 'watch[es]', 'hous[es]'],
    correctIndex: 0,
    explanation:
      'fridges /ˈfrɪdʒɪz/, watches /ˈwɒtʃɪz/, houses /ˈhaʊzɪz/ đều có đuôi đọc là /ɪz/ (sau âm gió /dʒ, tʃ, s-z/). Riêng tables /ˈteɪblz/ đọc là /z/.',
    memoryTip: 'Đuôi -es sau ch, sh, s, x, z, ge/ce đọc là /ɪz/ (watches, fridges, houses)!',
    drills: [
      {
        prompt: 'Từ nào có đuôi -es phát âm là /ɪz/?',
        options: ['boxes', 'tables', 'chairs', 'sofas'],
        correctIndex: 0,
        explanation: '“box” kết thúc bằng /ks/ nên “boxes” đọc /ˈbɒksɪz/.',
      },
      {
        prompt: 'Từ nào KHÔNG phát âm đuôi là /ɪz/?',
        options: ['doors', 'classes', 'buses', 'dishes'],
        correctIndex: 0,
        explanation: '“doors” đọc /z/, ba từ kia đọc /ɪz/.',
      },
      {
        prompt: 'Cách phát âm đuôi -es trong “houses” là gì?',
        options: ['/ɪz/', '/s/', '/z/', '/t/'],
        correctIndex: 0,
        explanation: '“houses” đọc /ˈhaʊzɪz/.',
      },
    ],
  },
  {
    num: 8,
    part: 'Part B · Pronunciation (Câu 1–10)',
    prompt: 'Choose the word whose underlined part differs from the other three in pronunciation: (nhóm chữ ea)',
    options: ['w[ea]ther', 'h[ea]vy', 'p[ea]ceful', 'r[ea]dy'],
    correctIndex: 2,
    explanation:
      'weather /ˈweðə/, heavy /ˈhevi/, ready /ˈredi/ có “ea” đọc là /e/; riêng peaceful /ˈpiːsfl/ có “ea” đọc là /iː/ (Unit 4 – Sounds /ɪ/ and /iː/).',
    memoryTip: 'Peaceful, beach, cheap, clean = /iː/ dài; Weather, heavy, ready, bread = /e/!',
    drills: [
      {
        prompt: 'Từ nào có “ea” phát âm là /iː/?',
        options: ['cheap', 'bread', 'head', 'heavy'],
        correctIndex: 0,
        explanation: '“cheap” đọc /tʃiːp/ (âm /iː/).',
      },
      {
        prompt: 'Từ nào có “ea” phát âm là /e/?',
        options: ['bread', 'beach', 'sea', 'tea'],
        correctIndex: 0,
        explanation: '“bread” đọc /bred/ (âm /e/).',
      },
      {
        prompt: 'Cặp âm trọng tâm Unit 4 Tiếng Anh 6 là gì?',
        options: ['/ɪ/ và /iː/', '/ɑː/ và /ʌ/', '/b/ và /p/', '/s/ và /z/'],
        correctIndex: 0,
        explanation: 'Unit 4 luyện phân biệt /ɪ/ ngắn (noisy, historic) và /iː/ dài (peaceful, cheap).',
      },
    ],
  },
  {
    num: 9,
    part: 'Part B · Pronunciation (Câu 1–10)',
    prompt: 'Choose the word whose underlined part differs from the other three in pronunciation: (nhóm chữ ou)',
    options: ['surr[ou]nd', 'ar[ou]nd', 'c[ou]ntry', 'ab[ou]t'],
    correctIndex: 2,
    explanation:
      'surround /səˈraʊnd/, around /əˈraʊnd/, about /əˈbaʊt/ đều đọc “ou” là /aʊ/; riêng country /ˈkʌntri/ đọc là /ʌ/.',
    memoryTip: 'Country, cousin, young có “ou” đọc là /ʌ/!',
    drills: [
      {
        prompt: 'Từ nào có “ou” phát âm là /ʌ/?',
        options: ['cousin', 'house', 'mountain', 'south'],
        correctIndex: 0,
        explanation: '“cousin” đọc /ˈkʌzn/.',
      },
      {
        prompt: 'Từ nào có “ou” phát âm KHÁC: house, mouse, loud, country?',
        options: ['country', 'house', 'mouse', 'loud'],
        correctIndex: 0,
        explanation: '“country” đọc /ʌ/, ba từ còn lại đọc /aʊ/.',
      },
      {
        prompt: 'Từ “mountain” có “ou” phát âm là gì?',
        options: ['/aʊ/', '/ʌ/', '/uː/', '/ɔː/'],
        correctIndex: 0,
        explanation: '“mountain” đọc /ˈmaʊntən/.',
      },
    ],
  },
  {
    num: 10,
    part: 'Part B · Pronunciation (Câu 1–10)',
    prompt: 'Choose the word whose underlined part differs from the other three in pronunciation: (nhóm chữ ch)',
    options: ['mu[ch]', 's[ch]ool', '[ch]air', 'bea[ch]'],
    correctIndex: 1,
    explanation:
      'much /mʌtʃ/, chair /tʃeə/, beach /biːtʃ/ có “ch” đọc là /tʃ/; riêng school /skuːl/ có “ch” đọc là /k/.',
    memoryTip: 'School, chemistry, Christmas có “ch” đọc thành /k/!',
    drills: [
      {
        prompt: 'Từ nào có “ch” đọc là /k/?',
        options: ['Christmas', 'chicken', 'teacher', 'kitchen'],
        correctIndex: 0,
        explanation: '“Christmas” đọc /ˈkrɪsməs/.',
      },
      {
        prompt: 'Từ nào có “ch” đọc là /tʃ/?',
        options: ['cheeks', 'school', 'chemistry', 'ache'],
        correctIndex: 0,
        explanation: '“cheeks” đọc /tʃiːks/.',
      },
      {
        prompt: 'Chọn từ khác loại về âm “ch”: watch, lunch, school, bench.',
        options: ['school', 'watch', 'lunch', 'bench'],
        correctIndex: 0,
        explanation: '“school” đọc /k/, còn lại đọc /tʃ/.',
      },
    ],
  },

  // ==================== PRIMARY STRESS (11 - 16) ====================
  {
    num: 11,
    part: 'Part B · Primary Stress (Câu 11–16)',
    prompt: 'Choose the word whose primary stress differs from the other three:',
    options: ['modern', 'quiet', 'boring', 'explore'],
    correctIndex: 3,
    explanation:
      'modern /ˈmɒdn/ (1), quiet /ˈkwaɪət/ (1), boring /ˈbɔːrɪŋ/ (1) đều là tính từ 2 âm tiết nhấn âm 1; riêng động từ explore /ɪkˈsplɔː/ nhấn âm 2.',
    memoryTip: 'Quy tắc vàng từ 2 âm tiết: Danh từ & Tính từ → thường âm 1; Động từ → thường âm 2!',
    drills: [
      {
        prompt: 'Từ nào nhấn trọng âm rơi vào âm tiết thứ 2?',
        options: ['explore', 'peaceful', 'narrow', 'quiet'],
        correctIndex: 0,
        explanation: 'Động từ “ex-PLORE” nhấn âm 2.',
      },
      {
        prompt: 'Từ “modern” nhấn trọng âm vào âm tiết thứ mấy?',
        options: ['Âm 1 (MO-dern)', 'Âm 2 (mo-DERN)', 'Âm 3', 'Không có trọng âm'],
        correctIndex: 0,
        explanation: 'Tính từ 2 âm tiết “modern” nhấn âm 1.',
      },
      {
        prompt: 'Chọn từ khác trọng âm: sunny, friendly, active, begin.',
        options: ['begin', 'sunny', 'friendly', 'active'],
        correctIndex: 0,
        explanation: '“be-GIN” nhấn âm 2, ba tính từ còn lại nhấn âm 1.',
      },
    ],
  },
  {
    num: 12,
    part: 'Part B · Primary Stress (Câu 11–16)',
    prompt: 'Choose the word whose primary stress differs from the other three:',
    options: ['enjoy', 'gather', 'decide', 'arrive'],
    correctIndex: 1,
    explanation:
      'enjoy /ɪnˈdʒɔɪ/ (2), decide /dɪˈsaɪd/ (2), arrive /əˈraɪv/ (2) nhấn âm 2; riêng gather /ˈɡæðə/ (âm cuối -er yếu /ə/) nhấn âm 1.',
    memoryTip: 'Đuôi -er (/ə/) không nhận trọng âm → GA-ther nhấn âm 1!',
    drills: [
      {
        prompt: 'Từ nào nhấn trọng âm rơi vào âm tiết thứ 1?',
        options: ['gather', 'decide', 'arrive', 'enjoy'],
        correctIndex: 0,
        explanation: '“GA-ther” nhấn âm 1 vì âm 2 là âm yếu /ə/.',
      },
      {
        prompt: 'Từ “arrive” nhấn trọng âm ở âm tiết nào?',
        options: ['Âm 2 (ar-RIVE)', 'Âm 1 (AR-rive)', 'Âm 3', 'Cả hai âm'],
        correctIndex: 0,
        explanation: 'Âm đầu /ə/ yếu nên trọng âm rơi vào âm 2.',
      },
      {
        prompt: 'Chọn từ khác trọng âm: listen, open, visit, enjoy.',
        options: ['enjoy', 'listen', 'open', 'visit'],
        correctIndex: 0,
        explanation: '“en-JOY” nhấn âm 2; ba động từ kia có âm 2 yếu nên nhấn âm 1.',
      },
    ],
  },
  {
    num: 13,
    part: 'Part B · Primary Stress (Câu 11–16)',
    prompt: 'Choose the word whose primary stress differs from the other three:',
    options: ['singer', 'receive', 'programme', 'lyrics'],
    correctIndex: 1,
    explanation:
      'singer /ˈsɪŋə/ (1), programme /ˈprəʊɡræm/ (1), lyrics /ˈlɪrɪks/ (1) đều là danh từ 2 âm tiết nhấn âm 1; riêng động từ receive /rɪˈsiːv/ nhấn âm 2.',
    memoryTip: 'Danh từ 2 âm tiết (singer, programme, lyrics) → âm 1; Động từ receive → âm 2!',
    drills: [
      {
        prompt: 'Từ nào nhấn âm 2?',
        options: ['receive', 'teacher', 'singer', 'worker'],
        correctIndex: 0,
        explanation: '“re-CEIVE” nhấn âm 2.',
      },
      {
        prompt: 'Từ “programme” nhấn trọng âm ở âm tiết nào?',
        options: ['Âm 1', 'Âm 2', 'Âm 3', 'Không nhấn'],
        correctIndex: 0,
        explanation: '“PRO-gramme” nhấn âm 1.',
      },
      {
        prompt: 'Chọn từ khác trọng âm: music, concert, singer, prepare.',
        options: ['prepare', 'music', 'concert', 'singer'],
        correctIndex: 0,
        explanation: '“pre-PARE” nhấn âm 2.',
      },
    ],
  },
  {
    num: 14,
    part: 'Part B · Primary Stress (Câu 11–16)',
    prompt: 'Choose the word whose primary stress differs from the other three:',
    options: ['noisy', 'happy', 'famous', 'enjoy'],
    correctIndex: 3,
    explanation:
      'noisy /ˈnɔɪzi/ (1), happy /ˈhæpi/ (1), famous /ˈfeɪməs/ (1) đều là tính từ 2 âm tiết nhấn âm 1; riêng động từ enjoy /ɪnˈdʒɔɪ/ nhấn âm 2.',
    memoryTip: 'Noisy – Happy – Famous (tính từ) = âm 1; Enjoy (động từ) = âm 2!',
    drills: [
      {
        prompt: 'Từ nào nhấn âm 2?',
        options: ['enjoy', 'noisy', 'happy', 'famous'],
        correctIndex: 0,
        explanation: '“en-JOY” nhấn âm 2.',
      },
      {
        prompt: 'Từ “famous” nhấn trọng âm vào âm tiết thứ mấy?',
        options: ['Âm 1', 'Âm 2', 'Âm 3', 'Không có'],
        correctIndex: 0,
        explanation: '“FA-mous” có đuôi -ous nhẹ nên nhấn âm 1.',
      },
      {
        prompt: 'Chọn từ có trọng âm giống “noisy”: clever, relax, invite, decide.',
        options: ['clever', 'relax', 'invite', 'decide'],
        correctIndex: 0,
        explanation: '“CLE-ver” nhấn âm 1 giống “NOI-sy”.',
      },
    ],
  },
  {
    num: 15,
    part: 'Part B · Primary Stress (Câu 11–16)',
    prompt: 'Choose the word whose primary stress differs from the other three:',
    options: ['weather', 'birthday', 'boring', 'expect'],
    correctIndex: 3,
    explanation:
      'weather /ˈweðə/ (1), birthday /ˈbɜːθdeɪ/ (1), boring /ˈbɔːrɪŋ/ (1) nhấn âm 1; riêng động từ expect /ɪkˈspekt/ nhấn âm 2.',
    memoryTip: 'Tiền tố ex- trong động từ (expect, explore, explain) → thường nhấn âm 2!',
    drills: [
      {
        prompt: 'Từ nào nhấn âm 2?',
        options: ['expect', 'weather', 'summer', 'winter'],
        correctIndex: 0,
        explanation: '“ex-PECT” nhấn âm 2.',
      },
      {
        prompt: 'Từ ghép “birthday” nhấn trọng âm vào đâu?',
        options: ['Âm 1 (BIRTH-day)', 'Âm 2 (birth-DAY)', 'Âm 3', 'Không nhấn'],
        correctIndex: 0,
        explanation: 'Danh từ ghép thường nhấn vào thành phần đầu (BIRTH-day, CLASS-room).',
      },
      {
        prompt: 'Chọn từ khác trọng âm: homework, notebook, textbook, explain.',
        options: ['explain', 'homework', 'notebook', 'textbook'],
        correctIndex: 0,
        explanation: '“ex-PLAIN” nhấn âm 2, các danh từ ghép nhấn âm 1.',
      },
    ],
  },
  {
    num: 16,
    part: 'Part B · Primary Stress (Câu 11–16)',
    prompt: 'Choose the word whose primary stress differs from the other three:',
    options: ['crowded', 'pricey', 'pretty', 'relax'],
    correctIndex: 3,
    explanation:
      'crowded /ˈkraʊdɪd/ (1), pricey /ˈpraɪsi/ (1), pretty /ˈprɪti/ (1) đều là tính từ 2 âm tiết nhấn âm 1; riêng động từ relax /rɪˈlæks/ nhấn âm 2.',
    memoryTip: 'Crowded – Pricey – Pretty (tính từ) = âm 1; Relax (động từ) = âm 2!',
    drills: [
      {
        prompt: 'Từ nào nhấn âm 2?',
        options: ['relax', 'crowded', 'pretty', 'busy'],
        correctIndex: 0,
        explanation: '“re-LAX” nhấn âm 2.',
      },
      {
        prompt: 'Từ “crowded” nhấn âm thứ mấy?',
        options: ['Âm 1 (CROW-ded)', 'Âm 2', 'Âm 3', 'Cả hai'],
        correctIndex: 0,
        explanation: 'Đuôi -ed không làm thay đổi trọng âm gốc “crowd”.',
      },
      {
        prompt: 'Chọn từ khác trọng âm: quiet, narrow, heavy, repeat.',
        options: ['repeat', 'quiet', 'narrow', 'heavy'],
        correctIndex: 0,
        explanation: '“re-PEAT” nhấn âm 2.',
      },
    ],
  },

  // ==================== GRAMMAR & VOCABULARY (17 - 55) ====================
  {
    num: 17,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Her children must wear ______ when they go to school.',
    options: ['coat', 'jeans', 'uniform', 'T-shirt'],
    correctIndex: 2,
    explanation:
      'SGK Tiếng Anh 6 Global Success (Unit 1 – My new school): Học sinh đi học phải mặc đồng phục (“wear uniform” / “school uniform”).',
    memoryTip: 'Go to school → wear uniform (mặc đồng phục)!',
    drills: [
      {
        prompt: 'Students usually wear a school ______ on Mondays.',
        options: ['uniform', 'bed', 'sofa', 'wardrobe'],
        correctIndex: 0,
        explanation: 'school uniform = đồng phục học sinh.',
      },
      {
        prompt: 'Từ nào chỉ “bút chì” trong đồ dùng học tập Unit 1?',
        options: ['pencil', 'compass', 'rubber', 'ruler'],
        correctIndex: 0,
        explanation: 'pencil = bút chì, compass = com-pa, rubber = cục tẩy, ruler = thước kẻ.',
      },
      {
        prompt: 'We use a ______ to calculate numbers in Maths class.',
        options: ['calculator', 'pencil case', 'school bag', 'notebook'],
        correctIndex: 0,
        explanation: 'calculator = máy tính cầm tay.',
      },
    ],
  },
  {
    num: 18,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Look at him! He ______ morning exercise with his father.',
    options: ['does', 'is doing', 'learns', 'is learning'],
    correctIndex: 1,
    explanation:
      'Cụm từ cố định (Unit 1): “do morning exercise” (tập thể dục buổi sáng). Dấu hiệu “Look at him!” báo thì Hiện tại tiếp diễn (Unit 3): S + am/is/are + V-ing → “He is doing”.',
    memoryTip: 'Look! / Listen! / Now / At the moment → Hiện tại tiếp diễn (am/is/are + V-ing) + DO exercise!',
    drills: [
      {
        prompt: 'Listen! The students ______ an English song.',
        options: ['are singing', 'sing', 'sings', 'is singing'],
        correctIndex: 0,
        explanation: '“Listen!” là dấu hiệu thì Hiện tại tiếp diễn.',
      },
      {
        prompt: 'Động từ nào đi với “homework / judo / exercise”?',
        options: ['do', 'play', 'have', 'study'],
        correctIndex: 0,
        explanation: 'Unit 1: do homework, do judo, do morning exercise.',
      },
      {
        prompt: 'Look! Mai ______ her bicycle to school.',
        options: ['is riding', 'rides', 'ride', 'are riding'],
        correctIndex: 0,
        explanation: 'Chủ ngữ số ít “Mai” + is riding.',
      },
    ],
  },
  {
    num: 19,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'My brother ______ piano very skillfully.',
    options: ['plays', 'does', 'has', 'studies'],
    correctIndex: 0,
    explanation:
      'Unit 1: “play” đi với nhạc cụ và thể thao (play the piano/piano, play football, play music). Chủ ngữ số ít “My brother” ở thì hiện tại đơn thêm -s → “plays”.',
    memoryTip: 'PLAY + thể thao / nhạc cụ; DO + judo / homework / exercise; HAVE + lessons / lunch; STUDY + môn học!',
    drills: [
      {
        prompt: 'Nam ______ football with his classmates every afternoon.',
        options: ['plays', 'does', 'has', 'studies'],
        correctIndex: 0,
        explanation: 'play football + chủ ngữ số ít → plays.',
      },
      {
        prompt: 'We ______ English and History on Tuesday.',
        options: ['have', 'play', 'do', 'go'],
        correctIndex: 0,
        explanation: 'have / study + tên môn học (have English).',
      },
      {
        prompt: 'She ______ physics and science very well.',
        options: ['studies', 'plays', 'does', 'takes'],
        correctIndex: 0,
        explanation: 'study + môn học; chủ ngữ “She” → studies.',
      },
    ],
  },
  {
    num: 20,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: '______ dinner at home at the moment?',
    options: ['Do they have', 'Are they', 'Are they having', 'Do they having'],
    correctIndex: 2,
    explanation:
      'Dấu hiệu “at the moment” (ngay lúc này) dùng thì Hiện tại tiếp diễn dạng câu hỏi: Am/Is/Are + S + V-ing? → “Are they having dinner…?”',
    memoryTip: 'Câu hỏi Hiện tại tiếp diễn: Am / Is / Are + S + V-ing?',
    drills: [
      {
        prompt: '______ Phong ______ his homework right now?',
        options: ['Is – doing', 'Does – doing', 'Are – doing', 'Is – do'],
        correctIndex: 0,
        explanation: '“right now” → Is + Phong + doing.',
      },
      {
        prompt: 'What ______ you ______ at the moment?',
        options: ['are – doing', 'do – doing', 'is – doing', 'do – do'],
        correctIndex: 0,
        explanation: 'Chủ ngữ “you” đi với “are + V-ing”.',
      },
      {
        prompt: 'They ______ lunch in the school canteen now.',
        options: ['are having', 'have', 'is having', 'has'],
        correctIndex: 0,
        explanation: '“have lunch” chia tiếp diễn khi đang diễn ra: are having.',
      },
    ],
  },
  {
    num: 21,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'You should put ______ your warm clothes now because the weather is so cold.',
    options: ['on', 'at', 'up', 'away'],
    correctIndex: 0,
    explanation:
      'Cụm động từ “put on” nghĩa là “mặc vào / đội vào / đi (giày) vào” (trái nghĩa với “take off” – cởi ra).',
    memoryTip: 'Put ON = mặc vào ↔ Take OFF = cởi ra!',
    drills: [
      {
        prompt: 'It is sunny outside. Remember to put ______ your hat and suncream.',
        options: ['on', 'off', 'away', 'at'],
        correctIndex: 0,
        explanation: 'put on = đội mũ / thoa kem.',
      },
      {
        prompt: 'Please take ______ your shoes before entering the room.',
        options: ['off', 'on', 'in', 'up'],
        correctIndex: 0,
        explanation: 'take off = cởi giày/áo.',
      },
      {
        prompt: 'Cụm từ “put away” có nghĩa là gì?',
        options: ['cất đi / dọn gọn', 'mặc vào', 'tắt đèn', 'đi bộ'],
        correctIndex: 0,
        explanation: 'put away = cất đồ gọn gàng vào chỗ cũ.',
      },
    ],
  },
  {
    num: 22,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Would you like ______ water?',
    options: ['some', 'any', 'many', 'few'],
    correctIndex: 0,
    explanation:
      'SGK Tiếng Anh 6 Global Success (Unit 5 – Countable & Uncountable nouns): Trong câu mời lịch sự “Would you like…?” hoặc lời đề nghị, ta dùng “some” (không dùng “any”). “water” không đếm được nên loại many/few.',
    memoryTip: 'Câu hỏi thường dùng ANY, nhưng câu mời “Would you like…?” luôn dùng SOME!',
    drills: [
      {
        prompt: 'Would you like ______ tea or coffee?',
        options: ['some', 'any', 'many', 'a'],
        correctIndex: 0,
        explanation: 'Lời mời lịch sự “Would you like…?” → dùng “some”.',
      },
      {
        prompt: 'Do we have ______ sugar left in the jar?',
        options: ['any', 'many', 'a few', 'a'],
        correctIndex: 0,
        explanation: 'Câu hỏi thông thường dùng “any” với danh từ không đếm được.',
      },
      {
        prompt: 'Can I have ______ orange juice, please?',
        options: ['some', 'many', 'few', 'an'],
        correctIndex: 0,
        explanation: 'Lời yêu cầu lịch sự “Can I have…?” → dùng “some”.',
      },
    ],
  },
  {
    num: 23,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'There isn’t ______ milk left in the fridge.',
    options: ['few', 'much', 'a few', 'many'],
    correctIndex: 1,
    explanation:
      'Unit 5: “milk” là danh từ không đếm được. “much” dùng với danh từ không đếm được (đặc biệt trong câu phủ định và nghi vấn); còn few, a few, many chỉ dùng với danh từ đếm được số nhiều.',
    memoryTip: 'MUCH / A LITTLE + Không đếm được (milk, water, sugar); MANY / A FEW + Đếm được số nhiều!',
    drills: [
      {
        prompt: 'How ______ rice do we need for dinner?',
        options: ['much', 'many', 'a few', 'few'],
        correctIndex: 0,
        explanation: '“rice” không đếm được → How much.',
      },
      {
        prompt: 'How ______ apples are there on the table?',
        options: ['many', 'much', 'little', 'a little'],
        correctIndex: 0,
        explanation: '“apples” đếm được số nhiều → How many.',
      },
      {
        prompt: 'We only have ______ time before the bus leaves.',
        options: ['a little', 'a few', 'many', 'few'],
        correctIndex: 0,
        explanation: '“time” không đếm được → a little.',
      },
    ],
  },
  {
    num: 24,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Her kitchen is so small. ______ any big cupboards there.',
    options: ['There isn’t', 'There aren’t', 'It’s', 'They are'],
    correctIndex: 1,
    explanation:
      'Danh từ “big cupboards” ở dạng số nhiều và có “any” (dấu hiệu câu phủ định) → dùng “There aren’t” (Không có chiếc tủ lớn nào ở đó).',
    memoryTip: 'There is/isn’t + số ít; There are/aren’t + số nhiều (cupboards có -s)!',
    drills: [
      {
        prompt: '______ a big television in the living room.',
        options: ['There is', 'There are', 'There aren’t', 'They are'],
        correctIndex: 0,
        explanation: '“a big television” là số ít → There is.',
      },
      {
        prompt: '______ two armchairs next to the sofa.',
        options: ['There are', 'There is', 'There isn’t', 'It is'],
        correctIndex: 0,
        explanation: '“two armchairs” là số nhiều → There are.',
      },
      {
        prompt: 'Is there a sink in the bathroom? – No, ______.',
        options: ['there isn’t', 'there aren’t', 'it isn’t', 'there is'],
        correctIndex: 0,
        explanation: 'Hỏi “Is there…?” → trả lời phủ định “No, there isn’t.”',
      },
    ],
  },
  {
    num: 25,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'There ______ a new café _______ the centre of town.',
    options: ['is - in', 'is - on', 'are - in', 'are - on'],
    correctIndex: 0,
    explanation:
      '“a new café” là danh từ số ít → “There is”. Cụm giới từ chỉ vị trí cố định: “in the centre of town” (ở trung tâm thị trấn).',
    memoryTip: 'In the centre of… (ở trung tâm của…) + There is + a/an N!',
    drills: [
      {
        prompt: 'My school is ______ the centre of the city.',
        options: ['in', 'on', 'under', 'between'],
        correctIndex: 0,
        explanation: 'Cụm từ cố định: in the centre of.',
      },
      {
        prompt: 'There ______ many shops near my house.',
        options: ['are', 'is', 'am', 'be'],
        correctIndex: 0,
        explanation: '“many shops” là số nhiều → There are.',
      },
      {
        prompt: 'There ______ an art gallery on Le Loi Street.',
        options: ['is', 'are', 'have', 'has'],
        correctIndex: 0,
        explanation: '“an art gallery” là số ít → There is.',
      },
    ],
  },
  {
    num: 26,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Your cupboard is too old. Let’s ______ a new one.',
    options: ['buy', 'to buy', 'buying', 'buys'],
    correctIndex: 0,
    explanation:
      'Unit 2 – Everyday English (Giving suggestions): Cấu trúc đề nghị “Let’s + V (nguyên thể)” (Hãy cùng làm gì đó) → “Let’s buy”. (Còn “How about + V-ing?”).',
    memoryTip: 'Let’s + V nguyên thể ↔ How about / What about + V-ing?',
    drills: [
      {
        prompt: 'How about ______ a picture on the wall?',
        options: ['putting', 'put', 'to put', 'puts'],
        correctIndex: 0,
        explanation: 'Sau “How about” dùng V-ing → putting.',
      },
      {
        prompt: 'Let’s ______ to the cinema this weekend!',
        options: ['go', 'going', 'to go', 'goes'],
        correctIndex: 0,
        explanation: 'Sau “Let’s” dùng động từ nguyên thể → go.',
      },
      {
        prompt: 'Shall we ______ our room together?',
        options: ['clean', 'cleaning', 'to clean', 'cleans'],
        correctIndex: 0,
        explanation: '“Shall we + V nguyên thể?” cũng là câu đề nghị.',
      },
    ],
  },
  {
    num: 27,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'He should clean his ______ room. There are a lot of toys and clothes on the floor.',
    options: ['messing', 'mess', 'messy', 'messed'],
    correctIndex: 2,
    explanation:
      'Trước danh từ “room” cần một tính từ bổ nghĩa: “messy” (bừa bộn, lộn xộn). “mess” là danh từ.',
    memoryTip: 'Tính từ (messy) + Danh từ (room) = căn phòng bừa bộn!',
    drills: [
      {
        prompt: 'Từ trái nghĩa với “messy” (bừa bộn) là gì?',
        options: ['tidy', 'dirty', 'noisy', 'boring'],
        correctIndex: 0,
        explanation: 'tidy = gọn gàng, ngăn nắp.',
      },
      {
        prompt: 'My sister keeps her bedroom very ______ and clean.',
        options: ['tidy', 'mess', 'noise', 'dirt'],
        correctIndex: 0,
        explanation: 'Cần tính từ “tidy” sau động từ keep + O + adj.',
      },
      {
        prompt: 'Trong câu “a ______ street”, ta chọn từ loại nào?',
        options: ['crowded (tính từ)', 'crowd (danh từ)', 'crowding', 'crowds'],
        correctIndex: 0,
        explanation: 'Trước danh từ cần tính từ “crowded”.',
      },
    ],
  },
  {
    num: 28,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'My brother and I clean _______ bedroom on Sunday morning.',
    options: ['my mother', 'my mother’s', 'my mothers', 'of my mother'],
    correctIndex: 1,
    explanation:
      'Unit 2 – Possessive case (Sở hữu cách): Dùng ’s sau danh từ số ít để chỉ sự sở hữu → “my mother’s bedroom” (phòng ngủ của mẹ tôi).',
    memoryTip: 'Sở hữu cách: Tên/Danh từ số ít + ’s + vật sở hữu (Elena’s room, my mother’s bedroom)!',
    drills: [
      {
        prompt: 'This is ______ bicycle.',
        options: ['Nam’s', 'Nam', 'Nams', 'of Nam'],
        correctIndex: 0,
        explanation: 'Sở hữu cách với tên riêng: Nam’s bicycle.',
      },
      {
        prompt: 'My ______ house is in the countryside.',
        options: ['grandparents’', 'grandparent', 'grandparents’s', 'of grandparents'],
        correctIndex: 0,
        explanation: 'Danh từ số nhiều tận cùng bằng -s chỉ thêm dấu nháy đơn (grandparents’).',
      },
      {
        prompt: 'Where is ______ school bag?',
        options: ['Lan’s', 'Lan', 'Lans', 'to Lan'],
        correctIndex: 0,
        explanation: 'Lan’s school bag = cặp sách của Lan.',
      },
    ],
  },
  {
    num: 29,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Don’t leave your dresses on the chair. Put them in the ______.',
    options: ['sofa', 'cupboard', 'sink', 'wardrobe'],
    correctIndex: 3,
    explanation:
      'Unit 2 – Furniture: wardrobe (tủ quần áo), cupboard (tủ chạn/tủ đựng chén bát), sink (bồn rửa), sofa (ghế sô-pha). Quần áo (“dresses”) cất vào “wardrobe”.',
    memoryTip: 'Wardrobe = tủ quần áo (phòng ngủ); Cupboard = tủ bát đĩa (nhà bếp)!',
    drills: [
      {
        prompt: 'We wash the dishes in the kitchen ______.',
        options: ['sink', 'wardrobe', 'pillow', 'lamp'],
        correctIndex: 0,
        explanation: 'sink = bồn rửa chén/rửa mặt.',
      },
      {
        prompt: 'A ______ keeps food and drinks cold.',
        options: ['fridge', 'cooker', 'dishwasher', 'chest of drawers'],
        correctIndex: 0,
        explanation: 'fridge = tủ lạnh.',
      },
      {
        prompt: 'In the living room, we sit on the ______ to watch TV.',
        options: ['sofa', 'shower', 'toilet', 'cooker'],
        correctIndex: 0,
        explanation: 'sofa = ghế sô-pha.',
      },
    ],
  },
  {
    num: 30,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Ganh Da Dia has _____ rock columns of different shapes and sizes.',
    options: ['amaze', 'amazed', 'amazing', 'amazingly'],
    correctIndex: 2,
    explanation:
      'Unit 5 – Natural wonders of Viet Nam: Trước danh từ “rock columns” (cột đá – vật) dùng tính từ đuôi -ing mô tả đặc điểm/tính chất: “amazing” (tuyệt đẹp, đáng kinh ngạc).',
    memoryTip: 'Tính từ -ing (amazing, interesting) mô tả VẬT/CẢNH; tính từ -ed (amazed, interested) mô tả cảm xúc NGƯỜI!',
    drills: [
      {
        prompt: 'Ha Long Bay is an ______ natural wonder.',
        options: ['amazing', 'amaze', 'amazed', 'amazingly'],
        correctIndex: 0,
        explanation: 'Mô tả kì quan thiên nhiên (vật) → amazing.',
      },
      {
        prompt: 'The movie is very ______, so I don’t want to watch it.',
        options: ['boring', 'bored', 'bore', 'boringly'],
        correctIndex: 0,
        explanation: 'Bộ phim gây nhàm chán → boring.',
      },
      {
        prompt: 'I feel very ______ about our camping trip.',
        options: ['excited', 'exciting', 'excite', 'excitement'],
        correctIndex: 0,
        explanation: 'Cảm xúc của người (I feel…) → excited.',
      },
    ],
  },
  {
    num: 31,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'The dog ______ a long tail and big ears.',
    options: ['is', 'are', 'have', 'has'],
    correctIndex: 3,
    explanation:
      'Unit 3 – Verbs “be” and “have” for description: Dùng “have/has” để tả bộ phận cơ thể (tóc, mắt, mũi, đuôi, tai). Chủ ngữ số ít “The dog” → “has”.',
    memoryTip: 'BE + tính từ (tall, slim, friendly); HAVE/HAS + bộ phận cơ thể (long hair, big ears)!',
    drills: [
      {
        prompt: 'She ______ long black hair and big brown eyes.',
        options: ['has', 'is', 'have', 'are'],
        correctIndex: 0,
        explanation: 'Tả tóc, mắt với chủ ngữ “She” → has.',
      },
      {
        prompt: 'They ______ a cute white rabbit.',
        options: ['have', 'has', 'are', 'is'],
        correctIndex: 0,
        explanation: 'Chủ ngữ “They” → have.',
      },
      {
        prompt: 'My best friend ______ tall and sporty.',
        options: ['is', 'has', 'have', 'are'],
        correctIndex: 0,
        explanation: '“tall and sporty” là tính từ → dùng động từ to be “is”.',
      },
    ],
  },
  {
    num: 32,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'My students ______ hard-working and serious.',
    options: ['is', 'have', 'are', 'has'],
    correctIndex: 2,
    explanation:
      'Unit 3: “hard-working and serious” là các tính từ chỉ tính cách → dùng động từ “be”. Chủ ngữ số nhiều “My students” → “are”.',
    memoryTip: 'My students (số nhiều) + ARE + tính từ tính cách!',
    drills: [
      {
        prompt: 'Phong ______ very clever and creative.',
        options: ['is', 'are', 'has', 'have'],
        correctIndex: 0,
        explanation: 'Chủ ngữ số ít “Phong” + is + tính từ.',
      },
      {
        prompt: 'My classmates ______ kind and helpful.',
        options: ['are', 'is', 'have', 'has'],
        correctIndex: 0,
        explanation: 'Chủ ngữ số nhiều “My classmates” + are.',
      },
      {
        prompt: 'Từ “hard-working” trong tiếng Việt nghĩa là gì?',
        options: ['chăm chỉ', 'hay nói', 'nhút nhát', 'tự tin'],
        correctIndex: 0,
        explanation: 'hard-working = chăm chỉ; talkative = hay nói; shy = nhút nhát; confident = tự tin.',
      },
    ],
  },
  {
    num: 33,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Mai has ______ hair and _______ cheeks.',
    options: ['curly - large', 'straight - tall', 'curly - chubby', 'small - blue'],
    correctIndex: 2,
    explanation:
      'Unit 3 – Appearance: “curly hair” (tóc xoăn) và “chubby cheeks” (má phúng phính) là các cụm miêu tả ngoại hình chuẩn trong SGK Tiếng Anh 6.',
    memoryTip: 'Curly/straight/blonde hair + Chubby/rosy cheeks!',
    drills: [
      {
        prompt: 'Tính từ nào thường đi cùng “cheeks” (đôi má)?',
        options: ['chubby', 'tall', 'curly', 'narrow'],
        correctIndex: 0,
        explanation: 'chubby cheeks = đôi má bầu bĩnh, phúng phính.',
      },
      {
        prompt: 'Tính từ nào KHÔNG dùng để miêu tả mái tóc (hair)?',
        options: ['chubby', 'curly', 'straight', 'blonde'],
        correctIndex: 0,
        explanation: 'chubby dùng cho má/người, không dùng cho tóc.',
      },
      {
        prompt: 'My brother has ______ hair and wearing glasses.',
        options: ['short black', 'black short', 'tall short', 'slim curly'],
        correctIndex: 0,
        explanation: 'Trật tự tính từ tả tóc: độ dài (short) trước màu sắc (black) → short black hair.',
      },
    ],
  },
  {
    num: 34,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Grandma is reading a book ______ an armchair near the window.',
    options: ['on', 'in', 'under', 'behind'],
    correctIndex: 1,
    explanation:
      'Unit 2 – Prepositions of place: Với ghế bành có tay vịn bao quanh (“armchair”), tiếng Anh dùng giới từ “in” (“sit/read in an armchair”); còn ghế không tay vịn/sofa dùng “on” (“on a chair / on the sofa”).',
    memoryTip: 'IN an armchair (ghế bành có tay vịn) ≠ ON a chair / ON the sofa!',
    drills: [
      {
        prompt: 'The cat is sleeping ______ the sofa.',
        options: ['on', 'between', 'under of', 'next'],
        correctIndex: 0,
        explanation: 'on the sofa = trên ghế sô-pha.',
      },
      {
        prompt: 'My grandfather likes sitting ______ his comfortable armchair.',
        options: ['in', 'between', 'behind of', 'next'],
        correctIndex: 0,
        explanation: 'sit in an armchair = ngồi trong ghế bành.',
      },
      {
        prompt: 'There is a lamp ______ the bed and the desk.',
        options: ['between', 'in', 'under', 'on'],
        correctIndex: 0,
        explanation: 'between A and B = ở giữa A và B.',
      },
    ],
  },
  {
    num: 35,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'This restaurant is ______ than the one downtown.',
    options: ['cheap', 'more cheap', 'cheaper', 'the cheapest'],
    correctIndex: 2,
    explanation:
      'Unit 4 – Comparative adjectives (So sánh hơn): Có “than” → dùng so sánh hơn. “cheap” là tính từ ngắn (1 âm tiết) nên thêm đuôi -er → “cheaper”.',
    memoryTip: 'Tính từ ngắn + -er + THAN; MORE + tính từ dài + THAN!',
    drills: [
      {
        prompt: 'A village is ______ than a city.',
        options: ['quieter', 'more quietest', 'quiet', 'the quietest'],
        correctIndex: 0,
        explanation: 'quiet → quieter than.',
      },
      {
        prompt: 'This street is ______ than that one.',
        options: ['narrower', 'more narrow', 'narrow', 'the narrowest'],
        correctIndex: 0,
        explanation: 'narrow kết thúc -ow → narrower than.',
      },
      {
        prompt: 'Life in the city is ______ than in the countryside.',
        options: ['more exciting', 'excitinger', 'exciting', 'most exciting'],
        correctIndex: 0,
        explanation: '“exciting” là tính từ dài → more exciting than.',
      },
    ],
  },
  {
    num: 36,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Lan is _____ at English than my sister.',
    options: ['good', 'better', 'best', 'the best'],
    correctIndex: 1,
    explanation:
      'Unit 4: “good” là tính từ bất quy tắc khi so sánh hơn → “better” (không phải gooder). Có “than” nên chọn “better”.',
    memoryTip: 'Bất quy tắc cần thuộc lòng: good → better; bad → worse; far → farther/further!',
    drills: [
      {
        prompt: 'Today’s weather is ______ than yesterday’s. (bad)',
        options: ['worse', 'badder', 'more bad', 'worst'],
        correctIndex: 0,
        explanation: 'bad → worse than.',
      },
      {
        prompt: 'Minh plays chess ______ than me.',
        options: ['better', 'gooder', 'more good', 'best'],
        correctIndex: 0,
        explanation: 'well/good → better than.',
      },
      {
        prompt: 'My school is ______ from home than yours. (far)',
        options: ['farther', 'more far', 'farer', 'farest'],
        correctIndex: 0,
        explanation: 'far → farther/further than.',
      },
    ],
  },
  {
    num: 37,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: '– _____ can I get to the bookshop? – Walk straight ahead. It’s ______ your right.',
    options: ['Where - on', 'Where - in', 'How - on', 'How - in'],
    correctIndex: 2,
    explanation:
      'Unit 4 – Asking for and giving directions: Hỏi đường dùng “How can I get to…?” (hoặc “Could you tell me the way to…?”). Chỉ phía bên trái/phải dùng giới từ “on”: “on your right / on your left”.',
    memoryTip: 'HOW can I get to…? + ON your left / ON your right!',
    drills: [
      {
        prompt: 'Go straight, then turn left. The bank is ______ your left.',
        options: ['on', 'in', 'at', 'under'],
        correctIndex: 0,
        explanation: 'on your left = ở phía bên trái của bạn.',
      },
      {
        prompt: 'Could you tell me the ______ to the railway station?',
        options: ['way', 'street', 'map', 'turn'],
        correctIndex: 0,
        explanation: 'tell me the way to… = chỉ giúp tôi đường tới…',
      },
      {
        prompt: 'Take the first ______ on the right.',
        options: ['turning', 'straight', 'cross', 'ahead'],
        correctIndex: 0,
        explanation: 'take the first turning = rẽ ở ngã rẽ đầu tiên.',
      },
    ],
  },
  {
    num: 38,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Why ______ we go to the movie? – Good idea.',
    options: ['don’t', 'do', 'are', 'aren’t'],
    correctIndex: 0,
    explanation:
      'Cấu trúc rủ/đề nghị (Suggestions): “Why don’t we + V (nguyên thể)?” (Tại sao chúng ta không… nhỉ?) tương đương với “Let’s + V” và “How about + V-ing?”.',
    memoryTip: '3 mẫu câu rủ bạn: Let’s + V · Why don’t we + V? · How about + V-ing?',
    drills: [
      {
        prompt: 'Why don’t we ______ a picnic this Sunday?',
        options: ['have', 'having', 'to have', 'has'],
        correctIndex: 0,
        explanation: 'Why don’t we + V nguyên thể → have.',
      },
      {
        prompt: '______ go to the art gallery this afternoon!',
        options: ['Let’s', 'How about', 'Why don’t', 'Shall'],
        correctIndex: 0,
        explanation: 'Let’s + V nguyên thể.',
      },
      {
        prompt: 'Câu đáp lại đồng ý với lời rủ “Why don’t we go cycling?” là gì?',
        options: ['Great idea!', 'Yes, I am.', 'No, I don’t like.', 'Fine, thanks.'],
        correctIndex: 0,
        explanation: 'Great idea! / Good idea! / Sure! dùng để tán thành đề nghị.',
      },
    ],
  },
  {
    num: 39,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'This road isn’t wide. It’s ______.',
    options: ['historic', 'modern', 'narrow', 'crowded'],
    correctIndex: 2,
    explanation:
      'Unit 4 – Describing a neighbourhood: wide (rộng) trái nghĩa với narrow (hẹp). Câu nói con đường không rộng → nó hẹp (“narrow”).',
    memoryTip: 'Các cặp trái nghĩa Unit 4: wide ≠ narrow; modern ≠ historic/ancient; quiet ≠ noisy; cheap ≠ expensive!',
    drills: [
      {
        prompt: 'Từ trái nghĩa với “modern” (hiện đại) là gì?',
        options: ['ancient', 'wide', 'clean', 'peaceful'],
        correctIndex: 0,
        explanation: 'ancient / historic = cổ kính, lâu đời.',
      },
      {
        prompt: 'Từ trái nghĩa với “noisy” (ồn ào) là gì?',
        options: ['quiet', 'busy', 'crowded', 'expensive'],
        correctIndex: 0,
        explanation: 'quiet / peaceful = yên tĩnh.',
      },
      {
        prompt: 'Từ trái nghĩa với “expensive” (đắt) là gì?',
        options: ['cheap', 'heavy', 'narrow', 'long'],
        correctIndex: 0,
        explanation: 'cheap = rẻ.',
      },
    ],
  },
  {
    num: 40,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Drivers ______ stop when the traffic light turns red.',
    options: ['mustn’t', 'must', 'can', 'may'],
    correctIndex: 1,
    explanation:
      'Unit 5 – Modal verbs “must / mustn’t”: “must” diễn tả sự bắt buộc theo quy định/luật lệ (Người lái xe PHẢI dừng lại khi đèn đỏ).',
    memoryTip: 'MUST = phải (bắt buộc làm); MUSTN’T = không được phép (cấm tuyệt đối)!',
    drills: [
      {
        prompt: 'You ______ pick flowers in the park. It’s against the rules.',
        options: ['mustn’t', 'must', 'can', 'should'],
        correctIndex: 0,
        explanation: 'Bị cấm theo nội quy → mustn’t.',
      },
      {
        prompt: 'Students ______ arrive on time for class.',
        options: ['must', 'mustn’t', 'aren’t', 'doesn’t'],
        correctIndex: 0,
        explanation: 'Quy định bắt buộc → must.',
      },
      {
        prompt: 'Sau “must / mustn’t”, động từ ở dạng nào?',
        options: ['V nguyên thể không “to”', 'V-ing', 'to + V', 'V-s/-es'],
        correctIndex: 0,
        explanation: 'must / mustn’t + V (nguyên thể).',
      },
    ],
  },
  {
    num: 41,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Mai has good ______ to tell everyone: she won the writing contest!',
    options: ['news', 'problem', 'questions', 'lesson'],
    correctIndex: 0,
    explanation:
      '“good news” (tin vui). Lưu ý “news” (tin tức) tuy có chữ -s nhưng là danh từ KHÔNG đếm được (không dùng “a news”).',
    memoryTip: 'Good news = tin tốt lành (news là danh từ không đếm được)!',
    drills: [
      {
        prompt: 'I have some exciting ______ to share with you.',
        options: ['news', 'a news', 'newses', 'many news'],
        correctIndex: 0,
        explanation: '“news” không đếm được, không thêm a/es.',
      },
      {
        prompt: 'The news on TV ______ very interesting today.',
        options: ['is', 'are', 'were', 'have'],
        correctIndex: 0,
        explanation: '“news” chia động từ số ít → is.',
      },
      {
        prompt: 'Winning first prize in the contest is great ______!',
        options: ['news', 'problem', 'mistake', 'noise'],
        correctIndex: 0,
        explanation: 'Giành giải nhất là một tin tuyệt vời (great news).',
      },
    ],
  },
  {
    num: 42,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'We _____ hold a party tonight, but we ______ make some loud noises disturbing our neighbors.',
    options: ['must - mustn’t', 'mustn’t - must', 'can - must', 'can - mustn’t'],
    correctIndex: 3,
    explanation:
      'Vế đầu chỉ khả năng/sự cho phép (“can hold a party” – có thể tổ chức tiệc); vế sau nối bằng “but” chỉ điều bị cấm/không được làm (“mustn’t make loud noises” – không được gây ồn làm phiền hàng xóm).',
    memoryTip: 'Can (có thể) …, BUT mustn’t (không được phép) …!',
    drills: [
      {
        prompt: 'You ______ borrow books here, but you ______ write in them.',
        options: ['can – mustn’t', 'mustn’t – can', 'can – must', 'must – can'],
        correctIndex: 0,
        explanation: 'Được phép mượn (can) nhưng không được viết vào sách (mustn’t).',
      },
      {
        prompt: 'We ______ swim in this lake because the water is too deep and dangerous.',
        options: ['mustn’t', 'must', 'can', 'should'],
        correctIndex: 0,
        explanation: 'Nguy hiểm nên bị cấm → mustn’t.',
      },
      {
        prompt: 'You ______ bring a compass when you go hiking in the forest.',
        options: ['must', 'mustn’t', 'can’t', 'aren’t'],
        correctIndex: 0,
        explanation: 'Rất cần thiết/bắt buộc mang la bàn khi đi rừng → must.',
      },
    ],
  },
  {
    num: 43,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'On weekends, the boys usually ______ football in the schoolyard.',
    options: ['have', 'do', 'play', 'study'],
    correctIndex: 2,
    explanation:
      'Unit 1: “play football” (chơi bóng đá). Chủ ngữ số nhiều “the boys” ở thì hiện tại đơn (có “usually”) giữ nguyên động từ → “play”.',
    memoryTip: 'Play + môn thể thao có bóng (football, badminton, basketball, volleyball)!',
    drills: [
      {
        prompt: 'Do you often ______ badminton after school?',
        options: ['play', 'do', 'have', 'study'],
        correctIndex: 0,
        explanation: 'play badminton = chơi cầu lông.',
      },
      {
        prompt: 'My sister ______ judo twice a week.',
        options: ['does', 'plays', 'has', 'goes'],
        correctIndex: 0,
        explanation: 'do judo (võ thuật không có bóng dùng “do”).',
      },
      {
        prompt: 'We ______ lunch at 11:30 a.m. every day.',
        options: ['have', 'play', 'do', 'study'],
        correctIndex: 0,
        explanation: 'have lunch = ăn trưa.',
      },
    ],
  },
  {
    num: 44,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'If you plan to sleep outside during your camping trip, you will need a ______.',
    options: ['backpack', 'sleeping bag', 'plaster', 'scissors'],
    correctIndex: 1,
    explanation:
      'Unit 5 – Travel items: sleeping bag (túi ngủ – dùng khi ngủ ngoài trời/cắm trại), backpack (ba lô), plaster (băng dán cá nhân), scissors (cái kéo).',
    memoryTip: 'Sleep outside → sleeping bag! Cut paper → scissors! Cut finger → plaster! Sunny → suncream!',
    drills: [
      {
        prompt: 'You should put on ______ to protect your skin from the sun.',
        options: ['suncream', 'plaster', 'compass', 'sleeping bag'],
        correctIndex: 0,
        explanation: 'suncream = kem chống nắng.',
      },
      {
        prompt: 'If you get a small cut on your finger, you need a ______.',
        options: ['plaster', 'backpack', 'compass', 'tent'],
        correctIndex: 0,
        explanation: 'plaster = băng cá nhân.',
      },
      {
        prompt: 'A ______ helps you find the right direction in the forest.',
        options: ['compass', 'scissors', 'plaster', 'sleeping bag'],
        correctIndex: 0,
        explanation: 'compass = la bàn.',
      },
    ],
  },
  {
    num: 45,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'What does your new classmate look like?',
    options: ['He is very friendly.', 'He is tall and slim.', 'He is hard-working.', 'He is talkative.'],
    correctIndex: 1,
    explanation:
      'Unit 3 – Everyday English: “What do/does + S + look like?” hỏi về NGOẠI HÌNH → trả lời “He is tall and slim.” (Cao và mảnh khảnh). Còn “What + be + S + like?” mới hỏi về TÍNH CÁCH (friendly, hard-working, talkative).',
    memoryTip: 'LOOK like (nhìn giống thế nào) = NGOẠI HÌNH; BE like = TÍNH CÁCH!',
    drills: [
      {
        prompt: '– What is your best friend like? – ______.',
        options: ['She is kind and funny.', 'She has long hair.', 'She is short.', 'She wears glasses.'],
        correctIndex: 0,
        explanation: '“What is she like?” hỏi tính cách → kind and funny.',
      },
      {
        prompt: '– What does Mai look like? – ______.',
        options: ['She has short hair and big eyes.', 'She is very shy.', 'She is clever.', 'She likes swimming.'],
        correctIndex: 0,
        explanation: '“look like” hỏi ngoại hình → tả tóc, mắt, vóc dáng.',
      },
      {
        prompt: 'Câu hỏi “What does your brother like?” hỏi về điều gì?',
        options: ['Sở thích của anh ấy', 'Ngoại hình của anh ấy', 'Chiều cao của anh ấy', 'Tuổi của anh ấy'],
        correctIndex: 0,
        explanation: '“does + S + like” (không có look) hỏi sở thích!',
      },
    ],
  },
  {
    num: 46,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'I live ______ 24B Dinh Tien Hoang Street.',
    options: ['in', 'on', 'to', 'at'],
    correctIndex: 3,
    explanation:
      'Giới từ chỉ địa chỉ: có SỐ NHÀ cụ thể (“24B Dinh Tien Hoang Street”) dùng “at”; chỉ có tên đường (“Dinh Tien Hoang Street”) dùng “on”; tên quận/thành phố/quốc gia dùng “in”.',
    memoryTip: 'AT + số nhà; ON + tên đường; IN + thành phố/đất nước!',
    drills: [
      {
        prompt: 'My school is ______ Quang Trung Street.',
        options: ['on', 'at', 'in', 'under'],
        correctIndex: 0,
        explanation: 'Chỉ có tên đường (không có số nhà) → on.',
      },
      {
        prompt: 'They live ______ a flat ______ Ha Noi.',
        options: ['in – in', 'at – on', 'on – at', 'to – in'],
        correctIndex: 0,
        explanation: 'in a flat + in Ha Noi.',
      },
      {
        prompt: 'His shop is ______ 15 Nguyen Trai Road.',
        options: ['at', 'in', 'on', 'between'],
        correctIndex: 0,
        explanation: 'Có số nhà “15” → at.',
      },
    ],
  },
  {
    num: 47,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'What time ______ every morning?',
    options: [
      'do usually Mai gets up',
      'does Mai usually gets up',
      'does Mai usually get up',
      'does usually Mai get up',
    ],
    correctIndex: 2,
    explanation:
      'Unit 1 – Present simple & Adverbs of frequency: Cấu trúc câu hỏi có từ để hỏi: Wh- + do/does + S + (adv of frequency) + V (nguyên thể)? Chủ ngữ “Mai” dùng “does”, động từ giữ nguyên “get up” → “does Mai usually get up”.',
    memoryTip: 'Đã có DOES thì động từ chính KHÔNG thêm -s; trạng từ tần suất đứng TRƯỚC động từ thường!',
    drills: [
      {
        prompt: 'What time ______ your father go to work?',
        options: ['does', 'do', 'is', 'are'],
        correctIndex: 0,
        explanation: 'Chủ ngữ số ít “your father” + động từ thường “go” → does.',
      },
      {
        prompt: 'Does Minh ______ to school by bike?',
        options: ['go', 'goes', 'going', 'to go'],
        correctIndex: 0,
        explanation: 'Sau “Does + S” dùng động từ nguyên thể → go.',
      },
      {
        prompt: 'Where ______ your grandparents live?',
        options: ['do', 'does', 'are', 'is'],
        correctIndex: 0,
        explanation: 'Chủ ngữ số nhiều “your grandparents” → do.',
      },
    ],
  },
  {
    num: 48,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Nam and Minh _______ late for school.',
    options: ['always are', 'are always', 'always is', 'is always'],
    correctIndex: 1,
    explanation:
      'Unit 1 – Adverbs of frequency: Trạng từ tần suất (always, usually, often, sometimes, rarely, never) đứng SAU động từ “to be” và TRƯỚC động từ thường. Chủ ngữ số nhiều “Nam and Minh” → “are always”.',
    memoryTip: 'Vị trí trạng từ tần suất: SAU “be” (are always) · TRƯỚC động từ thường (usually go)!',
    drills: [
      {
        prompt: 'She ______ her homework in the evening.',
        options: ['always does', 'does always', 'is always do', 'always do'],
        correctIndex: 0,
        explanation: 'Trạng từ “always” đứng trước động từ thường “does”.',
      },
      {
        prompt: 'Phong ______ happy when he gets good marks.',
        options: ['is always', 'always is', 'are always', 'always are'],
        correctIndex: 0,
        explanation: '“always” đứng sau động từ to be “is”.',
      },
      {
        prompt: 'My brothers ______ late for class.',
        options: ['are never', 'never are', 'is never', 'never is'],
        correctIndex: 0,
        explanation: 'Chủ ngữ số nhiều + are + never.',
      },
    ],
  },
  {
    num: 49,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Her date of birth is _______ September 15th.',
    options: ['at', 'on', 'in', 'of'],
    correctIndex: 1,
    explanation:
      'Giới từ chỉ thời gian: Dùng “on” trước ngày cụ thể hoặc thứ trong tuần (“on September 15th”, “on Monday”); dùng “in” trước tháng/năm/mùa; dùng “at” trước giờ.',
    memoryTip: 'AT + giờ · ON + thứ/ngày cụ thể · IN + tháng/mùa/năm!',
    drills: [
      {
        prompt: 'Our school year starts ______ September.',
        options: ['in', 'on', 'at', 'of'],
        correctIndex: 0,
        explanation: 'Chỉ có tên tháng (không có ngày) → in.',
      },
      {
        prompt: 'I usually get up ______ 6 o’clock.',
        options: ['at', 'on', 'in', 'to'],
        correctIndex: 0,
        explanation: 'Trước giờ dùng “at”.',
      },
      {
        prompt: 'We have English lessons ______ Mondays and Wednesdays.',
        options: ['on', 'in', 'at', 'for'],
        correctIndex: 0,
        explanation: 'Trước thứ trong tuần dùng “on”.',
      },
    ],
  },
  {
    num: 50,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: '_______ John _______ his parents with the housework every day?',
    options: ['Do - help', 'Is - help', 'Does - help', 'Are - help'],
    correctIndex: 2,
    explanation:
      'Dấu hiệu “every day” → thì Hiện tại đơn. Chủ ngữ ngôi 3 số ít “John” + động từ thường “help” → câu hỏi dùng “Does John help…?”.',
    memoryTip: 'Does + S (số ít) + V nguyên thể?',
    drills: [
      {
        prompt: '______ your sister walk to school every morning?',
        options: ['Does', 'Do', 'Is', 'Are'],
        correctIndex: 0,
        explanation: 'Chủ ngữ số ít + động từ thường “walk” → Does.',
      },
      {
        prompt: '______ they play chess at break time?',
        options: ['Do', 'Does', 'Are', 'Is'],
        correctIndex: 0,
        explanation: 'Chủ ngữ số nhiều “they” + động từ thường → Do.',
      },
      {
        prompt: 'Does Lan ______ her room on Sundays?',
        options: ['clean', 'cleans', 'cleaning', 'to clean'],
        correctIndex: 0,
        explanation: 'Sau “Does” động từ trở về nguyên thể → clean.',
      },
    ],
  },
  {
    num: 51,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'The air in the city is _____ with smoke from the factories.',
    options: ['polluted', 'pollution', 'pollute', 'unpolluted'],
    correctIndex: 0,
    explanation:
      'Unit 4: Sau “to be” (is) cần tính từ miêu tả tình trạng không khí có khói từ nhà máy: “polluted” (bị ô nhiễm). “pollution” là danh từ, “pollute” là động từ, “unpolluted” là không ô nhiễm.',
    memoryTip: 'Air is polluted (bị ô nhiễm) ≠ unpolluted (trong lành)!',
    drills: [
      {
        prompt: 'The air in the countryside is fresh and ______.',
        options: ['clean', 'polluted', 'noisy', 'crowded'],
        correctIndex: 0,
        explanation: 'Không khí nông thôn trong lành và sạch sẽ (clean).',
      },
      {
        prompt: 'Smoke from cars and factories causes air ______.',
        options: ['pollution', 'polluted', 'pollute', 'polluting'],
        correctIndex: 0,
        explanation: 'Sau động từ “causes” + air cần danh từ “pollution” (sự ô nhiễm không khí).',
      },
      {
        prompt: 'The streets in big cities are often ______ with traffic.',
        options: ['crowded', 'crowd', 'peaceful', 'quiet'],
        correctIndex: 0,
        explanation: 'be crowded with = đông đúc.',
      },
    ],
  },
  {
    num: 52,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'The waterfall was formed thousands of years ago. It is a ______ wonder.',
    options: ['nature', 'natural', 'man-made', 'naturally'],
    correctIndex: 1,
    explanation:
      'Unit 5 – Natural wonders of Viet Nam: Thác nước hình thành từ hàng nghìn năm trước là kì quan thiên nhiên → dùng tính từ “natural” trước danh từ “wonder” (“natural wonder”).',
    memoryTip: 'Natural wonder (kì quan thiên nhiên) ≠ Man-made wonder (kì quan nhân tạo)!',
    drills: [
      {
        prompt: 'Ha Long Bay is one of the most famous ______ wonders in the world.',
        options: ['natural', 'nature', 'naturally', 'man-made'],
        correctIndex: 0,
        explanation: 'Vịnh Hạ Long là kì quan thiên nhiên → natural wonder.',
      },
      {
        prompt: 'We should protect ______ and keep beaches clean.',
        options: ['nature', 'natural', 'naturally', 'unnatural'],
        correctIndex: 0,
        explanation: 'Sau động từ “protect” cần danh từ “nature” (thiên nhiên).',
      },
      {
        prompt: 'Từ “waterfall” có nghĩa tiếng Việt là gì?',
        options: ['thác nước', 'sa mạc', 'hang động', 'hòn đảo'],
        correctIndex: 0,
        explanation: 'waterfall = thác nước; desert = sa mạc; cave = hang động; island = hòn đảo.',
      },
    ],
  },
  {
    num: 53,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Ha Noi is ______ for numerous rivers, lakes, and mountains alongside and in the surroundings.',
    options: ['fame', 'famous', 'famously', 'famousness'],
    correctIndex: 1,
    explanation:
      'Cấu trúc cố định: “be famous for + N/V-ing” (nổi tiếng về điều gì). Cần tính từ “famous” sau động từ “is”.',
    memoryTip: 'Be FAMOUS FOR… = nổi tiếng về…!',
    drills: [
      {
        prompt: 'Hoi An is famous ______ its historic buildings and lanterns.',
        options: ['for', 'in', 'at', 'on'],
        correctIndex: 0,
        explanation: 'famous for = nổi tiếng về.',
      },
      {
        prompt: 'Viet Nam has many ______ beaches such as Nha Trang and Phu Quoc.',
        options: ['famous', 'fame', 'famously', 'fames'],
        correctIndex: 0,
        explanation: 'Trước danh từ “beaches” cần tính từ “famous”.',
      },
      {
        prompt: 'Phu Quoc is a famous ______ in southern Viet Nam.',
        options: ['island', 'desert', 'valley', 'waterfall'],
        correctIndex: 0,
        explanation: 'Phú Quốc là một hòn đảo nổi tiếng (island).',
      },
    ],
  },
  {
    num: 54,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'Anna has just started a new job in the city centre. She wants a small, cheap ______ close to shops and bus stops.',
    options: ['cottage', 'farmhouse', 'villa', 'flat'],
    correctIndex: 3,
    explanation:
      'Unit 2 – Types of house: Trong trung tâm thành phố, nhỏ và rẻ → “flat” (căn hộ chung cư). Cottage (nhà tranh vùng quê), farmhouse (nhà trang trại), villa (biệt thự sang trọng).',
    memoryTip: 'Types of house (Unit 2): flat/apartment (căn hộ), town house (nhà phố), country house (nhà quê), stilt house (nhà sàn), villa (biệt thự)!',
    drills: [
      {
        prompt: 'A ______ is a house on tall posts, often found in mountainous areas.',
        options: ['stilt house', 'flat', 'villa', 'town house'],
        correctIndex: 0,
        explanation: 'stilt house = nhà sàn.',
      },
      {
        prompt: 'A large, expensive house with a garden and swimming pool is a ______.',
        options: ['villa', 'flat', 'cottage', 'tent'],
        correctIndex: 0,
        explanation: 'villa = biệt thự.',
      },
      {
        prompt: 'Từ đồng nghĩa với “flat” (Anh–Anh) trong tiếng Anh–Mỹ là gì?',
        options: ['apartment', 'cottage', 'villa', 'farmhouse'],
        correctIndex: 0,
        explanation: 'flat = apartment (căn hộ chung cư).',
      },
    ],
  },
  {
    num: 55,
    part: 'Part B · Grammar & Vocabulary (Câu 17–55)',
    prompt: 'There are many natural and man-made ______ in Viet Nam.',
    options: ['wonder', 'wonders', 'wonderful', 'wonderfulness'],
    correctIndex: 1,
    explanation:
      'Sau “There are many + tính từ” phải là danh từ đếm được ở dạng SỐ NHIỀU → “wonders” (các kì quan).',
    memoryTip: 'Many + Danh từ đếm được SỐ NHIỀU (wonders, caves, islands)!',
    drills: [
      {
        prompt: 'Ha Long Bay has thousands of large and small ______.',
        options: ['islands', 'island', 'islanding', 'an island'],
        correctIndex: 0,
        explanation: 'thousands of + danh từ số nhiều → islands.',
      },
      {
        prompt: 'We had a ______ time during our trip to Da Nang.',
        options: ['wonderful', 'wonder', 'wonders', 'wonderfully'],
        correctIndex: 0,
        explanation: 'Trước danh từ “time” cần tính từ “wonderful”.',
      },
      {
        prompt: 'Son Doong is a natural ______ of Viet Nam.',
        options: ['wonder', 'wonders', 'wonderful', 'wonderfully'],
        correctIndex: 0,
        explanation: 'Sau “a natural” cần danh từ số ít → wonder.',
      },
    ],
  },

  // ==================== CLOSEST IN MEANING (56 - 60) ====================
  {
    num: 56,
    part: 'Part B · Closest in Meaning (Câu 56–60)',
    prompt: 'Choose the word CLOSEST in meaning to the underlined word: Our village is very [quiet] at night, so I can study easily.',
    options: ['peaceful', 'busy', 'noisy', 'crowded'],
    correctIndex: 0,
    explanation: '“quiet” (yên tĩnh) đồng nghĩa gần nhất với “peaceful” (yên bình).',
    memoryTip: 'quiet ≈ peaceful (yên tĩnh, yên bình)!',
    drills: [
      {
        prompt: 'Từ nào đồng nghĩa với “peaceful”?',
        options: ['quiet', 'noisy', 'crowded', 'busy'],
        correctIndex: 0,
        explanation: 'quiet ≈ peaceful.',
      },
      {
        prompt: 'Từ nào TRÁI nghĩa với “quiet”?',
        options: ['noisy', 'peaceful', 'calm', 'silent'],
        correctIndex: 0,
        explanation: 'quiet ≠ noisy.',
      },
      {
        prompt: 'Life in the countryside is very ______ and relaxing.',
        options: ['peaceful', 'noisy', 'polluted', 'crowded'],
        correctIndex: 0,
        explanation: 'peaceful = yên bình.',
      },
    ],
  },
  {
    num: 57,
    part: 'Part B · Closest in Meaning (Câu 56–60)',
    prompt: 'Choose the word CLOSEST in meaning to the underlined word: The new theme park is dead [boring]. There aren’t many things to do there.',
    options: ['uninteresting', 'exciting', 'sad', 'fantastic'],
    correctIndex: 0,
    explanation: '“boring” (nhàm chán) đồng nghĩa với “uninteresting” (không thú vị).',
    memoryTip: 'boring ≈ uninteresting (nhàm chán) ≠ exciting/interesting!',
    drills: [
      {
        prompt: 'Từ nào đồng nghĩa với “uninteresting”?',
        options: ['boring', 'exciting', 'fantastic', 'amazing'],
        correctIndex: 0,
        explanation: 'uninteresting ≈ boring.',
      },
      {
        prompt: 'Tiền tố “un-” trong “uninteresting” mang nghĩa gì?',
        options: ['phủ định (không thú vị)', 'làm lại', 'rất nhiều', 'quá khứ'],
        correctIndex: 0,
        explanation: 'un- + interesting = không thú vị.',
      },
      {
        prompt: 'Từ nào đồng nghĩa với “exciting”?',
        options: ['interesting', 'boring', 'sad', 'tired'],
        correctIndex: 0,
        explanation: 'exciting ≈ interesting.',
      },
    ],
  },
  {
    num: 58,
    part: 'Part B · Closest in Meaning (Câu 56–60)',
    prompt: 'Choose the word CLOSEST in meaning to the underlined word: The view from the top of the hill is absolutely [wonderful].',
    options: ['terrible', 'boring', 'dark', 'beautiful'],
    correctIndex: 3,
    explanation: '“wonderful” (tuyệt vời, tuyệt đẹp) khi tả phong cảnh (“the view”) gần nghĩa nhất với “beautiful” (đẹp đẽ).',
    memoryTip: 'wonderful ≈ beautiful / amazing / fantastic!',
    drills: [
      {
        prompt: 'Từ nào đồng nghĩa với “wonderful”?',
        options: ['fantastic', 'terrible', 'awful', 'boring'],
        correctIndex: 0,
        explanation: 'wonderful ≈ fantastic.',
      },
      {
        prompt: 'Từ nào TRÁI nghĩa với “wonderful”?',
        options: ['terrible', 'beautiful', 'amazing', 'great'],
        correctIndex: 0,
        explanation: 'terrible = tồi tệ, khủng khiếp.',
      },
      {
        prompt: 'The scenery of Phu Quoc Island is really ______.',
        options: ['beautiful', 'noisy', 'terrible', 'boring'],
        correctIndex: 0,
        explanation: 'beautiful = đẹp.',
      },
    ],
  },
  {
    num: 59,
    part: 'Part B · Closest in Meaning (Câu 56–60)',
    prompt: 'Choose the word CLOSEST in meaning to the underlined word: The canteen gets really [busy] at lunchtime.',
    options: ['empty', 'quiet', 'clean', 'crowded'],
    correctIndex: 3,
    explanation: 'Trong ngữ cảnh địa điểm (căng-tin vào giờ ăn trưa), “busy” (đông đúc, nhộn nhịp) đồng nghĩa với “crowded”.',
    memoryTip: 'Busy street / busy canteen ≈ crowded (đông đúc)!',
    drills: [
      {
        prompt: 'Từ nào TRÁI nghĩa với “crowded” (đông đúc)?',
        options: ['empty', 'busy', 'noisy', 'full'],
        correctIndex: 0,
        explanation: 'empty = trống rỗng, vắng vẻ.',
      },
      {
        prompt: 'The market is always ______ on Sunday mornings.',
        options: ['crowded', 'empty', 'silent', 'narrow'],
        correctIndex: 0,
        explanation: 'crowded = đông người.',
      },
      {
        prompt: 'Từ “canteen” trong trường học là gì?',
        options: ['nhà ăn / căng-tin', 'thư viện', 'phòng thí nghiệm', 'sân bóng'],
        correctIndex: 0,
        explanation: 'canteen = nhà ăn trường học.',
      },
    ],
  },
  {
    num: 60,
    part: 'Part B · Closest in Meaning (Câu 56–60)',
    prompt: 'Choose the word CLOSEST in meaning to the underlined word: The cold weather has made it [necessary] to protect the crops.',
    options: ['useless', 'essential', 'unimportant', 'optional'],
    correctIndex: 1,
    explanation: '“necessary” (cần thiết) đồng nghĩa với “essential” (thiết yếu, rất cần thiết). Các đáp án kia đều mang nghĩa không cần thiết/tuỳ chọn.',
    memoryTip: 'necessary ≈ essential (cần thiết, thiết yếu) ↔ optional (tùy chọn)!',
    drills: [
      {
        prompt: 'Water is ______ for all living things.',
        options: ['essential', 'useless', 'optional', 'unimportant'],
        correctIndex: 0,
        explanation: 'essential = thiết yếu.',
      },
      {
        prompt: 'Từ nào TRÁI nghĩa với “necessary”?',
        options: ['unimportant', 'essential', 'important', 'needed'],
        correctIndex: 0,
        explanation: 'unimportant = không quan trọng.',
      },
      {
        prompt: 'Unit 5: “A compass is a ______ item when going into the forest.”',
        options: ['necessary', 'useless', 'boring', 'noisy'],
        correctIndex: 0,
        explanation: 'La bàn là vật dụng cần thiết (necessary) khi đi rừng.',
      },
    ],
  },

  // ==================== OPPOSITE IN MEANING (61 - 64) ====================
  {
    num: 61,
    part: 'Part B · Opposite in Meaning (Câu 61–64)',
    prompt: 'Choose the word OPPOSITE in meaning to the underlined word: Doing morning exercises is an [exciting] activity for students.',
    options: ['boring', 'happy', 'amazing', 'interesting'],
    correctIndex: 0,
    explanation: '“exciting” (hào hứng, thú vị) trái nghĩa với “boring” (nhàm chán).',
    memoryTip: 'exciting ≠ boring!',
    drills: [
      {
        prompt: 'Trái nghĩa với “interesting” là gì?',
        options: ['boring', 'exciting', 'funny', 'amazing'],
        correctIndex: 0,
        explanation: 'interesting ≠ boring.',
      },
      {
        prompt: 'Trái nghĩa với “happy” là gì?',
        options: ['sad', 'glad', 'cheerful', 'excited'],
        correctIndex: 0,
        explanation: 'happy ≠ sad.',
      },
      {
        prompt: 'Đề bài hỏi OPPOSITE nghĩa là tìm từ gì?',
        options: ['Từ TRÁI nghĩa', 'Từ ĐỒNG nghĩa', 'Từ cùng phát âm', 'Từ cùng trọng âm'],
        correctIndex: 0,
        explanation: 'OPPOSITE = trái nghĩa; CLOSEST = đồng nghĩa.',
      },
    ],
  },
  {
    num: 62,
    part: 'Part B · Opposite in Meaning (Câu 61–64)',
    prompt: 'Choose the word OPPOSITE in meaning to the underlined word: Our teacher [remembers] all of my classmates’ birthdays.',
    options: ['gives', 'forgets', 'asks', 'knows'],
    correctIndex: 1,
    explanation: '“remember” (nhớ) trái nghĩa với “forget” (quên).',
    memoryTip: 'remember (nhớ) ≠ forget (quên)!',
    drills: [
      {
        prompt: 'Don’t ______ to bring your umbrella. It’s going to rain.',
        options: ['forget', 'remember', 'know', 'ask'],
        correctIndex: 0,
        explanation: 'Don’t forget = Đừng quên (= Remember).',
      },
      {
        prompt: 'Cặp từ trái nghĩa nào sau đây đúng?',
        options: ['remember – forget', 'give – send', 'ask – wonder', 'know – understand'],
        correctIndex: 0,
        explanation: 'remember (nhớ) ≠ forget (quên).',
      },
      {
        prompt: '“Remember to lock the door” tương đương với câu nào?',
        options: ['Don’t forget to lock the door.', 'Forget to lock the door.', 'Never lock the door.', 'You mustn’t lock the door.'],
        correctIndex: 0,
        explanation: 'Remember to V = Don’t forget to V.',
      },
    ],
  },
  {
    num: 63,
    part: 'Part B · Opposite in Meaning (Câu 61–64)',
    prompt: 'Choose the word OPPOSITE in meaning to the underlined word: I’ve just had a [terrible] thought. He may never come back from the battlefield.',
    options: ['awful', 'horrible', 'fantastic', 'dreadful'],
    correctIndex: 2,
    explanation: '“terrible” (khủng khiếp, tồi tệ – đồng nghĩa với awful, horrible, dreadful) trái nghĩa với “fantastic” (tuyệt vời).',
    memoryTip: 'Terrible = awful = horrible = dreadful ≠ fantastic/wonderful!',
    drills: [
      {
        prompt: 'Từ nào TRÁI nghĩa với “awful”?',
        options: ['wonderful', 'terrible', 'horrible', 'bad'],
        correctIndex: 0,
        explanation: 'awful (tệ hại) ≠ wonderful (tuyệt vời).',
      },
      {
        prompt: 'Từ nào ĐỒNG nghĩa với “terrible”?',
        options: ['horrible', 'fantastic', 'amazing', 'great'],
        correctIndex: 0,
        explanation: 'terrible ≈ horrible.',
      },
      {
        prompt: 'We had a ______ holiday by the beach! Everyone loved it.',
        options: ['fantastic', 'terrible', 'awful', 'horrible'],
        correctIndex: 0,
        explanation: 'Ai cũng thích → fantastic (tuyệt vời).',
      },
    ],
  },
  {
    num: 64,
    part: 'Part B · Opposite in Meaning (Câu 61–64)',
    prompt: 'Choose the word OPPOSITE in meaning to the underlined word: The law protects [ancient] monuments and old churches.',
    options: ['modern', 'old', 'traditional', 'historic'],
    correctIndex: 0,
    explanation: '“ancient” (cổ xưa, lâu đời – gần nghĩa với old, historic, traditional) trái nghĩa với “modern” (hiện đại).',
    memoryTip: 'ancient (cổ đại) ≠ modern (hiện đại)!',
    drills: [
      {
        prompt: 'Hoi An is an ______ town with many old houses.',
        options: ['ancient', 'modern', 'new', 'noisy'],
        correctIndex: 0,
        explanation: 'Hoi An Ancient Town = Phố cổ Hội An.',
      },
      {
        prompt: 'There are many tall, ______ buildings in Ho Chi Minh City.',
        options: ['modern', 'ancient', 'old', 'historic'],
        correctIndex: 0,
        explanation: 'modern buildings = các tòa nhà hiện đại.',
      },
      {
        prompt: 'Cặp tính từ trái nghĩa chuẩn Unit 4 là gì?',
        options: ['ancient – modern', 'ancient – old', 'historic – old', 'wide – big'],
        correctIndex: 0,
        explanation: 'ancient (cổ kính) ≠ modern (hiện đại).',
      },
    ],
  },
];

export const ENGLISH_PART_B1: Question[] = PART_B1_SEEDS.map(buildMcq);
