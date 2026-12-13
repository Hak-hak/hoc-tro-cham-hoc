import React, { useEffect, useMemo, useState } from 'react';
import {
  AppScreen,
  AudioPrefs,
  BestScoreRecord,
  QuestionAnswer,
  SavedQuizSession,
  SubjectConfig,
  SubjectId,
} from './types';
import { SUBJECTS, getSubjectById } from './data/subjects';
import { getPracticeModeById, getQuestionsForMode } from './utils/practiceModes';
import {
  clearSession,
  loadAudioPrefs,
  loadBestScores,
  loadSessions,
  loadStudentName,
  saveAudioPrefs,
  saveBestScore,
  saveSession,
  saveStudentName,
} from './utils/storage';
import { sound } from './utils/sound';
import { CuteChillBackground } from './components/CuteChillBackground';
import { TopBar } from './components/TopBar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { HomeScreen } from './components/HomeScreen';
import { SubjectPracticePicker } from './components/SubjectPracticePicker';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { StudyNotebook } from './components/StudyNotebook';
import { CertificateView } from './components/CertificateView';
import { UnavailableSubjectScreen } from './components/UnavailableSubjectScreen';
import { PdfPreviewModal } from './components/PdfPreviewModal';
import { MaterialsManager } from './components/MaterialsManager';
import { useMaterials } from './utils/materials';
import { useCapability } from './utils/platform';

export default function App() {
  const [studentName, setStudentName] = useState<string>(() => loadStudentName());
  const [screen, setScreen] = useState<AppScreen>(() =>
    loadStudentName().trim().length > 0 ? 'home' : 'welcome'
  );
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>('math');
  const [activeModeId, setActiveModeId] = useState<string>('all');
  const [notebookSubjectId, setNotebookSubjectId] = useState<SubjectId>('math');
  const [certificateSubjectId, setCertificateSubjectId] = useState<SubjectId | undefined>(undefined);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, QuestionAnswer>>({});
  const [bestScores, setBestScores] = useState<Partial<Record<SubjectId, BestScoreRecord>>>(() =>
    loadBestScores()
  );
  const [sessions, setSessions] = useState<Partial<Record<SubjectId, SavedQuizSession>>>(() =>
    loadSessions()
  );
  const [audioPrefs, setAudioPrefs] = useState<AudioPrefs>(() => {
    const loaded = loadAudioPrefs();
    sound.setSfxEnabled(loaded.sfxEnabled);
    return loaded;
  });
  const [pdfPreviewSubject, setPdfPreviewSubject] = useState<SubjectConfig | null>(null);

  const { materials, version, db } = useMaterials();
  const user = useCapability('user');
  const [canEdit, setCanEdit] = useState(false);
  useEffect(() => {
    user?.canEdit().then((v: boolean) => setCanEdit(Boolean(v)));
  }, [user]);

  useEffect(() => {
    return () => {
      sound.stopMusic();
    };
  }, []);

  const activeSubject = useMemo(() => getSubjectById(activeSubjectId), [activeSubjectId, version]);
  const activeMode = useMemo(
    () => getPracticeModeById(activeSubject, activeModeId),
    [activeSubject, activeModeId]
  );
  const activeQuestions = useMemo(
    () => getQuestionsForMode(activeSubject, activeMode),
    [activeSubject, activeMode]
  );

  const availableSubjects = useMemo(() => SUBJECTS.filter((s) => s.available), [version]);
  const totalQuestions = useMemo(
    () => availableSubjects.reduce((sum, s) => sum + s.questions.length, 0),
    [availableSubjects]
  );
  const certificateCount = useMemo(
    () => availableSubjects.filter((s) => (bestScores[s.id]?.percent ?? 0) >= 50).length,
    [availableSubjects, bestScores]
  );

  const handleStartFromWelcome = (name: string) => {
    sound.playCorrect();
    saveStudentName(name);
    setStudentName(name);
    setScreen('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateName = (newName: string) => {
    sound.playClick();
    saveStudentName(newName);
    setStudentName(newName);
  };

  const persistQuizState = (
    subjectId: SubjectId,
    modeId: string,
    nextIndex: number,
    nextAnswers: Record<string, QuestionAnswer>
  ) => {
    const nextSession: SavedQuizSession = {
      subjectId,
      modeId,
      currentIndex: nextIndex,
      answers: nextAnswers,
      updatedAt: new Date().toISOString(),
    };
    saveSession(nextSession);
    setSessions((prev) => ({ ...prev, [subjectId]: nextSession }));
  };

  const syncBestScoreForSubject = (
    subject: SubjectConfig,
    currentAnswers: Record<string, QuestionAnswer>
  ) => {
    const total = subject.questions.length;
    const checked = subject.questions.filter((q) => currentAnswers[q.id]?.checked).length;
    if (checked === 0 || total === 0) return;
    const score = subject.questions.filter(
      (q) => currentAnswers[q.id]?.checked && currentAnswers[q.id]?.isCorrect
    ).length;
    const percent = Math.round((score / total) * 100);
    const remedialMastered = Object.values(currentAnswers).filter((a) => a.remedialCompleted).length;
    setBestScores(
      saveBestScore({
        subjectId: subject.id,
        score,
        total,
        percent,
        completedAt: new Date().toISOString(),
        remedialMastered,
      })
    );
  };

  const handleOpenSubjectPicker = (subjectId: SubjectId) => {
    const subj = getSubjectById(subjectId);
    if (!subj.available) {
      setActiveSubjectId(subjectId);
      setScreen('unavailable');
      return;
    }
    sound.playSoftPop();
    setActiveSubjectId(subjectId);
    const saved = sessions[subjectId];
    setAnswers(saved?.answers ?? {});
    setActiveModeId(saved?.modeId ?? 'all');
    setScreen('subject-picker');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartMode = (subjectId: SubjectId, modeId: string, resetMode = false) => {
    const subj = getSubjectById(subjectId);
    if (!subj.available) {
      setActiveSubjectId(subjectId);
      setScreen('unavailable');
      return;
    }

    sound.playSoftPop();
    const mode = getPracticeModeById(subj, modeId);
    const modeQuestions = getQuestionsForMode(subj, mode);
    const saved = sessions[subjectId];
    const nextAnswers: Record<string, QuestionAnswer> = { ...(saved?.answers ?? {}) };

    if (resetMode) {
      if (mode.id === 'all') {
        for (const key of Object.keys(nextAnswers)) {
          delete nextAnswers[key];
        }
      } else {
        for (const qId of mode.questionIds) {
          delete nextAnswers[qId];
        }
      }
    }

    let startIndex = 0;
    if (!resetMode) {
      const firstUnchecked = modeQuestions.findIndex((q) => !nextAnswers[q.id]?.checked);
      if (firstUnchecked >= 0) {
        startIndex = firstUnchecked;
      } else if (saved?.modeId === mode.id) {
        startIndex = Math.min(saved.currentIndex, Math.max(0, modeQuestions.length - 1));
      }
    }

    setActiveSubjectId(subjectId);
    setActiveModeId(mode.id);
    setAnswers(nextAnswers);
    setCurrentIndex(startIndex);
    persistQuizState(subjectId, mode.id, startIndex, nextAnswers);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = (subjectId: SubjectId, resume = false) => {
    const subj = getSubjectById(subjectId);
    if (!subj.available) {
      setActiveSubjectId(subjectId);
      setScreen('unavailable');
      return;
    }
    const saved = sessions[subjectId];
    if (resume && saved) {
      handleStartMode(subjectId, saved.modeId ?? 'all', false);
    } else {
      handleOpenSubjectPicker(subjectId);
    }
  };

  const handleResetWholeSubject = (subjectId: SubjectId) => {
    clearSession(subjectId);
    setSessions(loadSessions());
    setAnswers({});
    setCurrentIndex(0);
    setActiveModeId('all');
  };

  const handleChangeIndex = (nextIndex: number) => {
    setCurrentIndex(nextIndex);
    persistQuizState(activeSubjectId, activeMode.id, nextIndex, answers);
  };

  const handleUpdateAnswer = (questionId: string, nextAnswer: QuestionAnswer) => {
    const nextAnswers = { ...answers, [questionId]: nextAnswer };
    setAnswers(nextAnswers);
    persistQuizState(activeSubjectId, activeMode.id, currentIndex, nextAnswers);

    if (nextAnswer.checked || screen === 'result') {
      syncBestScoreForSubject(activeSubject, nextAnswers);
    }
  };

  const handleFinishQuiz = () => {
    syncBestScoreForSubject(activeSubject, answers);

    const modeTotal = activeQuestions.length;
    const modeScore = activeQuestions.filter(
      (q) => answers[q.id]?.checked && answers[q.id]?.isCorrect
    ).length;
    const modePercent = modeTotal > 0 ? Math.round((modeScore / modeTotal) * 100) : 0;

    if (modePercent >= 50) {
      sound.playFanfare();
    } else {
      sound.playSoftPop();
    }
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (target: 'home' | 'notebook' | 'certificate') => {
    sound.playClick();
    if (target === 'certificate') {
      setCertificateSubjectId(undefined);
    }
    setScreen(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSfx = () => {
    const nextSfx = !audioPrefs.sfxEnabled;
    sound.setSfxEnabled(nextSfx);
    if (nextSfx) sound.playClick();
    const next = { ...audioPrefs, sfxEnabled: nextSfx };
    setAudioPrefs(next);
    saveAudioPrefs(next);
  };

  const handleToggleMusic = () => {
    const playing = sound.toggleMusic();
    const next = { ...audioPrefs, musicEnabled: playing };
    setAudioPrefs(next);
    saveAudioPrefs(next);
  };

  const handleToggleMotion = () => {
    sound.playClick();
    const next = { ...audioPrefs, motionEnabled: !audioPrefs.motionEnabled };
    setAudioPrefs(next);
    saveAudioPrefs(next);
  };

  return (
    <div
      className={`min-h-screen paper-canvas relative text-slate-800 ${
        audioPrefs.motionEnabled ? '' : 'motion-paused'
      }`}
    >
      <CuteChillBackground musicPlaying={audioPrefs.musicEnabled} />

      <TopBar
        screen={screen}
        sfxEnabled={audioPrefs.sfxEnabled}
        musicEnabled={audioPrefs.musicEnabled}
        motionEnabled={audioPrefs.motionEnabled}
        certificateCount={certificateCount}
        onNavigate={handleNavigate}
        onToggleSfx={handleToggleSfx}
        onToggleMusic={handleToggleMusic}
        onToggleMotion={handleToggleMotion}
      />

      {screen === 'welcome' && (
        <WelcomeScreen
          initialName={studentName}
          musicEnabled={audioPrefs.musicEnabled}
          subjectCount={availableSubjects.length}
          totalQuestions={totalQuestions}
          onStart={handleStartFromWelcome}
          onToggleMusic={handleToggleMusic}
        />
      )}

      {screen === 'home' && canEdit && Boolean(db) && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 flex justify-end">
          <button
            type="button"
            onClick={() => setScreen('materials')}
            className="btn-bouncy btn-cobalt-primary h-11 px-5 rounded-2xl text-sm font-bold"
          >
            + Thêm tài liệu ôn tập
          </button>
        </div>
      )}

      {screen === 'materials' && canEdit && (
        <MaterialsManager db={db} materials={materials} onGoHome={() => setScreen('home')} />
      )}

      {screen === 'home' && (
        <HomeScreen
          studentName={studentName}
          subjects={SUBJECTS}
          bestScores={bestScores}
          sessions={sessions}
          onUpdateName={handleUpdateName}
          onOpenSubjectPicker={handleOpenSubjectPicker}
          onStartQuiz={handleStartQuiz}
          onOpenNotebook={(subId) => {
            sound.playClick();
            if (subId) setNotebookSubjectId(subId);
            setScreen('notebook');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenCertificate={(subId) => {
            sound.playClick();
            setCertificateSubjectId(subId);
            setScreen('certificate');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onPreviewPdf={(subj) => {
            sound.playClick();
            setPdfPreviewSubject(subj);
          }}
          onOpenUnavailable={(subj) => {
            sound.playClick();
            setActiveSubjectId(subj.id);
            setScreen('unavailable');
          }}
        />
      )}

      {screen === 'subject-picker' && (
        <SubjectPracticePicker
          subject={activeSubject}
          session={sessions[activeSubjectId]}
          bestScore={bestScores[activeSubjectId]}
          onSelectMode={(modeId, resetMode) => handleStartMode(activeSubjectId, modeId, resetMode)}
          onResetWholeSubject={() => handleResetWholeSubject(activeSubjectId)}
          onOpenNotebook={() => {
            setNotebookSubjectId(activeSubjectId);
            setScreen('notebook');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onPreviewPdf={() => setPdfPreviewSubject(activeSubject)}
          onOpenCertificate={() => {
            setCertificateSubjectId(activeSubjectId);
            setScreen('certificate');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onGoHome={() => setScreen('home')}
        />
      )}

      {screen === 'quiz' && (
        <QuizScreen
          subject={activeSubject}
          activeMode={activeMode}
          questions={activeQuestions}
          currentIndex={currentIndex}
          answers={answers}
          onChangeIndex={handleChangeIndex}
          onUpdateAnswer={handleUpdateAnswer}
          onFinish={handleFinishQuiz}
          onOpenModePicker={() => handleOpenSubjectPicker(activeSubjectId)}
          onGoHome={() => setScreen('home')}
        />
      )}

      {screen === 'result' && (
        <ResultScreen
          studentName={studentName}
          subject={activeSubject}
          activeMode={activeMode}
          questions={activeQuestions}
          answers={answers}
          onUpdateAnswer={handleUpdateAnswer}
          onRestartMode={() => handleStartMode(activeSubjectId, activeMode.id, true)}
          onOpenModePicker={() => handleOpenSubjectPicker(activeSubjectId)}
          onGoHome={() => setScreen('home')}
          onOpenCertificate={() => {
            setCertificateSubjectId(activeSubjectId);
            setScreen('certificate');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {screen === 'notebook' && (
        <StudyNotebook
          initialSubject={notebookSubjectId}
          onGoHome={() => setScreen('home')}
          onStartSubject={(id) => handleOpenSubjectPicker(id)}
        />
      )}

      {screen === 'certificate' && (
        <CertificateView
          studentName={studentName}
          subjects={SUBJECTS}
          bestScores={bestScores}
          initialSubjectId={certificateSubjectId}
          onStartQuiz={(id) => handleOpenSubjectPicker(id)}
          onGoHome={() => setScreen('home')}
        />
      )}

      {screen === 'unavailable' && (
        <UnavailableSubjectScreen
          subject={activeSubject}
          availableSubjects={availableSubjects}
          onStartSubject={(id) => handleOpenSubjectPicker(id)}
          onGoHome={() => setScreen('home')}
        />
      )}

      <PdfPreviewModal
        subject={pdfPreviewSubject}
        onClose={() => setPdfPreviewSubject(null)}
      />
    </div>
  );
}
