import React, { useState } from 'react';
import { ArrowRight, BookOpen, Heart, Music2 } from 'lucide-react';
import { BomMascot } from './BomMascot';

interface WelcomeScreenProps {
  initialName: string;
  musicEnabled: boolean;
  subjectCount: number;
  totalQuestions: number;
  onStart: (name: string) => void;
  onToggleMusic: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  initialName,
  musicEnabled,
  subjectCount,
  totalQuestions,
  onStart,
  onToggleMusic,
}) => {
  const [name, setName] = useState(initialName);
  const trimmed = name.trim();
  const canStart = trimmed.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canStart) return;
    onStart(trimmed);
  };

  return (
    <main className="min-h-[calc(100vh-4.5rem)] flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
      <div className="w-full max-w-4xl rainbow-frame animate-pop-in">
        <div className="bg-white rounded-[calc(1.5rem-2.5px)] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1d4ed8]">
                <Heart className="w-4 h-4 fill-[#2563eb] text-[#2563eb] shrink-0" />
                <span>Bản quyền: From teachers with love!</span>
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0f2e7a] leading-[1.15] text-balance">
                Ôn tập HK1 lớp 6
              </h1>
              <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed max-w-xl">
                Học nhẹ nhàng cùng bạn <span className="font-bold text-[#0f2e7a]">Học trò chăm học</span> —
                đầy đủ 9 môn theo đề cương và sách giáo khoa Kết nối tri thức, có sổ tay bí kíp trực quan,
                3 bài bổ trợ mỗi khi làm sai và giấy chứng nhận khi đạt từ 50%.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="student-name-input"
                  className="block text-sm font-bold text-[#0f2e7a]"
                >
                  Nhập họ tên của bạn
                </label>
                <input
                  id="student-name-input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nhập họ tên của bạn..."
                  autoComplete="name"
                  maxLength={60}
                  className="w-full h-13 px-4 rounded-2xl bg-white border-2 border-[#0f2e7a]/22 text-base sm:text-lg font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1640a6] focus:ring-4 focus:ring-[#2563eb]/15 transition-all"
                />
                {!canStart && (
                  <p className="text-xs font-medium text-slate-500">
                    Gõ họ tên xong nút “Bắt đầu” sẽ sáng lên ngay (tên cũng dùng để ghi lên giấy chứng nhận của con).
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={!canStart}
                  className="btn-bouncy btn-cobalt-primary inline-flex items-center justify-center gap-2 h-13 px-8 rounded-2xl text-base font-bold whitespace-nowrap"
                >
                  <span>Bắt đầu</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={onToggleMusic}
                  className="btn-bouncy inline-flex items-center gap-2 h-12 px-4 rounded-2xl text-sm font-bold text-[#0f2e7a] bg-blue-50/90 border border-[#1640a6]/22 hover:bg-blue-50 whitespace-nowrap"
                >
                  <Music2 className="w-4 h-4" />
                  <span>{musicEnabled ? 'Đang phát nhạc chill' : 'Mở nhạc nền chill'}</span>
                </button>
              </div>
            </form>

            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-semibold text-slate-500">
              <span className="inline-flex items-center gap-1.5 text-[#0f2e7a] font-bold">
                <BookOpen className="w-4 h-4" />
                {subjectCount} đề cương chính thức
              </span>
              <span aria-hidden="true">·</span>
              <span className="num-tabular">{totalQuestions} câu hỏi chuẩn SGK KNTT</span>
              <span aria-hidden="true">·</span>
              <span className="num-tabular">Có bài bổ trợ củng cố</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
            <div className="relative w-full max-w-[290px] flex flex-col items-center">
              <div
                className="w-60 h-60 sm:w-68 sm:h-68 rounded-full flex items-center justify-center"
                style={{
                  background:
                    'radial-gradient(circle, rgba(219, 234, 254, 0.92) 0%, rgba(239, 246, 255, 0.72) 58%, rgba(255, 255, 255, 0) 74%)',
                }}
              >
                <BomMascot
                  pose="welcome"
                  bobbing
                  className="w-52 h-52 sm:w-60 sm:h-60"
                />
              </div>

              <div className="sticky-note px-4 py-3 -mt-2 max-w-[260px]">
                <div className="sticky-note-tape" aria-hidden="true" />
                <p className="text-sm font-bold text-[#0f2e7a] leading-snug pt-1">
                  {canStart
                    ? `Chào ${trimmed}! Sẵn sàng cùng Học trò chăm học chinh phục cả ${subjectCount} môn HK1 chưa nào?`
                    : 'Xin chào! Tớ là Học trò chăm học, rất vui được học cùng bạn!'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
