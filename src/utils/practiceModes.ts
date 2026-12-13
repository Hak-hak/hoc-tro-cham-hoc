import { PracticeMode, PracticeModeFormat, Question, QuestionAnswer, SubjectConfig } from '../types';

function idsWhere(questions: Question[], predicate: (q: Question) => boolean): string[] {
  return questions.filter(predicate).map((q) => q.id);
}

function makeMode(
  id: string,
  title: string,
  shortTitle: string,
  groupTitle: string,
  description: string,
  format: PracticeModeFormat,
  formatLabel: string,
  questionIds: string[]
): PracticeMode {
  return {
    id,
    title,
    shortTitle,
    groupTitle,
    description,
    format,
    formatLabel,
    questionIds,
  };
}

export function getPracticeModesForSubject(subject: SubjectConfig): PracticeMode[] {
  // Built-in modes only cover the original outline; added material gets its own modes.
  const qs = subject.questions.filter((q) => !q.id.startsWith('mat-'));
  const allMode = makeMode(
    'all',
    `Toàn bộ đề cương ${subject.outlineTitle}`,
    'Toàn bộ đề cương',
    'Tổng ôn toàn môn',
    `Làm trọn bộ ${subject.questions.length} câu`,
    'all',
    'Toàn bộ',
    subject.questions.map((q) => q.id)
  );

  const modes: PracticeMode[] = [allMode];

  switch (subject.id) {
    case 'math': {
      modes.push(
        makeMode(
          'math-mcq',
          'Phần I · Trắc nghiệm 4 phương án',
          'Trắc nghiệm (37 câu)',
          'Phần I · Trắc nghiệm khách quan',
          'Câu 1 – Câu 37 · Tập hợp số tự nhiên, số nguyên, tính chia hết, hình phẳng',
          'mcq',
          'Trắc nghiệm',
          idsWhere(qs, (q) => q.type === 'mcq')
        ),
        makeMode(
          'math-tf',
          'Phần I · Trắc nghiệm Đúng / Sai',
          'Đúng / Sai (Bài 2)',
          'Phần I · Trắc nghiệm khách quan',
          'Bài 2 (4 ý a–d) · Khẳng định về số nguyên, ƯCLN và hình học phẳng',
          'true-false',
          'Đúng / Sai',
          idsWhere(qs, (q) => q.type === 'true-false')
        ),
        makeMode(
          'math-essay-d1',
          'Dạng 1 · Thực hiện phép tính',
          'Dạng 1: Phép tính',
          'Phần II · Tự luận theo từng dạng bài',
          'Bài 3 – Bài 5 · Tính hợp lí, thứ tự phép tính, lũy thừa và số nguyên',
          'essay',
          'Tự luận',
          idsWhere(qs, (q) => q.partLabel.includes('Dạng 1'))
        ),
        makeMode(
          'math-essay-d2',
          'Dạng 2 · Tìm x',
          'Dạng 2: Tìm x',
          'Phần II · Tự luận theo từng dạng bài',
          'Bài 6 – Bài 8 · Tìm số tự nhiên và số nguyên x thỏa mãn đẳng thức',
          'essay',
          'Tự luận',
          idsWhere(qs, (q) => q.partLabel.includes('Dạng 2'))
        ),
        makeMode(
          'math-essay-d3',
          'Dạng 3 · Bài toán thực tế (ƯC, ƯCLN, BC, BCNN)',
          'Dạng 3: Thực tế',
          'Phần II · Tự luận theo từng dạng bài',
          'Bài 9 – Bài 16 · Chia nhóm, xếp hàng, tính lịch hẹn và bài toán lời văn',
          'essay',
          'Tự luận',
          idsWhere(qs, (q) => q.partLabel.includes('Dạng 3'))
        ),
        makeMode(
          'math-essay-d4',
          'Dạng 4 · Toán nâng cao',
          'Dạng 4: Nâng cao',
          'Phần II · Tự luận theo từng dạng bài',
          'Bài 17 – Bài 21 · Chứng minh chia hết, tìm số nguyên và tổng lũy thừa',
          'essay',
          'Tự luận',
          idsWhere(qs, (q) => q.partLabel.includes('Dạng 4'))
        ),
        makeMode(
          'math-essay-geo',
          'Phần II.B · Hình học trực quan',
          'Hình học (Bài 22–27)',
          'Phần II · Tự luận theo từng dạng bài',
          'Bài 22 – Bài 27 · Chu vi, diện tích mảnh đất, lát gạch và hình đối xứng',
          'essay',
          'Tự luận',
          idsWhere(qs, (q) => q.partLabel.includes('Hình học'))
        ),
        makeMode(
          'math-essay-all',
          'Tổng hợp toàn bộ Tự luận Toán 6',
          'Tất cả Tự luận (25 bài)',
          'Phần II · Tự luận theo từng dạng bài',
          'Bài 3 – Bài 27 · Luyện liên tục cả 5 dạng tự luận Đại số và Hình học',
          'essay',
          'Tự luận',
          idsWhere(qs, (q) => q.type === 'essay')
        )
      );
      break;
    }

    case 'literature': {
      modes.push(
        makeMode(
          'lit-reading',
          'Phần I · Đọc hiểu Văn bản (4 Chủ đề)',
          'Đọc hiểu Văn bản',
          'Chọn theo phần kiến thức & dạng thức',
          'Câu 1 – Câu 10 · Truyện đồng thoại, thơ tự sự–miêu tả, truyện ngắn, ca dao & lục bát',
          'mcq',
          'Trắc nghiệm',
          idsWhere(qs, (q) => q.partLabel.startsWith('Phần I ·'))
        ),
        makeMode(
          'lit-viet',
          'Phần II · Thực hành Tiếng Việt',
          'Tiếng Việt (Trắc nghiệm)',
          'Chọn theo phần kiến thức & dạng thức',
          'Câu 11 – Câu 19 · Từ đơn/phức, nghĩa của từ, biện pháp tu từ, cụm từ & dấu câu',
          'mcq',
          'Trắc nghiệm',
          idsWhere(qs, (q) => q.partLabel.includes('Thực hành Tiếng Việt') && q.type === 'mcq')
        ),
        makeMode(
          'lit-tf',
          'Phần II · Trắc nghiệm Đúng / Sai',
          'Đúng / Sai (2 câu · 8 ý)',
          'Chọn theo phần kiến thức & dạng thức',
          'Câu 20 – Câu 21 · Phân biệt đặc trưng thể loại văn bản và kiến thức Tiếng Việt',
          'true-false',
          'Đúng / Sai',
          idsWhere(qs, (q) => q.type === 'true-false')
        ),
        makeMode(
          'lit-writing',
          'Phần III · Tập làm văn (3 dạng viết)',
          'Tập làm văn (3 đề)',
          'Chọn theo phần kiến thức & dạng thức',
          'Câu 22 – Câu 24 · Cảm xúc thơ tự sự–miêu tả, kể trải nghiệm bản thân, cảm xúc thơ lục bát',
          'essay',
          'Tự luận',
          idsWhere(qs, (q) => q.type === 'essay')
        )
      );
      break;
    }

    case 'english': {
      modes.push(
        makeMode(
          'en-b-phonetics',
          'Pronunciation & Primary Stress',
          'Phát âm & Trọng âm',
          'Part B · Ôn tập theo từng dạng bài (102 câu)',
          'Câu 1 – Câu 16 · Phân biệt âm /s/–/z/, nguyên âm và trọng âm từ vựng Units 1–5',
          'mcq',
          'Trắc nghiệm',
          idsWhere(
            qs,
            (q) =>
              q.partLabel.startsWith('Part B') &&
              (q.partLabel.includes('Pronunciation') || q.partLabel.includes('Primary Stress'))
          )
        ),
        makeMode(
          'en-b-grammar',
          'Grammar & Vocabulary',
          'Ngữ pháp & Từ vựng',
          'Part B · Ôn tập theo từng dạng bài (102 câu)',
          'Câu 17 – Câu 55 · Hiện tại đơn, hiện tại tiếp diễn, so sánh hơn, giới từ, must/mustn’t',
          'mcq',
          'Trắc nghiệm',
          idsWhere(qs, (q) => q.partLabel.includes('Grammar & Vocabulary'))
        ),
        makeMode(
          'en-b-synant',
          'Closest & Opposite in Meaning',
          'Đồng nghĩa & Trái nghĩa',
          'Part B · Ôn tập theo từng dạng bài (102 câu)',
          'Câu 56 – Câu 64 · Chọn từ đồng nghĩa (Closest) và trái nghĩa (Opposite)',
          'mcq',
          'Trắc nghiệm',
          idsWhere(
            qs,
            (q) =>
              q.partLabel.includes('Closest in Meaning') ||
              q.partLabel.includes('Opposite in Meaning')
          )
        ),
        makeMode(
          'en-b-comm',
          'Everyday English Exchanges',
          'Giao tiếp hằng ngày',
          'Part B · Ôn tập theo từng dạng bài (102 câu)',
          'Câu 65 – Câu 69 · Đáp lại lời mời, gợi ý, hỏi đường và chúc mừng trong tình huống thực tế',
          'mcq',
          'Trắc nghiệm',
          idsWhere(qs, (q) => q.partLabel.includes('Everyday English'))
        ),
        makeMode(
          'en-b-error',
          'Error Correction · Tìm lỗi sai',
          'Tìm lỗi sai (10 câu)',
          'Part B · Ôn tập theo từng dạng bài (102 câu)',
          'Câu 70 – Câu 79 · Phát hiện phần gạch chân sai ngữ pháp trong câu',
          'mcq',
          'Trắc nghiệm',
          idsWhere(qs, (q) => q.partLabel.includes('Error Correction'))
        ),
        makeMode(
          'en-b-reading',
          'Reading, Cloze & Signs',
          'Đọc hiểu & Biển báo',
          'Part B · Ôn tập theo từng dạng bài (102 câu)',
          'Câu 80 – Câu 91 · Sắp xếp đoạn văn, điền từ vào đoạn văn và đọc biển báo minh họa',
          'mcq',
          'Trắc nghiệm',
          idsWhere(
            qs,
            (q) =>
              q.partLabel.startsWith('Part B') &&
              (q.partLabel.includes('Reading') || q.partLabel.includes('Signs'))
          )
        ),
        makeMode(
          'en-b-writing',
          'Writing · Make up & Rewrite Sentences',
          'Tự luận viết câu (11 câu)',
          'Part B · Ôn tập theo từng dạng bài (102 câu)',
          'Câu 92 – Câu 102 · Đặt câu từ gợi ý và viết lại câu giữ nguyên nghĩa',
          'essay',
          'Tự luận',
          idsWhere(qs, (q) => q.type === 'essay' && q.partLabel.startsWith('Part B'))
        ),
        makeMode(
          'en-c-full',
          'Part C · Đề Practice Test tổng hợp',
          'Practice Test (35 câu)',
          'Part C · Đề luyện tập cuối kì (Q6–Q40)',
          'Q6 – Q40 · Làm trọn đề mẫu gồm ngữ pháp, biển báo, phát âm, đọc hiểu & điền từ',
          'mcq',
          'Đề tổng hợp',
          idsWhere(qs, (q) => q.partLabel.startsWith('Part C'))
        ),
        makeMode(
          'en-c-lang',
          'Practice Test · Ngữ pháp, Phát âm & Biển báo',
          'Test: Ngữ pháp & Biển báo',
          'Part C · Đề luyện tập cuối kì (Q6–Q40)',
          'Q6 – Q20 & Q25 – Q27 · Luyện nhanh các câu kiến thức ngôn ngữ và biển báo trong đề mẫu',
          'mcq',
          'Trắc nghiệm',
          idsWhere(
            qs,
            (q) =>
              q.partLabel.startsWith('Part C') &&
              (q.partLabel.includes('Practice Test') ||
                q.partLabel.includes('Signs') ||
                q.partLabel.includes('Pronunciation') ||
                q.partLabel.includes('Sentence Building') ||
                q.partLabel.includes('Closest Sentence'))
          )
        ),
        makeMode(
          'en-c-read',
          'Practice Test · Đọc hiểu & Hoàn thành đoạn văn',
          'Test: Đọc hiểu (17 câu)',
          'Part C · Đề luyện tập cuối kì (Q6–Q40)',
          'Q21 – Q24 & Q28 – Q40 · Đọc quảng cáo, School of the Air, Mike in Bangkok & Tet Holiday',
          'mcq',
          'Đọc hiểu',
          idsWhere(
            qs,
            (q) =>
              q.partLabel.startsWith('Part C') &&
              (q.partLabel.includes('Advertisement') ||
                q.partLabel.includes('School of the Air') ||
                q.partLabel.includes('Cloze Reading') ||
                q.partLabel.includes('Text Completion'))
          )
        )
      );
      for (const [key, title, note] of [
        ['Đề mẫu 1', 'Đề mẫu 1', 'Ngữ pháp, biển báo, đọc hiểu, viết câu'],
        ['Đề mẫu 2', 'Đề mẫu 2', 'Từ vựng, biển báo, đọc hiểu, viết đoạn'],
        ['Đề mẫu 3', 'Đề mẫu 3', 'Hội thoại, từ vựng Tết, đọc hiểu, viết đoạn'],
        ['Đề mẫu 4', 'Đề mẫu 4', 'Trắc nghiệm, viết lại câu, viết câu từ gợi ý'],
        ['Speaking', 'Luyện nói (Speaking)', '3 bài nói mẫu và 12 câu hỏi phụ'],
      ]) {
        const ids = idsWhere(qs, (q) => q.id.startsWith('en-new-') && q.partLabel.startsWith(key));
        modes.push(makeMode(`en-new-${key}`, title, title, 'Đề cương bổ sung', note, 'mixed', 'Tổng hợp', ids));
      }
      break;
    }

    case 'science': {
      modes.push(
        makeMode(
          'sci-mcq',
          'Phần II.I · Trắc nghiệm nhiều lựa chọn',
          'Trắc nghiệm (8 câu)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 1 – Câu 8 · Chuyển thể chất, oxygen, tế bào, vi khuẩn & virus',
          'mcq',
          'Trắc nghiệm',
          idsWhere(qs, (q) => q.type === 'mcq')
        ),
        makeMode(
          'sci-tf',
          'Phần II.II · Trắc nghiệm Đúng / Sai',
          'Đúng / Sai (2 câu · 8 ý)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 1 – Câu 2 · Xác định tính đúng/sai về hỗn hợp, dung dịch và cơ thể sinh vật',
          'true-false',
          'Đúng / Sai',
          idsWhere(qs, (q) => q.type === 'true-false')
        ),
        makeMode(
          'sci-fill',
          'Phần II.III · Điền khuyết / Trả lời ngắn',
          'Điền khuyết (2 câu)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 1 – Câu 2 · Điền từ khóa chuẩn SGK về không khí, tách chất và tế bào',
          'fill-blank',
          'Điền khuyết',
          idsWhere(qs, (q) => q.type === 'fill-blank')
        ),
        makeMode(
          'sci-essay',
          'Phần II.IV · Tự luận phát triển năng lực',
          'Tự luận (4 câu)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 1 – Câu 4 · Trình bày phương pháp tách chất, so sánh tế bào & phòng bệnh do virus',
          'essay',
          'Tự luận',
          idsWhere(qs, (q) => q.type === 'essay')
        )
      );
      break;
    }

    case 'history': {
      modes.push(
        makeMode(
          'his-mcq',
          'Phần A · Trắc nghiệm khách quan',
          'Trắc nghiệm (22 câu)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 1 – Câu 22 · Ấn Độ, Trung Quốc, Hi Lạp–La Mã cổ đại & Đông Nam Á',
          'mcq',
          'Trắc nghiệm',
          idsWhere(qs, (q) => q.type === 'mcq')
        ),
        makeMode(
          'his-essay',
          'Phần B · Tự luận (kèm trục thời gian)',
          'Tự luận (3 câu)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 1 – Câu 3 · Trục thời gian Trung Quốc, sông Hoàng Hà–Trường Giang & thành tựu Hi Lạp–La Mã',
          'essay',
          'Tự luận',
          idsWhere(qs, (q) => q.type === 'essay')
        )
      );
      break;
    }

    case 'geography': {
      modes.push(
        makeMode(
          'geo-mcq',
          'Phần I · Trắc nghiệm nhiều lựa chọn',
          'Trắc nghiệm (23 câu)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 1 – Câu 23 · Hệ Mặt Trời, chuyển động Trái Đất, la bàn & cấu tạo vỏ Trái Đất',
          'mcq',
          'Trắc nghiệm',
          idsWhere(qs, (q) => q.type === 'mcq')
        ),
        makeMode(
          'geo-tf',
          'Phần II · Trắc nghiệm Đúng / Sai',
          'Đúng / Sai (4 câu · 16 ý)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 1 – Câu 4 · Nhận định về chuyển động tự quay, quay quanh Mặt Trời & nội–ngoại sinh',
          'true-false',
          'Đúng / Sai',
          idsWhere(qs, (q) => q.type === 'true-false')
        ),
        makeMode(
          'geo-essay',
          'Phần III · Tự luận',
          'Tự luận (3 câu)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 1 – Câu 3 · Hệ quả chuyển động Trái Đất, quá trình nội sinh–ngoại sinh & động đất',
          'essay',
          'Tự luận',
          idsWhere(qs, (q) => q.type === 'essay')
        )
      );
      break;
    }

    case 'tech': {
      modes.push(
        makeMode(
          'tech-mcq',
          'Phần II · Trắc nghiệm khách quan',
          'Trắc nghiệm (32 câu)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 1 – Câu 32 · Nhà ở, năng lượng, ngôi nhà thông minh, dinh dưỡng & chế biến thực phẩm',
          'mcq',
          'Trắc nghiệm',
          idsWhere(qs, (q) => q.type === 'mcq')
        ),
        makeMode(
          'tech-tf',
          'Phần III · Trắc nghiệm Đúng / Sai',
          'Đúng / Sai (4 câu · 16 ý)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 1 – Câu 4 · Xử lí tình huống tiết kiệm điện, ngôi nhà thông minh & an toàn thực phẩm',
          'true-false',
          'Đúng / Sai',
          idsWhere(qs, (q) => q.type === 'true-false')
        ),
        makeMode(
          'tech-essay',
          'Phần IV · Tự luận',
          'Tự luận (3 câu)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 1 – Câu 3 · Xây dựng thực đơn hợp lí, bảo quản thực phẩm và sử dụng năng lượng tiết kiệm',
          'essay',
          'Tự luận',
          idsWhere(qs, (q) => q.type === 'essay')
        )
      );
      break;
    }

    case 'informatics': {
      modes.push(
        makeMode(
          'info-mcq',
          'Phần I.1 · Trắc nghiệm nhiều lựa chọn',
          'Trắc nghiệm (16 câu)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 1 – Câu 16 · Thông tin & dữ liệu, bit/Byte, mạng máy tính, Internet & WWW',
          'mcq',
          'Trắc nghiệm',
          idsWhere(qs, (q) => q.type === 'mcq')
        ),
        makeMode(
          'info-tf',
          'Phần I.2 · Trắc nghiệm Đúng / Sai',
          'Đúng / Sai (2 câu · 8 ý)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 17 – Câu 18 · Xác định đúng/sai về xử lí thông tin, mạng không dây và tìm kiếm trên web',
          'true-false',
          'Đúng / Sai',
          idsWhere(qs, (q) => q.type === 'true-false')
        ),
        makeMode(
          'info-essay',
          'Phần II · Tự luận',
          'Tự luận (3 câu)',
          'Chọn theo dạng thức câu hỏi',
          'Câu 19 – Câu 21 · Quy đổi dung lượng GB–MB, thành phần mạng máy tính & kĩ năng tìm kiếm',
          'essay',
          'Tự luận',
          idsWhere(qs, (q) => q.type === 'essay')
        )
      );
      break;
    }

    case 'civics': {
      const lessonParts = [
        {
          id: 'civ-b1',
          match: 'Bài 1',
          title: 'Bài 1 · Tự hào về truyền thống gia đình, dòng họ',
          shortTitle: 'Bài 1: Truyền thống',
          desc: 'Câu 1 – Câu 3 · Khái niệm, ý nghĩa và cách giữ gìn truyền thống gia đình, dòng họ',
        },
        {
          id: 'civ-b2',
          match: 'Bài 2',
          title: 'Bài 2 · Yêu thương con người',
          shortTitle: 'Bài 2: Yêu thương',
          desc: 'Câu 4 – Câu 6 · Biểu hiện, giá trị của lòng yêu thương và ứng xử trong cuộc sống',
        },
        {
          id: 'civ-b3',
          match: 'Bài 3',
          title: 'Bài 3 · Siêng năng, kiên trì',
          shortTitle: 'Bài 3: Siêng năng',
          desc: 'Câu 7 – Câu 10 · Rèn luyện tính siêng năng, kiên trì trong học tập và lao động',
        },
        {
          id: 'civ-b4',
          match: 'Bài 4',
          title: 'Bài 4 · Tôn trọng sự thật',
          shortTitle: 'Bài 4: Tôn trọng sự thật',
          desc: 'Câu 11 – Câu 13 · Trung thực, dũng cảm bảo vệ sự thật và tránh nói dối',
        },
        {
          id: 'civ-b5',
          match: 'Bài 5',
          title: 'Bài 5 · Tự lập',
          shortTitle: 'Bài 5: Tự lập',
          desc: 'Câu 14 – Câu 16 · Biểu hiện và cách rèn luyện tính tự lập của học sinh lớp 6',
        },
      ];
      for (const lp of lessonParts) {
        modes.push(
          makeMode(
            lp.id,
            lp.title,
            lp.shortTitle,
            'Luyện theo từng bài học (SGK Kết nối tri thức)',
            lp.desc,
            'essay',
            'Tự luận',
            idsWhere(qs, (q) => q.partLabel.startsWith(lp.match))
          )
        );
      }
      break;
    }
  }

  const added = subject.questions.filter((q) => q.id.startsWith('mat-'));
  for (const label of Array.from(new Set(added.map((q) => q.partLabel)))) {
    const ids = idsWhere(added, (q) => q.partLabel === label);
    const title = label.replace('Tài liệu mới · ', '');
    modes.push(
      makeMode(ids[0].replace(/-\d+$/, ''), title, title, 'Tài liệu mới', `${ids.length} câu mới thêm`, 'mixed', 'Tài liệu mới', ids)
    );
  }

  return modes.filter((m) => m.questionIds.length > 0);
}

export function getPracticeModeById(subject: SubjectConfig, modeId?: string): PracticeMode {
  const modes = getPracticeModesForSubject(subject);
  return modes.find((m) => m.id === modeId) ?? modes[0];
}

export function getQuestionsForMode(subject: SubjectConfig, mode: PracticeMode): Question[] {
  if (mode.id === 'all') return subject.questions;
  const idSet = new Set(mode.questionIds);
  return subject.questions.filter((q) => idSet.has(q.id));
}

export interface ModeProgressStats {
  total: number;
  checked: number;
  correct: number;
  percentChecked: number;
  percentCorrect: number;
}

export function computeModeStats(
  mode: PracticeMode,
  answers: Record<string, QuestionAnswer> | undefined
): ModeProgressStats {
  const total = mode.questionIds.length;
  if (!answers || total === 0) {
    return { total, checked: 0, correct: 0, percentChecked: 0, percentCorrect: 0 };
  }
  let checked = 0;
  let correct = 0;
  for (const id of mode.questionIds) {
    const a = answers[id];
    if (a?.checked) {
      checked++;
      if (a.isCorrect) correct++;
    }
  }
  return {
    total,
    checked,
    correct,
    percentChecked: Math.round((checked / total) * 100),
    percentCorrect: Math.round((correct / total) * 100),
  };
}

/** Concise one-line label for HomeScreen cards summarizing how a subject splits */
export function getSubjectSplitSummary(subject: SubjectConfig): string {
  const specificModes = getPracticeModesForSubject(subject).filter((m) => m.id !== 'all');
  if (specificModes.length === 0) return '';
  if (subject.id === 'math') return 'Tách sẵn 7 phần: Trắc nghiệm, Đúng/Sai & 5 dạng Tự luận';
  if (subject.id === 'english') return 'Part B, Part C, 4 đề mẫu mới & luyện nói';
  if (subject.id === 'civics') return 'Tách sẵn 5 bài học riêng biệt (Bài 1 – Bài 5)';
  return `Tách sẵn ${specificModes.length} phần: ${specificModes.map((m) => m.shortTitle.replace(/\s*\([^)]*\)/g, '')).join(' · ')}`;
}
