import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Home, Lightbulb } from 'lucide-react';
import { SubjectId } from '../types';
import { sound } from '../utils/sound';
import { BomMascot } from './BomMascot';
import {
  EnglishNotebookSection,
  HistoryNotebookSection,
  InformaticsNotebookSection,
  LiteratureNotebookSection,
  MathNotebookSection,
  TechNotebookSection,
} from './StudyNotebookExtra';

interface StudyNotebookProps {
  initialSubject?: SubjectId;
  compact?: boolean;
  onGoHome?: () => void;
  onStartSubject?: (subjectId: SubjectId) => void;
}

const NOTEBOOK_TABS: Array<{ id: SubjectId; label: string }> = [
  { id: 'math', label: 'Toán 6' },
  { id: 'literature', label: 'Ngữ văn 6' },
  { id: 'english', label: 'Tiếng Anh 6' },
  { id: 'science', label: 'KHTN 6' },
  { id: 'history', label: 'Lịch sử 6' },
  { id: 'geography', label: 'Địa lí 6' },
  { id: 'tech', label: 'Công nghệ 6' },
  { id: 'informatics', label: 'Tin học 6' },
  { id: 'civics', label: 'GDCD 6' },
];

const PLANETS = [
  { order: 1, name: 'Thủy tinh', color: '#94a3b8', size: 22, note: 'Gần Mặt Trời nhất, rất nóng ban ngày.' },
  { order: 2, name: 'Kim tinh', color: '#f59e0b', size: 28, note: 'Nằm ngay trước Trái Đất, sáng nhất bầu trời đêm.' },
  { order: 3, name: 'Trái Đất', color: '#0ea5e9', size: 32, note: 'Vị trí thứ 3! Có nước lỏng và sự sống phát triển.' },
  { order: 4, name: 'Hỏa tinh', color: '#ef4444', size: 25, note: 'Hành tinh Đỏ, nằm ngay sau Trái Đất.' },
  { order: 5, name: 'Mộc tinh', color: '#fb923c', size: 42, note: 'Hành tinh lớn nhất hệ Mặt Trời.' },
  { order: 6, name: 'Thổ tinh', color: '#eab308', size: 36, note: 'Nổi tiếng với vành đai băng đá rực rỡ.' },
  { order: 7, name: 'Thiên Vương', color: '#22d3ee', size: 30, note: 'Vị trí thứ 7, hành tinh băng khổng lồ.' },
  { order: 8, name: 'Hải Vương', color: '#6366f1', size: 30, note: 'Vị trí thứ 8, xa Mặt Trời nhất.' },
];

const KEY_DATES = [
  {
    date: '21/3',
    name: 'Xuân phân',
    tilt: 'Hai bán cầu không ngả về Mặt Trời',
    sunZenith: 'Xích đạo (0°)',
    north: '12 giờ ngày = 12 giờ đêm',
    south: '12 giờ ngày = 12 giờ đêm',
  },
  {
    date: '22/6',
    name: 'Hạ chí',
    tilt: 'Nửa cầu Bắc chúc về Mặt Trời nhiều nhất',
    sunZenith: 'Chí tuyến Bắc (23°27’B)',
    north: 'Mùa nóng · Ngày DÀI nhất, đêm ngắn nhất',
    south: 'Mùa lạnh · Ngày ngắn nhất, đêm dài nhất',
  },
  {
    date: '23/9',
    name: 'Thu phân',
    tilt: 'Hai bán cầu không ngả về Mặt Trời',
    sunZenith: 'Xích đạo (0°)',
    north: '12 giờ ngày = 12 giờ đêm',
    south: '12 giờ ngày = 12 giờ đêm',
  },
  {
    date: '22/12',
    name: 'Đông chí',
    tilt: 'Nửa cầu Nam chúc về Mặt Trời nhiều nhất',
    sunZenith: 'Chí tuyến Nam (23°27’N)',
    north: 'Mùa lạnh · Ngày ngắn nhất, đêm dài nhất',
    south: 'Mùa nóng · Ngày DÀI nhất, đêm ngắn nhất',
  },
];

const EARTH_LAYERS = [
  {
    id: 'crust',
    name: 'Vỏ Trái Đất',
    thickness: '5 – 70 km (mỏng nhất)',
    state: 'Rắn chắc',
    temp: 'Tối đa ~1000°C',
    note: 'Nơi con người, cây cối và đại dương tồn tại; gồm các địa mảng dịch chuyển chậm.',
  },
  {
    id: 'mantle',
    name: 'Lớp Man-ti',
    thickness: 'Khoảng 2900 km',
    state: 'Quánh dẻo đến lỏng',
    temp: '1500°C – 3700°C',
    note: 'Chiếm thể tích lớn nhất; nơi phát sinh dòng vật chất làm di chuyển các mảng kiến tạo.',
  },
  {
    id: 'outer-core',
    name: 'Nhân ngoài',
    thickness: 'Chung nhân ~3400 km',
    state: 'Trạng thái LỎNG',
    temp: 'Trên 4000°C',
    note: 'Nhớ kĩ cho câu Đúng/Sai: Nhân NGOÀI ở trạng thái LỎNG!',
  },
  {
    id: 'inner-core',
    name: 'Nhân trong',
    thickness: 'Chung nhân ~3400 km',
    state: 'Trạng thái RẮN',
    temp: 'Khoảng 5000°C (nóng nhất)',
    note: 'Chịu áp suất cực kì lớn nên nhân TRONG ở trạng thái RẮN.',
  },
] as const;

const PHASE_CHANGES = [
  {
    id: 'melt',
    label: 'Nóng chảy',
    arrow: 'Rắn → Lỏng',
    detail: 'Xảy ra ở nhiệt độ nóng chảy xác định (nước đá tan ở 0°C). Suốt lúc nóng chảy, nhiệt độ KHÔNG ĐỔI.',
    example: 'Cục nước đá tan ra ngoài trời.',
  },
  {
    id: 'freeze',
    label: 'Đông đặc',
    arrow: 'Lỏng → Rắn',
    detail: 'Quá trình ngược với nóng chảy khi làm lạnh chất lỏng.',
    example: 'Nước lỏng cho vào ngăn đá tạo thành viên đá.',
  },
  {
    id: 'evap',
    label: 'Bay hơi',
    arrow: 'Lỏng → Khí',
    detail: 'Chỉ xảy ra trên BỀ MẶT chất lỏng và xảy ra ở MỌI nhiệt độ.',
    example: 'Hồ nước bốc hơi khi trời nắng, cơm nguội để tủ lạnh bị khô mặt.',
  },
  {
    id: 'boil',
    label: 'Sôi',
    arrow: 'Lỏng → Khí',
    detail: 'Xảy ra cả trên BỀ MẶT và TRONG LÒNG chất lỏng ở một nhiệt độ XÁC ĐỊNH (nước sôi ở 100°C). Nhiệt độ KHÔNG ĐỔI khi đang sôi.',
    example: 'Đun sôi ấm nước trên bếp có bọt khí nổi từ đáy.',
  },
  {
    id: 'condense',
    label: 'Ngưng tụ',
    arrow: 'Khí → Lỏng',
    detail: 'Hơi/khí gặp bề mặt lạnh sẽ chuyển lại thành các giọt chất lỏng.',
    example: 'Các giọt nước đọng bên ngoài thành ly nước đá, sương sớm trên lá.',
  },
];

const GDCD_LESSONS = [
  {
    id: 'b1',
    title: 'Bài 1. Tự hào về truyền thống gia đình, dòng họ',
    keyword: 'Hiếu học · Yêu nước · Cần cù · Nghề gia truyền',
    definition:
      'Truyền thống gia đình, dòng họ là những giá trị tốt đẹp được hình thành, lưu truyền từ thế hệ này sang thế hệ khác.',
    good: [
      'Tìm hiểu lịch sử, nghe ông bà kể chuyện dòng họ',
      'Tự hào, tham dự giỗ tổ, giữ gìn kỉ vật',
      'Chăm học, lễ phép, phụ giúp nghề truyền thống',
    ],
    bad: [
      'Tự kiêu, khoe khoang, coi thường dòng họ khác',
      'Xấu hổ về nghề lao động chân chính của bố mẹ',
      'Duy trì hủ tục lạc hậu, làm xấu thanh danh gia đình',
    ],
    meaning:
      'Thêm kinh nghiệm, động lực vượt khó vươn lên; gắn kết thế hệ; làm phong phú bản sắc văn hóa dân tộc.',
    proverb: '“Uống nước nhớ nguồn” · “Con người có tổ, có tông”',
  },
  {
    id: 'b2',
    title: 'Bài 2. Yêu thương con người',
    keyword: 'Quan tâm · Giúp đỡ · Sẻ chia · Tha thứ',
    definition:
      'Là sự quan tâm, giúp đỡ, làm những điều tốt đẹp cho người khác, nhất là những người gặp khó khăn, hoạn nạn.',
    good: [
      'Lắng nghe, cảm thông, nhường ghế cho người già/em nhỏ',
      'Ủng hộ vùng lũ, giúp bạn nghèo hoặc bạn bị ốm',
      'Biết vị tha, tha thứ khi người khác nhận lỗi',
    ],
    bad: [
      'Thờ ơ, lạnh lùng, vô cảm trước nỗi đau người khác',
      'Nhỏ nhen, ích kỉ, ghen ghét, đố kị',
      'Chế giễu, bắt nạt, bạo lực học đường, bao che cái sai',
    ],
    meaning:
      'Người nhận có niềm tin, sức mạnh vượt khó; người trao hạnh phúc, được quý mến; xã hội đoàn kết, nhân ái, văn minh.',
    proverb: '“Lá lành đùm lá rách” · “Thương người như thể thương thân”',
  },
  {
    id: 'b3',
    title: 'Bài 3. Siêng năng, kiên trì',
    keyword: 'Siêng = đều mỗi ngày · Kiên trì = không bỏ cuộc',
    definition:
      'Siêng năng là cần cù, tự giác, miệt mài, làm việc thường xuyên, đều đặn. Kiên trì là quyết tâm làm đến cùng dù gặp khó khăn, gian khổ.',
    good: [
      'Học tập: đi học đúng giờ, làm đủ bài, gặp bài khó vẫn suy nghĩ',
      'Lao động: chăm việc nhà, trực nhật sạch sẽ đến nơi đến chốn',
      'Cuộc sống: tập thể dục đều đặn, kiên quyết sửa tật xấu',
    ],
    bad: [
      'Lười biếng, trì hoãn “để mai tính”',
      'Làm việc qua loa, đối phó, đùn đẩy cho người khác',
      'Cả thèm chóng chán, gặp khó liền bỏ cuộc',
    ],
    meaning:
      'Rèn ý chí nghị lực vượt thử thách; đạt kết quả cao, thành công trong cuộc sống; được tin tưởng, yêu quý.',
    proverb: '“Có công mài sắt, có ngày nên kim” · “Kiến tha lâu cũng đầy tổ”',
  },
  {
    id: 'b4',
    title: 'Bài 4. Tôn trọng sự thật',
    keyword: 'Nghĩ đúng · Nói đúng · Làm đúng · Bảo vệ điều đúng',
    definition:
      'Sự thật là những gì có thật trong cuộc sống, phản ánh đúng hiện thực khách quan. Tôn trọng sự thật là suy nghĩ, nói và làm theo đúng sự thật, bảo vệ sự thật.',
    good: [
      'Thẳng thắn, khách quan, trung thực trong thi cử',
      'Dũng cảm nhận lỗi và sửa lỗi khi làm sai',
      'Nói thật một cách chân thành, khéo léo, tế nhị',
    ],
    bad: [
      'Nói dối, thêm bớt, bịa đặt, chia sẻ tin giả',
      'Quay cóp, sửa điểm, giấu điểm kém',
      'Bao che cái sai, đổ lỗi cho người khác',
    ],
    meaning:
      'Nâng cao phẩm giá, sống thanh thản, bình an; được mọi người tin cậy; xây dựng xã hội công bằng, minh bạch.',
    proverb: '“Cây ngay không sợ chết đứng” · “Thuốc đắng dã tật, sự thật mất lòng”',
  },
  {
    id: 'b5',
    title: 'Bài 5. Tự lập',
    keyword: 'Tự làm bằng sức mình · Không dựa dẫm, ỷ lại',
    definition:
      'Tự lập là chủ động, tự giác làm các công việc bằng khả năng, sức lực của mình; không trông chờ, dựa dẫm, ỷ lại, phụ thuộc vào người khác.',
    good: [
      'Học tập: tự soạn sách, tự giác làm bài không cần giục',
      'Sinh hoạt: tự dậy đúng giờ, gấp chăn, dọn phòng, nấu món đơn giản',
      'Suy nghĩ giải quyết việc khó trước khi nhờ hướng dẫn',
    ],
    bad: [
      'Đợi bố mẹ nhắc nhiều lần mới học, nhờ làm hộ bài',
      'Để bố mẹ dọn phòng, giặt tất giày hộ',
      'Trông chờ, than vãn, phụ thuộc khi gặp việc nhỏ',
    ],
    meaning:
      'Tự tin, có bản lĩnh, trưởng thành và dễ thành công; đỡ đần cho bố mẹ; được mọi người kính trọng.',
    proverb: '“Tự lực cánh sinh” (trái với “Há miệng chờ sung”)',
  },
];

export const StudyNotebook: React.FC<StudyNotebookProps> = ({
  initialSubject,
  compact = false,
  onGoHome,
  onStartSubject,
}) => {
  const [tab, setTab] = useState<SubjectId>(initialSubject ?? 'math');
  const [selectedPlanet, setSelectedPlanet] = useState(2);
  const [londonHour, setLondonHour] = useState(10);
  const [selectedDateIdx, setSelectedDateIdx] = useState(1);
  const [selectedLayerId, setSelectedLayerId] = useState<(typeof EARTH_LAYERS)[number]['id']>('inner-core');
  const [selectedPhaseId, setSelectedPhaseId] = useState('condense');
  const [divisions, setDivisions] = useState(4);
  const [openLessonId, setOpenLessonId] = useState('b1');

  useEffect(() => {
    if (initialSubject) {
      setTab(initialSubject);
    }
  }, [initialSubject]);

  const hanoiHour = (londonHour + 7) % 24;
  const nextDayNote = londonHour + 7 >= 24 ? ' (ngày hôm sau)' : '';
  const activePlanet = PLANETS[selectedPlanet];
  const activeDate = KEY_DATES[selectedDateIdx];
  const activeLayer = EARTH_LAYERS.find((l) => l.id === selectedLayerId) ?? EARTH_LAYERS[0];
  const activePhase = PHASE_CHANGES.find((p) => p.id === selectedPhaseId) ?? PHASE_CHANGES[0];
  const cellCount = Math.pow(2, divisions);

  return (
    <div className={compact ? 'space-y-5' : 'max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-10 space-y-7'}>
      {!compact && (
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BomMascot pose="study" className="w-20 h-20 hidden sm:block" />
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-bold text-[#1d4ed8]">
                Infographic tương tác &amp; mẹo nhớ nhanh đủ 9 môn SGK KNTT
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2e7a] tracking-tight">
                Sổ tay bí kíp của Học trò chăm học
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onStartSubject && (
              <button
                type="button"
                onClick={() => {
                  sound.playSoftPop();
                  onStartSubject(tab);
                }}
                className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-1.5 h-10 px-4 rounded-xl text-sm font-bold whitespace-nowrap"
              >
                <span>Luyện đề môn này</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {onGoHome && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onGoHome();
                }}
                className="btn-bouncy inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-white border border-[#1640a6]/20 text-sm font-bold text-[#0f2e7a] whitespace-nowrap"
              >
                <Home className="w-4 h-4" />
                <span>Home</span>
              </button>
            )}
          </div>
        </header>
      )}

      <div
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-blue-50/85 border border-[#1640a6]/15"
        role="tablist"
        aria-label="Chọn môn trong sổ tay"
      >
        {NOTEBOOK_TABS.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                sound.playClick();
                setTab(item.id);
              }}
              className={`h-9 sm:h-10 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                active
                  ? 'bg-[#0f2e7a] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0f2e7a] hover:bg-white/70'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {tab === 'math' && <MathNotebookSection compact={compact} />}
      {tab === 'literature' && <LiteratureNotebookSection compact={compact} />}
      {tab === 'english' && <EnglishNotebookSection />}
      {tab === 'history' && <HistoryNotebookSection compact={compact} />}
      {tab === 'tech' && <TechNotebookSection compact={compact} />}
      {tab === 'informatics' && <InformaticsNotebookSection compact={compact} />}

      {tab === 'geography' && (
        <div className="space-y-6 animate-pop-in">
          <section className="sketch-card p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-bold text-[#0f2e7a]">
                1. Hệ Mặt Trời &amp; 8 hành tinh
              </h2>
              <p className="text-sm font-medium text-slate-600">
                Chạm vào từng hành tinh để xem thứ tự xa dần Mặt Trời. Trái Đất đứng ở{' '}
                <mark className="bg-blue-100 text-[#0f2e7a] px-1.5 rounded font-bold">vị trí thứ 3</mark>.
              </p>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="min-w-[540px] flex items-center justify-between gap-2 px-4 py-5 rounded-2xl bg-[#0b1f54] text-white">
                <div className="flex flex-col items-center gap-1.5 shrink-0 pr-2">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-300 via-orange-500 to-rose-500 shadow-lg" />
                  <span className="text-[11px] font-bold text-amber-200">Mặt Trời</span>
                </div>
                {PLANETS.map((p, idx) => {
                  const active = idx === selectedPlanet;
                  return (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setSelectedPlanet(idx);
                      }}
                      className={`flex flex-col items-center gap-1.5 p-1.5 rounded-xl transition-transform ${
                        active ? 'bg-white/15 scale-110 ring-2 ring-sky-400' : 'hover:bg-white/10'
                      }`}
                    >
                      <span
                        className="rounded-full block shadow-sm"
                        style={{ width: p.size, height: p.size, backgroundColor: p.color }}
                      />
                      <span className="text-[11px] font-bold whitespace-nowrap num-tabular">
                        {p.order}. {p.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-sm font-semibold text-slate-700">
              <span className="text-[#0f2e7a] font-bold num-tabular">
                Vị trí thứ {activePlanet.order} · {activePlanet.name}:
              </span>{' '}
              {activePlanet.note}
            </p>
            <p className="text-xs sm:text-sm font-bold text-[#1d4ed8] flex items-start gap-1.5">
              <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Mẹo đọc vè 8 hành tinh: “Thủy – Kim – Trái – Hỏa – Mộc – Thổ – Thiên – Hải”.</span>
            </p>
          </section>

          <div className={`grid grid-cols-1 ${compact ? '' : 'lg:grid-cols-2'} gap-5`}>
            <section className="sketch-card p-5 sm:p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#0f2e7a]">
                2. Tự quay quanh trục &amp; Tính múi giờ
              </h2>
              <ul className="space-y-1.5 text-sm font-medium text-slate-700 leading-relaxed">
                <li>
                  – Hướng quay: <strong className="text-[#0f2e7a]">Tây → Đông</strong> · Thời gian: <strong className="text-[#0f2e7a]">24 giờ</strong> (1 ngày đêm).
                </li>
                <li>
                  – Trục nghiêng{' '}
                  <mark className="bg-blue-100 text-[#0f2e7a] px-1 rounded font-bold">66°33’</mark>{' '}
                  so với <strong>mặt phẳng quỹ đạo</strong>.
                </li>
                <li>
                  – 3 hệ quả: <strong>Ngày đêm luân phiên</strong> · <strong>24 khu vực giờ</strong> · <strong>Lệch hướng</strong> (Bắc phải, Nam trái).
                </li>
              </ul>

              <div className="rounded-2xl bg-blue-50/70 border border-[#1640a6]/20 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#0f2e7a]">
                  <label htmlFor="london-hour-slider">Thử kéo giờ Luân Đôn (múi giờ 0):</label>
                  <span className="text-[#1d4ed8] num-tabular">Hà Nội = Luân Đôn + 7</span>
                </div>
                <input
                  id="london-hour-slider"
                  type="range"
                  min={0}
                  max={23}
                  value={londonHour}
                  onChange={(e) => setLondonHour(Number(e.target.value))}
                  className="w-full accent-[#1640a6]"
                />
                <div className="flex items-center justify-between gap-4 text-center num-tabular">
                  <div className="flex-1 bg-white rounded-xl py-2.5 px-3 border border-blue-100">
                    <span className="block text-xs font-semibold text-slate-500">Luân Đôn (GMT 0)</span>
                    <span className="text-2xl font-bold text-[#0f2e7a]">{londonHour}:00</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#1d4ed8] shrink-0" />
                  <div className="flex-1 bg-white rounded-xl py-2.5 px-3 border border-blue-200">
                    <span className="block text-xs font-semibold text-slate-500">Hà Nội (GMT +7)</span>
                    <span className="text-2xl font-bold text-[#1d4ed8]">{hanoiHour}:00</span>
                    {nextDayNote && (
                      <span className="block text-[11px] font-semibold text-slate-500">{nextDayNote}</span>
                    )}
                  </div>
                </div>
              </div>
            </section>

            <section className="sketch-card p-5 sm:p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#0f2e7a]">
                3. Bốn ngày đặc biệt quanh Mặt Trời
              </h2>
              <div className="grid grid-cols-4 gap-2">
                {KEY_DATES.map((d, idx) => (
                  <button
                    key={d.date}
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setSelectedDateIdx(idx);
                    }}
                    className={`btn-bouncy py-2.5 px-2 rounded-xl text-center border-2 transition-colors ${
                      idx === selectedDateIdx
                        ? 'bg-[#1640a6] text-white border-[#0f2e7a]'
                        : 'bg-white text-[#0f2e7a] border-slate-200 hover:border-[#1640a6]/40'
                    }`}
                  >
                    <span className="block text-sm font-bold num-tabular">{d.date}</span>
                    <span className="block text-[11px] font-semibold opacity-90">{d.name}</span>
                  </button>
                ))}
              </div>
              <div className="space-y-2 text-sm font-medium text-slate-700 pt-1">
                <p>
                  <strong className="text-[#0f2e7a]">Vị trí trục:</strong> {activeDate.tilt}.
                </p>
                <p>
                  <strong className="text-[#0f2e7a]">Chiếu vuông góc tại:</strong> {activeDate.sunZenith}.
                </p>
                <p>
                  <strong className="text-[#1d4ed8]">Bán cầu Bắc:</strong> {activeDate.north}.
                </p>
                <p>
                  <strong className="text-[#0f2e7a]">Bán cầu Nam:</strong> {activeDate.south}.
                </p>
                <p className="text-xs font-semibold text-slate-500 pt-1">
                  Đặc biệt: Ở <strong>Xích đạo (0°)</strong> quanh năm luôn có 12h ngày, 12h đêm. Vĩ độ cao (gần cực) quanh năm lạnh.
                </p>
              </div>
            </section>
          </div>

          <div className={`grid grid-cols-1 ${compact ? '' : 'lg:grid-cols-2'} gap-5`}>
            <section className="sketch-card p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5">
              <svg viewBox="0 0 180 180" className="w-40 h-40 shrink-0" role="img" aria-label="Sơ đồ vòng đo độ la bàn 4 hướng">
                <circle cx="90" cy="90" r="64" fill="#ffffff" stroke="#0f2e7a" strokeWidth="3.5" />
                <circle cx="90" cy="90" r="56" fill="none" stroke="#1640a6" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
                <polygon points="90,42 100,90 80,90" fill="#ef4444" />
                <polygon points="90,138 100,90 80,90" fill="#0f2e7a" />
                <circle cx="90" cy="90" r="5.5" fill="#fbbf24" stroke="#0f2e7a" strokeWidth="2" />
                <text x="90" y="18" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f2e7a">Bắc 0°/360°</text>
                <text x="90" y="172" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1d4ed8">Nam 180°</text>
                <text x="167" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f2e7a">Đ 90°</text>
                <text x="15" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f2e7a">T 270°</text>
              </svg>
              <div className="space-y-2 text-sm font-medium text-slate-700">
                <h2 className="text-lg font-bold text-[#0f2e7a]">4. La bàn &amp; Sao Bắc Cực</h2>
                <p>– Kim nam châm có từ tính, hai đầu Bắc – Nam sơn màu khác nhau.</p>
                <p>– Quay theo chiều kim đồng hồ cộng thêm 90°: <strong>Bắc 0° → Đông 90° → Nam 180° → Tây 270°</strong>.</p>
                <p>– Ban đêm nhìn thấy <strong>sao Bắc Cực</strong> ở <strong>Bán cầu Bắc</strong> để tìm hướng Bắc.</p>
              </div>
            </section>

            <section className="sketch-card p-5 sm:p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#0f2e7a]">5. Cấu tạo 3 lớp của Trái Đất (chạm để xem)</h2>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <svg viewBox="0 0 160 160" className="w-36 h-36 shrink-0" role="img" aria-label="Mặt cắt 3 lớp cấu tạo Trái Đất">
                  <circle
                    cx="80" cy="80" r="74"
                    fill="#0f2e7a"
                    className="cursor-pointer transition-opacity hover:opacity-90"
                    onClick={() => { sound.playClick(); setSelectedLayerId('crust'); }}
                  />
                  <circle
                    cx="80" cy="80" r="64"
                    fill="#ea580c"
                    className="cursor-pointer transition-opacity hover:opacity-90"
                    onClick={() => { sound.playClick(); setSelectedLayerId('mantle'); }}
                  />
                  <circle
                    cx="80" cy="80" r="39"
                    fill="#facc15"
                    className="cursor-pointer transition-opacity hover:opacity-90"
                    onClick={() => { sound.playClick(); setSelectedLayerId('outer-core'); }}
                  />
                  <circle
                    cx="80" cy="80" r="20"
                    fill="#fffbeb"
                    stroke="#b45309"
                    strokeWidth="2"
                    className="cursor-pointer"
                    onClick={() => { sound.playClick(); setSelectedLayerId('inner-core'); }}
                  />
                </svg>
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {EARTH_LAYERS.map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => { sound.playClick(); setSelectedLayerId(l.id); }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                          l.id === selectedLayerId
                            ? 'bg-[#0f2e7a] text-white border-[#0f2e7a]'
                            : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        {l.name}
                      </button>
                    ))}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-700 space-y-1">
                    <p><strong>Độ dày:</strong> {activeLayer.thickness}</p>
                    <p><strong>Trạng thái:</strong> {activeLayer.state} · <strong>Nhiệt độ:</strong> {activeLayer.temp}</p>
                    <p className="text-slate-600">{activeLayer.note}</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <section className="sketch-card p-5 sm:p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#0f2e7a]">6. Phân biệt Nội sinh &amp; Ngoại sinh</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-blue-50 text-[#0f2e7a]">
                    <th className="p-3 border border-blue-200 font-bold">Tiêu chí</th>
                    <th className="p-3 border border-blue-200 font-bold">Quá trình nội sinh (xây núi)</th>
                    <th className="p-3 border border-blue-200 font-bold">Quá trình ngoại sinh (bào mòn)</th>
                  </tr>
                </thead>
                <tbody className="font-medium text-slate-700">
                  <tr>
                    <td className="p-3 border border-slate-200 font-bold text-[#0f2e7a]">Vị trí</td>
                    <td className="p-3 border border-slate-200">Bên trong lòng Trái Đất</td>
                    <td className="p-3 border border-slate-200">Bên ngoài, trên bề mặt Trái Đất</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <td className="p-3 border border-slate-200 font-bold text-[#0f2e7a]">Năng lượng</td>
                    <td className="p-3 border border-slate-200">Năng lượng trong lòng Trái Đất</td>
                    <td className="p-3 border border-slate-200">Năng lượng bức xạ Mặt Trời</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-200 font-bold text-[#0f2e7a]">Xu hướng</td>
                    <td className="p-3 border border-slate-200">Di chuyển địa mảng, tạo gồ ghề, địa hình mới</td>
                    <td className="p-3 border border-slate-200">Phá vỡ, san bằng địa hình do nội sinh tạo nên; bồi tụ chỗ trũng</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <td className="p-3 border border-slate-200 font-bold text-[#0f2e7a]">Ví dụ</td>
                    <td className="p-3 border border-slate-200">Động đất, núi lửa, vận động tạo núi (uốn nếp – đứt gãy), hai mảng tách xa → mắc ma trào lên tạo núi ngầm</td>
                    <td className="p-3 border border-slate-200">Phong hóa, xâm thực, bóc mòn, bồi tụ tạo đồng bằng phù sa</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {tab === 'science' && (
        <div className="space-y-6 animate-pop-in">
          <section className="sketch-card p-5 sm:p-6 space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-[#0f2e7a]">
              1. Ba thể &amp; sự chuyển thể của chất
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm font-medium text-slate-700">
              <div className="p-3.5 rounded-xl bg-blue-50/75 border border-blue-100">
                <p className="font-bold text-[#0f2e7a]">Thể Rắn</p>
                <p>Hình dạng xác định · Thể tích xác định.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-sky-50/80 border border-sky-100">
                <p className="font-bold text-sky-800">Thể Lỏng</p>
                <p>Hình dạng <em>không</em> xác định · Thể tích xác định.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-indigo-50/75 border border-indigo-100">
                <p className="font-bold text-indigo-800">Thể Khí / Hơi</p>
                <p>Hình dạng <em>không</em> xác định · Thể tích <em>không</em> xác định.</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {PHASE_CHANGES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => { sound.playClick(); setSelectedPhaseId(p.id); }}
                  className={`btn-bouncy px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border-2 ${
                    p.id === selectedPhaseId
                      ? 'bg-[#1640a6] text-white border-[#0f2e7a]'
                      : 'bg-white text-[#0f2e7a] border-slate-200 hover:border-[#1640a6]/40'
                  }`}
                >
                  {p.label} ({p.arrow})
                </button>
              ))}
            </div>
            <div className="sticky-note p-4 space-y-1 text-sm font-medium text-slate-700">
              <p className="font-bold text-[#0f2e7a]">
                {activePhase.label}: {activePhase.arrow}
              </p>
              <p>{activePhase.detail}</p>
              <p className="text-xs font-bold text-[#1d4ed8]">Ví dụ: {activePhase.example}</p>
            </div>
          </section>

          <div className={`grid grid-cols-1 ${compact ? '' : 'lg:grid-cols-2'} gap-5`}>
            <section className="sketch-card p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5">
              <svg viewBox="0 0 120 120" className="w-36 h-36 shrink-0 -rotate-90" role="img" aria-label="Biểu đồ thành phần không khí: 78% nitrogen, 21% oxygen, 1% khí khác">
                <circle cx="60" cy="60" r="44" fill="none" stroke="#e2e8f0" strokeWidth="18" />
                <circle cx="60" cy="60" r="44" fill="none" stroke="#1640a6" strokeWidth="18" strokeDasharray="215.6 276.5" />
                <circle cx="60" cy="60" r="44" fill="none" stroke="#059669" strokeWidth="18" strokeDasharray="58.1 276.5" strokeDashoffset="-215.6" />
                <circle cx="60" cy="60" r="44" fill="none" stroke="#f59e0b" strokeWidth="18" strokeDasharray="2.8 276.5" strokeDashoffset="-273.7" />
              </svg>
              <div className="space-y-2 text-sm font-medium text-slate-700">
                <h2 className="text-lg font-bold text-[#0f2e7a]">2. Oxygen &amp; Không khí</h2>
                <p className="num-tabular font-bold">
                  <span className="text-[#1640a6]">78% Nitrogen</span> ·{' '}
                  <span className="text-[#059669]">21% Oxygen</span> ·{' '}
                  <span className="text-amber-600">1% khí khác</span>
                </p>
                <p>– Không khí là <strong>hỗn hợp</strong> (không phải chất tinh khiết).</p>
                <p>– Oxygen (O₂): không màu, không mùi, không vị, ít tan, nặng hơn không khí; <strong>duy trì sự cháy &amp; hô hấp</strong>.</p>
                <p>– Bảo vệ: trồng cây xanh, hạn chế xe cá nhân, không đốt rác bừa bãi.</p>
              </div>
            </section>

            <section className="sketch-card p-5 sm:p-6 space-y-2.5 text-sm font-medium text-slate-700">
              <h2 className="text-lg font-bold text-[#0f2e7a]">3. Vật liệu, Nhiên liệu, Nguyên liệu, Thực phẩm</h2>
              <p><strong className="text-[#0f2e7a]">Vật liệu:</strong> Làm vật dụng (nhựa, kim loại, cao su, thủy tinh, gốm...).</p>
              <p><strong className="text-[#1d4ed8]">Nhiên liệu (chất đốt):</strong> Cháy tỏa nhiệt &amp; ánh sáng (củi, than, xăng, gas, <strong>biogas tái tạo</strong>). Dùng an toàn, tiết kiệm, hiệu quả.</p>
              <p><strong className="text-[#0f2e7a]">Nguyên liệu:</strong> Tự nhiên, cần chế biến thành sản phẩm (quặng sắt, đá vôi, cát...).</p>
              <p><strong className="text-[#1d4ed8]">Lương thực, Thực phẩm:</strong> Cung cấp bột đường, đạm, béo, vitamin nuôi sống cơ thể.</p>
            </section>
          </div>

          <section className="sketch-card p-5 sm:p-6 space-y-3 text-sm font-medium text-slate-700">
            <h2 className="text-lg font-bold text-[#0f2e7a]">4. Chất tinh khiết, Hỗn hợp &amp; 3 cách tách chất</h2>
            <p>
              – <strong>Chất tinh khiết:</strong> 1 chất duy nhất (nước cất). · <strong>Hỗn hợp đồng nhất:</strong> không thấy ranh giới (nước muối, nước đường). · <strong>Không đồng nhất:</strong> thấy rõ ranh giới (nước lẫn cát, dầu nổi trên nước).
            </p>
            <p className="font-bold text-[#0f2e7a]">
              Công thức nhớ: <mark className="bg-blue-100 text-[#0f2e7a] px-1.5 rounded">Dung dịch = Chất tan (muối) + Dung môi (nước)</mark>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                <p className="font-bold text-[#0f2e7a]">1. Lọc</p>
                <p className="text-xs sm:text-sm text-slate-600">Tách chất rắn <em>không tan</em> khỏi chất lỏng (cát ra khỏi nước).</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                <p className="font-bold text-[#1d4ed8]">2. Cô cạn</p>
                <p className="text-xs sm:text-sm text-slate-600">Đun bay hơi nước thu chất rắn <em>tan</em> không bay hơi (muối ăn).</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                <p className="font-bold text-sky-800">3. Chiết</p>
                <p className="text-xs sm:text-sm text-slate-600">Tách 2 chất lỏng <em>không tan</em> tách lớp (dầu ăn và nước).</p>
              </div>
            </div>
          </section>

          <section className="sketch-card p-5 sm:p-6 space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-[#0f2e7a]">
              5. Tế bào – Đơn vị cơ sở của sự sống
            </h2>
            <div className="space-y-1.5 text-sm font-medium text-slate-700 leading-relaxed">
              <p>– <strong>Tế bào là gì?</strong> Là đơn vị cấu trúc và chức năng cơ bản của mọi cơ thể sống.</p>
              <p>– <strong>3 thành phần chính:</strong> <mark className="bg-blue-100 px-1.5 rounded font-bold text-[#0f2e7a]">Màng sinh chất</mark> · <mark className="bg-blue-100 px-1.5 rounded font-bold text-[#0f2e7a]">Tế bào chất</mark> · <mark className="bg-amber-200/80 px-1.5 rounded font-bold">Nhân hoặc Vùng nhân</mark> (điều khiển mọi hoạt động sống).</p>
              <p>– <strong>Tế bào thực vật khác tế bào động vật:</strong> Có thêm <strong>lục lạp</strong> (quang hợp), <strong>thành tế bào</strong> (giữ hình dạng cố định) và <strong>không bào lớn</strong>.</p>
            </div>

            <div className="rounded-2xl bg-blue-50/75 border border-[#1640a6]/20 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
                <label htmlFor="cell-division-slider" className="text-[#0f2e7a] num-tabular">
                  Thử tính phân chia tế bào: sau n = <span className="text-[#1d4ed8]">{divisions}</span> lần
                </label>
                <span className="text-[#0f2e7a] num-tabular">
                  2<sup>{divisions}</sup> = <span className="text-xl text-[#1d4ed8]">{cellCount}</span> tế bào con
                </span>
              </div>
              <input
                id="cell-division-slider"
                type="range"
                min={0}
                max={6}
                value={divisions}
                onChange={(e) => setDivisions(Number(e.target.value))}
                className="w-full accent-[#1640a6]"
              />
              <div className="flex flex-wrap gap-1.5 pt-1" aria-label={`Minh họa ${cellCount} tế bào con`}>
                {Array.from({ length: cellCount }).map((_, idx) => (
                  <span
                    key={idx}
                    className="w-4 h-4 rounded-full bg-[#1640a6]/85 border border-[#0f2e7a] inline-flex items-center justify-center"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="sketch-card p-5 sm:p-6 space-y-3 text-sm font-medium text-slate-700">
            <h2 className="text-lg font-bold text-[#0f2e7a]">6. Vi sinh vật: Vi khuẩn vs Virus</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200/80 space-y-1.5">
                <h3 className="font-bold text-[#0f2e7a] text-base">Vi khuẩn (ĐÃ có tế bào nhân sơ)</h3>
                <p>– Đơn bào, kích thước nhỏ.</p>
                <p>– <strong>Có ích:</strong> Phân giải xác sinh vật làm mùn, hỗ trợ tiêu hóa, lên men <strong>sữa chua (vi khuẩn lactic)</strong>, muối dưa cà.</p>
                <p>– <strong>Có hại:</strong> Gây bệnh (tiêu chảy do nhiễm khuẩn, tả, lao, sâu răng...), làm ôi thiu thức ăn.</p>
                <p>– <strong>Phòng tránh:</strong> Ăn chín uống sôi, giữ vệ sinh, dùng kháng sinh theo chỉ dẫn bác sĩ.</p>
              </div>
              <div className="p-4 rounded-xl bg-orange-50/70 border border-orange-200/90 space-y-1.5">
                <h3 className="font-bold text-orange-700 text-base">Virus (CHƯA có cấu tạo tế bào)</h3>
                <p>– Chỉ gồm <strong>vỏ protein</strong> + <strong>lõi vật chất di truyền (ADN/ARN)</strong>.</p>
                <p>– Sống <strong>kí sinh bắt buộc</strong> trong tế bào vật chủ (ra ngoài như vật thể không sống).</p>
                <p>– <strong>Tác hại:</strong> Gây sốt xuất huyết, cúm, COVID-19, HIV/AIDS, đậu mùa...</p>
                <p>– <strong>Phòng tránh tối ưu:</strong> <strong>Tiêm vaccine</strong> (cúm cần tiêm nhắc mỗi năm vì dễ biến đổi &amp; kháng thể giảm dần).</p>
              </div>
            </div>
          </section>
        </div>
      )}

      {tab === 'civics' && (
        <div className="space-y-4 animate-pop-in">
          <div className="sticky-note p-4 sm:p-5 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-[#1640a6] shrink-0 mt-0.5" />
            <p className="text-sm font-semibold text-slate-700 leading-relaxed">
              <strong className="text-[#0f2e7a]">Bí kíp viết tự luận GDCD đạt điểm tối đa:</strong>{' '}
              Mỗi câu đều trình bày thành từng gạch đầu dòng theo khung 4 bước:
              <strong> Khái niệm → Biểu hiện (nên &amp; trái) → Ý nghĩa (bản thân &amp; xã hội) → Việc học sinh làm cụ thể</strong>.
            </p>
          </div>

          <div className="space-y-3">
            {GDCD_LESSONS.map((lesson) => {
              const isOpen = openLessonId === lesson.id;
              return (
                <article key={lesson.id} className="sketch-card overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      sound.playClick();
                      setOpenLessonId(isOpen ? '' : lesson.id);
                    }}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-blue-50/50 transition-colors"
                  >
                    <div className="min-w-0">
                      <h2 className="text-base sm:text-lg font-bold text-[#0f2e7a]">
                        {lesson.title}
                      </h2>
                      <p className="text-xs sm:text-sm font-semibold text-[#1d4ed8]">
                        {lesson.keyword}
                      </p>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#0f2e7a] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-3.5 text-sm font-medium text-slate-700 animate-pop-in">
                      <p className="leading-relaxed">
                        <strong className="text-[#0f2e7a]">Khái niệm: </strong>
                        {lesson.definition}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3.5 rounded-xl bg-blue-50/65 space-y-1">
                          <p className="font-bold text-[#0f2e7a]">Biểu hiện tốt / Việc nên làm</p>
                          {lesson.good.map((g, i) => (
                            <p key={i}>• {g}</p>
                          ))}
                        </div>
                        <div className="p-3.5 rounded-xl bg-orange-50/70 space-y-1">
                          <p className="font-bold text-orange-700">Biểu hiện trái cần tránh</p>
                          {lesson.bad.map((b, i) => (
                            <p key={i}>• {b}</p>
                          ))}
                        </div>
                      </div>
                      <p className="leading-relaxed">
                        <strong className="text-[#0f2e7a]">Ý nghĩa: </strong>
                        {lesson.meaning}
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-[#1d4ed8]">
                        Ca dao / Tục ngữ hay: {lesson.proverb}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
