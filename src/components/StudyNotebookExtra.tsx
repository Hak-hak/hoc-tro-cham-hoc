import React, { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import { sound } from '../utils/sound';

export const MathNotebookSection: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const [a, setA] = useState(24);
  const [b, setB] = useState(36);

  const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
  const ucln = gcd(a, b);
  const bcnn = (a * b) / ucln;

  return (
    <div className="space-y-5 animate-pop-in">
      <div className={`grid grid-cols-1 ${compact ? '' : 'lg:grid-cols-2'} gap-5`}>
        <section className="sketch-card p-5 sm:p-6 space-y-3 text-sm font-medium text-slate-700">
          <h2 className="text-lg font-bold text-[#0f2e7a]">1. Số tự nhiên, Lũy thừa &amp; Dấu hiệu chia hết</h2>
          <p>– <strong>Thứ tự thực hiện phép tính:</strong> Lũy thừa → Nhân, chia → Cộng, trừ. Ngoặc: <strong>( ) → [ ] → {'{ }'}</strong>.</p>
          <p>– <strong>Công thức lũy thừa:</strong> a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup> · a<sup>m</sup> : a<sup>n</sup> = a<sup>m−n</sup> · a<sup>0</sup> = 1 (a ≠ 0).</p>
          <div className="grid grid-cols-2 gap-2 pt-1 text-xs sm:text-sm">
            <div className="p-2.5 rounded-xl bg-blue-50/75 border border-[#1640a6]/15">
              <p className="font-bold text-[#0f2e7a]">Chia hết cho 2 &amp; 5</p>
              <p>Chữ số tận cùng chẵn (⋮2); tận cùng 0 hoặc 5 (⋮5); tận cùng 0 (⋮ cả 2 và 5).</p>
            </div>
            <div className="p-2.5 rounded-xl bg-blue-50/75 border border-[#1640a6]/15">
              <p className="font-bold text-[#0f2e7a]">Chia hết cho 3 &amp; 9</p>
              <p>Tổng các chữ số chia hết cho 3 (hoặc 9). Mọi số chia hết cho 9 đều chia hết cho 3!</p>
            </div>
          </div>
        </section>

        <section className="sketch-card p-5 sm:p-6 space-y-3 text-sm font-medium text-slate-700">
          <h2 className="text-lg font-bold text-[#0f2e7a]">2. Số nguyên &amp; Quy tắc dấu ngoặc (Chương III)</h2>
          <p>– <strong>Cộng 2 số nguyên:</strong> Cùng dấu → cộng phần số tự nhiên, giữ dấu chung. Khác dấu → lấy lớn trừ bé, đặt dấu số có phần tự nhiên lớn hơn.</p>
          <p>– <strong>Nhân 2 số nguyên:</strong> <mark className="bg-blue-100 text-[#0f2e7a] px-1.5 rounded font-bold">Cùng dấu ra (+)</mark> · <mark className="bg-orange-100 text-orange-800 px-1.5 rounded font-bold">Khác dấu ra (−)</mark>.</p>
          <p>– <strong>Bỏ ngoặc:</strong> Trước ngoặc có dấu <strong>(+)</strong> → giữ nguyên dấu; trước ngoặc có dấu <strong>(−)</strong> → <strong>đổi dấu</strong> mọi số hạng trong ngoặc!</p>
          <p className="text-xs font-bold text-[#1d4ed8]">Ví dụ: −(a − b + c) = −a + b − c.</p>
        </section>
      </div>

      <section className="sketch-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[#0f2e7a]">3. Máy tính mini ƯCLN &amp; BCNN (kéo thử số!)</h2>
          <span className="text-xs font-bold text-[#1d4ed8]">Lưu ý: ƯCLN = chung, mũ NHỎ nhất · BCNN = chung &amp; riêng, mũ LỚN nhất</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-blue-50/65 border border-[#1640a6]/15 p-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#0f2e7a] flex justify-between num-tabular">
              <span>Số thứ nhất (a):</span>
              <span className="text-base text-[#1640a6]">{a}</span>
            </label>
            <input type="range" min={4} max={72} step={2} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-[#1640a6]" />
            <label className="text-xs font-bold text-[#0f2e7a] flex justify-between num-tabular">
              <span>Số thứ hai (b):</span>
              <span className="text-base text-[#1640a6]">{b}</span>
            </label>
            <input type="range" min={4} max={72} step={2} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-[#1640a6]" />
          </div>
          <div className="grid grid-cols-2 gap-3 text-center num-tabular">
            <div className="bg-white rounded-xl p-3 border border-[#1640a6]/20 flex flex-col justify-center">
              <span className="text-xs font-bold text-slate-500">ƯCLN({a}, {b})</span>
              <span className="text-2xl font-extrabold text-[#0f2e7a]">{ucln}</span>
              <span className="text-[11px] font-semibold text-slate-500">Chia đều lớn nhất</span>
            </div>
            <div className="bg-white rounded-xl p-3 border border-[#1640a6]/20 flex flex-col justify-center">
              <span className="text-xs font-bold text-slate-500">BCNN({a}, {b})</span>
              <span className="text-2xl font-extrabold text-[#1d4ed8]">{bcnn}</span>
              <span className="text-[11px] font-semibold text-slate-500">Cùng gặp lại nhỏ nhất</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sketch-card p-5 sm:p-6 space-y-3">
        <h2 className="text-lg font-bold text-[#0f2e7a]">4. Bảng công thức Chu vi, Diện tích &amp; Tính đối xứng</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-blue-50 text-[#0f2e7a]">
                <th className="p-2.5 border border-blue-200 font-bold">Hình phẳng</th>
                <th className="p-2.5 border border-blue-200 font-bold">Chu vi (C)</th>
                <th className="p-2.5 border border-blue-200 font-bold">Diện tích (S)</th>
                <th className="p-2.5 border border-blue-200 font-bold">Đối xứng</th>
              </tr>
            </thead>
            <tbody className="font-medium text-slate-700">
              <tr>
                <td className="p-2.5 border border-slate-200 font-bold text-[#0f2e7a]">Hình vuông (cạnh a)</td>
                <td className="p-2.5 border border-slate-200">4a</td>
                <td className="p-2.5 border border-slate-200">a²</td>
                <td className="p-2.5 border border-slate-200">4 trục ĐX · Có tâm ĐX</td>
              </tr>
              <tr className="bg-slate-50/70">
                <td className="p-2.5 border border-slate-200 font-bold text-[#0f2e7a]">Hình chữ nhật (a, b)</td>
                <td className="p-2.5 border border-slate-200">2(a + b)</td>
                <td className="p-2.5 border border-slate-200">a · b</td>
                <td className="p-2.5 border border-slate-200">2 trục ĐX · Có tâm ĐX</td>
              </tr>
              <tr>
                <td className="p-2.5 border border-slate-200 font-bold text-[#0f2e7a]">Hình bình hành (a, b, h)</td>
                <td className="p-2.5 border border-slate-200">2(a + b)</td>
                <td className="p-2.5 border border-slate-200">a · h</td>
                <td className="p-2.5 border border-slate-200">KHÔNG trục ĐX · Có tâm ĐX</td>
              </tr>
              <tr className="bg-slate-50/70">
                <td className="p-2.5 border border-slate-200 font-bold text-[#0f2e7a]">Hình thoi (cạnh a; chéo m, n)</td>
                <td className="p-2.5 border border-slate-200">4a</td>
                <td className="p-2.5 border border-slate-200">(m · n) / 2</td>
                <td className="p-2.5 border border-slate-200">2 trục ĐX · Có tâm ĐX</td>
              </tr>
              <tr>
                <td className="p-2.5 border border-slate-200 font-bold text-[#0f2e7a]">Hình thang cân (đáy a, b; cao h)</td>
                <td className="p-2.5 border border-slate-200">a + b + 2c</td>
                <td className="p-2.5 border border-slate-200">(a + b) · h / 2</td>
                <td className="p-2.5 border border-slate-200">1 trục ĐX · KHÔNG tâm ĐX</td>
              </tr>
              <tr className="bg-slate-50/70">
                <td className="p-2.5 border border-slate-200 font-bold text-[#0f2e7a]">Tam giác đều / Lục giác đều</td>
                <td className="p-2.5 border border-slate-200">3a / 6a</td>
                <td className="p-2.5 border border-slate-200">Chia hình cơ bản</td>
                <td className="p-2.5 border border-slate-200">TG đều: 3 trục (0 tâm) · LG đều: 6 trục &amp; có tâm ĐX</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export const LiteratureNotebookSection: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <div className="space-y-5 animate-pop-in">
    <section className="sketch-card p-5 sm:p-6 space-y-3">
      <h2 className="text-lg font-bold text-[#0f2e7a]">1. Bản đồ 4 Chủ đề Văn bản HKI (SGK Ngữ văn 6 KNTT)</h2>
      <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-3 text-sm font-medium text-slate-700`}>
        <div className="p-3.5 rounded-xl bg-blue-50/70 border border-[#1640a6]/15 space-y-1">
          <p className="font-bold text-[#0f2e7a]">Chủ đề 1: Tôi và các bạn (Truyện đồng thoại &amp; hiện đại)</p>
          <p>• <em>Bài học đường đời đầu tiên</em> (Tô Hoài – ngôi 1, Dế Mèn &amp; Dế Choắt → khiêm tốn, nhân ái).</p>
          <p>• <em>Nếu cậu muốn có một người bạn</em> (Ê-xu-pê-ri – “cảm hoá” = gần gũi, kiên nhẫn, trách nhiệm).</p>
          <p>• <em>Bắt nạt</em> (Nguyễn Thế Hoàng Linh – lên án bắt nạt, tôn trọng sự khác biệt).</p>
        </div>
        <div className="p-3.5 rounded-xl bg-indigo-50/65 border border-indigo-200/70 space-y-1">
          <p className="font-bold text-[#0f2e7a]">Chủ đề 2: Gõ cửa trái tim (Thơ tự sự &amp; miêu tả)</p>
          <p>• <em>Chuyện cổ tích về loài người</em> (Xuân Quỳnh – thơ 5 chữ, mọi thứ sinh ra vì trẻ thơ).</p>
          <p>• <em>Mây và sóng</em> (R. Ta-go – thơ văn xuôi, tình mẫu tử thiêng liêng vượt mọi cám dỗ).</p>
          <p>• <em>Bức tranh của em gái tôi</em> (Tạ Duy Anh – lòng nhân hậu giúp vượt qua sự đố kị).</p>
        </div>
        <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200/70 space-y-1">
          <p className="font-bold text-[#0f2e7a]">Chủ đề 3: Yêu thương và chia sẻ (Truyện ngắn)</p>
          <p>• <em>Cô bé bán diêm</em> (An-đéc-xen – 5 lần quẹt diêm, tương phản hiện thực &amp; mộng tưởng).</p>
          <p>• <em>Gió lạnh đầu mùa</em> (Thạch Lam – chiếc áo bông cũ của Lan, Sơn tặng bé Hiên).</p>
          <p>• <em>Tuổi thơ tôi</em> (Nguyễn Nhật Ánh – chú dế lửa của Lợi &amp; tình bạn bao dung).</p>
        </div>
        <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-1">
          <p className="font-bold text-[#0f2e7a]">Chủ đề 4: Quê hương yêu dấu (Ca dao, lục bát, văn xuôi)</p>
          <p>• <em>Chùm ca dao về quê hương đất nước</em> (Hà Nội Trấn Vũ, xứ Nghệ, cánh đồng miền Trung…).</p>
          <p>• <em>Chuyện cổ nước mình</em> (Lâm Thị Mỹ Dạ – lục bát ngọt ngào, ca ngợi tâm hồn cha ông).</p>
          <p>• <em>Cây tre Việt Nam</em> (Thép Mới – nhân hoá, điệp ngữ → biểu tượng dân tộc Việt Nam).</p>
        </div>
      </div>
    </section>

    <div className={`grid grid-cols-1 ${compact ? '' : 'lg:grid-cols-2'} gap-5`}>
      <section className="sketch-card p-5 sm:p-6 space-y-2.5 text-sm font-medium text-slate-700">
        <h2 className="text-lg font-bold text-[#0f2e7a]">2. Bí kíp Tiếng Việt trọng tâm</h2>
        <p>– <strong>Từ ghép vs Từ láy:</strong> Cả 2 tiếng có nghĩa → Từ ghép (<em>tươi tốt, học tập</em>). Chỉ có quan hệ về âm → Từ láy (<em>lung linh, rì rào</em>).</p>
        <p>– <strong>Đa nghĩa vs Đồng âm:</strong> Có nét nghĩa liên quan → Đa nghĩa (<em>chân người – chân bàn</em>). Không liên quan → Đồng âm (<em>con đường – cân đường</em>).</p>
        <p>– <strong>5 Biện pháp tu từ:</strong> So sánh (có <em>như, là</em>) · Nhân hoá (như người) · Điệp ngữ (lặp nhấn mạnh) · Ẩn dụ (so sánh ngầm) · Hoán dụ (gần gũi/bộ phận chỉ toàn thể).</p>
        <p>– <strong>Cụm từ &amp; Dấu câu:</strong> Mở rộng CN/VN bằng cụm DT, ĐT, TT để giàu hình ảnh. Dấu ngoặc kép: dẫn lời trực tiếp hoặc nghĩa đặc biệt/mỉa mai.</p>
      </section>

      <section className="sketch-card p-5 sm:p-6 space-y-2.5 text-sm font-medium text-slate-700">
        <h2 className="text-lg font-bold text-[#0f2e7a]">3. Khung viết ăn trọn điểm (3 dạng bài)</h2>
        <p>– <strong>Dạng 1 (Đoạn văn cảm xúc thơ tự sự – miêu tả):</strong> 1 đoạn liền mạch! Giới thiệu tên bài, tác giả, cảm xúc chung → phân tích chi tiết kể/tả + nghệ thuật → khẳng định tình cảm.</p>
        <p>– <strong>Dạng 2 (Bài văn kể trải nghiệm):</strong> Đủ 3 phần Mở – Thân – Kết, dùng <strong>ngôi thứ nhất</strong>, kể đúng trình tự kết hợp miêu tả, cảm xúc và rút ra bài học.</p>
        <p>– <strong>Dạng 3 (Đoạn văn cảm xúc thơ lục bát):</strong> Đừng quên nhận xét <strong>vần 6–6, 8–6 &amp; nhịp chẵn êm ái</strong> của thể lục bát kèm câu thơ trích dẫn trong ngoặc kép!</p>
      </section>
    </div>
  </div>
);

export const EnglishNotebookSection: React.FC = () => {
  const units = [
    {
      u: 'Unit 1',
      topic: 'My new school',
      vocab: 'School things · play / do / have / study + N · Introducing someone',
      grammar: 'Present simple · Adverbs of frequency (sau BE, trước V thường)',
      sound: '/ɑː/ (smart, class) & /ʌ/ (lunch, study)',
    },
    {
      u: 'Unit 2',
      topic: 'My house',
      vocab: 'Types of house · Rooms & furniture · Suggestions: Let’s + V / How about + V-ing?',
      grammar: 'Possessive case (’s) · Prepositions of place (in, on, under, behind, between, in front of)',
      sound: '/s/ (lamps, books) & /z/ (tables, rooms)',
    },
    {
      u: 'Unit 3',
      topic: 'My friends',
      vocab: 'Appearance & personality · What does S look like? (ngoại hình) vs What is S like? (tính cách)',
      grammar: 'be + Adj vs have/has + body parts · Present continuous (am/is/are + V-ing)',
      sound: '/b/ & /p/',
    },
    {
      u: 'Unit 4',
      topic: 'My neighbourhood',
      vocab: 'Places · Directions: Go straight, turn left/right, on your left/right · Describing places',
      grammar: 'Comparative adjectives: short adj-er + than · more + long adj + than · good→better, bad→worse',
      sound: '/ɪ/ (noisy, historic) & /iː/ (peaceful, cheap)',
    },
    {
      u: 'Unit 5',
      topic: 'Natural wonders of Viet Nam',
      vocab: 'Travel items (backpack, sleeping bag, plaster, compass, suncream) · Things in nature',
      grammar: 'Countable / Uncountable (many/a few vs much/a little, some/any) · Modal: must / mustn’t + V',
      sound: '/t/ & /d/',
    },
  ];

  return (
    <div className="space-y-5 animate-pop-in">
      <section className="sketch-card p-5 sm:p-6 space-y-3">
        <h2 className="text-lg font-bold text-[#0f2e7a]">1. Bảng tổng hợp trọng tâm Units 1–5 (Global Success 6)</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-blue-50 text-[#0f2e7a]">
                <th className="p-2.5 border border-blue-200 font-bold">Unit</th>
                <th className="p-2.5 border border-blue-200 font-bold">Từ vựng &amp; Giao tiếp</th>
                <th className="p-2.5 border border-blue-200 font-bold">Ngữ pháp chính</th>
                <th className="p-2.5 border border-blue-200 font-bold">Phát âm</th>
              </tr>
            </thead>
            <tbody className="font-medium text-slate-700">
              {units.map((row, idx) => (
                <tr key={row.u} className={idx % 2 === 1 ? 'bg-slate-50/70' : ''}>
                  <td className="p-2.5 border border-slate-200 font-bold text-[#0f2e7a] whitespace-nowrap">
                    {row.u}<br /><span className="text-xs text-[#1d4ed8]">{row.topic}</span>
                  </td>
                  <td className="p-2.5 border border-slate-200">{row.vocab}</td>
                  <td className="p-2.5 border border-slate-200">{row.grammar}</td>
                  <td className="p-2.5 border border-slate-200 font-semibold text-[#0f2e7a]">{row.sound}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="sticky-note p-4 sm:p-5 flex items-start gap-3">
        <Lightbulb className="w-5 h-5 text-[#1640a6] shrink-0 mt-0.5" />
        <div className="text-sm font-semibold text-slate-700 space-y-1">
          <p className="font-bold text-[#0f2e7a]">5 “bẫy” ngữ pháp Tiếng Anh 6 hay gặp nhất:</p>
          <p>1. <strong>Would you like…?</strong> (lời mời) dùng <strong>SOME</strong>, không dùng ANY.</p>
          <p>2. <strong>behind</strong> KHÔNG có “of” · <strong>near</strong> KHÔNG có “to” · <strong>in front OF</strong> và <strong>next TO</strong> luôn đủ cặp!</p>
          <p>3. <strong>How about + V-ing?</strong> ↔ <strong>Let’s / Shall we / Why don’t we + V nguyên thể</strong>.</p>
          <p>4. <strong>It’s necessary to V / Remember to V</strong> ⇔ <strong>You must + V</strong> (không thêm “to” hay “-ing”).</p>
          <p>5. Không bao giờ viết “There have” — luôn dùng <strong>There is / There are</strong>!</p>
        </div>
      </div>
    </div>
  );
};

export const HistoryNotebookSection: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const [selectedEra, setSelectedEra] = useState(0);
  const chinaEras = [
    { era: 'Nhà Hạ (~2070–1600 TCN)', note: 'Triều đại đầu tiên thời cổ đại ở lưu vực Hoàng Hà.' },
    { era: 'Nhà Thương (~1600–1046 TCN)', note: 'Chữ Giáp cốt văn khắc trên mai rùa, xương thú.' },
    { era: 'Nhà Chu (1046–256 TCN)', note: 'Gồm Tây Chu & Đông Chu (Xuân Thu – Chiến Quốc); Khổng Tử sáng lập Nho giáo.' },
    { era: 'Nhà Tần (221–206 TCN)', note: 'Tần Thủy Hoàng thống nhất Trung Quốc, nối dài Vạn Lí Trường Thành.' },
    { era: 'Nhà Hán (206 TCN–220 SCN)', note: 'Phát triển rực rỡ, mở Con đường tơ lụa, giấy viết, địa động nghi.' },
  ];

  return (
    <div className="space-y-5 animate-pop-in">
      <div className={`grid grid-cols-1 ${compact ? '' : 'lg:grid-cols-2'} gap-5`}>
        <section className="sketch-card p-5 sm:p-6 space-y-2.5 text-sm font-medium text-slate-700">
          <h2 className="text-lg font-bold text-[#0f2e7a]">1. Ấn Độ cổ đại (Nam Á · Sông Ấn &amp; Sông Hằng)</h2>
          <p>– <strong>Chế độ đẳng cấp Vác-na (từ cao xuống thấp):</strong></p>
          <p className="font-bold text-[#0f2e7a] bg-blue-50 px-3 py-2 rounded-xl">
            1. Bra-man (cao quý nhất) → 2. Ksa-tri-a → 3. Vai-si-a → 4. Su-đra (thấp kém nhất)
          </p>
          <p>– <strong>Quê hương 2 tôn giáo lớn:</strong> <strong>Phật giáo</strong> và <strong>Ấn Độ giáo (Hin-đu giáo)</strong>.</p>
          <p>– <strong>Thành tựu:</strong> Chữ số 0–9 (hệ thập phân), sử thi <em>Ma-ha-bha-ra-ta</em> &amp; <em>Ra-ma-ya-na</em>, vở kịch <em>Sơ-kun-tơ-la</em>, Đại bảo tháp San-chi.</p>
        </section>

        <section className="sketch-card p-5 sm:p-6 space-y-2.5 text-sm font-medium text-slate-700">
          <h2 className="text-lg font-bold text-[#0f2e7a]">2. Hi Lạp &amp; La Mã cổ đại (Địa Trung Hải)</h2>
          <p>– <strong>Điểm giống nhau tự nhiên:</strong> Đường bờ biển dài, nhiều vũng vịnh kín gió → thuận lợi thương mại biển; trồng <strong>nho, ô liu</strong>.</p>
          <p>– <strong>Hi Lạp:</strong> Địa hình chia cắt bởi núi biển, ít đồng bằng màu mỡ. Sử thi <em>I-li-át</em> &amp; <em>Ô-đi-xê</em> (<strong>Hô-me</strong>), định lí <strong>Pi-ta-go, Ta-lét, Ác-si-mét</strong>, đền Pác-tê-nông, tượng Vệ nữ Mi-lô.</p>
          <p>– <strong>La Mã:</strong> <strong>Hệ chữ cái La-tinh</strong>, chữ số La Mã (I, V, X, L, C, D, M), lịch Giu-li-an, đấu trường Cô-li-dê.</p>
        </section>
      </div>

      <section className="sketch-card p-5 sm:p-6 space-y-3">
        <h2 className="text-lg font-bold text-[#0f2e7a]">3. Trục thời gian Trung Quốc cổ đại (chạm xem từng triều đại)</h2>
        <div className="flex flex-wrap gap-2">
          {chinaEras.map((item, idx) => (
            <button
              key={item.era}
              type="button"
              onClick={() => {
                sound.playClick();
                setSelectedEra(idx);
              }}
              className={`btn-bouncy px-3 py-2 rounded-xl text-xs sm:text-sm font-bold border-2 ${
                selectedEra === idx
                  ? 'bg-[#1640a6] text-white border-[#0f2e7a]'
                  : 'bg-white text-[#0f2e7a] border-slate-200 hover:border-[#1640a6]/40'
              }`}
            >
              {idx + 1}. {item.era.split(' ')[0]} {item.era.split(' ')[1]}
            </button>
          ))}
        </div>
        <div className="sticky-note p-4 text-sm font-semibold text-slate-700">
          <p className="font-bold text-[#0f2e7a]">{chinaEras[selectedEra].era}</p>
          <p>{chinaEras[selectedEra].note}</p>
        </div>
        <p className="text-xs sm:text-sm font-medium text-slate-600">
          – <strong>2 dòng sông:</strong> Hoàng Hà (nền văn minh đầu tiên) &amp; Trường Giang. · <strong>Thành tựu:</strong> Giáp cốt văn, <em>Kinh Thi</em> (Khổng Tử sưu tập), Nho giáo (Khổng Tử), Vạn Lí Trường Thành (di sản UNESCO).
        </p>
      </section>

      <section className="sketch-card p-5 sm:p-6 space-y-2 text-sm font-medium text-slate-700">
        <h2 className="text-lg font-bold text-[#0f2e7a]">4. Đông Nam Á từ những thế kỉ tiếp giáp Công nguyên đến thế kỉ X</h2>
        <p>– <strong>Vị trí chiến lược:</strong> Án ngữ con đường hàng hải nối <strong>Ấn Độ Dương ↔ Thái Bình Dương</strong>.</p>
        <p>– <strong>Quê hương cây trồng:</strong> Cây <strong>lúa nước</strong> và nhiều loại gia vị quý (hồ tiêu, trầm hương…).</p>
        <p>– <strong>Vương quốc tiêu biểu:</strong> <strong>Pa-gan</strong> (người Miến, lưu vực sông <strong>I-ra-oa-đi</strong>) · <strong>Đông Nam Á hải đảo:</strong> <strong>Ca-lin-ga</strong>, Sri Vi-giay-a (trên các đảo Gia-va, Xu-ma-tra) ≠ Lục địa (Chân Lạp, Chăm-pa, Pa-gan).</p>
      </section>
    </div>
  );
};

export const TechNotebookSection: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <div className="space-y-5 animate-pop-in">
    <div className={`grid grid-cols-1 ${compact ? '' : 'lg:grid-cols-2'} gap-5`}>
      <section className="sketch-card p-5 sm:p-6 space-y-2.5 text-sm font-medium text-slate-700">
        <h2 className="text-lg font-bold text-[#0f2e7a]">1. Nhà ở &amp; Ngôi nhà thông minh</h2>
        <p>– <strong>Vai trò nhà ở:</strong> Bảo vệ con người trước thiên nhiên và đáp ứng nhu cầu sinh hoạt vật chất, tinh thần.</p>
        <p>– <strong>Kiến trúc đặc trưng VN:</strong> Nhà ba gian (nông thôn), nhà sàn (miền núi), nhà nổi (sông nước Tây Nam Bộ), nhà liền kề &amp; chung cư (đô thị).</p>
        <p>– <strong>3 bước xây nhà:</strong> ① Chuẩn bị → ② Thi công (làm móng → dựng khung/tường → lợp mái) → ③ Hoàn thiện.</p>
        <p>– <strong>3 đặc điểm ngôi nhà thông minh:</strong> <strong>Tiện ích</strong> (tự động/điều khiển từ xa) · <strong>An ninh, an toàn</strong> · <strong>Tiết kiệm năng lượng</strong>.</p>
      </section>

      <section className="sketch-card p-5 sm:p-6 space-y-2.5 text-sm font-medium text-slate-700">
        <h2 className="text-lg font-bold text-[#0f2e7a]">2. Sử dụng năng lượng tiết kiệm &amp; 4 nhóm chất dinh dưỡng</h2>
        <p>– <strong>Năng lượng:</strong> Điện, chất đốt (gas, than, củi), Mặt Trời, gió. <strong>Tiết kiệm điện:</strong> Tắt khi không dùng, dùng đèn LED, tận dụng gió &amp; ánh sáng tự nhiên, không bật điều hoà quá thấp.</p>
        <p>– <strong>4 nhóm chất dinh dưỡng chính:</strong></p>
        <ul className="space-y-1 pl-1">
          <li>• <strong>Chất tinh bột, đường, chất xơ:</strong> Cơm, ngô, khoai, bánh mì → cung cấp năng lượng chính.</li>
          <li>• <strong>Chất đạm (Protein):</strong> Thịt, cá, trứng, sữa, đậu → xây dựng, tái tạo cơ thể.</li>
          <li>• <strong>Chất béo:</strong> Dầu thực vật, mỡ, lạc, vừng → dự trữ năng lượng, bảo vệ cơ thể.</li>
          <li>• <strong>Vitamin &amp; Chất khoáng:</strong> Rau xanh, quả chín, hải sản → tăng sức đề kháng, chống bệnh.</li>
        </ul>
      </section>
    </div>

    <section className="sketch-card p-5 sm:p-6 space-y-2.5 text-sm font-medium text-slate-700">
      <h2 className="text-lg font-bold text-[#0f2e7a]">3. Bảo quản &amp; Chế biến thực phẩm an toàn</h2>
      <p>– <strong>Nguyên nhân thực phẩm hỏng:</strong> Vi sinh vật, nấm mốc, côn trùng, độ ẩm và nhiệt độ không phù hợp.</p>
      <p>– <strong>Bảo quản:</strong> Làm lạnh/đông lạnh, phơi/sấy khô, ướp muối/đường, đóng hộp, hút chân không.</p>
      <p>– <strong>Chế biến:</strong> Có sử dụng nhiệt (luộc, nấu, kho, hấp, rán, nướng…) và <strong>KHÔNG sử dụng nhiệt</strong> (trộn dầu giấm, trộn hỗn hợp/nộm, muối chua…).</p>
      <p className="text-xs sm:text-sm font-bold text-[#1d4ed8]">
        Bí kíp bữa ăn hợp lí: Đủ 4 nhóm chất + Đủ 3 bữa chính + Ăn chín uống sôi + Không bỏ bữa sáng!
      </p>
    </section>
  </div>
);

export const InformaticsNotebookSection: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const [gb, setGb] = useState(2);
  const mb = gb * 1024;

  return (
    <div className="space-y-5 animate-pop-in">
      <div className={`grid grid-cols-1 ${compact ? '' : 'lg:grid-cols-2'} gap-5`}>
        <section className="sketch-card p-5 sm:p-6 space-y-2.5 text-sm font-medium text-slate-700">
          <h2 className="text-lg font-bold text-[#0f2e7a]">1. Thông tin, Dữ liệu &amp; Quá trình xử lí</h2>
          <p>– <strong>Thông tin</strong> là những gì đem lại sự hiểu biết cho con người. <strong>Vật mang tin</strong> là vật chứa/truyền dữ liệu (giấy, USB, ổ cứng, bảng điện tử…).</p>
          <p>– <strong>4 hoạt động xử lí thông tin:</strong> ① Thu nhận → ② Lưu trữ → ③ Xử lí → ④ Truyền thông tin.</p>
          <p>– <strong>3 dạng dữ liệu cơ bản:</strong> Văn bản (chữ, số), Hình ảnh, Âm thanh.</p>
          <p>– <strong>Biểu diễn trong máy tính:</strong> Chỉ dùng <strong>dãy bit</strong> gồm 2 kí hiệu <strong>0</strong> và <strong>1</strong>.</p>
        </section>

        <section className="sketch-card p-5 sm:p-6 space-y-3 text-sm font-medium text-slate-700">
          <h2 className="text-lg font-bold text-[#0f2e7a]">2. Đơn vị đo dung lượng (bội số 1024)</h2>
          <p>– <strong>bit (b):</strong> Đơn vị NHỎ NHẤT biểu diễn thông tin. · <strong>1 Byte (B) = 8 bit</strong> (đơn vị cơ bản đo dung lượng dữ liệu).</p>
          <p className="font-bold text-[#0f2e7a] bg-blue-50 px-3 py-2 rounded-xl text-xs sm:text-sm">
            B → KB (1024 B) → MB (1024 KB) → GB (1024 MB) → TB (1024 GB)
          </p>
          <div className="rounded-xl bg-blue-50/70 border border-[#1640a6]/15 p-3 space-y-2">
            <div className="flex justify-between text-xs font-bold text-[#0f2e7a] num-tabular">
              <span>Thử quy đổi nhanh: {gb} GB</span>
              <span className="text-[#1d4ed8]">= {mb.toLocaleString('vi-VN')} MB</span>
            </div>
            <input type="range" min={1} max={16} value={gb} onChange={(e) => setGb(Number(e.target.value))} className="w-full accent-[#1640a6]" />
          </div>
        </section>
      </div>

      <section className="sketch-card p-5 sm:p-6 space-y-2.5 text-sm font-medium text-slate-700">
        <h2 className="text-lg font-bold text-[#0f2e7a]">3. Mạng máy tính, Internet &amp; World Wide Web</h2>
        <p>– <strong>3 thành phần mạng máy tính:</strong> ① Thiết bị đầu cuối (máy tính, điện thoại, máy in…) · ② Thiết bị kết nối (switch, router, cáp mạng, sóng Wi-Fi…) · ③ Phần mềm mạng.</p>
        <p>– <strong>Internet:</strong> Mạng toàn cầu kết nối hàng tỉ máy tính, KHÔNG thuộc quyền sở hữu của riêng cá nhân hay quốc gia nào.</p>
        <p>– <strong>WWW (World Wide Web):</strong> Mạng lưới các website liên kết bằng <strong>siêu liên kết (hyperlink)</strong>. Truy cập bằng <strong>trình duyệt web</strong> (Chrome, Edge, Firefox, Safari) và tìm kiếm hiệu quả bằng <strong>từ khoá ngắn gọn, chính xác</strong> (đặt trong ngoặc kép “…” để tìm đúng cụm từ).</p>
      </section>
    </div>
  );
};
