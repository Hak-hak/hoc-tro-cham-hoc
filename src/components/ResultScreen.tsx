import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Heart, Home, Layers, RefreshCw, RotateCcw } from 'lucide-react';
import { PracticeMode, Question, QuestionAnswer, SubjectConfig } from '../types';
import { getCertificateTier } from '../utils/certificateCanvas';
import { sound } from '../utils/sound';
import { BomMascot } from './BomMascot';
import { ConfettiCanvas } from './ConfettiCanvas';
import { RemedialModal } from './RemedialModal';

interface ResultScreenProps {
  studentName: string;
  subject: SubjectConfig;
  activeMode: PracticeMode;
  questions: Question[];
  answers: Record<string, QuestionAnswer>;
  onUpdateAnswer: (questionId: string, answer: QuestionAnswer) => void;
  onRestartMode: () => void;
  onOpenModePicker: () => void;
  onGoHome: () => void;
  onOpenCertificate: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  studentName,
  subject,
  activeMode,
  questions,
  answers,
  onUpdateAnswer,
  onRestartMode,
  onOpenModePicker,
  onGoHome,
  onOpenCertificate,
}) => {
  const [activeRemedial, setActiveRemedial] = useState<Question | null>(null);

  const isPartialMode = activeMode.id !== 'all';
  const total = questions.length;
  const score = useMemo(
    () => questions.filter((q) => answers[q.id]?.checked && answers[q.id]?.isCorrect).length,
    [questions, answers]
  );
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = percent >= 50;
  const neededInMode = Math.max(0, Math.ceil(total * 0.5) - score);

  const overallTotal = subject.questions.length;
  const overallCorrect = useMemo(
    () => subject.questions.filter((q) => answers[q.id]?.checked && answers[q.id]?.isCorrect).length,
    [subject.questions, answers]
  );
  const overallChecked = useMemo(
    () => subject.questions.filter((q) => answers[q.id]?.checked).length,
    [subject.questions, answers]
  );
  const overallPercent = overallTotal > 0 ? Math.round((overallCorrect / overallTotal) * 100) : 0;
  const certUnlocked = overallPercent >= 50;
  const neededForCert = Math.max(0, Math.ceil(overallTotal * 0.5) - overallCorrect);

  const missedQuestions = useMemo(
    () => questions.filter((q) => !(answers[q.id]?.checked && answers[q.id]?.isCorrect)),
    [questions, answers]
  );

  const remedialDoneCount = useMemo(
    () => missedQuestions.filter((q) => answers[q.id]?.remedialCompleted).length,
    [missedQuestions, answers]
  );

  const tier = getCertificateTier(percent);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <ConfettiCanvas active={passed} />

      <section className="rainbow-frame animate-pop-in">
        <div className="bg-white rounded-[calc(1.5rem-2.5px)] p-6 sm:p-10 text-center space-y-6">
          <div className="flex justify-center">
            <BomMascot
              pose={passed ? 'cheer' : 'study'}
              bobbing
              className="w-40 h-40 sm:w-48 sm:h-48"
            />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-bold text-[#1d4ed8]">
              {subject.outlineTitle}
              {isPartialMode ? ` · ${activeMode.title}` : ''}
              {' · '}
              {passed ? tier.title : 'Cố gắng thêm chút nữa nhé!'}
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold text-[#0f2e7a] tracking-tight text-balance">
              {isPartialMode
                ? `Chúc mừng ${studentName} đã hoàn thành phần luyện tập!`
                : `Chúc mừng ${studentName} đã hoàn thành!`}
            </h1>
          </div>

          <div className="py-2 flex flex-wrap items-baseline justify-center gap-x-6 gap-y-2 num-tabular">
            <div>
              <span className="text-5xl sm:text-6xl font-bold rainbow-text">
                {score}/{total}
              </span>
              <span className="block text-xs sm:text-sm font-bold text-slate-500 mt-1">
                {isPartialMode ? 'Số câu đạt trong phần này' : 'Số câu đạt yêu cầu'}
              </span>
            </div>
            <div className="h-12 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />
            <div>
              <span className="text-4xl sm:text-5xl font-bold text-[#0f2e7a]">{percent}%</span>
              <span className="block text-xs sm:text-sm font-bold text-slate-500 mt-1">
                Tỉ lệ chính xác
              </span>
            </div>
          </div>

          {isPartialMode && (
            <div className="max-w-xl mx-auto rounded-2xl bg-blue-50/60 border border-[#1640a6]/15 px-5 py-4 text-left space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[#0f2e7a] num-tabular">
                <span>Tổng tiến độ cộng dồn cả môn {subject.outlineTitle}</span>
                <span className="text-[#059669]">
                  Đúng {overallCorrect}/{overallTotal} câu ({overallPercent}%)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-white overflow-hidden border border-[#0f2e7a]/10">
                <div
                  className="h-full rounded-full rainbow-vivid transition-all duration-500"
                  style={{ width: `${Math.round((overallChecked / overallTotal) * 100)}%` }}
                />
              </div>
              <p className="text-xs font-medium text-slate-600 num-tabular">
                {certUnlocked
                  ? `Tuyệt vời! Kết quả cộng dồn đã vượt mốc 50% — con đã mở khóa Giấy chứng nhận ${subject.outlineTitle}!`
                  : `Đã kiểm tra ${overallChecked}/${overallTotal} câu. Luyện thêm các phần khác để đúng thêm ${neededForCert} câu nữa là mở khóa Giấy chứng nhận nhé!`}
              </p>
            </div>
          )}

          <div className="sticky-note p-5 sm:p-6 max-w-2xl mx-auto text-left sm:text-center space-y-2">
            <div className="sticky-note-tape" aria-hidden="true" />
            <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed pt-1">
              {passed
                ? `“${tier.praise}”`
                : `“Thầy cô khen ${studentName} đã rất chăm chỉ đi hết phần ôn tập này! Con chỉ cần đúng thêm ${neededInMode} câu nữa để vượt mốc 50% phần này. Hãy làm 3 bài bổ trợ cho các câu bên dưới cùng Học trò chăm học rồi thử sức lại nhé!”`}
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1640a6]">
              <Heart className="w-3.5 h-3.5 fill-[#2563eb] text-[#2563eb]" />
              <span>From teachers with love!</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {certUnlocked && (
              <button
                type="button"
                onClick={() => {
                  sound.playFanfare();
                  onOpenCertificate();
                }}
                className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-2 h-12 px-7 rounded-2xl text-base font-bold whitespace-nowrap"
              >
                <Award className="w-5 h-5" />
                <span>Nhận chứng nhận</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                sound.playSoftPop();
                onOpenModePicker();
              }}
              className={`btn-bouncy inline-flex items-center gap-2 h-12 px-6 rounded-2xl text-base font-bold whitespace-nowrap ${
                certUnlocked ? 'btn-teal-primary' : 'btn-cobalt-primary'
              }`}
            >
              <Layers className="w-5 h-5" />
              <span>{isPartialMode ? 'Luyện tiếp phần khác' : 'Chọn phần luyện lại'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playSoftPop();
                onRestartMode();
              }}
              className="btn-bouncy inline-flex items-center gap-2 h-12 px-5 rounded-2xl text-sm font-bold text-[#0f2e7a] bg-white border border-[#1640a6]/30 hover:border-[#0f2e7a] whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{isPartialMode ? 'Làm lại phần này' : 'Làm lại cả môn'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onGoHome();
              }}
              className="btn-bouncy inline-flex items-center gap-2 h-12 px-5 rounded-2xl text-sm font-bold text-slate-600 bg-white border border-slate-200 hover:text-[#0f2e7a] hover:border-[#1640a6]/45 whitespace-nowrap"
            >
              <Home className="w-4 h-4" />
              <span>Về Home</span>
            </button>
          </div>
        </div>
      </section>

      {missedQuestions.length > 0 && (
        <section className="sketch-card p-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0f2e7a]">
                Góc củng cố kiến thức ({missedQuestions.length} câu cần ôn thêm)
              </h2>
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                Mỗi câu làm sai hoặc bỏ qua đều có sẵn 3 bài bổ trợ riêng để con luyện cho thật chắc.
              </p>
            </div>
            <span className="text-xs font-bold text-[#1d4ed8] num-tabular">
              Đã củng cố: {remedialDoneCount}/{missedQuestions.length}
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {missedQuestions.map((q) => {
              const done = Boolean(answers[q.id]?.remedialCompleted);
              return (
                <div
                  key={q.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-bold text-slate-500">
                      {q.partLabel} · <span className="text-[#1640a6]">{q.outlineNumber}</span>
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-slate-800 leading-snug line-clamp-3">
                      {q.prompt}
                    </p>
                  </div>

                  {q.remedial.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.playSoftPop();
                      setActiveRemedial(q);
                    }}
                    className={`btn-bouncy inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 ${
                      done
                        ? 'bg-emerald-50 text-[#059669] border border-emerald-300'
                        : 'bg-blue-50 text-[#1640a6] border border-[#1640a6]/35 hover:bg-[#1640a6] hover:text-white'
                    }`}
                  >
                    {done ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Đã luyện 3/3</span>
                      </>
                    ) : (
                      <>
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Làm 3 bài bổ trợ</span>
                      </>
                    )}
                  </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {activeRemedial && (
        <RemedialModal
          question={activeRemedial}
          onClose={() => setActiveRemedial(null)}
          onMastered={(qId, rScore) => {
            const existing = answers[qId] ?? {
              checked: false,
              isCorrect: false,
              remedialCompleted: false,
            };
            onUpdateAnswer(qId, {
              ...existing,
              remedialCompleted: true,
              remedialScore: rScore,
            });
          }}
        />
      )}
    </main>
  );
};
