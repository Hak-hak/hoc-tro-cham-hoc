import React, { useState } from 'react';
import { ArrowRight, Download, Heart, Home, Lock, Printer } from 'lucide-react';
import { BestScoreRecord, SubjectConfig, SubjectId } from '../types';
import { useCapability } from '../utils/platform';
import { downloadCertificatePng, getCertificateTier } from '../utils/certificateCanvas';
import { sound } from '../utils/sound';
import { BomMascot } from './BomMascot';

interface CertificateViewProps {
  studentName: string;
  subjects: SubjectConfig[];
  bestScores: Partial<Record<SubjectId, BestScoreRecord>>;
  initialSubjectId?: SubjectId;
  onStartQuiz: (subjectId: SubjectId) => void;
  onGoHome: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  studentName,
  subjects,
  bestScores,
  initialSubjectId,
  onStartQuiz,
  onGoHome,
}) => {
  const gradable = subjects.filter((s) => s.available);
  const firstEarned = gradable.find((s) => (bestScores[s.id]?.percent ?? 0) >= 50);
  const [selectedId, setSelectedId] = useState<SubjectId>(
    initialSubjectId && gradable.some((s) => s.id === initialSubjectId)
      ? initialSubjectId
      : firstEarned?.id ?? gradable[0].id
  );
  const [downloading, setDownloading] = useState(false);
  const downloads = useCapability('downloads');

  const subject = gradable.find((s) => s.id === selectedId) ?? gradable[0];
  const record = bestScores[subject.id];
  const unlocked = Boolean(record && record.percent >= 50);
  const tier = getCertificateTier(record?.percent ?? 100);
  const dateLabel = record
    ? new Date(record.completedAt).toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : new Date().toLocaleDateString('vi-VN');

  const handleDownload = async () => {
    if (!record || !unlocked) return;
    sound.playSoftPop();
    setDownloading(true);
    try {
      await downloadCertificatePng(downloads, {
        studentName,
        subjectTitle: subject.outlineTitle,
        score: record.score,
        total: record.total,
        percent: record.percent,
        dateLabel,
      });
    } catch {
      // The viewer declined the save.
    } finally {
      setDownloading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-7 sm:py-10 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 no-print">
        <div className="space-y-1">
          <p className="text-xs sm:text-sm font-bold text-[#1d4ed8]">
            Đạt từ 50% trở lên để mở khóa giấy chứng nhận
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2e7a]">
            Góc chứng nhận của {studentName}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onGoHome();
          }}
          className="btn-bouncy inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-white border border-slate-200 text-sm font-bold text-[#0f2e7a] whitespace-nowrap"
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </button>
      </header>

      <div
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-blue-50/80 border border-[#1640a6]/15 no-print"
        role="tablist"
        aria-label="Chọn môn chứng nhận"
      >
        {gradable.map((s) => {
          const rec = bestScores[s.id];
          const ok = (rec?.percent ?? 0) >= 50;
          const active = s.id === selectedId;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                sound.playClick();
                setSelectedId(s.id);
              }}
              className={`h-9 px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap num-tabular ${
                active ? 'bg-[#0f2e7a] text-white shadow-sm' : 'text-slate-600 hover:text-[#0f2e7a]'
              }`}
            >
              {s.outlineTitle} {ok && rec ? `· ${rec.percent}%` : ''}
            </button>
          );
        })}
      </div>

      {unlocked && record ? (
        <div className="space-y-5 animate-pop-in">
          <section className="rainbow-frame p-2 sm:p-3 print-certificate-sheet">
            <div className="bg-white rounded-[1.25rem] p-5 sm:p-8 md:p-10 paper-canvas">
              <div className="sketch-dashed p-6 sm:p-10 text-center space-y-6 bg-white/95">
                <div className="space-y-2">
                  <p className="text-xs sm:text-sm font-bold tracking-wider text-[#1640a6]">
                    CHƯƠNG TRÌNH ÔN TẬP CUỐI HỌC KÌ I · LỚP 6 (2026 – 2027)
                  </p>
                  <h2 className="text-3xl sm:text-5xl font-bold text-[#0f2e7a] tracking-tight">
                    GIẤY CHỨNG NHẬN
                  </h2>
                  <div className="h-1.5 w-48 sm:w-64 mx-auto rounded-full rainbow-vivid" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <p className="text-sm sm:text-base font-semibold text-slate-600">
                    Trân trọng khen ngợi em học sinh
                  </p>
                  <p className="text-3xl sm:text-5xl font-bold text-[#1640a6] pb-2 border-b-2 border-[#1640a6]/35 inline-block px-6">
                    {studentName}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-base sm:text-xl font-semibold text-slate-800">
                    Đã hoàn thành xuất sắc đề cương môn{' '}
                    <strong className="text-[#0f2e7a]">{subject.outlineTitle}</strong>
                  </p>
                  <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-6 py-3 rounded-2xl bg-blue-50 border-2 border-[#0f2e7a] text-[#0f2e7a] font-bold text-base sm:text-xl num-tabular">
                    <span>
                      Kết quả: {record.score}/{record.total} câu ({record.percent}%)
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#1d4ed8]">{tier.title}</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base font-semibold text-slate-700 max-w-2xl mx-auto leading-relaxed italic">
                  “{tier.praise}”
                </p>

                <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 items-center gap-6">
                  <div className="flex justify-center">
                    <BomMascot pose="graduate" className="w-32 h-32 sm:w-36 sm:h-36" />
                  </div>

                  <div className="flex justify-center">
                    <svg viewBox="0 0 120 136" className="w-24 h-28" role="img" aria-label={`Huy chương ${record.percent}%`}>
                      <path d="M40 76 L26 128 L46 116 L58 130 L64 80 Z" fill="#1d4ed8" />
                      <path d="M80 76 L94 128 L74 116 L62 130 L56 80 Z" fill="#0f2e7a" />
                      <circle cx="60" cy="54" r="42" fill="#fde047" stroke="#d97706" strokeWidth="4" />
                      <circle cx="60" cy="54" r="33" fill="none" stroke="#b45309" strokeWidth="1.5" strokeDasharray="4 3" />
                      <text x="60" y="61" textAnchor="middle" fontSize="21" fontWeight="700" fill="#0f2e7a">
                        {record.percent}%
                      </text>
                    </svg>
                  </div>

                  <div className="space-y-1 text-center">
                    <p className="text-xs font-semibold text-slate-500 num-tabular">
                      Ngày hoàn thành: {dateLabel}
                    </p>
                    <p className="text-sm font-bold text-[#0f2e7a]">Người trao tặng &amp; cổ vũ</p>
                    <p className="text-xl font-bold text-[#1d4ed8] inline-flex items-center gap-1 justify-center">
                      <Heart className="w-4 h-4 fill-[#2563eb] text-[#2563eb]" />
                      <span>From teachers with love!</span>
                    </p>
                    <p className="text-xs font-semibold text-slate-500">
                      Cùng bạn Học trò chăm học
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-center gap-3 no-print">
            <button
              type="button"
              disabled={downloading}
              onClick={handleDownload}
              className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-2 h-12 px-7 rounded-2xl text-sm sm:text-base font-bold whitespace-nowrap"
            >
              <Download className="w-5 h-5" />
              <span>{downloading ? 'Đang tạo ảnh PNG...' : 'Tải chứng nhận (PNG)'}</span>
            </button>
          </div>
        </div>
      ) : (
        <section className="sketch-card p-8 sm:p-12 text-center space-y-5 animate-pop-in">
          <div className="flex justify-center">
            <BomMascot pose="graduate" className="w-36 h-36 opacity-85" />
          </div>
          <div className="space-y-2 max-w-lg mx-auto">
            <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1d4ed8]">
              <Lock className="w-4 h-4" />
              <span>Chưa mở khóa chứng nhận môn {subject.outlineTitle}</span>
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0f2e7a]">
              Đạt từ 50% trở lên để rinh giấy khen của thầy cô nhé!
            </h2>
            <p className="text-sm sm:text-base font-medium text-slate-600 num-tabular">
              {record
                ? `Điểm cao nhất hiện tại của con là ${record.score}/${record.total} (${record.percent}%). Cố thêm chút nữa là mở khóa rồi!`
                : `Con cần trả lời đúng tối thiểu ${Math.ceil(subject.questions.length * 0.5)}/${subject.questions.length} câu trong đề cương ${subject.outlineTitle}.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.playSoftPop();
              onStartQuiz(subject.id);
            }}
            className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-2 h-12 px-7 rounded-2xl text-sm sm:text-base font-bold whitespace-nowrap"
          >
            <span>Làm bài {subject.outlineTitle} ngay</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </section>
      )}
    </main>
  );
};
