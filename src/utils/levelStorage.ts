import {
  LevelTestAttempt,
  MasterTestAttempt,
  StudentProfile,
  StudentProgressRecord,
  SubjectId,
} from '../types';

const PROFILES_KEY = 'smart_morning_v3_profiles';
const ACTIVE_ID_KEY = 'smart_morning_v3_active_student';
const PROGRESS_KEY = 'smart_morning_v3_progress';

export function buildStudentId(fullName: string, rollNo: string): string {
  const cleanName = fullName
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\u0900-\u097f-]/g, '');
  const cleanRoll = rollNo
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[^a-z0-9-]/g, '');
  return `stu-${cleanRoll || 'id'}-${cleanName || 'learner'}`;
}

export function createEmptyProgress(): StudentProgressRecord {
  return {
    passedLevels: {
      marathi: [],
      english: [],
      maths: [],
    },
    levelAttempts: [],
    masterAttempts: [],
  };
}

export function getStudentProgress(
  map: Record<string, StudentProgressRecord>,
  studentId: string
): StudentProgressRecord {
  const raw = map[studentId];
  if (!raw) return createEmptyProgress();
  return {
    passedLevels: {
      marathi: Array.isArray(raw.passedLevels?.marathi) ? raw.passedLevels.marathi : [],
      english: Array.isArray(raw.passedLevels?.english) ? raw.passedLevels.english : [],
      maths: Array.isArray(raw.passedLevels?.maths) ? raw.passedLevels.maths : [],
    },
    levelAttempts: Array.isArray(raw.levelAttempts) ? raw.levelAttempts : [],
    masterAttempts: Array.isArray(raw.masterAttempts) ? raw.masterAttempts : [],
  };
}

export function loadProfiles(): StudentProfile[] {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (p): p is StudentProfile =>
        Boolean(p) &&
        typeof p === 'object' &&
        typeof p.studentId === 'string' &&
        typeof p.fullName === 'string'
    );
  } catch {
    return [];
  }
}

export function saveProfiles(profiles: StudentProfile[]): void {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  } catch {
    // ignore storage quota errors
  }
}

export function loadActiveStudentId(): string | null {
  try {
    const val = localStorage.getItem(ACTIVE_ID_KEY);
    return val && val.trim() ? val : null;
  } catch {
    return null;
  }
}

export function saveActiveStudentId(id: string | null): void {
  try {
    if (id) localStorage.setItem(ACTIVE_ID_KEY, id);
    else localStorage.removeItem(ACTIVE_ID_KEY);
  } catch {
    // ignore
  }
}

export function loadProgressMap(): Record<string, StudentProgressRecord> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, StudentProgressRecord>)
      : {};
  } catch {
    return {};
  }
}

export function saveProgressMap(map: Record<string, StudentProgressRecord>): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export function recordLevelAttempt(
  map: Record<string, StudentProgressRecord>,
  attempt: LevelTestAttempt
): Record<string, StudentProgressRecord> {
  const current = getStudentProgress(map, attempt.studentId);
  const subjectLevels = current.passedLevels[attempt.subject];
  const updatedSubjectLevels =
    attempt.passed && !subjectLevels.includes(attempt.levelNumber)
      ? [...subjectLevels, attempt.levelNumber].sort((a, b) => a - b)
      : subjectLevels;

  return {
    ...map,
    [attempt.studentId]: {
      passedLevels: {
        ...current.passedLevels,
        [attempt.subject]: updatedSubjectLevels,
      },
      levelAttempts: [attempt, ...current.levelAttempts],
      masterAttempts: current.masterAttempts,
    },
  };
}

export function recordMasterAttempt(
  map: Record<string, StudentProgressRecord>,
  attempt: MasterTestAttempt
): Record<string, StudentProgressRecord> {
  const current = getStudentProgress(map, attempt.studentId);
  return {
    ...map,
    [attempt.studentId]: {
      passedLevels: current.passedLevels,
      levelAttempts: current.levelAttempts,
      masterAttempts: [attempt, ...current.masterAttempts],
    },
  };
}

export function isLevelUnlocked(
  progress: StudentProgressRecord,
  subject: SubjectId,
  levelNumber: number
): boolean {
  if (levelNumber <= 1) return true;
  return progress.passedLevels[subject].includes(levelNumber - 1);
}

export function getUnlockedLevelDisplay(
  progress: StudentProgressRecord,
  subject: SubjectId
): number {
  const passedCount = progress.passedLevels[subject].length;
  return Math.min(10, passedCount + 1);
}

export function isMasterTestUnlocked(progress: StudentProgressRecord): boolean {
  return (
    progress.passedLevels.marathi.length >= 10 &&
    progress.passedLevels.english.length >= 10 &&
    progress.passedLevels.maths.length >= 10
  );
}

export function getBestPassedMasterAttempt(
  progress: StudentProgressRecord
): MasterTestAttempt | null {
  const passed = progress.masterAttempts.filter((a) => a.passed);
  if (passed.length === 0) return null;
  return passed.reduce((best, curr) => (curr.percentage >= best.percentage ? curr : best));
}
