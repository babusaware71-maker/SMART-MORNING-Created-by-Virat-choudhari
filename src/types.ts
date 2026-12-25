export type Language = 'mr' | 'hi' | 'en';

export type SubjectId = 'marathi' | 'english' | 'maths';

export type AppView =
  | 'home'
  | 'assembly-date'
  | 'assembly-lang'
  | 'assembly-menu'
  | 'study-dashboard'
  | 'study-levels'
  | 'study-level-flow'
  | 'history'
  | 'certificate';

export type AssemblyItemId =
  | 'national-anthem'
  | 'state-anthem'
  | 'prayer'
  | 'special-day'
  | 'thought'
  | 'proverbs'
  | 'story'
  | 'gk'
  | 'group-song'
  | 'pasaydan';

export interface AssemblyHistoryEntry {
  id: string;
  studentId: string;
  studentName: string;
  date: string; // YYYY-MM-DD
  dayIndex: number; // 0-6
  lang: Language;
  completedCount: number;
  loggedAt: string;
}

export interface ProverbItem {
  text: string;
  meaning: string;
}

export interface StoryItem {
  title: string;
  paragraphs: string[];
  moral: string;
}

export interface GkItem {
  question: string;
  answer: string;
}

export interface DinvisheshResult {
  dateKey: string; // MM-DD
  lang: Language;
  title: string;
  highlights: string[];
  events: string[];
}

export type Shape2DKey =
  | 'circle'
  | 'square'
  | 'triangle'
  | 'rectangle'
  | 'oval'
  | 'pentagon'
  | 'hexagon';

export type Shape3DKey = 'cube' | 'cuboid' | 'sphere' | 'cone' | 'cylinder';

export interface StudyStep {
  id: string;
  heading: string;
  body: string;
  examples?: string[];
  formula?: string;
  tip?: string;
  shape2d?: Shape2DKey;
  shape3d?: Shape3DKey;
  showTables1To20?: boolean;
}

export interface QuizQuestion {
  id: string;
  subject: SubjectId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LevelDefinition {
  levelNumber: number; // 1 to 10
  subject: SubjectId;
  title: string;
  subtitle: string;
  steps: StudyStep[];
  testQuestions: QuizQuestion[]; // Short level test (4-5 MCQs)
}

export interface StudentProfile {
  studentId: string;
  fullName: string;
  rollNo: string;
  pin?: string;
  createdAt: string;
  lastSignInAt: string;
}

export interface LevelTestAttempt {
  id: string;
  studentId: string;
  studentName: string;
  subject: SubjectId;
  levelNumber: number;
  score: number;
  totalQuestions: number;
  percentage: number;
  passed: boolean;
  dateIso: string;
  takenAt: string;
}

export interface MasterTestAttempt {
  id: string;
  studentId: string;
  studentName: string;
  rollNo: string;
  score: number;
  totalQuestions: number; // 100
  percentage: number;
  passed: boolean;
  marathiScore: number;
  marathiTotal: number;
  englishScore: number;
  englishTotal: number;
  mathsScore: number;
  mathsTotal: number;
  timeTakenSeconds: number;
  tabSwitchCount: number;
  dateIso: string;
  takenAt: string;
}

export interface StudentProgressRecord {
  passedLevels: Record<SubjectId, number[]>; // e.g. [1, 2, 3]
  levelAttempts: LevelTestAttempt[];
  masterAttempts: MasterTestAttempt[];
}
