import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Grid2x2,
  Home,
  Layers,
  Lightbulb,
  RefreshCw,
  X,
} from 'lucide-react';
import { EssayQuestion, PracticeMode, Question, QuestionAnswer, SubjectConfig } from '../types';
import { sound } from '../utils/sound';
import { normalizeVietnamese } from '../utils/storage';
import { BomMascot } from './BomMascot';
import { QuestionDiagram } from './QuestionDiagram';
import { RemedialModal } from './RemedialModal';
import { StudyNotebook } from './StudyNotebook';

interface QuizScreenProps {
  subject: SubjectConfig;
  activeMode: PracticeMode;
  questions: Question[];
  currentIndex: number;
  answers: Record<string, QuestionAnswer>;
  onChangeIndex: (index: number) => void;
  onUpdateAnswer: (questionId: string, answer: QuestionAnswer) => void;
  onFinish: () => void;
  onOpenModePicker: () => void;
  onGoHome: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

function emptyAnswer(): QuestionAnswer {
  return {
    tfChoices: {},
    blankValues: {},
    essayText: '',
    checked: false,
    isCorrect: false,
    remedialCompleted: false,
  };
}

function evaluateEssayMatches(question: EssayQuestion, text: string): boolean[] {
  const norm = normalizeVietnamese(text);
  if (!norm) return question.rubricPoints.map(() => false);
  return question.rubricPoints.map((point) =>
    point.keywords.some((kw) => norm.includes(normalizeVietnamese(kw)))
  );
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  subject,
  activeMode,
  questions,
  currentIndex,
  answers,
  onChangeIndex,
  onUpdateAnswer,
  onFinish,
  onOpenModePicker,
  onGoHome,
}) => {
  const [showMap, setShowMap] = useState(false);
  const [showNotebookDrawer, setShowNotebookDrawer] = useState(false);
  const [showRemedial, setShowRemedial] = useState(false);
  const [activeBlankSlot, setActiveBlankSlot] = useState<number>(1);
  const [mapPartFilter, setMapPartFilter] = useState<string>('ALL');

  const safeIndex = Math.min(Math.max(0, currentIndex), Math.max(0, questions.length - 1));
  const question: Question = questions[safeIndex];
  const answer = answers[question.id] ?? emptyAnswer();
  const isLast = safeIndex === questions.length - 1;

  const partLabels = useMemo(() => {
    const seen: string[] = [];
    for (const q of questions) {
      if (!seen.includes(q.partLabel)) seen.push(q.partLabel);
    }
    return seen;
  }, [questions]);

  const checkedCount = useMemo(
    () => questions.filter((q) => answers[q.id]?.checked).length,
    [questions, answers]
  );

  const correctCount = useMemo(
    () => questions.filter((q) => answers[q.id]?.checked && answers[q.id]?.isCorrect).length,
    [questions, answers]
  );

  const canCheck = useMemo(() => {
    if (answer.checked) return false;
    switch (question.type) {
      case 'mcq':
        return answer.mcqChoice !== undefined;
      case 'true-false':
        return question.statements.every((s) => typeof answer.tfChoices?.[s.key] === 'boolean');
      case 'fill-blank':
        return question.blanks.every((b) => (answer.blankValues?.[b.index] ?? '').trim().length > 0);
      case 'essay':
        return (answer.essayText ?? '').trim().length > 0;
    }
  }, [question, answer]);

  const essayMatches = useMemo(() => {
    if (question.type !== 'essay') return [];
    return evaluateEssayMatches(question, answer.essayText ?? '');
  }, [question, answer.essayText]);

  const progressPercent = Math.round(((safeIndex + 1) / questions.length) * 100);

  const handleCheck = (forceRevealEssay = false) => {
    if (answer.checked) return;

    let isCorrect = false;
    if (question.type === 'mcq') {
      isCorrect = answer.mcqChoice === question.correctIndex;
    } else if (question.type === 'true-false') {
      isCorrect = question.statements.every((s) => answer.tfChoices?.[s.key] === s.isTrue);
    } else if (question.type === 'fill-blank') {
      isCorrect = question.blanks.every((b) => {
        const val = normalizeVietnamese(answer.blankValues?.[b.index] ?? '');
        return b.accepted.some((acc) => normalizeVietnamese(acc) === val);
      });
    } else if (question.type === 'essay') {
      if (forceRevealEssay) {
        isCorrect = false;
      } else {
        const matches = evaluateEssayMatches(question, answer.essayText ?? '');
        const hitCount = matches.filter(Boolean).length;
        isCorrect = hitCount >= Math.ceil(question.rubricPoints.length * 0.5);
      }
    }

    if (isCorrect) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }

    onUpdateAnswer(question.id, {
      ...answer,
      essaySelfCorrect: question.type === 'essay' ? isCorrect : undefined,
      checked: true,
      isCorrect,
    });
  };

  const handleToggleEssaySelf = (selfRight: boolean) => {
    if (question.type !== 'essay' || !answer.checked) return;
    if (selfRight) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }
    onUpdateAnswer(question.id, {
      ...answer,
      essaySelfCorrect: selfRight,
      isCorrect: selfRight,
    });
  };

  const handleFillWordFromBank = (word: string) => {
    if (answer.checked || question.type !== 'fill-blank') return;
    sound.playClick();
    const currentVals = { ...(answer.blankValues ?? {}) };
    const firstEmpty = question.blanks.find((b) => !(currentVals[b.index] ?? '').trim());
    const targetSlot =
      !(currentVals[activeBlankSlot] ?? '').trim()
        ? activeBlankSlot
        : firstEmpty?.index ?? activeBlankSlot;

    currentVals[targetSlot] = word;
    onUpdateAnswer(question.id, { ...answer, blankValues: currentVals });

    const nextEmpty = question.blanks.find((b) => !(currentVals[b.index] ?? '').trim());
    if (nextEmpty) {
      setActiveBlankSlot(nextEmpty.index);
    }
  };

  const handleNext = () => {
    sound.playSoftPop();
    setActiveBlankSlot(1);
    if (isLast) {
      onFinish();
    } else {
      onChangeIndex(safeIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (safeIndex === 0) return;
    sound.playSoftPop();
    setActiveBlankSlot(1);
    onChangeIndex(safeIndex - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRemedialMastered = (questionId: string, score: number) => {
    const existing = answers[questionId] ?? emptyAnswer();
    onUpdateAnswer(questionId, {
      ...existing,
      remedialCompleted: true,
      remedialScore: score,
    });
  };

  const tfCorrectSubCount =
    question.type === 'true-false' && answer.checked
      ? question.statements.filter((s) => answer.tfChoices?.[s.key] === s.isTrue).length
      : 0;

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onGoHome();
            }}
            className="btn-bouncy inline-flex items-center gap-1.5 h-10 px-3 rounded-xl bg-white border border-slate-200 text-sm font-bold text-[#0f2e7a] hover:border-[#1640a6]/50 whitespace-nowrap shrink-0"
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">Home</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onOpenModePicker();
            }}
            className="btn-bouncy inline-flex items-center gap-1.5 h-10 px-3 rounded-xl bg-blue-50/80 border border-[#1640a6]/25 text-xs sm:text-sm font-bold text-[#0f2e7a] hover:bg-blue-100/70 whitespace-nowrap shrink-0"
          >
            <Layers className="w-4 h-4 text-[#1640a6]" />
            <span>Đổi dạng bài</span>
          </button>
          <span className="text-xs sm:text-sm font-bold text-[#0f2e7a] truncate">
            {subject.outlineTitle}
            {activeMode.id !== 'all' ? ` · ${activeMode.shortTitle}` : ''}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setShowNotebookDrawer(true);
            }}
            className="btn-bouncy inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl bg-blue-50 border border-[#1640a6]/30 text-xs sm:text-sm font-bold text-[#0f2e7a] whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 text-[#1640a6]" />
            <span>Mở bí kíp</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setShowMap((v) => !v);
            }}
            aria-expanded={showMap}
            className="btn-bouncy inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-bold text-slate-700 hover:border-[#1640a6]/45 whitespace-nowrap"
          >
            <Grid2x2 className="w-4 h-4 text-[#1640a6]" />
            <span className="num-tabular">
              Danh sách ({checkedCount}/{questions.length})
            </span>
          </button>
        </div>
      </div>

      {showMap && (
        <section className="sketch-card p-4 sm:p-5 animate-pop-in space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600">
            <span>Chọn nhanh câu hỏi trong đề cương</span>
            <span className="num-tabular text-[#059669]">Đang đúng: {correctCount} câu</span>
          </div>

          {partLabels.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMapPartFilter('ALL')}
                className={`h-7 px-2.5 rounded-lg text-xs font-bold border transition-colors ${
                  mapPartFilter === 'ALL'
                    ? 'bg-[#0f2e7a] text-white border-[#0f2e7a]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#1640a6]/40'
                }`}
              >
                Tất cả ({questions.length})
              </button>
              {partLabels.map((part) => (
                <button
                  key={part}
                  type="button"
                  onClick={() => setMapPartFilter(part)}
                  className={`h-7 px-2.5 rounded-lg text-xs font-bold border transition-colors ${
                    mapPartFilter === part
                      ? 'bg-[#0f2e7a] text-white border-[#0f2e7a]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[#1640a6]/40'
                  }`}
                >
                  {part}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-6 sm:grid-cols-10 gap-2 max-h-60 overflow-y-auto p-1">
            {questions.map((q, idx) => {
              if (mapPartFilter !== 'ALL' && q.partLabel !== mapPartFilter) return null;
              const a = answers[q.id];
              const isCurrent = idx === safeIndex;
              let tile = 'bg-slate-50 border-slate-200 text-slate-600 hover:border-[#1640a6]/55';
              if (a?.checked && a.isCorrect) {
                tile = 'bg-[#059669] border-[#059669] text-white';
              } else if (a?.checked && !a.isCorrect) {
                tile = 'bg-[#ea580c] border-[#ea580c] text-white';
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onChangeIndex(idx);
                    setActiveBlankSlot(1);
                    setShowMap(false);
                  }}
                  title={`${q.partLabel} · ${q.outlineNumber}`}
                  className={`h-9 rounded-xl border text-xs font-bold num-tabular transition-transform hover:scale-105 ${tile} ${
                    isCurrent ? 'ring-2 ring-offset-2 ring-[#0f2e7a]' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs font-medium text-slate-500">
            <span>Xanh lá: Đúng · Cam: Cần củng cố · Trắng: Chưa kiểm tra</span>
            {checkedCount > 0 && (
              <button
                type="button"
                onClick={onFinish}
                className="font-bold text-[#0f2e7a] hover:text-[#2563eb] underline underline-offset-2"
              >
                Nộp &amp; xem tổng kết sớm
              </button>
            )}
          </div>
        </section>
      )}

      <section className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-base sm:text-lg font-bold text-[#0f2e7a] num-tabular">
            Câu hỏi {safeIndex + 1}/{questions.length}
          </p>
          <p className="text-xs sm:text-sm font-semibold text-slate-500">
            {question.partLabel} · <span className="text-[#1640a6] font-bold">{question.outlineNumber}</span>
          </p>
        </div>
        <div
          className="h-3.5 w-full rounded-full bg-white border border-[#0f2e7a]/18 p-0.5 overflow-hidden shadow-inner"
          role="progressbar"
          aria-valuenow={safeIndex + 1}
          aria-valuemin={1}
          aria-valuemax={questions.length}
          aria-label={`Tiến trình làm bài: câu ${safeIndex + 1} trên ${questions.length}`}
        >
          <div
            className="h-full rounded-full rainbow-vivid-fast transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </section>

      <section key={question.id} className="rainbow-frame animate-pop-in">
        <div className="bg-white rounded-[calc(1.5rem-2.5px)] p-5 sm:p-8 space-y-6">
          <div className="sketch-dashed bg-blue-50/20 px-5 py-5 sm:px-6 sm:py-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <BomMascot
              pose={!answer.checked ? 'study' : answer.isCorrect ? 'cheer' : 'welcome'}
              bobbing={answer.checked && answer.isCorrect}
              className="w-16 h-16 sm:w-20 sm:h-20"
            />
            <div className="space-y-2.5 flex-1">
              <h1 className="text-lg sm:text-[1.25rem] font-bold text-slate-800 leading-relaxed whitespace-pre-line">
                <span className="text-[#0f2e7a] mr-1.5">{question.outlineNumber}.</span>
                {question.prompt}
              </h1>
              {question.subPrompts && (
                <div className="space-y-1.5 pl-1 text-sm sm:text-base font-semibold text-slate-700 leading-relaxed">
                  {question.subPrompts.map((line, i) => (
                    <p key={i} className="whitespace-pre-line">{line}</p>
                  ))}
                </div>
              )}
            </div>
          </div>

          {question.svgDiagram && <QuestionDiagram id={question.svgDiagram} />}
          {question.image && (
            <img src={question.image} alt="Biển báo trong câu hỏi" className="max-h-40 mx-auto rounded-xl border border-slate-200" />
          )}

          {question.type === 'mcq' && (
            <div className="grid grid-cols-1 gap-3" role="radiogroup" aria-label="Các phương án trả lời">
              {question.options.map((option, idx) => {
                const isSelected = answer.mcqChoice === idx;
                const isCorrectOpt = idx === question.correctIndex;

                let stateClass =
                  'bg-white border-slate-200 text-slate-800 hover:border-[#1640a6]/55 hover:bg-blue-50/40';
                let badgeClass = 'bg-blue-50 text-[#0f2e7a]';

                if (!answer.checked && isSelected) {
                  stateClass =
                    'bg-blue-50/90 border-[#1640a6] text-[#0f2e7a] ring-2 ring-[#2563eb]/20';
                  badgeClass = 'bg-[#1640a6] text-white';
                } else if (answer.checked && isCorrectOpt) {
                  stateClass = 'bg-emerald-50 border-[#059669] text-[#065f46]';
                  badgeClass = 'bg-[#059669] text-white';
                } else if (answer.checked && isSelected && !isCorrectOpt) {
                  stateClass = 'bg-orange-50 border-[#ea580c] text-[#9a3412]';
                  badgeClass = 'bg-[#ea580c] text-white';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={answer.checked}
                    onClick={() => {
                      sound.playClick();
                      onUpdateAnswer(question.id, { ...answer, mcqChoice: idx });
                    }}
                    className={`btn-bouncy w-full text-left p-4 rounded-2xl border-2 flex items-start gap-3.5 shadow-sm ${stateClass}`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${badgeClass}`}
                    >
                      {LETTERS[idx]}
                    </span>
                    <span className="flex-1 text-base font-semibold leading-snug pt-0.5">
                      {option}
                    </span>
                    {answer.checked && isCorrectOpt && (
                      <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-1" aria-label="Đáp án đúng" />
                    )}
                    {answer.checked && isSelected && !isCorrectOpt && (
                      <AlertCircle className="w-5 h-5 text-[#ea580c] shrink-0 mt-1" aria-label="Lựa chọn sai" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {question.type === 'true-false' && (
            <div className="space-y-3">
              {question.statements.map((stmt) => {
                const picked = answer.tfChoices?.[stmt.key];
                const rowCorrect = answer.checked && picked === stmt.isTrue;
                const rowWrong = answer.checked && picked !== stmt.isTrue;

                return (
                  <div
                    key={stmt.key}
                    className={`rounded-2xl border-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                      rowCorrect
                        ? 'bg-emerald-50/80 border-[#059669]'
                        : rowWrong
                        ? 'bg-orange-50/80 border-[#ea580c]'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <p className="text-base font-semibold text-slate-800 leading-relaxed flex-1">
                      <span className="font-bold text-[#0f2e7a] mr-1.5">{stmt.key})</span>
                      {stmt.text}
                    </p>

                    <div className="flex items-center gap-2 shrink-0">
                      {[
                        { label: 'Đúng', value: true },
                        { label: 'Sai', value: false },
                      ].map((choice) => {
                        const active = picked === choice.value;
                        const isAnswer = answer.checked && stmt.isTrue === choice.value;
                        let btnStyle = 'bg-slate-50 border-slate-200 text-slate-600 hover:border-[#1640a6]/45';
                        if (!answer.checked && active) {
                          btnStyle = 'bg-[#1640a6] border-[#0f2e7a] text-white';
                        } else if (answer.checked && isAnswer) {
                          btnStyle = 'bg-[#059669] border-[#059669] text-white';
                        } else if (answer.checked && active && !isAnswer) {
                          btnStyle = 'bg-[#ea580c] border-[#ea580c] text-white';
                        }

                        return (
                          <button
                            key={choice.label}
                            type="button"
                            disabled={answer.checked}
                            aria-pressed={active}
                            onClick={() => {
                              sound.playClick();
                              onUpdateAnswer(question.id, {
                                ...answer,
                                tfChoices: { ...(answer.tfChoices ?? {}), [stmt.key]: choice.value },
                              });
                            }}
                            className={`btn-bouncy h-10 px-4 rounded-xl border-2 text-sm font-bold whitespace-nowrap ${btnStyle}`}
                          >
                            {choice.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {question.type === 'fill-blank' && (
            <div className="space-y-4">
              {question.wordBank && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 mr-1">
                    Chạm để điền nhanh:
                  </span>
                  {question.wordBank.map((word) => (
                    <button
                      key={word}
                      type="button"
                      disabled={answer.checked}
                      onClick={() => handleFillWordFromBank(word)}
                      className="btn-bouncy h-9 px-3.5 rounded-xl bg-blue-50 border border-[#1640a6]/30 text-sm font-bold text-[#0f2e7a] hover:bg-[#1640a6] hover:text-white disabled:opacity-50 whitespace-nowrap"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              )}

              <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 sm:p-6 text-base sm:text-lg font-semibold text-slate-800 leading-[2.45]">
                {question.segments.map((seg, i) => {
                  const slot = question.blanks[i];
                  const val = slot ? answer.blankValues?.[slot.index] ?? '' : '';
                  const slotRight =
                    slot && answer.checked
                      ? slot.accepted.some(
                          (acc) => normalizeVietnamese(acc) === normalizeVietnamese(val)
                        )
                      : false;

                  return (
                    <React.Fragment key={i}>
                      <span>{seg}</span>
                      {slot && (
                        <input
                          type="text"
                          value={val}
                          disabled={answer.checked}
                          onFocus={() => setActiveBlankSlot(slot.index)}
                          onChange={(e) =>
                            onUpdateAnswer(question.id, {
                              ...answer,
                              blankValues: {
                                ...(answer.blankValues ?? {}),
                                [slot.index]: e.target.value,
                              },
                            })
                          }
                          placeholder={`(${slot.index}) ...`}
                          aria-label={`Chỗ trống số ${slot.index}`}
                          className={`inline-block w-36 sm:w-44 h-10 mx-1 px-3 rounded-xl border-2 text-center text-base font-bold align-baseline focus:outline-none transition-colors ${
                            answer.checked
                              ? slotRight
                                ? 'bg-emerald-50 border-[#059669] text-[#065f46]'
                                : 'bg-orange-50 border-[#ea580c] text-[#9a3412]'
                              : activeBlankSlot === slot.index
                              ? 'bg-blue-50/70 border-[#1640a6] text-[#0f2e7a]'
                              : 'bg-slate-50 border-[#1640a6]/30 text-slate-900'
                          }`}
                        />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          )}

          {question.type === 'essay' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={`essay-${question.id}`}
                  className="text-sm font-bold text-[#0f2e7a]"
                >
                  Bài giải tự luận của con
                </label>
                <span className="text-xs font-semibold text-slate-500 num-tabular">
                  {(answer.essayText ?? '').trim().length} kí tự
                </span>
              </div>
              <textarea
                id={`essay-${question.id}`}
                rows={6}
                disabled={answer.checked}
                value={answer.essayText ?? ''}
                onChange={(e) =>
                  onUpdateAnswer(question.id, { ...answer, essayText: e.target.value })
                }
                placeholder="Viết bài giải hoặc các ý chính của con vào trang giấy kẻ ngang này rồi bấm “Kiểm tra” để đối chiếu lời giải chuẩn SGK Kết nối tri thức nhé..."
                className="notebook-ruled w-full px-4 py-2 rounded-2xl border-2 border-[#0f2e7a]/22 text-base font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1640a6] focus:ring-4 focus:ring-[#2563eb]/12 resize-y disabled:bg-slate-50/80"
              />
              {!answer.checked && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleCheck(true)}
                    className="text-xs font-bold text-slate-500 hover:text-[#1640a6] underline underline-offset-2"
                  >
                    Con chưa nhớ lắm, mở lời giải chi tiết để học &amp; luyện bổ trợ
                  </button>
                </div>
              )}
            </div>
          )}

          {!answer.checked && (
            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={handlePrev}
                className="btn-bouncy inline-flex items-center gap-1.5 h-11 px-4 rounded-2xl text-sm font-bold text-slate-600 bg-white border border-slate-200 hover:border-[#1640a6]/45 disabled:opacity-40 whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Câu trước</span>
              </button>

              <button
                type="button"
                disabled={!canCheck}
                onClick={() => handleCheck(false)}
                className="btn-bouncy btn-cobalt-primary inline-flex items-center justify-center gap-2 h-12 px-8 rounded-2xl text-base font-bold whitespace-nowrap"
              >
                <Check className="w-5 h-5" />
                <span>Kiểm tra</span>
              </button>
            </div>
          )}

          {answer.checked && (
            <div className="space-y-6 pt-2 animate-pop-in">
              <div
                className={`rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-white font-bold ${
                  answer.isCorrect ? 'bg-[#059669]' : 'bg-[#ea580c]'
                }`}
                role="status"
                aria-live="polite"
              >
                <div className="flex items-center gap-2.5 text-base sm:text-lg">
                  {answer.isCorrect ? (
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                  ) : (
                    <AlertCircle className="w-6 h-6 shrink-0" />
                  )}
                  <span>
                    {answer.isCorrect
                      ? 'Chính xác! Giỏi quá, Học trò chăm học tặng con một ngôi sao!'
                      : question.type === 'true-false'
                      ? `Đúng ${tfCorrectSubCount}/4 ý — Xem ghi chú và luyện 3 bài bổ trợ nhé!`
                      : question.type === 'essay'
                      ? 'Cần bổ sung thêm ý — Đối chiếu lời giải chuẩn bên dưới nhé!'
                      : 'Chưa đúng rồi — Đừng lo, đọc ghi chú của Học trò chăm học nhé!'}
                  </span>
                </div>
                <span className="text-xs sm:text-sm opacity-95 whitespace-nowrap">
                  {answer.isCorrect ? 'Đúng' : 'Sai / Cần ôn'}
                </span>
              </div>

              <div className="sticky-note p-5 sm:p-6 space-y-4">
                <div className="sticky-note-tape" aria-hidden="true" />

                <div className="space-y-2 pt-1">
                  <h2 className="text-base font-bold text-[#0f2e7a]">
                    Ghi chú giải thích của Học trò chăm học (SGK Kết nối tri thức 6)
                  </h2>
                  <p className="text-sm sm:text-base font-medium text-slate-700 leading-relaxed whitespace-pre-line">
                    {question.explanation}
                  </p>
                </div>

                {question.type === 'true-false' && (
                  <ul className="space-y-2 pt-1">
                    {question.statements.map((stmt) => (
                      <li
                        key={stmt.key}
                        className="text-sm font-medium text-slate-700 leading-relaxed flex items-start gap-2"
                      >
                        <span
                          className={`font-bold shrink-0 ${
                            stmt.isTrue ? 'text-[#059669]' : 'text-[#ea580c]'
                          }`}
                        >
                          {stmt.key})
                        </span>
                        <span>{stmt.reason}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {question.type === 'fill-blank' && (
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-sm font-bold text-[#0f2e7a]">
                    {question.blanks.map((b) => (
                      <span key={b.index}>
                        ({b.index}) {b.displayAnswer}
                      </span>
                    ))}
                  </div>
                )}

                {question.type === 'essay' && (
                  <div className="space-y-4 pt-1">
                    <div className="bg-white/95 rounded-xl border border-amber-200/90 p-4 space-y-2">
                      <p className="text-sm font-bold text-[#0f2e7a]">
                        Lời giải chuẩn theo đề cương &amp; SGK Kết nối tri thức:
                      </p>
                      <div className="space-y-1.5 text-sm sm:text-[15px] font-medium text-slate-700 leading-relaxed">
                        {question.modelAnswer.map((para, i) => (
                          <p key={i} className="whitespace-pre-line">{para}</p>
                        ))}
                      </div>

                      {question.modelTable && (
                        <div className="overflow-x-auto pt-2">
                          <table className="w-full text-left text-xs sm:text-sm border-collapse">
                            <thead>
                              <tr className="bg-blue-50 text-[#0f2e7a]">
                                {question.modelTable.headers.map((h) => (
                                  <th key={h} className="p-2.5 border border-blue-200 font-bold">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {question.modelTable.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="odd:bg-white even:bg-slate-50/70">
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`p-2.5 border border-slate-200 align-top ${
                                        cIdx === 0
                                          ? 'font-bold text-[#0f2e7a] whitespace-nowrap'
                                          : 'text-slate-700 font-medium'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-600 num-tabular">
                        Kiểm tra ý chính trong bài viết ({essayMatches.filter(Boolean).length}/
                        {question.rubricPoints.length} ý có từ khóa khớp):
                      </p>
                      <ul className="space-y-1.5">
                        {question.rubricPoints.map((pt, i) => (
                          <li
                            key={i}
                            className={`text-xs sm:text-sm font-semibold flex items-start gap-2 ${
                              essayMatches[i] ? 'text-[#059669]' : 'text-slate-600'
                            }`}
                          >
                            {essayMatches[i] ? (
                              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#059669]" />
                            ) : (
                              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#ea580c]" />
                            )}
                            <span>{pt.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-amber-200/80 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-600">
                        Tự đánh giá trung thực sau khi đối chiếu:
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleEssaySelf(true)}
                          className={`btn-bouncy h-9 px-3.5 rounded-xl text-xs font-bold border whitespace-nowrap ${
                            answer.isCorrect
                              ? 'bg-[#059669] text-white border-[#059669]'
                              : 'bg-white text-[#059669] border-emerald-300'
                          }`}
                        >
                          Con đã hiểu &amp; đủ ý
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleEssaySelf(false)}
                          className={`btn-bouncy h-9 px-3.5 rounded-xl text-xs font-bold border whitespace-nowrap ${
                            !answer.isCorrect
                              ? 'bg-[#ea580c] text-white border-[#ea580c]'
                              : 'bg-white text-[#ea580c] border-orange-300'
                          }`}
                        >
                          Còn thiếu ý · Cần ôn thêm
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {question.studyTip && (
                  <p className="pt-2 border-t border-amber-200/80 flex items-start gap-2 text-xs sm:text-sm font-bold text-[#0f2e7a]">
                    <Lightbulb className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                    <span>{question.studyTip}</span>
                  </p>
                )}

                {!answer.isCorrect && question.remedial.length > 0 && (
                  <div className="pt-3 border-t border-amber-300/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-[#0f2e7a]">
                        {answer.remedialCompleted
                          ? `Con đã hoàn thành 3 bài bổ trợ củng cố (${answer.remedialScore ?? 3}/3)!`
                          : 'Học trò chăm học chuẩn bị sẵn 3 bài bổ trợ cho câu này'}
                      </p>
                      <p className="text-xs font-medium text-slate-600">
                        Luyện nhanh 3 câu nhỏ đúng trọng tâm để không bao giờ nhầm lại khi đi thi.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        sound.playSoftPop();
                        setShowRemedial(true);
                      }}
                      className={`btn-bouncy inline-flex items-center justify-center gap-2 h-11 px-5 rounded-2xl text-sm font-bold whitespace-nowrap shrink-0 ${
                        answer.remedialCompleted ? 'btn-teal-primary' : 'btn-cobalt-primary'
                      }`}
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>
                        {answer.remedialCompleted ? 'Luyện lại 3 bài bổ trợ' : 'Làm 3 bài bổ trợ'}
                      </span>
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={safeIndex === 0}
                  onClick={handlePrev}
                  className="btn-bouncy inline-flex items-center gap-1.5 h-11 px-4 rounded-2xl text-sm font-bold text-slate-600 bg-white border border-slate-200 hover:border-[#1640a6]/45 disabled:opacity-40 whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Câu trước</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-2 h-12 px-8 rounded-2xl text-base font-bold whitespace-nowrap"
                >
                  <span>{isLast ? 'Xem kết quả' : 'Tiếp theo'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {showRemedial && (
        <RemedialModal
          question={question}
          onClose={() => setShowRemedial(false)}
          onMastered={handleRemedialMastered}
        />
      )}

      {showNotebookDrawer && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0a1f5c]/45 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Sổ tay bí kíp tra nhanh"
          onClick={() => setShowNotebookDrawer(false)}
        >
          <div
            className="animate-pop-in w-full max-w-2xl h-full bg-white shadow-2xl flex flex-col border-l border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full rainbow-vivid shrink-0" aria-hidden="true" />
            <div className="px-5 py-3.5 border-b border-slate-200 bg-white flex items-center justify-between gap-3">
              <h2 className="text-base font-bold text-[#0f2e7a]">
                Sổ tay bí kíp tra nhanh · Bài làm của con vẫn được giữ nguyên
              </h2>
              <button
                type="button"
                onClick={() => setShowNotebookDrawer(false)}
                aria-label="Đóng sổ tay"
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              <StudyNotebook initialSubject={subject.id} compact />
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
