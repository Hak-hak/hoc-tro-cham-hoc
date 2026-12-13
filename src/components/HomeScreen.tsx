import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  Check,
  Compass,
  Cpu,
  Feather,
  FileText,
  FlaskConical,
  HeartHandshake,
  Landmark,
  Languages,
  Layers,
  Monitor,
  Pencil,
} from 'lucide-react';
import { BestScoreRecord, SavedQuizSession, SubjectConfig, SubjectId } from '../types';
import { getPracticeModeById, getSubjectSplitSummary } from '../utils/practiceModes';
import { BomMascot } from './BomMascot';

interface HomeScreenProps {
  studentName: string;
  subjects: SubjectConfig[];
  bestScores: Partial<Record<SubjectId, BestScoreRecord>>;
  sessions: Partial<Record<SubjectId, SavedQuizSession>>;
  onUpdateName: (newName: string) => void;
  onOpenSubjectPicker: (subjectId: SubjectId) => void;
  onStartQuiz: (subjectId: SubjectId, resume: boolean) => void;
  onOpenNotebook: (subjectId?: SubjectId) => void;
  onOpenCertificate: (subjectId?: SubjectId) => void;
  onPreviewPdf: (subject: SubjectConfig) => void;
  onOpenUnavailable: (subject: SubjectConfig) => void;
}

const SUBJECT_ICON: Record<SubjectId, React.ReactNode> = {
  math: <Calculator className="w-6 h-6 text-[#0f2e7a]" />,
  literature: <Feather className="w-6 h-6 text-[#1d4ed8]" />,
  english: <Languages className="w-6 h-6 text-[#0369a1]" />,
  science: <FlaskConical className="w-6 h-6 text-[#047857]" />,
  history: <Landmark className="w-6 h-6 text-[#b45309]" />,
  geography: <Compass className="w-6 h-6 text-[#0f766e]" />,
  tech: <Cpu className="w-6 h-6 text-[#1e40af]" />,
  informatics: <Monitor className="w-6 h-6 text-[#4338ca]" />,
  civics: <HeartHandshake className="w-6 h-6 text-[#7c3aed]" />,
};

export const HomeScreen: React.FC<HomeScreenProps> = ({
  studentName,
  subjects,
  bestScores,
  sessions,
  onUpdateName,
  onOpenSubjectPicker,
  onStartQuiz,
  onOpenNotebook,
  onOpenCertificate,
  onPreviewPdf,
  onOpenUnavailable,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(studentName);

  const earnedCount = subjects.filter((s) => (bestScores[s.id]?.percent ?? 0) >= 50).length;
  const availableCount = subjects.filter((s) => s.available).length;
  const totalQuestions = subjects.reduce((sum, s) => sum + s.questions.length, 0);

  const commitName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftName.trim();
    if (cleaned) {
      onUpdateName(cleaned);
    } else {
      setDraftName(studentName);
    }
    setEditingName(false);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-10 space-y-8 sm:space-y-10">
      <section className="rainbow-frame">
        <div className="bg-white rounded-[calc(1.5rem-2.5px)] px-6 py-6 sm:px-9 sm:py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-center md:text-left max-w-2xl">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs sm:text-sm font-semibold text-slate-500">
              <span>Năm học 2026 – 2027</span>
              <span aria-hidden="true">·</span>
              <span>Kết nối tri thức</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0f2e7a] font-bold num-tabular">
                Chứng nhận: {earnedCount}/{availableCount} môn
              </span>
            </div>

            {editingName ? (
              <form onSubmit={commitName} className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  maxLength={60}
                  autoFocus
                  aria-label="Sửa họ tên học sinh"
                  className="h-11 px-3.5 rounded-xl bg-white border-2 border-[#1640a6] text-lg font-bold text-slate-800 focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-1.5 h-11 px-4 rounded-xl text-sm font-bold whitespace-nowrap"
                >
                  <Check className="w-4 h-4" />
                  Lưu tên
                </button>
              </form>
            ) : (
              <div className="flex flex-wrap items-baseline justify-center md:justify-start gap-2.5">
                <h1 className="text-2xl sm:text-4xl font-bold text-[#0f2e7a] tracking-tight text-balance">
                  Chào <span className="text-[#1d4ed8]">{studentName}</span>, cùng ôn bài nào!
                </h1>
                <button
                  type="button"
                  onClick={() => {
                    setDraftName(studentName);
                    setEditingName(true);
                  }}
                  aria-label="Đổi tên học sinh"
                  title="Đổi tên học sinh"
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#0f2e7a] transition-colors whitespace-nowrap"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Đổi tên
                </button>
              </div>
            )}

            <p className="text-sm sm:text-base font-medium text-slate-600 leading-relaxed">
              Đủ trọn bộ <strong className="text-[#0f2e7a]">{availableCount} môn học kì I lớp 6</strong> ({totalQuestions} câu hỏi)
              kèm giải thích chi tiết theo sách giáo khoa Kết nối tri thức và Sổ tay bí kíp của Học trò chăm học.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenNotebook('math')}
                className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-2 h-11 px-5 rounded-2xl text-sm font-bold whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                Mở sổ tay bí kíp
              </button>
              <button
                type="button"
                onClick={() => onOpenCertificate()}
                className="btn-bouncy inline-flex items-center gap-2 h-11 px-5 rounded-2xl text-sm font-bold text-[#0f2e7a] bg-white border border-[#1640a6]/30 hover:border-[#0f2e7a] hover:bg-blue-50/50 whitespace-nowrap"
              >
                <Award className="w-4 h-4 text-[#f59e0b]" />
                {earnedCount > 0 ? `Xem chứng nhận (${earnedCount})` : 'Xem mẫu chứng nhận'}
              </button>
            </div>
          </div>

          <BomMascot pose="study" bobbing className="w-36 h-36 sm:w-44 sm:h-44" />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0f2e7a]">
              Chọn môn ôn tập học kì I ({subjects.length} môn)
            </h2>
            <p className="text-sm font-medium text-slate-500">
              Toán · Ngữ văn · Tiếng Anh · KHTN · Lịch sử · Địa lí · Công nghệ · Tin học · GDCD
            </p>
          </div>
          <p className="text-xs font-semibold text-[#1d4ed8]">
            Đáp án &amp; giải thích chuẩn SGK Kết nối tri thức lớp 6
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjects.map((subject, idx) => {
            const best = bestScores[subject.id];
            const session = sessions[subject.id];
            const checkedInSession = session
              ? Object.values(session.answers).filter((a) => a.checked).length
              : 0;
            const hasResume =
              subject.available &&
              session &&
              checkedInSession > 0 &&
              checkedInSession < subject.questions.length;
            const lastMode = session?.modeId
              ? getPracticeModeById(subject, session.modeId)
              : undefined;
            const unlockedCert = (best?.percent ?? 0) >= 50;
            const splitSummary = getSubjectSplitSummary(subject);

            return (
              <article
                key={subject.id}
                className={`sketch-card p-5 flex flex-col justify-between gap-4 transition-transform duration-200 ${
                  subject.available ? 'hover:-translate-y-1' : 'opacity-90'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-11 h-11 rounded-2xl ${subject.softBgClass} border border-[#0f2e7a]/10 flex items-center justify-center shrink-0`}
                      >
                        {SUBJECT_ICON[subject.id]}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-500 num-tabular">
                          Môn {idx + 1} · {subject.outlineTitle}
                        </p>
                        <h3 className="text-lg font-bold text-[#0f2e7a] leading-snug truncate">
                          {subject.name}
                        </h3>
                      </div>
                    </div>

                    {best && (
                      <div className="text-right shrink-0 num-tabular">
                        <p className="text-base font-bold text-[#0f2e7a]">
                          {best.score}/{best.total}
                        </p>
                        <p className="text-xs font-bold text-[#059669]">
                          {best.percent}%
                        </p>
                      </div>
                    )}
                  </div>

                  <p className="text-sm font-medium text-slate-600 leading-relaxed line-clamp-2">
                    {subject.subtitle}
                  </p>

                  <div className="space-y-1">
                    <p className="text-xs font-bold text-[#1640a6] num-tabular">
                      {subject.countSummary}
                    </p>
                    {splitSummary && (
                      <p className="text-xs font-semibold text-slate-500 leading-snug">
                        {splitSummary}
                      </p>
                    )}
                  </div>

                  {subject.partialNote && (
                    <p className="text-xs font-medium text-slate-500">
                      Lưu ý: {subject.partialNote}
                    </p>
                  )}

                  {subject.available && (best || hasResume) && (
                    <div className="space-y-1.5 pt-1">
                      <div className="h-2 w-full rounded-full bg-blue-50 overflow-hidden">
                        <div
                          className="h-full rounded-full rainbow-vivid transition-all duration-500"
                          style={{
                            width: `${
                              hasResume
                                ? Math.round((checkedInSession / subject.questions.length) * 100)
                                : best?.percent ?? 0
                            }%`,
                          }}
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500 num-tabular">
                        <span className="truncate">
                          {hasResume
                            ? `Đang ôn (${checkedInSession}/${subject.questions.length})${
                                lastMode && lastMode.id !== 'all' ? ` · ${lastMode.shortTitle}` : ''
                              }`
                            : unlockedCert
                            ? 'Đã mở khóa chứng nhận'
                            : 'Cần từ 50% nhận chứng nhận'}
                        </span>
                        {unlockedCert && (
                          <button
                            type="button"
                            onClick={() => onOpenCertificate(subject.id)}
                            className="text-[#1640a6] hover:text-[#0f2e7a] underline underline-offset-2 font-bold whitespace-nowrap shrink-0"
                          >
                            Chứng nhận
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                  {subject.available ? (
                    <>
                      <div className="flex items-center gap-1.5">
                        {hasResume ? (
                          <>
                            <button
                              type="button"
                              onClick={() => onStartQuiz(subject.id, true)}
                              className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl text-sm font-bold whitespace-nowrap"
                            >
                              <span>Tiếp tục</span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenSubjectPicker(subject.id)}
                              title="Chọn phần / dạng câu hỏi"
                              className="btn-bouncy inline-flex items-center gap-1 h-10 px-3 rounded-xl border border-[#1640a6]/30 text-xs font-bold text-[#0f2e7a] bg-blue-50/70 hover:bg-blue-100/70 whitespace-nowrap"
                            >
                              <Layers className="w-3.5 h-3.5 text-[#1640a6]" />
                              <span>Chọn dạng</span>
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onOpenSubjectPicker(subject.id)}
                            className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-1.5 h-10 px-4 rounded-xl text-sm font-bold whitespace-nowrap"
                          >
                            <span>Chọn phần &amp; Làm bài</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
                        <button
                          type="button"
                          onClick={() => onOpenNotebook(subject.id)}
                          className="inline-flex items-center gap-1 hover:text-[#0f2e7a] transition-colors whitespace-nowrap"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-[#1640a6]" />
                          Sổ tay
                        </button>
                        {subject.pdfPath && (
                          <button
                            type="button"
                            onClick={() => onPreviewPdf(subject)}
                            className="inline-flex items-center gap-1 hover:text-[#1d4ed8] transition-colors whitespace-nowrap"
                          >
                            <FileText className="w-3.5 h-3.5 text-[#0284c7]" />
                            PDF gốc
                          </button>
                        )}
                      </div>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenUnavailable(subject)}
                      className="btn-bouncy inline-flex items-center gap-2 h-10 px-4 rounded-xl text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200/80 whitespace-nowrap"
                    >
                      <span>Xem trạng thái đề cương</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <footer className="pt-2 pb-6 text-center text-xs sm:text-sm font-semibold text-slate-500">
        Ôn tập HK1 lớp 6 cùng Học trò chăm học · Bản quyền: From teachers with love!
      </footer>
    </main>
  );
};
