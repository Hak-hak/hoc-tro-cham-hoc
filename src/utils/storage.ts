import { AudioPrefs, BestScoreRecord, SavedQuizSession, SubjectId } from '../types';

const KEYS = {
  NAME: 'bom_ontap_hk1_l6_student_name',
  SCORES: 'bom_ontap_hk1_l6_best_scores',
  SESSIONS: 'bom_ontap_hk1_l6_sessions',
  PREFS: 'bom_ontap_hk1_l6_audio_prefs',
} as const;

function migrateLegacySubjectKey(key: string): SubjectId {
  if (key === 'history-geo') return 'geography';
  return key as SubjectId;
}

export function loadStudentName(): string {
  try {
    return localStorage.getItem(KEYS.NAME) ?? '';
  } catch {
    return '';
  }
}

export function saveStudentName(name: string): void {
  try {
    localStorage.setItem(KEYS.NAME, name.trim());
  } catch {
    // Ignore storage quota errors
  }
}

export function loadBestScores(): Partial<Record<SubjectId, BestScoreRecord>> {
  try {
    const raw = localStorage.getItem(KEYS.SCORES);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, BestScoreRecord>;
    const migrated: Partial<Record<SubjectId, BestScoreRecord>> = {};
    for (const [k, val] of Object.entries(parsed)) {
      const nextKey = migrateLegacySubjectKey(k);
      if (!migrated[nextKey] || val.percent > (migrated[nextKey]?.percent ?? -1)) {
        migrated[nextKey] = { ...val, subjectId: nextKey };
      }
    }
    return migrated;
  } catch {
    return {};
  }
}

export function saveBestScore(record: BestScoreRecord): Partial<Record<SubjectId, BestScoreRecord>> {
  const current = loadBestScores();
  const prev = current[record.subjectId];
  const merged: BestScoreRecord =
    prev && prev.percent > record.percent
      ? {
          ...prev,
          remedialMastered: Math.max(prev.remedialMastered, record.remedialMastered),
        }
      : record;
  const next = { ...current, [record.subjectId]: merged };
  try {
    localStorage.setItem(KEYS.SCORES, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function loadSessions(): Partial<Record<SubjectId, SavedQuizSession>> {
  try {
    const raw = localStorage.getItem(KEYS.SESSIONS);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, SavedQuizSession>;
    const migrated: Partial<Record<SubjectId, SavedQuizSession>> = {};
    for (const [k, val] of Object.entries(parsed)) {
      const nextKey = migrateLegacySubjectKey(k);
      migrated[nextKey] = { ...val, subjectId: nextKey };
    }
    return migrated;
  } catch {
    return {};
  }
}

export function saveSession(session: SavedQuizSession): void {
  try {
    const current = loadSessions();
    current[session.subjectId] = session;
    localStorage.setItem(KEYS.SESSIONS, JSON.stringify(current));
  } catch {
    // Ignore
  }
}

export function clearSession(subjectId: SubjectId): void {
  try {
    const current = loadSessions();
    delete current[subjectId];
    localStorage.setItem(KEYS.SESSIONS, JSON.stringify(current));
  } catch {
    // Ignore
  }
}

export function loadAudioPrefs(): AudioPrefs {
  try {
    const raw = localStorage.getItem(KEYS.PREFS);
    if (!raw) return { sfxEnabled: true, musicEnabled: false, motionEnabled: true };
    const parsed = JSON.parse(raw) as Partial<AudioPrefs>;
    return {
      sfxEnabled: parsed.sfxEnabled ?? true,
      musicEnabled: false,
      motionEnabled: parsed.motionEnabled ?? true,
    };
  } catch {
    return { sfxEnabled: true, musicEnabled: false, motionEnabled: true };
  }
}

export function saveAudioPrefs(prefs: AudioPrefs): void {
  try {
    localStorage.setItem(KEYS.PREFS, JSON.stringify(prefs));
  } catch {
    // Ignore
  }
}

export function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
