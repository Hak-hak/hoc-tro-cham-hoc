import React, { useMemo, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw, Sparkles, X } from 'lucide-react';
import { Question, RemedialQuestion } from '../types';
import { sound } from '../utils/sound';
import { BomMascot } from './BomMascot';

interface RemedialModalProps {
  question: Question;
  onClose: () => void;
  onMastered: (questionId: string, correctCount: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffleDrillOptions(drill: RemedialQuestion): RemedialQuestion {
  const indexed = drill.options.map((text, idx) => ({
    text,
    isCorrect: idx === drill.correctIndex,
    rank: hashString(`${drill.id}-${idx}-${text.length}`),
  }));
  indexed.sort((a, b) => a.rank - b.rank);
  const newCorrect = indexed.findIndex((item) => item.isCorrect) as 0 | 1 | 2 | 3;
  return {
    ...drill,
    options: [indexed[0].text, indexed[1].text, indexed[2].text, indexed[3].text],
    correctIndex: newCorrect,
  };
}

export const RemedialModal: React.FC<RemedialModalProps> = ({
  question,
  onClose,
  onMastered,
}) => {
  const drills = useMemo(() => question.remedial.map(shuffleDrillOptions), [question]);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [firstTryScore, setFirstTryScore] = useState(0);
  const [retriedThisStep, setRetriedThisStep] = useState(false);
  const [finished, setFinished] = useState(false);

  const current = drills[step];
  const isRight = selected === current.correctIndex;

  const handleSelect = (idx: number) => {
    if (checked) return;
    sound.playClick();
    setSelected(idx);
  };

  const handleCheck = () => {
    if (selected === null || checked) return;
    setChecked(true);
    if (selected === current.correctIndex) {
      sound.playCorrect();
      if (!retriedThisStep) {
        setFirstTryScore((prev) => prev + 1);
      }
    } else {
      sound.playWrong();
    }
  };

  const handleRetryStep = () => {
    sound.playSoftPop();
    setSelected(null);
    setChecked(false);
    setRetriedThisStep(true);
  };

  const handleNext = () => {
    sound.playSoftPop();
    if (step < drills.length - 1) {
      setStep((s) => s + 1);
      setSelected(null);
      setChecked(false);
      setRetriedThisStep(false);
    } else {
      setFinished(true);
      sound.playRemedialClear();
      onMastered(question.id, firstTryScore);
    }
  };

  const handleRestartAll = () => {
    sound.playSoftPop();
    setStep(0);
    setSelected(null);
    setChecked(false);
    setFirstTryScore(0);
    setRetriedThisStep(false);
    setFinished(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a1f5c]/50 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`3 bài bổ trợ củng cố cho ${question.outlineNumber}`}
      onClick={onClose}
    >
      <div
        className="animate-pop-in w-full max-w-2xl max-h-[90vh] rainbow-frame flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white rounded-[calc(1.5rem-2.5px)] flex flex-col max-h-[calc(90vh-5px)] overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-slate-200/80 flex items-center justify-between gap-4 bg-white">
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#1d4ed8] num-tabular">
                Bài bổ trợ củng cố · {question.outlineNumber} (không tính vào đề gốc)
              </p>
              <h2 className="text-base sm:text-lg font-bold text-[#0f2e7a] truncate">
                {finished ? 'Hoàn thành cả 3 bài bổ trợ!' : `Bài luyện nhỏ ${step + 1}/3`}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng bài bổ trợ"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="px-5 sm:px-6 pt-3 flex items-center gap-2">
            {drills.map((d, idx) => (
              <div key={d.id} className="h-2 flex-1 rounded-full bg-blue-50 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    finished || idx < step || (idx === step && checked && isRight)
                      ? 'rainbow-vivid w-full'
                      : idx === step
                      ? 'bg-[#2563eb]/60 w-1/2'
                      : 'w-0'
                  }`}
                />
              </div>
            ))}
          </div>

          <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
            {finished ? (
              <div className="py-4 text-center space-y-4">
                <div className="flex justify-center">
                  <BomMascot pose="cheer" bobbing className="w-36 h-36" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-2xl font-bold text-[#0f2e7a]">
                    Tuyệt vời! Con đã nắm chắc hơn rồi!
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-slate-600 num-tabular">
                    Con trả lời đúng ngay lần đầu <span className="font-bold text-[#1640a6]">{firstTryScore}/3</span> bài bổ trợ cho {question.outlineNumber}.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-2 h-11 px-6 rounded-2xl text-sm font-bold"
                  >
                    <span>Quay lại bài chính</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRestartAll}
                    className="btn-bouncy inline-flex items-center gap-1.5 h-11 px-4 rounded-2xl text-sm font-bold text-[#0f2e7a] border border-[#1640a6]/30 bg-white"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Luyện lại 3 bài
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-xs font-medium text-slate-500">
                  Ôn lại kiến thức liên quan: “{question.prompt.length > 96 ? `${question.prompt.slice(0, 96)}…` : question.prompt}”
                </p>

                <div className="sketch-dashed bg-white p-4 sm:p-5">
                  <p className="text-base sm:text-lg font-bold text-slate-800 leading-relaxed">
                    {current.prompt}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {current.options.map((opt, idx) => {
                    const chosen = selected === idx;
                    const correct = idx === current.correctIndex;
                    let cls =
                      'bg-white border-slate-200 text-slate-700 hover:border-[#1640a6]/50 hover:bg-blue-50/40';
                    if (!checked && chosen) {
                      cls = 'bg-blue-50 border-[#1640a6] text-[#0f2e7a] ring-2 ring-[#2563eb]/20';
                    } else if (checked && correct) {
                      cls = 'bg-emerald-50 border-[#059669] text-[#065f46]';
                    } else if (checked && chosen && !correct) {
                      cls = 'bg-orange-50 border-[#ea580c] text-[#9a3412]';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={checked}
                        onClick={() => handleSelect(idx)}
                        className={`btn-bouncy w-full text-left px-4 py-3.5 rounded-2xl border-2 font-semibold text-sm sm:text-base flex items-start gap-3 ${cls}`}
                      >
                        <span
                          className={`w-7 h-7 rounded-xl text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                            checked && correct
                              ? 'bg-[#059669] text-white'
                              : checked && chosen && !correct
                              ? 'bg-[#ea580c] text-white'
                              : chosen
                              ? 'bg-[#1640a6] text-white'
                              : 'bg-blue-50 text-[#0f2e7a]'
                          }`}
                        >
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="flex-1 leading-snug">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {checked && (
                  <div className="sticky-note p-4 sm:p-5 animate-pop-in space-y-2">
                    <div className="sticky-note-tape" aria-hidden="true" />
                    <p
                      className={`inline-flex items-center gap-2 text-sm font-bold pt-1 ${
                        isRight ? 'text-[#059669]' : 'text-[#ea580c]'
                      }`}
                    >
                      {isRight ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>Chuẩn rồi!</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>Chưa đúng, con thử đọc gợi ý rồi làm lại câu nhỏ này nhé!</span>
                        </>
                      )}
                    </p>
                    <p className="text-sm font-medium text-slate-700 leading-relaxed">
                      {current.explanation}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <Sparkles className="w-3.5 h-3.5 text-[#f59e0b]" />
                    <span>Hiểu chắc từng ý một cùng Học trò chăm học</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    {!checked ? (
                      <button
                        type="button"
                        disabled={selected === null}
                        onClick={handleCheck}
                        className="btn-bouncy btn-cobalt-primary h-11 px-6 rounded-2xl text-sm font-bold whitespace-nowrap"
                      >
                        Kiểm tra
                      </button>
                    ) : !isRight ? (
                      <>
                        <button
                          type="button"
                          onClick={handleRetryStep}
                          className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-1.5 h-11 px-5 rounded-2xl text-sm font-bold whitespace-nowrap"
                        >
                          <RotateCcw className="w-4 h-4" />
                          Chọn lại
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="btn-bouncy h-11 px-4 rounded-2xl text-sm font-bold text-[#0f2e7a] border border-[#1640a6]/30 bg-white whitespace-nowrap"
                        >
                          {step < 2 ? 'Câu sau' : 'Hoàn tất'}
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-2 h-11 px-6 rounded-2xl text-sm font-bold whitespace-nowrap"
                      >
                        <span>{step < 2 ? 'Bài bổ trợ tiếp theo' : 'Hoàn thành 3/3'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
