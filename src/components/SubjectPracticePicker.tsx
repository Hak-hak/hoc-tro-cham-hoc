import React, { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  FileText,
  Layers,
  ListChecks,
  PenLine,
  RotateCcw,
  TextCursorInput,
} from 'lucide-react';
import {
  BestScoreRecord,
  PracticeMode,
  PracticeModeFormat,
  SavedQuizSession,
  SubjectConfig,
} from '../types';
import { computeModeStats, getPracticeModesForSubject } from '../utils/practiceModes';
import { sound } from '../utils/sound';
import { BomMascot } from './BomMascot';

interface SubjectPracticePickerProps {
  subject: SubjectConfig;
  session?: SavedQuizSession;
  bestScore?: BestScoreRecord;
  onSelectMode: (modeId: string, resetMode?: boolean) => void;
  onResetWholeSubject: () => void;
  onOpenNotebook: () => void;
  onPreviewPdf: () => void;
  onOpenCertificate: () => void;
  onGoHome: () => void;
}

const FORMAT_ICON: Record<PracticeModeFormat, React.ReactNode> = {
  all: <Layers className="w-5 h-5 text-[#0f2e7a]" />,
  mcq: <ListChecks className="w-5 h-5 text-[#1640a6]" />,
  'true-false': <CheckSquare className="w-5 h-5 text-[#0369a1]" />,
  'fill-blank': <TextCursorInput className="w-5 h-5 text-[#0f766e]" />,
  essay: <PenLine className="w-5 h-5 text-[#4338ca]" />,
  mixed: <Layers className="w-5 h-5 text-[#1d4ed8]" />,
};

export const SubjectPracticePicker: React.FC<SubjectPracticePickerProps> = ({
  subject,
  session,
  bestScore,
  onSelectMode,
  onResetWholeSubject,
  onOpenNotebook,
  onPreviewPdf,
  onOpenCertificate,
  onGoHome,
}) => {
  const modes = useMemo(() => getPracticeModesForSubject(subject), [subject]);
  const allMode = modes[0];
  const specificModes = useMemo(() => modes.slice(1), [modes]);

  const groupedModes = useMemo(() => {
    const groups: { title: string; items: PracticeMode[] }[] = [];
    for (const mode of specificModes) {
      const existing = groups.find((g) => g.title === mode.groupTitle);
      if (existing) {
        existing.items.push(mode);
      } else {
        groups.push({ title: mode.groupTitle, items: [mode] });
      }
    }
    return groups;
  }, [specificModes]);

  const answers = session?.answers;
  const overallStats = useMemo(() => computeModeStats(allMode, answers), [allMode, answers]);
  const unlockedCert = (bestScore?.percent ?? 0) >= 50 || overallStats.percentCorrect >= 50;

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-9 space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onGoHome();
          }}
          className="btn-bouncy inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-white border border-slate-200 text-sm font-bold text-[#0f2e7a] hover:border-[#1640a6]/50 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Tất cả môn học</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onOpenNotebook();
            }}
            className="btn-bouncy inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-blue-50 border border-[#1640a6]/25 text-xs sm:text-sm font-bold text-[#0f2e7a] hover:bg-blue-100/70 whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 text-[#1640a6]" />
            <span>Sổ tay bí kíp</span>
          </button>

          {subject.pdfPath && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onPreviewPdf();
              }}
              className="btn-bouncy inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-bold text-slate-700 hover:text-[#0f2e7a] hover:border-[#1640a6]/45 whitespace-nowrap"
            >
              <FileText className="w-4 h-4 text-[#0284c7]" />
              <span>Xem PDF gốc</span>
            </button>
          )}
        </div>
      </div>

      <section className="rainbow-frame animate-pop-in">
        <div className="bg-white rounded-[calc(1.5rem-2.5px)] px-6 py-6 sm:px-8 sm:py-7 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 flex-1 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs sm:text-sm font-semibold text-slate-500 num-tabular">
              <span>{subject.schoolNote}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#1640a6] font-bold">{subject.questions.length} câu hỏi</span>
              {bestScore && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#059669] font-bold">
                    Kỉ lục: {bestScore.score}/{bestScore.total} ({bestScore.percent}%)
                  </span>
                </>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2e7a] tracking-tight text-balance">
              {subject.outlineTitle} — Chọn dạng bài luyện tập
            </h1>

            <p className="text-sm sm:text-base font-medium text-slate-600 leading-relaxed max-w-2xl">
              {subject.subtitle}. Con có thể chọn luyện riêng từng dạng câu hỏi hoặc làm trọn bộ đề cương;
              kết quả ở từng phần đều được tự động lưu và cộng dồn chung cho cả môn.
            </p>

            {subject.partialNote && (
              <p className="text-xs font-medium text-slate-500 leading-relaxed">
                Lưu ý: {subject.partialNote}
              </p>
            )}

            <div className="max-w-xl space-y-1.5 pt-1 mx-auto md:mx-0">
              <div className="flex items-center justify-between text-xs font-bold text-slate-600 num-tabular">
                <span>
                  Tiến độ chung cả môn: {overallStats.checked}/{overallStats.total} câu đã kiểm tra
                </span>
                <span className="text-[#059669]">
                  Đúng {overallStats.correct}/{overallStats.total} ({overallStats.percentCorrect}%)
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-blue-50 overflow-hidden border border-[#0f2e7a]/10">
                <div
                  className="h-full rounded-full rainbow-vivid transition-all duration-500"
                  style={{ width: `${overallStats.percentChecked}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={() => onSelectMode('all', false)}
                className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-2 h-11 px-6 rounded-2xl text-sm sm:text-base font-bold whitespace-nowrap"
              >
                <span>
                  {overallStats.checked > 0 && overallStats.checked < overallStats.total
                    ? `Tiếp tục toàn bộ (${overallStats.total} câu)`
                    : `Làm toàn bộ đề cương (${overallStats.total} câu)`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {unlockedCert && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onOpenCertificate();
                  }}
                  className="btn-bouncy inline-flex items-center gap-1.5 h-11 px-4 rounded-2xl text-sm font-bold text-[#0f2e7a] bg-white border border-[#1640a6]/30 hover:border-[#0f2e7a] whitespace-nowrap"
                >
                  <Award className="w-4 h-4 text-[#f59e0b]" />
                  <span>Xem chứng nhận</span>
                </button>
              )}

              {overallStats.checked > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onResetWholeSubject();
                  }}
                  className="btn-bouncy inline-flex items-center gap-1.5 h-11 px-4 rounded-2xl text-xs sm:text-sm font-bold text-slate-600 bg-white border border-slate-200 hover:text-[#ea580c] hover:border-orange-300 whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Làm lại cả môn</span>
                </button>
              )}
            </div>
          </div>

          <BomMascot
            pose={unlockedCert ? 'cheer' : 'study'}
            bobbing
            className="w-32 h-32 sm:w-40 sm:h-40 shrink-0"
          />
        </div>
      </section>

      {groupedModes.map((group) => (
        <section key={group.title} className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-[#0f2e7a]">{group.title}</h2>
            <p className="text-xs font-semibold text-slate-500 num-tabular">
              {group.items.length} phần luyện tập
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {group.items.map((mode) => {
              const stats = computeModeStats(mode, answers);
              const isDone = stats.checked === stats.total && stats.total > 0;
              const isInProgress = stats.checked > 0 && stats.checked < stats.total;
              const isLastActive = session?.modeId === mode.id && isInProgress;

              return (
                <article
                  key={mode.id}
                  className={`sketch-card p-5 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-0.5 ${
                    isLastActive ? 'ring-2 ring-[#1640a6]/30' : ''
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-blue-50/90 border border-[#0f2e7a]/10 flex items-center justify-center shrink-0 mt-0.5">
                          {FORMAT_ICON[mode.format]}
                        </div>
                        <div className="min-w-0 space-y-0.5">
                          <h3 className="text-base font-bold text-[#0f2e7a] leading-snug">
                            {mode.title}
                          </h3>
                          <p className="text-xs font-semibold text-slate-500 num-tabular">
                            <span>{stats.total} câu</span>
                            <span aria-hidden="true"> · </span>
                            <span className="text-[#1640a6]">{mode.formatLabel}</span>
                            {stats.checked > 0 && (
                              <>
                                <span aria-hidden="true"> · </span>
                                <span className="text-[#059669]">
                                  Đúng {stats.correct}/{stats.total}
                                </span>
                              </>
                            )}
                          </p>
                        </div>
                      </div>

                      {isDone && (
                        <CheckCircle2
                          className="w-5 h-5 text-[#059669] shrink-0 mt-1"
                          aria-label="Đã hoàn thành phần này"
                        />
                      )}
                    </div>

                    <p className="text-sm font-medium text-slate-600 leading-relaxed">
                      {mode.description}
                    </p>

                    <div className="space-y-1 pt-0.5">
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-400 ${
                            isDone ? 'bg-[#059669]' : 'rainbow-vivid'
                          }`}
                          style={{ width: `${stats.percentChecked}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 num-tabular">
                        <span>
                          {isDone
                            ? `Đã hoàn thành (${stats.percentCorrect}% chính xác)`
                            : isInProgress
                            ? `Đang làm dở: ${stats.checked}/${stats.total} câu`
                            : 'Chưa bắt đầu'}
                        </span>
                        {isLastActive && (
                          <span className="text-[#1640a6] font-bold">Đang học gần nhất</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectMode(mode.id, false)}
                      className={`btn-bouncy inline-flex items-center gap-1.5 h-10 px-4 rounded-xl text-sm font-bold whitespace-nowrap ${
                        isInProgress || !isDone
                          ? 'btn-cobalt-primary'
                          : 'bg-blue-50 text-[#0f2e7a] border border-[#1640a6]/25 hover:bg-blue-100/70'
                      }`}
                    >
                      <span>
                        {isInProgress
                          ? 'Tiếp tục phần này'
                          : isDone
                          ? 'Xem lại phần này'
                          : 'Luyện phần này'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    {stats.checked > 0 && (
                      <button
                        type="button"
                        onClick={() => onSelectMode(mode.id, true)}
                        title="Xóa kết quả phần này để làm lại từ đầu"
                        className="btn-bouncy inline-flex items-center gap-1.5 h-10 px-3 rounded-xl text-xs font-bold text-slate-600 bg-white border border-slate-200 hover:text-[#0f2e7a] hover:border-[#1640a6]/45 whitespace-nowrap"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Làm lại</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
};
