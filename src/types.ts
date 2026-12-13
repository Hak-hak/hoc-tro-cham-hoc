export type SubjectId =
  | 'math'
  | 'literature'
  | 'english'
  | 'science'
  | 'history'
  | 'geography'
  | 'tech'
  | 'informatics'
  | 'civics';

export type AppScreen =
  | 'materials'
  | 'welcome'
  | 'home'
  | 'subject-picker'
  | 'quiz'
  | 'result'
  | 'notebook'
  | 'certificate'
  | 'unavailable';

export type PracticeModeFormat = 'all' | 'mcq' | 'true-false' | 'fill-blank' | 'essay' | 'mixed';

export interface PracticeMode {
  id: string;
  title: string;
  shortTitle: string;
  groupTitle: string;
  description: string;
  format: PracticeModeFormat;
  formatLabel: string;
  questionIds: string[];
}

export type DiagramId =
  | 'math-q24'
  | 'math-b22'
  | 'math-b23'
  | 'math-b27'
  | 'en-sign-88'
  | 'en-sign-89'
  | 'en-sign-90'
  | 'en-sign-91'
  | 'en-sign-13'
  | 'en-sign-14';

export interface RemedialQuestion {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface ComparisonTable {
  headers: string[];
  rows: string[][];
}

interface BaseQuestion {
  id: string;
  partLabel: string;
  outlineNumber: string;
  prompt: string;
  subPrompts?: string[];
  svgDiagram?: DiagramId;
  image?: string;
  explanation: string;
  explanationBullets?: string[];
  explanationTable?: ComparisonTable;
  studyTip?: string;
  remedial: [RemedialQuestion, RemedialQuestion, RemedialQuestion];
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq';
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface TrueFalseStatement {
  key: 'a' | 'b' | 'c' | 'd';
  text: string;
  isTrue: boolean;
  reason: string;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true-false';
  statements: [TrueFalseStatement, TrueFalseStatement, TrueFalseStatement, TrueFalseStatement];
}

export interface BlankSlot {
  index: number;
  accepted: string[];
  displayAnswer: string;
}

export interface FillBlankQuestion extends BaseQuestion {
  type: 'fill-blank';
  wordBank?: string[];
  /** Segments split by blanks; segments.length === blanks.length + 1 */
  segments: string[];
  blanks: BlankSlot[];
}

export interface RubricPoint {
  label: string;
  keywords: string[];
}

export interface EssayQuestion extends BaseQuestion {
  type: 'essay';
  rubricPoints: RubricPoint[];
  modelAnswer: string[];
  modelTable?: ComparisonTable;
}

export type Question = McqQuestion | TrueFalseQuestion | FillBlankQuestion | EssayQuestion;

export interface SubjectConfig {
  id: SubjectId;
  name: string;
  outlineTitle: string;
  subtitle: string;
  schoolNote: string;
  pdfPath?: string;
  pdfFileName?: string;
  available: boolean;
  partialNote?: string;
  accentHex: string;
  softBgClass: string;
  countSummary: string;
  questions: Question[];
}

export interface QuestionAnswer {
  mcqChoice?: number;
  tfChoices?: Partial<Record<'a' | 'b' | 'c' | 'd', boolean>>;
  blankValues?: Record<number, string>;
  essayText?: string;
  essaySelfCorrect?: boolean;
  checked: boolean;
  isCorrect: boolean;
  remedialCompleted: boolean;
  remedialScore?: number;
}

export interface BestScoreRecord {
  subjectId: SubjectId;
  score: number;
  total: number;
  percent: number;
  completedAt: string;
  remedialMastered: number;
}

export interface SavedQuizSession {
  subjectId: SubjectId;
  modeId?: string;
  currentIndex: number;
  answers: Record<string, QuestionAnswer>;
  updatedAt: string;
}

export interface AudioPrefs {
  sfxEnabled: boolean;
  musicEnabled: boolean;
  motionEnabled: boolean;
}
