import React from 'react';
import { DiagramId } from '../types';

interface QuestionDiagramProps {
  id: DiagramId;
}

export const QuestionDiagram: React.FC<QuestionDiagramProps> = ({ id }) => {
  switch (id) {
    case 'math-q24':
      return (
        <div className="bg-blue-50/40 rounded-2xl border border-[#1640a6]/15 p-4 overflow-x-auto">
          <svg
            viewBox="0 0 650 168"
            className="w-full max-w-2xl mx-auto h-auto"
            role="img"
            aria-label="4 hình phẳng: Hình 1 hình vuông cạnh 4 cm, Hình 2 hình bình hành đáy 5 cm cao 2 cm, Hình 3 hình chữ nhật 4 cm x 3 cm, Hình 4 hình thoi hai đường chéo 6 cm và 3 cm"
          >
            {/* Hình 1: Hình vuông cạnh 4 cm (S = 16 cm²) */}
            <g transform="translate(18, 18)">
              <rect x="20" y="16" width="76" height="76" fill="#dbeafe" stroke="#0f2e7a" strokeWidth="2.4" />
              <text x="58" y="110" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f2e7a">4 cm</text>
              <text x="58" y="135" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1d4ed8">Hình 1</text>
            </g>

            {/* Hình 2: Hình bình hành đáy 5 cm, cao 2 cm (S = 10 cm²) */}
            <g transform="translate(160, 18)">
              <polygon points="32,40 132,40 112,86 12,86" fill="#dbeafe" stroke="#0f2e7a" strokeWidth="2.4" />
              <line x1="32" y1="40" x2="32" y2="86" stroke="#ea580c" strokeWidth="1.8" strokeDasharray="4 3" />
              <rect x="32" y="76" width="9" height="10" fill="none" stroke="#ea580c" strokeWidth="1.6" />
              <text x="38" y="66" fontSize="12" fontWeight="700" fill="#ea580c">2 cm</text>
              <text x="64" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f2e7a">5 cm</text>
              <text x="72" y="135" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1d4ed8">Hình 2</text>
            </g>

            {/* Hình 3: Hình chữ nhật 4 cm x 3 cm (S = 12 cm²) */}
            <g transform="translate(335, 18)">
              <rect x="14" y="24" width="84" height="64" fill="#dbeafe" stroke="#0f2e7a" strokeWidth="2.4" />
              <text x="56" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f2e7a">4 cm</text>
              <text x="106" y="60" textAnchor="start" fontSize="13" fontWeight="700" fill="#0f2e7a">3 cm</text>
              <text x="56" y="135" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1d4ed8">Hình 3</text>
            </g>

            {/* Hình 4: Hình thoi hai đường chéo 6 cm và 3 cm (S = 9 cm²) */}
            <g transform="translate(500, 18)">
              <polygon points="62,20 120,56 62,92 4,56" fill="#dbeafe" stroke="#0f2e7a" strokeWidth="2.4" />
              <line x1="4" y1="56" x2="120" y2="56" stroke="#ea580c" strokeWidth="1.6" strokeDasharray="4 3" />
              <line x1="62" y1="20" x2="62" y2="92" stroke="#ea580c" strokeWidth="1.6" strokeDasharray="4 3" />
              <text x="92" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ea580c">6 cm</text>
              <text x="68" y="36" fontSize="12" fontWeight="700" fill="#ea580c">3 cm</text>
              <text x="62" y="135" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1d4ed8">Hình 4</text>
            </g>
          </svg>
        </div>
      );

    case 'math-b22':
      return (
        <div className="bg-blue-50/40 rounded-2xl border border-[#1640a6]/15 p-4">
          <svg
            viewBox="0 0 360 140"
            className="w-full max-w-sm mx-auto h-auto"
            role="img"
            aria-label="Thửa ruộng hình bình hành cạnh 100 m và chiều cao 50 m"
          >
            <polygon points="75,24 305,24 265,108 35,108" fill="#dbeafe" stroke="#0f2e7a" strokeWidth="2.5" />
            <line x1="75" y1="24" x2="75" y2="108" stroke="#ea580c" strokeWidth="2" strokeDasharray="5 4" />
            <rect x="75" y="96" width="12" height="12" fill="none" stroke="#ea580c" strokeWidth="1.8" />
            <text x="84" y="70" fontSize="14" fontWeight="700" fill="#ea580c">h = 50 m</text>
            <text x="160" y="128" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f2e7a">Đáy a = 100 m</text>
          </svg>
        </div>
      );

    case 'math-b23':
      return (
        <div className="bg-blue-50/40 rounded-2xl border border-[#1640a6]/15 p-4">
          <svg
            viewBox="0 0 280 265"
            className="w-full max-w-[260px] mx-auto h-auto"
            role="img"
            aria-label="Mặt nước bể bơi hình chữ L đứng: cạnh trái 15 m, đáy 6 m, cạnh phải 12 m, cạnh trên 4 m, góc khuyết 2 m x 3 m"
          >
            {/* Portrait L-shape: width 6m (120px -> x: 80..200), height 15m (195px -> y: 35..230). Top-right notch 2m (40px) x 3m (39px) */}
            <path
              d="M80,35 L160,35 L160,74 L200,74 L200,230 L80,230 Z"
              fill="#bae6fd"
              stroke="#0f2e7a"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {/* Dashed lines showing removed top-right 2m x 3m corner */}
            <line x1="160" y1="35" x2="200" y2="35" stroke="#64748b" strokeWidth="1.6" strokeDasharray="4 4" />
            <line x1="200" y1="35" x2="200" y2="74" stroke="#64748b" strokeWidth="1.6" strokeDasharray="4 4" />
            {/* Labels matching official PDF */}
            <text x="120" y="25" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f2e7a">4 m</text>
            <text x="148" y="60" textAnchor="end" fontSize="13" fontWeight="700" fill="#ea580c">3 m</text>
            <text x="180" y="90" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ea580c">2 m</text>
            <text x="212" y="156" textAnchor="start" fontSize="13" fontWeight="700" fill="#0f2e7a">12 m</text>
            <text x="68" y="138" textAnchor="end" fontSize="13" fontWeight="700" fill="#0f2e7a">15 m</text>
            <text x="140" y="250" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f2e7a">6 m</text>
          </svg>
        </div>
      );

    case 'math-b27':
      return (
        <div className="bg-blue-50/40 rounded-2xl border border-[#1640a6]/15 p-4">
          <svg
            viewBox="0 0 360 155"
            className="w-full max-w-sm mx-auto h-auto"
            role="img"
            aria-label="Chụp đèn 4 mặt hình thang cân: đáy bé 10 cm, đáy lớn 20 cm, cạnh bên 13 cm, chiều cao 12 cm"
          >
            <polygon points="115,24 235,24 290,124 60,124" fill="#fef3c7" stroke="#0f2e7a" strokeWidth="2.5" />
            <line x1="115" y1="24" x2="115" y2="124" stroke="#ea580c" strokeWidth="1.8" strokeDasharray="4 3" />
            <rect x="115" y="113" width="11" height="11" fill="none" stroke="#ea580c" strokeWidth="1.6" />
            <text x="175" y="18" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f2e7a">Đáy bé = 10 cm</text>
            <text x="175" y="144" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f2e7a">Đáy lớn = 20 cm</text>
            <text x="123" y="80" fontSize="13" fontWeight="700" fill="#ea580c">h = 12 cm</text>
            <text x="278" y="75" fontSize="13" fontWeight="700" fill="#1d4ed8">13 cm</text>
            <text x="58" y="75" textAnchor="end" fontSize="13" fontWeight="700" fill="#1d4ed8">13 cm</text>
          </svg>
        </div>
      );

    case 'en-sign-88':
      return (
        <div className="flex justify-center">
          <div className="w-56 rounded-2xl bg-white border-2 border-emerald-700 overflow-hidden shadow-sm">
            <div className="bg-emerald-600 text-white text-center py-1.5 px-3">
              <p className="text-sm font-extrabold tracking-wider uppercase">THINK GREEN</p>
            </div>
            <div className="p-3 flex items-center justify-between gap-2">
              <div className="text-center flex-1 space-y-1">
                <p className="text-[11px] font-extrabold text-slate-900 leading-tight uppercase">
                  PLEASE TURN OFF THE TAPS AFTER USE.
                </p>
                <p className="text-xs font-extrabold text-emerald-700 uppercase">SAVE WATER!</p>
              </div>
              <svg viewBox="0 0 70 80" className="w-12 h-14 shrink-0" role="img" aria-label="Turn off tap icon">
                <rect x="8" y="20" width="34" height="10" rx="4" fill="#0f172a" />
                <rect x="34" y="20" width="11" height="22" rx="3" fill="#0f172a" />
                <rect x="18" y="10" width="18" height="6" rx="2" fill="#0f172a" />
                <rect x="25" y="15" width="4" height="6" fill="#0f172a" />
                <path d="M40 48 C40 48 33 58 33 63 A7 7 0 0 0 47 63 C47 58 40 48 40 48 Z" fill="#0f172a" />
              </svg>
            </div>
          </div>
        </div>
      );

    case 'en-sign-89':
      return (
        <div className="flex justify-center">
          <div className="inline-flex flex-col items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-50 border-2 border-slate-300 shadow-sm">
            <svg viewBox="0 0 110 110" className="w-20 h-20" role="img" aria-label="No Food or Drink in this area">
              <circle cx="55" cy="55" r="46" fill="#fff" stroke="#dc2626" strokeWidth="8" />
              {/* Drink cup */}
              <path d="M30 42 H48 L45 72 H33 Z" fill="#0f172a" />
              <line x1="39" y1="30" x2="43" y2="42" stroke="#0f172a" strokeWidth="3" />
              {/* Burger */}
              <path d="M54 55 C54 46 80 46 80 55 Z" fill="#0f172a" />
              <rect x="53" y="58" width="28" height="5" rx="2" fill="#0f172a" />
              <rect x="54" y="66" width="26" height="7" rx="3" fill="#0f172a" />
              <line x1="22" y1="22" x2="88" y2="88" stroke="#dc2626" strokeWidth="8" />
            </svg>
            <div className="text-center leading-tight">
              <p className="text-xs font-extrabold tracking-wider text-slate-900 uppercase">NO FOOD OR DRINK</p>
              <p className="text-[11px] font-bold text-slate-700 uppercase">IN THIS AREA</p>
            </div>
          </div>
        </div>
      );

    case 'en-sign-90':
      return (
        <div className="flex justify-center">
          <div className="w-52 rounded-xl bg-white border-2 border-[#0f2e7a] overflow-hidden shadow-sm">
            <div className="bg-[#1640a6] text-white text-center py-1 px-3">
              <p className="text-base font-extrabold tracking-widest uppercase">NOTICE</p>
            </div>
            <div className="p-3 flex items-center justify-between gap-2">
              <div className="text-left leading-tight">
                <p className="text-sm font-extrabold text-slate-900 uppercase">KEEP AREA</p>
                <p className="text-sm font-extrabold text-slate-900 uppercase">CLEAN</p>
              </div>
              <svg viewBox="0 0 40 60" className="w-8 h-12 shrink-0" role="img" aria-label="Broom icon">
                <line x1="20" y1="4" x2="20" y2="34" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
                <polygon points="12,34 28,34 34,56 6,56" fill="#0f172a" />
              </svg>
            </div>
          </div>
        </div>
      );

    case 'en-sign-91':
      return (
        <div className="flex justify-center">
          <div className="w-52 rounded-xl bg-white border-2 border-[#0f2e7a] overflow-hidden shadow-sm text-center">
            <div className="bg-[#0f2e7a] text-white py-2.5 px-3 leading-tight">
              <p className="text-sm font-extrabold tracking-wide uppercase">PLEASE</p>
              <p className="text-sm font-extrabold tracking-wide uppercase">KEEP QUIET</p>
            </div>
            <div className="py-2.5 px-3 bg-white leading-tight">
              <p className="text-sm font-extrabold text-[#0f2e7a] uppercase">IN THE</p>
              <p className="text-sm font-extrabold text-[#0f2e7a] uppercase">LIBRARY</p>
            </div>
          </div>
        </div>
      );

    case 'en-sign-13':
      return (
        <div className="flex justify-center">
          <div className="w-44 rounded-2xl bg-[#facc15] border-[3px] border-slate-900 overflow-hidden shadow-sm text-center">
            <div className="bg-slate-900 text-[#facc15] py-1.5 px-3">
              <p className="text-base font-extrabold tracking-widest uppercase">SLOW</p>
            </div>
            <div className="py-2.5 px-3 flex flex-col items-center gap-1.5">
              <svg viewBox="0 0 100 50" className="w-24 h-12" role="img" aria-label="Kids playing icon">
                {/* Kid 1 running */}
                <circle cx="30" cy="11" r="5" fill="#0f172a" />
                <path d="M30 16 L28 31 L19 42 M28 31 L38 40 M20 22 L39 20" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" fill="none" />
                {/* Kid 2 running */}
                <circle cx="68" cy="13" r="5" fill="#0f172a" />
                <path d="M68 18 L66 32 L57 42 M66 32 L77 41 M58 24 L78 23" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" fill="none" />
              </svg>
              <p className="text-xs font-extrabold text-slate-900 leading-tight uppercase">
                KIDS<br />PLAYING
              </p>
            </div>
          </div>
        </div>
      );

    case 'en-sign-14':
      return (
        <div className="flex justify-center">
          <div className="inline-flex flex-col items-center gap-1 px-6 py-4 rounded-xl bg-white border-2 border-slate-800 shadow-sm text-center">
            <p className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">LIBRARY HOURS</p>
            <p className="text-xs font-extrabold text-slate-900 uppercase">OPEN</p>
            <p className="text-xs sm:text-sm font-bold text-slate-800">9A.M TILL 5.30 P.M WEEKDAYS</p>
            <p className="text-xs sm:text-sm font-bold text-slate-800">9.30A.M TILL 1 P.M SATURDAY</p>
          </div>
        </div>
      );
  }
};
