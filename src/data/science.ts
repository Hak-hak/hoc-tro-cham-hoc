import { Question } from '../types';

export const SCIENCE_QUESTIONS: Question[] = [
  // I. Trắc nghiệm nhiều lựa chọn (8 câu)
  {
    id: 'sci-mcq-1',
    type: 'mcq',
    partLabel: 'Phần II.I · Trắc nghiệm nhiều lựa chọn',
    outlineNumber: 'Câu 1',
    prompt: 'Hiện tượng nào sau đây thể hiện quá trình ngưng tụ?',
    options: [
      'Nước đá tan thành nước lỏng khi để ngoài trời.',
      'Cơm nguội để trong tủ lạnh bị khô bề mặt.',
      'Hơi nước bốc lên từ mặt hồ khi trời nắng.',
      'Các giọt nước bám bên ngoài thành ly nước đá.',
    ],
    correctIndex: 3,
    explanation:
      'Ngưng tụ là quá trình chất chuyển từ thể Khí (hơi) → thể Lỏng. Hơi nước trong không khí gặp thành ly nước đá lạnh nên ngưng tụ thành các giọt nước bám bên ngoài. (A là nóng chảy; B và C là bay hơi.)',
    studyTip: 'Hơi nước gặp lạnh biến thành giọt nước (sương sớm, kính mờ, thành ly đá đọng nước) → NGƯNG TỤ!',
    remedial: [
      {
        id: 'sci-mcq-1-r1',
        prompt: 'Quá trình ngưng tụ là sự chuyển thể từ:',
        options: ['Khí/Hơi → Lỏng.', 'Lỏng → Khí/Hơi.', 'Rắn → Lỏng.', 'Lỏng → Rắn.'],
        correctIndex: 0,
        explanation: 'Ngưng tụ: Khí → Lỏng (ngược lại với bay hơi: Lỏng → Khí).',
      },
      {
        id: 'sci-mcq-1-r2',
        prompt: 'Hiện tượng nước đá tan thành nước lỏng khi để ngoài trời là quá trình gì?',
        options: ['Nóng chảy.', 'Đông đặc.', 'Ngưng tụ.', 'Bay hơi.'],
        correctIndex: 0,
        explanation: 'Rắn → Lỏng là quá trình nóng chảy.',
      },
      {
        id: 'sci-mcq-1-r3',
        prompt: 'Hiện tượng quần áo ướt phơi ngoài nắng nhanh khô là ví dụ của:',
        options: ['Sự bay hơi.', 'Sự đông đặc.', 'Sự ngưng tụ.', 'Sự nóng chảy.'],
        correctIndex: 0,
        explanation: 'Nước lỏng trên quần áo chuyển thành hơi bay vào không khí là sự bay hơi.',
      },
    ],
  },
  {
    id: 'sci-mcq-2',
    type: 'mcq',
    partLabel: 'Phần II.I · Trắc nghiệm nhiều lựa chọn',
    outlineNumber: 'Câu 2',
    prompt: 'Để dập tắt đám cháy nhỏ do xăng, dầu gây ra, người ta tuyệt đối không dùng cách nào sau đây?',
    options: [
      'Dùng bình chữa cháy chứa khí CO₂.',
      'Phủ cát khô lên bề mặt đám cháy.',
      'Đổ nước lạnh vào đám cháy.',
      'Dùng chăn bông ướt trùm kín đám cháy.',
    ],
    correctIndex: 2,
    explanation:
      'Tuyệt đối KHÔNG đổ nước vào đám cháy xăng, dầu vì xăng, dầu không tan trong nước và nhẹ hơn nước nên sẽ nổi lên trên mặt nước, chảy loang ra khiến đám cháy bùng lớn và lan rộng hơn.',
    studyTip: 'Muốn dập lửa xăng dầu phải ngăn cách với OXYGEN bằng bình CO₂, cát khô hoặc chăn ướt dày!',
    remedial: [
      {
        id: 'sci-mcq-2-r1',
        prompt: 'Vì sao không được đổ nước lạnh để dập đám cháy xăng, dầu?',
        options: [
          'Xăng dầu nhẹ hơn và không tan trong nước nên nổi lên, làm cháy lan rộng.',
          'Nước biến thành khí oxygen ngay lập tức.',
          'Xăng dầu chìm sâu xuống dưới nước và đóng băng.',
          'Nước làm cát biến mất.',
        ],
        correctIndex: 0,
        explanation: 'Xăng dầu nhẹ hơn nước, không tan trong nước nên nổi lên trên tiếp xúc với O₂ và lan theo dòng nước.',
      },
      {
        id: 'sci-mcq-2-r2',
        prompt: 'Khí nào trong không khí có vai trò duy trì sự cháy?',
        options: ['Khí oxygen (O₂).', 'Khí nitrogen (N₂).', 'Khí carbon dioxide (CO₂).', 'Hơi nước.'],
        correctIndex: 0,
        explanation: 'Oxygen duy trì sự cháy và sự sống (hô hấp).',
      },
      {
        id: 'sci-mcq-2-r3',
        prompt: 'Khi phủ cát khô hoặc trùm chăn ướt lên đám cháy nhỏ, ta đang thực hiện nguyên tắc nào?',
        options: [
          'Cách li chất cháy với khí oxygen.',
          'Cung cấp thêm khí oxygen.',
          'Tăng thêm nhiên liệu cháy.',
          'Làm nóng đám cháy hơn.',
        ],
        correctIndex: 0,
        explanation: 'Ngăn không cho oxygen tiếp xúc với nhiên liệu cháy thì ngọn lửa sẽ tắt.',
      },
    ],
  },
  {
    id: 'sci-mcq-3',
    type: 'mcq',
    partLabel: 'Phần II.I · Trắc nghiệm nhiều lựa chọn',
    outlineNumber: 'Câu 3',
    prompt: 'Nhiên liệu nào sau đây thuộc nhóm nhiên liệu tái tạo ?',
    options: ['Than đá.', 'Dầu mỏ.', 'Khí gas.', 'Khí biogas.'],
    correctIndex: 3,
    explanation:
      'Khí biogas (khí sinh học) được tạo ra từ quá trình ủ phân hủy chất thải hữu cơ, phụ phẩm nông nghiệp nên có thể tái tạo nhanh. Còn than đá, dầu mỏ, khí gas là nhiên liệu hóa thạch (không tái tạo, mất hàng triệu năm hình thành).',
    studyTip: 'Bộ ba KHÔNG tái tạo (hóa thạch): Than đá – Dầu mỏ – Khí tự nhiên/gas. "Bio-" (sinh học) = TÁI TẠO!',
    remedial: [
      {
        id: 'sci-mcq-3-r1',
        prompt: 'Nhiên liệu (chất đốt) khi cháy giải phóng dạng năng lượng nào?',
        options: [
          'Năng lượng nhiệt và ánh sáng.',
          'Chỉ năng lượng gió.',
          'Chỉ năng lượng nước chảy.',
          'Không giải phóng năng lượng.',
        ],
        correctIndex: 0,
        explanation: 'Theo đề cương: Nhiên liệu khi cháy giải phóng năng lượng nhiệt và ánh sáng.',
      },
      {
        id: 'sci-mcq-3-r2',
        prompt: 'Nhóm nào sau đây toàn là nhiên liệu hóa thạch (KHÔNG tái tạo)?',
        options: [
          'Than đá, dầu mỏ, khí gas.',
          'Khí biogas, củi, than đá.',
          'Xăng sinh học E5, biogas.',
          'Củi khô, rơm rạ, biogas.',
        ],
        correctIndex: 0,
        explanation: 'Than đá, dầu mỏ và khí gas đều là nhiên liệu hóa thạch có trữ lượng hữu hạn.',
      },
      {
        id: 'sci-mcq-3-r3',
        prompt: 'Ta cần sử dụng nhiên liệu theo nguyên tắc nào?',
        options: [
          'An toàn, tiết kiệm và hiệu quả.',
          'Dùng càng nhiều càng tốt.',
          'Đốt liên tục cả khi không sử dụng.',
          'Không cần chú ý phòng cháy.',
        ],
        correctIndex: 0,
        explanation: 'Cần sử dụng nhiên liệu an toàn, tiết kiệm và hiệu quả để bảo vệ tài nguyên và môi trường.',
      },
    ],
  },
  {
    id: 'sci-mcq-4',
    type: 'mcq',
    partLabel: 'Phần II.I · Trắc nghiệm nhiều lựa chọn',
    outlineNumber: 'Câu 4',
    prompt: 'Trường hợp nào sau đây tạo thành một hỗn hợp không đồng nhất?',
    options: [
      'Cho đường vào nước và khuấy đều thu được nước đường.',
      'Cho muối ăn vào nước và khuấy tan hoàn toàn.',
      'Cho cát sạch vào nước và khuấy đều.',
      'Cho một ít rượu trắng vào nước sạch.',
    ],
    correctIndex: 2,
    explanation:
      'Hỗn hợp không đồng nhất là hỗn hợp thấy rõ ranh giới giữa các chất (như cát không tan lắng trong nước, dầu ăn nổi trên nước). Nước đường, nước muối, rượu – nước đều hòa tan hoàn toàn nên là hỗn hợp đồng nhất.',
    studyTip: 'Đồng nhất = "tan mất tăm, trong suốt giống nhau mọi chỗ". Không đồng nhất = "nhìn rõ từng chất tách riêng".',
    remedial: [
      {
        id: 'sci-mcq-4-r1',
        prompt: 'Trường hợp nào sau đây là hỗn hợp KHÔNG đồng nhất?',
        options: [
          'Dầu ăn nổi trên mặt nước.',
          'Nước muối pha loãng tan hết.',
          'Nước đường khuấy tan đều.',
          'Nước giấm ăn trong suốt.',
        ],
        correctIndex: 0,
        explanation: 'Dầu ăn không tan, nổi thành lớp riêng trên nước (thấy rõ ranh giới).',
      },
      {
        id: 'sci-mcq-4-r2',
        prompt: 'Để tách dầu ăn nổi trên mặt nước, ta dùng phương pháp nào là phù hợp nhất?',
        options: ['Phương pháp chiết (dùng phễu chiết).', 'Phương pháp cô cạn.', 'Dùng nam châm.', 'Khuấy mạnh hơn.'],
        correctIndex: 0,
        explanation: 'Chiết dùng để tách hai chất lỏng không tan vào nhau và tách lớp (như dầu ăn – nước).',
      },
      {
        id: 'sci-mcq-4-r3',
        prompt: 'Để tách cát không tan ra khỏi nước, ta dùng phương pháp nào?',
        options: ['Phương pháp lọc.', 'Phương pháp chiết.', 'Đun đông đặc.', 'Thổi khí CO₂.'],
        correctIndex: 0,
        explanation: 'Lọc dùng để tách chất rắn không tan (cát) ra khỏi chất lỏng (nước).',
      },
    ],
  },
  {
    id: 'sci-mcq-5',
    type: 'mcq',
    partLabel: 'Phần II.I · Trắc nghiệm nhiều lựa chọn',
    outlineNumber: 'Câu 5',
    prompt: 'Thành phần nào dưới đây có chức năng điều khiển mọi hoạt động sống của tế bào?',
    options: ['Màng sinh chất.', 'Chất tế bào.', 'Nhân tế bào.', 'Lục lạp.'],
    correctIndex: 2,
    explanation:
      'Nhân tế bào (hoặc vùng nhân ở tế bào nhân sơ) chứa vật chất di truyền, có chức năng điều khiển mọi hoạt động sống của tế bào. (Màng sinh chất bảo vệ & trao đổi chất; Chất tế bào là nơi diễn ra các hoạt động sống; Lục lạp giúp quang hợp ở thực vật.)',
    studyTip: 'Ví tế bào như một lớp học: Màng = tường cửa, Chất tế bào = sân/phòng hoạt động, Nhân = cô giáo điều khiển!',
    remedial: [
      {
        id: 'sci-mcq-5-r1',
        prompt: '3 thành phần chính của mọi tế bào là:',
        options: [
          'Màng sinh chất, tế bào chất (chất tế bào), nhân hoặc vùng nhân.',
          'Vỏ protein, lõi ADN, lông roi.',
          'Lục lạp, rễ cây, thân cây.',
          'Nước, muối, khí oxygen.',
        ],
        correctIndex: 0,
        explanation: 'Tế bào nào cũng gồm 3 thành phần chính: màng tế bào (màng sinh chất), tế bào chất, nhân hoặc vùng nhân.',
      },
      {
        id: 'sci-mcq-5-r2',
        prompt: 'Bào quan nào giúp tế bào thực vật có màu xanh và thực hiện quang hợp?',
        options: ['Lục lạp.', 'Màng sinh chất.', 'Vùng nhân.', 'Hạt cát.'],
        correctIndex: 0,
        explanation: 'Lục lạp chứa sắc tố diệp lục giúp hấp thụ ánh sáng để quang hợp.',
      },
      {
        id: 'sci-mcq-5-r3',
        prompt: 'Bộ phận nào bao bọc bên ngoài, kiểm soát các chất đi vào và đi ra khỏi tế bào?',
        options: ['Màng sinh chất (màng tế bào).', 'Nhân tế bào.', 'Lục lạp.', 'Không bào.'],
        correctIndex: 0,
        explanation: 'Màng sinh chất bảo vệ tế bào và thực hiện trao đổi chất với môi trường.',
      },
    ],
  },
  {
    id: 'sci-mcq-6',
    type: 'mcq',
    partLabel: 'Phần II.I · Trắc nghiệm nhiều lựa chọn',
    outlineNumber: 'Câu 6',
    prompt: 'Điểm khác biệt cốt lõi cấu tạo giữa Virus và Vi khuẩn là gì?',
    options: [
      'Vi khuẩn có kích thước lớn hơn virus.',
      'Vi khuẩn đã có cấu tạo tế bào, còn virus thì chưa.',
      'Virus di chuyển nhanh hơn vi khuẩn.',
      'Virus có ích còn vi khuẩn chỉ có hại.',
    ],
    correctIndex: 1,
    explanation:
      'Điểm khác biệt cốt lõi nhất về cấu tạo: Vi khuẩn là sinh vật đơn bào ĐÃ có cấu tạo tế bào (tế bào nhân sơ); còn Virus CHƯA có cấu tạo tế bào (chỉ gồm vỏ protein và lõi vật chất di truyền ADN hoặc ARN).',
    studyTip: 'Khẩu quyết: "Vi khuẩn = CÓ tế bào (nhân sơ) · Virus = CHƯA có tế bào (vỏ protein + lõi)".',
    remedial: [
      {
        id: 'sci-mcq-6-r1',
        prompt: 'Cấu tạo đơn giản của một virus gồm những phần nào?',
        options: [
          'Vỏ protein và phần lõi là vật chất di truyền (ADN hoặc ARN).',
          'Màng sinh chất, lục lạp và không bào lớn.',
          'Thành tế bào, nhân hoàn chỉnh và ti thể.',
          'Chỉ có một giọt nước muối.',
        ],
        correctIndex: 0,
        explanation: 'Virus chưa có cấu tạo tế bào, chỉ có vỏ protein và lõi vật chất di truyền (ADN/ARN).',
      },
      {
        id: 'sci-mcq-6-r2',
        prompt: 'Vi khuẩn có cấu tạo thuộc loại tế bào nào?',
        options: ['Tế bào nhân sơ, đơn bào.', 'Tế bào nhân thực, đa bào.', 'Chưa có cấu tạo tế bào.', 'Tế bào thực vật có lục lạp.'],
        correctIndex: 0,
        explanation: 'Vi khuẩn là sinh vật đơn bào, cấu tạo tế bào nhân sơ (chưa có màng nhân).',
      },
      {
        id: 'sci-mcq-6-r3',
        prompt: 'Khi ở bên ngoài tế bào vật chủ, virus tồn tại như thế nào?',
        options: [
          'Như một vật thể không sống.',
          'Tự phân chia nhân đôi rất nhanh.',
          'Tự quang hợp tạo thức ăn.',
          'Biến thành vi khuẩn lactic.',
        ],
        correctIndex: 0,
        explanation: 'Virus sống kí sinh nội bào bắt buộc; ngoài tế bào chủ chúng tồn tại như vật thể không sống.',
      },
    ],
  },
  {
    id: 'sci-mcq-7',
    type: 'mcq',
    partLabel: 'Phần II.I · Trắc nghiệm nhiều lựa chọn',
    outlineNumber: 'Câu 7',
    prompt: 'Một tế bào sau khi trải qua 4 lần phân chia liên tiếp sẽ tạo ra bao nhiêu tế bào con?',
    options: ['4 tế bào.', '8 tế bào.', '16 tế bào.', '32 tế bào.'],
    correctIndex: 2,
    explanation:
      'Áp dụng công thức số tế bào con tạo ra sau n lần phân chia liên tiếp từ 1 tế bào ban đầu: 2ⁿ. Với n = 4 ta có: 2⁴ = 2 × 2 × 2 × 2 = 16 tế bào con (1 → 2 → 4 → 8 → 16).',
    studyTip: 'Cẩn thận đừng lấy 4 × 2 = 8 nhé! Phải nhân đôi 4 lần: 1 → 2 → 4 → 8 → 16!',
    remedial: [
      {
        id: 'sci-mcq-7-r1',
        prompt: 'Một tế bào phân chia liên tiếp 3 lần tạo ra bao nhiêu tế bào con?',
        options: ['8 tế bào.', '6 tế bào.', '9 tế bào.', '16 tế bào.'],
        correctIndex: 0,
        explanation: '2³ = 2 × 2 × 2 = 8 tế bào con (1 → 2 → 4 → 8).',
      },
      {
        id: 'sci-mcq-7-r2',
        prompt: 'Một tế bào phân chia liên tiếp 5 lần tạo ra bao nhiêu tế bào con?',
        options: ['32 tế bào.', '10 tế bào.', '16 tế bào.', '25 tế bào.'],
        correctIndex: 0,
        explanation: '2⁵ = 16 × 2 = 32 tế bào con.',
      },
      {
        id: 'sci-mcq-7-r3',
        prompt: 'Nếu ban đầu có 2 tế bào, sau 3 lần phân chia liên tiếp tạo ra tổng cộng bao nhiêu tế bào con?',
        options: ['16 tế bào.', '8 tế bào.', '12 tế bào.', '6 tế bào.'],
        correctIndex: 0,
        explanation: 'Công thức tổng quát: a × 2ⁿ = 2 × 2³ = 2 × 8 = 16 tế bào con.',
      },
    ],
  },
  {
    id: 'sci-mcq-8',
    type: 'mcq',
    partLabel: 'Phần II.I · Trắc nghiệm nhiều lựa chọn',
    outlineNumber: 'Câu 8',
    prompt: 'Bệnh nào sau đây ở người không phải do virus gây ra?',
    options: [
      'Bệnh sốt xuất huyết.',
      'Bệnh tiêu chảy do nhiễm khuẩn.',
      'Bệnh cúm mùa.',
      'Bệnh viêm đường hô hấp cấp COVID-19.',
    ],
    correctIndex: 1,
    explanation:
      'Bệnh tiêu chảy do nhiễm khuẩn là do VI KHUẨN gây ra (ví dụ vi khuẩn E. coli, tả, thương hàn). Các bệnh sốt xuất huyết, cúm mùa và COVID-19 đều do VIRUS gây ra.',
    studyTip: 'Thuốc kháng sinh chỉ trị bệnh do VI KHUẨN, không diệt được VIRUS (phòng virus tốt nhất là tiêm vaccine)!',
    remedial: [
      {
        id: 'sci-mcq-8-r1',
        prompt: 'Biện pháp phòng tránh tối ưu nhất đối với nhiều bệnh do virus gây ra là:',
        options: [
          'Tiêm vaccine.',
          'Tự ý uống thật nhiều thuốc kháng sinh.',
          'Không uống nước lọc.',
          'Đóng kín cửa không bao giờ vệ sinh.',
        ],
        correctIndex: 0,
        explanation: 'Tiêm vaccine giúp cơ thể tạo kháng thể chủ động phòng bệnh virus hiệu quả nhất.',
      },
      {
        id: 'sci-mcq-8-r2',
        prompt: 'Bệnh nào sau đây do virus gây ra?',
        options: ['HIV/AIDS và đậu mùa.', 'Bệnh tả do vi khuẩn.', 'Sâu răng do vi khuẩn.', 'Viêm loét dạ dày do vi khuẩn HP.'],
        correctIndex: 0,
        explanation: 'Sốt xuất huyết, cúm, COVID-19, HIV/AIDS, đậu mùa đều do virus gây ra.',
      },
      {
        id: 'sci-mcq-8-r3',
        prompt: 'Cách phòng tránh bệnh do vi khuẩn đường tiêu hóa (như tiêu chảy) hiệu quả là:',
        options: [
          'Ăn chín, uống sôi, rửa tay sạch bằng xà phòng.',
          'Ăn thức ăn ôi thiu cho quen.',
          'Uống nước lã trực tiếp.',
          'Dùng kháng sinh thay nước uống.',
        ],
        correctIndex: 0,
        explanation: 'Ăn chín uống sôi, giữ vệ sinh cá nhân và chỉ dùng kháng sinh khi bác sĩ chỉ dẫn.',
      },
    ],
  },

  // II. Trắc nghiệm Đúng / Sai (2 câu)
  {
    id: 'sci-tf-1',
    type: 'true-false',
    partLabel: 'Phần II.II · Trắc nghiệm Đúng / Sai',
    outlineNumber: 'Câu 1',
    prompt: 'Đánh giá tính Đúng/Sai của các phát biểu về sự chuyển thể và chất:',
    statements: [
      {
        key: 'a',
        text: 'Sự bay hơi là quá trình chất chuyển từ thể lỏng sang thể hơi và chỉ xảy ra ở một nhiệt độ xác định.',
        isTrue: false,
        reason: 'Sai — Sự bay hơi xảy ra trên bề mặt chất lỏng ở MỌI nhiệt độ. Chỉ sự SÔI mới xảy ra ở một nhiệt độ xác định.',
      },
      {
        key: 'b',
        text: 'Khi một chất đang nóng chảy hoặc đang sôi, nhiệt độ của chất đó không thay đổi dù ta vẫn tiếp tục đun.',
        isTrue: true,
        reason: 'Đúng — Trong suốt thời gian nóng chảy hoặc sôi, nhiệt độ của chất tinh khiết giữ nguyên không đổi.',
      },
      {
        key: 'c',
        text: 'Không khí là một chất tinh khiết vì nó có ở khắp mọi nơi xung quanh chúng ta.',
        isTrue: false,
        reason: 'Sai — Không khí là HỖN HỢP của nhiều chất khí (78% nitrogen, 21% oxygen, 1% khí khác).',
      },
      {
        key: 'd',
        text: 'Giảm thiểu việc sử dụng phương tiện giao thông cá nhân giúp giảm ô nhiễm không khí.',
        isTrue: true,
        reason: 'Đúng — Giúp giảm lượng khói bụi và khí thải độc hại ra môi trường.',
      },
    ],
    explanation: 'Đáp án đúng lần lượt là: a) Sai · b) Đúng · c) Sai · d) Đúng.',
    studyTip: 'Bay hơi = bề mặt, MỌI nhiệt độ. Sôi = bề mặt + trong lòng, 1 nhiệt độ XÁC ĐỊNH (nước sôi ở 100°C).',
    remedial: [
      {
        id: 'sci-tf-1-r1',
        prompt: 'Thành phần không khí gồm:',
        options: [
          '78% nitrogen, 21% oxygen, 1% khí khác và hơi nước.',
          '78% oxygen, 21% nitrogen, 1% khí khác.',
          '100% khí oxygen tinh khiết.',
          '50% oxygen và 50% carbon dioxide.',
        ],
        correctIndex: 0,
        explanation: 'Nhớ tỉ lệ vàng: 78% N₂ – 21% O₂ – 1% khí khác.',
      },
      {
        id: 'sci-tf-1-r2',
        prompt: 'Trong suốt quá trình nước tinh khiết đang sôi ở 100°C, nếu tiếp tục đun thì nhiệt độ của nước:',
        options: ['Giữ nguyên ở 100°C.', 'Tăng lên 200°C.', 'Giảm xuống 50°C.', 'Tăng giảm thất thường.'],
        correctIndex: 0,
        explanation: 'Trong suốt thời gian sôi hoặc nóng chảy, nhiệt độ của chất không thay đổi.',
      },
      {
        id: 'sci-tf-1-r3',
        prompt: 'Nước cất (chỉ gồm 1 chất là nước) thuộc loại nào?',
        options: ['Chất tinh khiết.', 'Hỗn hợp đồng nhất.', 'Hỗn hợp không đồng nhất.', 'Nhiên liệu.'],
        correctIndex: 0,
        explanation: 'Chất tinh khiết chỉ gồm 1 chất duy nhất, có tính chất xác định.',
      },
    ],
  },
  {
    id: 'sci-tf-2',
    type: 'true-false',
    partLabel: 'Phần II.II · Trắc nghiệm Đúng / Sai',
    outlineNumber: 'Câu 2',
    prompt: 'Đánh giá tính Đúng/Sai về cấu tạo sinh học:',
    statements: [
      {
        key: 'a',
        text: 'Tế bào thực vật khác tế bào động vật ở chỗ có cấu trúc lục lạp giúp quang hợp.',
        isTrue: true,
        reason: 'Đúng — Ngoài lục lạp, tế bào thực vật còn có thành tế bào (xenlulozơ) và không bào lớn.',
      },
      {
        key: 'b',
        text: 'Sự lớn lên và phân chia của tế bào giúp cơ thể tăng trưởng và thay thế tế bào tổn thương.',
        isTrue: true,
        reason: 'Đúng — Đây chính là ý nghĩa quan trọng nhất của sự lớn lên và sinh sản (phân chia) tế bào.',
      },
      {
        key: 'c',
        text: 'Virus là một loại tế bào nhân sơ có kích thước siêu nhỏ.',
        isTrue: false,
        reason: 'Sai — Virus CHƯA có cấu tạo tế bào. Vi khuẩn mới là tế bào nhân sơ.',
      },
      {
        key: 'd',
        text: 'Vaccine được sản xuất từ chính các mầm bệnh đã chết hoặc bị làm suy yếu.',
        isTrue: true,
        reason: 'Đúng — Giúp hệ miễn dịch "tập dượt" tạo kháng thể chống lại mầm bệnh thật.',
      },
    ],
    explanation: 'Đáp án đúng lần lượt là: a) Đúng · b) Đúng · c) Sai · d) Đúng.',
    studyTip: 'Thấy câu nói "Virus là một loại tế bào..." → Đánh SAI ngay lập tức!',
    remedial: [
      {
        id: 'sci-tf-2-r1',
        prompt: 'Điểm nào có ở tế bào thực vật mà KHÔNG có ở tế bào động vật?',
        options: [
          'Thành tế bào và lục lạp.',
          'Màng sinh chất.',
          'Chất tế bào.',
          'Nhân tế bào.',
        ],
        correctIndex: 0,
        explanation: 'Tế bào thực vật có thêm thành tế bào (tạo hình ổn định), lục lạp (quang hợp) và không bào lớn.',
      },
      {
        id: 'sci-tf-2-r2',
        prompt: 'Khi con bị trầy xước da rồi vết thương tự lành lại là nhờ quá trình nào?',
        options: [
          'Sự lớn lên và phân chia của tế bào thay thế tế bào tổn thương.',
          'Sự bay hơi của nước.',
          'Sự xâm nhập của virus.',
          'Sự đông đặc của da.',
        ],
        correctIndex: 0,
        explanation: 'Tế bào mới được tạo ra qua phân chia giúp thay thế các tế bào già, chết hoặc bị tổn thương.',
      },
      {
        id: 'sci-tf-2-r3',
        prompt: 'Tiêm vaccine giúp cơ thể phòng bệnh bằng cách nào?',
        options: [
          'Kích thích cơ thể tạo ra kháng thể nhận diện và tiêu diệt mầm bệnh.',
          'Đóng băng toàn bộ tế bào.',
          'Cung cấp chất bột đường thay cơm.',
          'Biến virus thành không khí.',
        ],
        correctIndex: 0,
        explanation: 'Mầm bệnh đã chết/suy yếu (hoặc một phần của nó) trong vaccine kích thích hệ miễn dịch sinh kháng thể.',
      },
    ],
  },

  // III. Trắc nghiệm điền khuyết / trả lời ngắn (2 câu)
  {
    id: 'sci-fill-1',
    type: 'fill-blank',
    partLabel: 'Phần II.III · Trắc nghiệm điền khuyết / trả lời ngắn',
    outlineNumber: 'Câu 1',
    prompt: 'Cho các cụm từ sau: Dung môi, Chất tan, Dung dịch. Hãy điền từ phù hợp vào chỗ trống:',
    wordBank: ['Dung môi', 'Chất tan', 'Dung dịch'],
    segments: [
      '"Khi hòa tan hoàn toàn muối ăn vào nước, ta thu được nước muối. Nước muối được gọi là ',
      '. Trong đó, nước đóng vai trò là ',
      ', còn muối ăn đóng vai trò là ',
      '."',
    ],
    blanks: [
      { index: 1, accepted: ['dung dich'], displayAnswer: 'Dung dịch' },
      { index: 2, accepted: ['dung moi'], displayAnswer: 'Dung môi' },
      { index: 3, accepted: ['chat tan'], displayAnswer: 'Chất tan' },
    ],
    explanation:
      'Dung dịch là hỗn hợp đồng nhất giữa chất tan và dung môi. Trong nước muối: (1) Nước muối = Dung dịch · (2) Nước (chất có khả năng hòa tan chất khác) = Dung môi · (3) Muối ăn (chất bị hòa tan) = Chất tan.',
    studyTip: 'Công thức toán vui: Chất tan (muối) + Dung môi (nước) = Dung dịch (nước muối)!',
    remedial: [
      {
        id: 'sci-fill-1-r1',
        prompt: 'Trong cốc nước đường trong suốt, đường đóng vai trò là:',
        options: ['Chất tan.', 'Dung môi.', 'Chất không tan.', 'Hỗn hợp không đồng nhất.'],
        correctIndex: 0,
        explanation: 'Đường bị hòa tan trong nước nên đường là chất tan.',
      },
      {
        id: 'sci-fill-1-r2',
        prompt: 'Trong cốc nước đường trong suốt, nước đóng vai trò là:',
        options: ['Dung môi.', 'Chất tan.', 'Chất khí.', 'Vật liệu.'],
        correctIndex: 0,
        explanation: 'Nước là dung môi phổ biến giúp hòa tan đường.',
      },
      {
        id: 'sci-fill-1-r3',
        prompt: 'Dung dịch là:',
        options: [
          'Hỗn hợp đồng nhất của chất tan và dung môi.',
          'Hỗn hợp không đồng nhất của cát và nước.',
          'Một chất tinh khiết duy nhất.',
          'Hai chất lỏng tách lớp như dầu và nước.',
        ],
        correctIndex: 0,
        explanation: 'Dung dịch luôn là hỗn hợp đồng nhất (chất tan đã tan hoàn toàn trong dung môi).',
      },
    ],
  },
  {
    id: 'sci-fill-2',
    type: 'fill-blank',
    partLabel: 'Phần II.III · Trắc nghiệm điền khuyết / trả lời ngắn',
    outlineNumber: 'Câu 2',
    prompt: 'Điền cụm từ thích hợp vào chỗ trống để hoàn thiện đặc điểm của virus:',
    segments: [
      '"Virus chưa có cấu tạo ',
      ' điển hình. Chúng bắt buộc phải sống ',
      ' bên trong tế bào của sinh vật khác."',
    ],
    blanks: [
      { index: 1, accepted: ['te bao'], displayAnswer: 'tế bào' },
      { index: 2, accepted: ['ki sinh', 'ki sinh bat buoc', 'ki sinh noi bao'], displayAnswer: 'kí sinh' },
    ],
    explanation:
      'Đáp án đúng: (1) tế bào · (2) kí sinh (hoặc kí sinh bắt buộc). Virus vô cùng nhỏ bé, chưa có cấu tạo tế bào, chỉ nhân lên được khi kí sinh bên trong tế bào vật chủ.',
    studyTip: '2 từ khóa bắt buộc về Virus: "chưa có cấu tạo TẾ BÀO" và "sống KÍ SINH bắt buộc".',
    remedial: [
      {
        id: 'sci-fill-2-r1',
        prompt: 'Virus chỉ có thể nhân lên (tạo ra nhiều virus mới) ở đâu?',
        options: [
          'Bên trong tế bào sống của vật chủ.',
          'Trên mặt bàn gỗ khô.',
          'Trong cốc nước muối cất.',
          'Trong cục than đá.',
        ],
        correctIndex: 0,
        explanation: 'Do chưa có cấu tạo tế bào, virus phải mượn bộ máy của tế bào vật chủ để nhân lên.',
      },
      {
        id: 'sci-fill-2-r2',
        prompt: 'Cơ thể bị virus xâm nhập và lấy chất để nhân lên được gọi là:',
        options: ['Vật chủ (tế bào chủ).', 'Dung môi.', 'Chất đốt.', 'Nhiên liệu.'],
        correctIndex: 0,
        explanation: 'Virus kí sinh bên trong tế bào của vật chủ.',
      },
      {
        id: 'sci-fill-2-r3',
        prompt: 'Đặc điểm nào ĐÚNG với virus?',
        options: [
          'Chưa có cấu tạo tế bào, kích thước vô cùng nhỏ bé.',
          'Quan sát rõ bằng mắt thường.',
          'Cấu tạo gồm rễ, thân, lá.',
          'Sống độc lập hoàn toàn ngoài không khí.',
        ],
        correctIndex: 0,
        explanation: 'Virus siêu nhỏ (phải xem bằng kính hiển vi điện tử) và chưa có cấu tạo tế bào.',
      },
    ],
  },

  // IV. Tự luận phát triển năng lực (4 câu)
  {
    id: 'sci-essay-1',
    type: 'essay',
    partLabel: 'Phần II.IV · Tự luận phát triển năng lực',
    outlineNumber: 'Câu 1',
    prompt:
      'Trong một chuyến dã ngoại ngoại ô, một nhóm học sinh vô tình làm rơi một túi muối ăn xuống nền cát ẩm khiến muối bị lẫn rất nhiều cát và nước bẩn. Em hãy thiết kế một quy trình gồm các bước cụ thể sử dụng các dụng cụ đơn giản (phễu, giấy lọc hoặc vải sạch, cốc, bếp đun) để giúp nhóm bạn này tách và thu hồi lại hạt muối ăn sạch ban đầu.',
    explanation:
      'Đây là bài tách hỗn hợp kinh điển gồm đúng 3 bước nối tiếp nhau dựa vào tính tan của muối (tan trong nước, không bay hơi) và cát (không tan trong nước): Hòa tan → Lọc → Cô cạn!',
    studyTip: 'Nhớ 3 động từ vàng: 1. HÒA TAN · 2. LỌC (giữ cát) · 3. CÔ CẠN (bay hơi nước, thu muối)!',
    rubricPoints: [
      {
        label: 'Bước 1 — Hòa tan: Cho hỗn hợp muối lẫn cát vào cốc nước sạch, khuấy đều cho muối tan hết (cát không tan)',
        keywords: ['hoa tan', 'nuoc sach', 'khuay deu', 'muoi tan', 'cat khong tan'],
      },
      {
        label: 'Bước 2 — Lọc: Dùng phễu lót giấy lọc (hoặc vải sạch) đổ hỗn hợp qua để giữ lại cát, chất bẩn trên phễu; thu nước muối trong ở dưới cốc',
        keywords: ['loc', 'pheu', 'giay loc', 'vai sach', 'giu lai cat', 'nuoc muoi'],
      },
      {
        label: 'Bước 3 — Cô cạn: Đun sôi nước muối trên bếp đun cho đến khi nước bay hơi hết, thu lại hạt muối ăn sạch kết tinh',
        keywords: ['co can', 'dun', 'bep', 'bay hoi', 'thu hoi', 'hat muoi'],
      },
    ],
    modelAnswer: [
      'Cơ sở khoa học: Muối ăn tan được trong nước và không bị bay hơi khi đun nóng; cát và rác bẩn không tan trong nước.',
      'Bước 1 (Hòa tan): Cho toàn bộ hỗn hợp muối lẫn cát vào cốc, đổ thêm nước sạch vào và khuấy đều cho đến khi muối ăn tan hoàn toàn tạo thành nước muối, còn cát và chất bẩn rắn không tan lắng xuống.',
      'Bước 2 (Lọc): Gấp giấy lọc (hoặc vải sạch nhiều lớp) đặt vào phễu, đặt phễu lên một chiếc cốc sạch khác. Rót từ từ hỗn hợp qua phễu lọc. Phần cát và chất bẩn không tan bị giữ lại trên giấy lọc; phần chảy xuống cốc là dung dịch nước muối trong sạch.',
      'Bước 3 (Cô cạn): Đổ dung dịch nước muối vừa lọc vào nồi/cốc chịu nhiệt rồi đun trên bếp đun cho đến khi nước bay hơi hết. Dưới đáy dụng cụ sẽ thu hồi lại được các hạt muối ăn trắng sạch (nên đun nhỏ lửa khi gần cạn để muối không bị bắn và đảm bảo an toàn).',
    ],
    remedial: [
      {
        id: 'sci-essay-1-r1',
        prompt: 'Thứ tự 3 bước đúng để tách muối ăn bị lẫn cát là:',
        options: [
          'Hòa tan → Lọc → Cô cạn.',
          'Cô cạn → Lọc → Hòa tan.',
          'Lọc → Cô cạn → Hòa tan.',
          'Chiết → Đông đặc → Lọc.',
        ],
        correctIndex: 0,
        explanation: 'Phải hòa tan muối trước, sau đó lọc bỏ cát, cuối cùng cô cạn cho nước bay hơi thu muối.',
      },
      {
        id: 'sci-essay-1-r2',
        prompt: 'Ở bước lọc hỗn hợp nước muối lẫn cát, phần bị giữ lại trên giấy lọc là gì?',
        options: ['Cát và chất bẩn không tan.', 'Hạt muối ăn sạch.', 'Nước tinh khiết.', 'Khí oxygen.'],
        correctIndex: 0,
        explanation: 'Muối đã tan chui qua lỗ giấy lọc cùng nước; chỉ cát và rác không tan bị giữ lại.',
      },
      {
        id: 'sci-essay-1-r3',
        prompt: 'Ở bước cô cạn nước muối, hiện tượng chuyển thể nào giúp tách nước khỏi muối?',
        options: [
          'Nước sôi và bay hơi thành khí, để lại muối rắn.',
          'Muối bay hơi, để lại nước.',
          'Nước đông đặc thành đá.',
          'Hơi nước ngưng tụ thành cát.',
        ],
        correctIndex: 0,
        explanation: 'Nước bay hơi khi đun nóng, còn muối ăn khó bay hơi nên kết tinh lại ở đáy cốc.',
      },
    ],
  },
  {
    id: 'sci-essay-2',
    type: 'essay',
    partLabel: 'Phần II.IV · Tự luận phát triển năng lực',
    outlineNumber: 'Câu 2',
    prompt:
      'Một cây ngô non ban đầu chỉ cao 15 cm, sau hai tháng chăm sóc đã phát triển thành một cây ngô trưởng thành cao 1,8 m và ra bắp. Dựa vào kiến thức về tế bào, em hãy giải thích cơ chế nào đã giúp cây ngô có thể tăng trưởng vượt bậc về kích thước và khối lượng như vậy. Nếu quá trình đó bị ngừng trệ thì điều gì sẽ xảy ra với cây ngô?',
    explanation:
      'Câu hỏi có 2 vế rõ ràng: (1) Giải thích 2 cơ chế: sự LỚN LÊN và sự PHÂN CHIA của tế bào; (2) Hậu quả nếu quá trình ngừng trệ.',
    studyTip: 'Đừng quên trả lời cả vế 2: "Nếu ngừng trệ thì sao?" (kẻo mất nửa số điểm nhé!).',
    rubricPoints: [
      {
        label: 'Nêu cơ chế 1: Sự lớn lên của tế bào (hấp thụ chất dinh dưỡng tăng kích thước)',
        keywords: ['lon len', 'tang kich thuoc', 'dinh duong', 'trao doi chat'],
      },
      {
        label: 'Nêu cơ chế 2: Sự phân chia (sinh sản) của tế bào (tăng nhanh số lượng theo 1→2→4→...→2ⁿ)',
        keywords: ['phan chia', 'sinh san', 'so luong'],
      },
      {
        label: 'Kết luận: Cả hai quá trình giúp cây ngô cao lớn (15 cm → 1,8 m), tăng khối lượng và ra bắp',
        keywords: ['tang truong', 'khoi luong', 'kich thuoc'],
      },
      {
        label: 'Nếu ngừng trệ: Cây ngừng lớn/còi cọc, không thay thế được tế bào già hỏng, dễ héo úa, không ra bắp và chết',
        keywords: ['ngung lon', 'coi coc', 'khong thay the', 'gia', 'hong', 'chet', 'heo'],
      },
    ],
    modelAnswer: [
      'Cơ chế giúp cây ngô tăng trưởng: Nhờ hai quá trình liên tiếp và gắn bó chặt chẽ là sự lớn lên và sự phân chia (sinh sản) của tế bào.',
      '– Sự lớn lên của tế bào: Các tế bào non thực hiện trao đổi chất, hấp thụ nước và chất dinh dưỡng nên tăng dần về kích thước và khối lượng trở thành tế bào trưởng thành.',
      '– Sự phân chia của tế bào: Khi lớn lên đến kích thước nhất định, tế bào tiến hành phân chia (1 → 2 → 4 → ... → 2ⁿ tế bào con), làm tăng nhanh số lượng tế bào của cây. Nhờ tăng cả kích thước lẫn số lượng tế bào, cây ngô lớn vượt bậc từ 15 cm lên 1,8 m, ra lá và kết bắp.',
      'Nếu quá trình đó bị ngừng trệ: Cây ngô sẽ còi cọc, ngừng sinh trưởng và phát triển (không cao thêm, không thể ra hoa kết bắp); đồng thời không tạo ra tế bào mới để thay thế các tế bào già, chết hoặc bị tổn thương, khiến cây yếu dần, héo úa và có thể bị chết.',
    ],
    remedial: [
      {
        id: 'sci-essay-2-r1',
        prompt: 'Cây xanh cao lớn lên và tăng khối lượng là nhờ hai quá trình nào của tế bào?',
        options: [
          'Sự lớn lên và sự phân chia của tế bào.',
          'Sự nóng chảy và đông đặc của tế bào.',
          'Sự bay hơi và ngưng tụ của lá.',
          'Chỉ nhờ tế bào phình to mãi mà không chia.',
        ],
        correctIndex: 0,
        explanation: 'Tế bào vừa lớn lên (tăng kích thước) vừa phân chia (tăng số lượng) giúp cơ thể tăng trưởng.',
      },
      {
        id: 'sci-essay-2-r2',
        prompt: 'Khi nào một tế bào sẽ tiến hành phân chia?',
        options: [
          'Khi lớn lên đến một kích thước nhất định.',
          'Khi tế bào đã chết khô.',
          'Ngay cả khi không có trao đổi chất.',
          'Chỉ khi trời đổ mưa.',
        ],
        correctIndex: 0,
        explanation: 'Tế bào lớn lên đến kích thước nhất định rồi mới phân chia thành 2 tế bào con.',
      },
      {
        id: 'sci-essay-2-r3',
        prompt: 'Ngoài giúp cơ thể lớn lên, sự phân chia tế bào còn có vai trò gì?',
        options: [
          'Thay thế các tế bào già, chết hoặc bị tổn thương.',
          'Làm giảm số lượng tế bào xuống còn 1.',
          'Ngăn cây hấp thụ nước.',
          'Tạo ra virus gây bệnh.',
        ],
        correctIndex: 0,
        explanation: 'Phân chia tế bào giúp cơ thể vừa tăng trưởng, vừa thay thế tế bào già/hỏng.',
      },
    ],
  },
  {
    id: 'sci-essay-3',
    type: 'essay',
    partLabel: 'Phần II.IV · Tự luận phát triển năng lực',
    outlineNumber: 'Câu 3',
    prompt:
      'Để làm sữa chua tại nhà, mẹ của Nam đã pha sữa đặc với nước ấm, sau đó đổ thêm một hộp sữa chua sẵn có vào, khuấy đều rồi ủ ấm trong khoảng 6 - 8 tiếng.',
    subPrompts: [
      'a) Việc mẹ Nam cho thêm hộp "sữa chua cái" vào hỗn hợp nhằm mục đích chính là gì? Sinh vật nào chịu trách nhiệm lên men trong quá trình này?',
      'b) Tại sao khi pha sữa chua, mẹ Nam lại dùng nước ấm chứ không dùng nước sôi ?',
    ],
    explanation:
      'Liên hệ vai trò CÓ ÍCH của vi khuẩn trong đời sống: vi khuẩn lactic lên men đường trong sữa thành acid lactic làm sữa đông tụ, sánh mịn và có vị chua thơm ngon!',
    studyTip: 'Từ khóa ăn điểm tuyệt đối: "Cung cấp giống vi khuẩn" · "Vi khuẩn lactic" · "Nước sôi sẽ làm CHẾT vi khuẩn"!',
    rubricPoints: [
      {
        label: 'Ý a1: Mục đích cho "sữa chua cái" là để cung cấp giống (nguồn) vi khuẩn có ích cho quá trình lên men',
        keywords: ['giong', 'nguon', 'cung cap', 'len men', 'vi khuan'],
      },
      {
        label: 'Ý a2: Sinh vật chịu trách nhiệm lên men là vi khuẩn lactic',
        keywords: ['lactic', 'vi khuan lactic'],
      },
      {
        label: 'Ý b1: Dùng nước ấm (khoảng 40–45°C) tạo nhiệt độ thích hợp để vi khuẩn sinh trưởng, lên men tốt',
        keywords: ['nuoc am', 'nhiet do thich hop', '40', '45', 'phat trien', 'sinh truong', 'thuan loi'],
      },
      {
        label: 'Ý b2: Không dùng nước sôi vì nhiệt độ quá cao (100°C) sẽ tiêu diệt/làm chết vi khuẩn lactic, sữa không lên men được',
        keywords: ['nuoc soi', 'chet', 'tieu diet', 'nhiet do cao', 'khong len men', 'hong'],
      },
    ],
    modelAnswer: [
      'a) Mục đích cho thêm hộp "sữa chua cái" là để cung cấp nguồn giống vi khuẩn có ích (cấy giống) giúp khởi động quá trình lên men biến sữa ngọt thành sữa chua. Sinh vật chịu trách nhiệm lên men là vi khuẩn lactic.',
      'b) Mẹ Nam dùng nước ấm (khoảng 40°C – 45°C) vì đây là nhiệt độ thích hợp giúp vi khuẩn lactic sinh trưởng, phân chia nhanh và lên men tốt nhất.',
      'Không dùng nước sôi (100°C) vì nhiệt độ quá cao sẽ tiêu diệt (làm chết) các vi khuẩn lactic có trong sữa chua cái, khiến hỗn hợp không thể lên men, không đông đặc và không có vị chua (làm sữa chua bị hỏng).',
    ],
    remedial: [
      {
        id: 'sci-essay-3-r1',
        prompt: 'Loại vi khuẩn có ích nào chịu trách nhiệm lên men sữa chua và muối dưa cà?',
        options: ['Vi khuẩn lactic.', 'Virus cúm.', 'Vi khuẩn tả.', 'Virus sốt xuất huyết.'],
        correctIndex: 0,
        explanation: 'Vi khuẩn lactic biến đường thành acid lactic tạo vị chua ngon và bảo quản thực phẩm.',
      },
      {
        id: 'sci-essay-3-r2',
        prompt: 'Điều gì xảy ra nếu đổ thẳng nước sôi 100°C vào hộp sữa chua cái?',
        options: [
          'Vi khuẩn lactic bị chết, sữa không lên men được.',
          'Sữa chua đông ngay sau 1 giây.',
          'Vi khuẩn lactic phát triển mạnh gấp 10 lần.',
          'Sữa biến thành dầu ăn.',
        ],
        correctIndex: 0,
        explanation: 'Nhiệt độ sôi quá cao tiêu diệt vi khuẩn lactic.',
      },
      {
        id: 'sci-essay-3-r3',
        prompt: 'Ngoài làm sữa chua, muối dưa, vi khuẩn có ích còn có vai trò nào trong tự nhiên?',
        options: [
          'Phân giải xác động thực vật thành chất mùn, cố định đạm cho đất.',
          'Gây bệnh cúm mùa.',
          'Tạo ra động đất và sóng thần.',
          'Phá hủy toàn bộ cây xanh.',
        ],
        correctIndex: 0,
        explanation: 'Vi khuẩn phân giải xác sinh vật, cải tạo đất, tổng hợp vitamin và hỗ trợ tiêu hóa.',
      },
    ],
  },
  {
    id: 'sci-essay-4',
    type: 'essay',
    partLabel: 'Phần II.IV · Tự luận phát triển năng lực',
    outlineNumber: 'Câu 4',
    prompt:
      'Vào mùa đông xuân, thời tiết chuyển mùa ẩm ướt, học sinh rất dễ mắc bệnh cúm do virus cúm gây ra.',
    subPrompts: [
      'a) Tại sao bác sĩ khuyên chúng ta nên đi tiêm nhắc lại vaccine cúm đều đặn mỗi năm một lần thay vì chỉ tiêm một lần duy nhất trong đời?',
      'b) Hãy nêu ít nhất 3 biện pháp cá nhân hiệu quả giúp em phòng tránh việc lây nhiễm virus cúm khi học tập tại trường học.',
    ],
    explanation:
      'Vận dụng kiến thức về virus và vaccine vào thực tế bảo vệ sức khỏe: virus cúm biến đổi chủng liên tục mỗi năm và kháng thể giảm dần theo thời gian!',
    studyTip: 'Ý a nhớ 2 lý do: "Virus cúm hay BIẾN ĐỔI + Kháng thể GIẢM DẦN". Ý b chọn các việc làm thực tế ngay tại lớp (khẩu trang, rửa tay, giữ ấm, ăn đủ chất...).',
    rubricPoints: [
      {
        label: 'Ý a1: Virus cúm thường xuyên biến đổi tạo ra các chủng/biến thể mới mỗi năm',
        keywords: ['bien doi', 'dot bien', 'chung moi', 'bien the'],
      },
      {
        label: 'Ý a2: Lượng kháng thể trong cơ thể giảm dần theo thời gian (sau khoảng 6–12 tháng)',
        keywords: ['khang the', 'giam dan', 'suy giam', 'thoi gian'],
      },
      {
        label: 'Ý b: Nêu ít nhất 3 biện pháp phòng tránh cúm cá nhân hiệu quả tại trường',
        keywords: ['khau trang', 'rua tay', 'xa phong', 'che mieng', 'giu am', 'khoang cach', 'dinh duong', 'the duc', 'nuoc muoi', 'thong thoang'],
      },
    ],
    modelAnswer: [
      'a) Cần tiêm nhắc lại vaccine cúm mỗi năm một lần vì hai lý do chính:',
      '– Virus cúm thường xuyên biến đổi (đột biến), liên tục xuất hiện các chủng mới nên vaccine cúm được cập nhật hằng năm để bảo vệ đúng chủng virus đang lưu hành.',
      '– Lượng kháng thể bảo vệ do vaccine tạo ra trong cơ thể sẽ giảm dần theo thời gian (thường giảm mạnh sau 6 – 12 tháng), nên cần tiêm nhắc lại để duy trì miễn dịch vững chắc.',
      'b) Các biện pháp cá nhân hiệu quả phòng tránh lây nhiễm cúm tại trường học (nêu ít nhất 3 ý):',
      '1. Đeo khẩu trang đúng cách khi ở nơi đông người hoặc khi có dấu hiệu ho, hắt hơi.',
      '2. Thường xuyên rửa tay sạch bằng xà phòng hoặc dung dịch sát khuẩn (trước khi ăn, sau khi đi vệ sinh, sau khi ho/hắt hơi).',
      '3. Che miệng và mũi bằng khăn giấy hoặc khuỷu tay khi ho, hắt hơi; tránh đưa tay bẩn lên mắt, mũi, miệng.',
      '4. Không dùng chung bình nước, cốc uống nước, khăn mặt hay thìa đũa với bạn.',
      '5. Giữ ấm cơ thể, uống nước ấm, súc miệng nước muối, ăn uống đủ chất và tập thể dục tăng sức đề kháng; mở cửa lớp học thông thoáng.',
    ],
    remedial: [
      {
        id: 'sci-essay-4-r1',
        prompt: 'Virus cúm lây truyền chủ yếu qua con đường nào?',
        options: [
          'Đường hô hấp (giọt bắn khi ho, hắt hơi, nói chuyện gần).',
          'Qua sóng điện thoại.',
          'Do viết chung một bài tập.',
          'Qua ánh nắng Mặt Trời.',
        ],
        correctIndex: 0,
        explanation: 'Virus cúm lây nhanh qua giọt bắn hô hấp và tiếp xúc bề mặt nhiễm dịch tiết rồi chạm mắt/mũi/miệng.',
      },
      {
        id: 'sci-essay-4-r2',
        prompt: 'Lý do quan trọng khiến vaccine cúm cần cập nhật và tiêm hằng năm là:',
        options: [
          'Virus cúm dễ biến đổi chủng mới và kháng thể giảm dần theo thời gian.',
          'Vaccine chỉ có tác dụng trong 1 ngày.',
          'Cúm do vi khuẩn lactic gây ra.',
          'Bác sĩ muốn thay màu ống tiêm.',
        ],
        correctIndex: 0,
        explanation: 'Virus cúm đột biến nhanh mỗi năm và kháng thể giảm dần sau 6–12 tháng.',
      },
      {
        id: 'sci-essay-4-r3',
        prompt: 'Khi bị ho hoặc hắt hơi trong lớp mà không có khăn giấy, em nên làm gì?',
        options: [
          'Che miệng và mũi bằng mặt trong khuỷu tay áo.',
          'Ho thẳng vào mặt bạn ngồi cạnh.',
          'Ho vào lòng bàn tay rồi cầm ngay vở của bạn.',
          'Không cần che.',
        ],
        correctIndex: 0,
        explanation: 'Dùng khuỷu tay che giúp ngăn giọt bắn phát tán mà không làm bẩn bàn tay.',
      },
    ],
  },
];
