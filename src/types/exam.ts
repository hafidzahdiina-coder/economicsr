export type QuestionType = 'pg' | 'pgk' | 'bs' | 'isian';

export type VisualType =
  | 'table'
  | 'supply-curve-x5'
  | 'equilibrium-x6'
  | 'equilibrium-x28'
  | 'import-bar-x15'
  | 'inequality-bar-xi14'
  | 'ppc-curve'
  | 'circular-flow'
  | 'elasticity-curve'
  | 'lorenz-curve'
  | 'growth-inflation-chart';

export interface TableVisualData {
  caption?: string;
  headers: string[];
  rows: (string | number)[][];
}

export interface QuestionVisual {
  type: VisualType;
  title?: string;
  table?: TableVisualData;
}

export interface QuestionOption {
  id: string; // 'A' | 'B' | 'C' | 'D' | 'E'
  text: string;
}

export interface Question {
  id: string;
  sourceClass: 'X' | 'XI' | 'Latihan';
  sourceNumber?: number;
  topicId: string;
  topicName: string;
  type: QuestionType;
  contextTitle?: string;
  contextBody?: string;
  prompt: string;
  visual?: QuestionVisual;
  options?: QuestionOption[]; // for pg and pgk
  /**
   * For pg: ['D']
   * For pgk: ['A', 'C', 'E']
   * For bs: ['Benar'] or ['Salah']
   * For isian: ['prioritas'] or ['400', '40000']
   */
  correctAnswers: string[];
  explanation: string;
  rubricWeight?: number; // official rubric points (3 or 5) if applicable
}

export interface ExamPackage {
  id: string;
  mode: 'psas' | 'materi';
  badgeLabel: string;
  title: string;
  subtitle: string;
  gradeLabel: string;
  accentColor: 'amber' | 'sky' | 'pink' | 'emerald';
  questionIds: string[];
  useOfficialRubricWeights?: boolean;
}

export type AnswerValue = string | string[];

export interface QuestionResultItem {
  question: Question;
  studentAnswer: AnswerValue | null;
  studentAnswerDisplay: string;
  correctAnswerDisplay: string;
  earnedPoints: number;
  maxPoints: number;
  status: 'correct' | 'partial' | 'wrong' | 'blank';
}

export interface ExamAttemptRecord {
  id: string;
  studentName: string;
  studentClass: string;
  packageId: string;
  packageTitle: string;
  mode: 'psas' | 'materi';
  score: number; // 0 - 100
  earnedPoints: number;
  maxPoints: number;
  passed: boolean; // score >= 78 && !disqualified
  disqualified: boolean;
  violationsCount: number;
  violationReasons: string[];
  durationSeconds: number;
  totalAllowedSeconds: number;
  submittedAtIso: string;
  counts: {
    correct: number;
    partial: number;
    wrong: number;
    blank: number;
  };
  breakdown: QuestionResultItem[];
}
