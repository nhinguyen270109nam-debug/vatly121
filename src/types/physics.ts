export type ChapterId = 'c1-nhiet' | 'c2-khi' | 'c3-tu' | 'c4-hatnhan';

export type DifficultyLevel =
  | 'nhan-biet'
  | 'thong-hieu'
  | 'van-dung'
  | 'van-dung-cao';

export interface KeyPoint {
  title: string;
  content: string;
  highlight?: boolean;
}

export interface TopicSection {
  id: string;
  title: string;
  mustKnow: boolean;
  examFrequency: 'Rất cao' | 'Cao' | 'Trung bình';
  summary: string;
  keyPoints: KeyPoint[];
  commonTraps: string[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  quickExample?: {
    question: string;
    solution: string;
  };
}

export interface ChapterData {
  id: ChapterId;
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  examWeight: string;
  accentColor: 'amber' | 'sky' | 'indigo' | 'emerald';
  overview: string;
  topics: TopicSection[];
}

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface FormulaItem {
  id: string;
  chapterId: ChapterId;
  name: string;
  latex: string;
  isMustKnow: boolean;
  examTag?: string;
  variables: FormulaVariable[];
  unitConversions?: string[];
  condition?: string;
}

export interface ExamFocusItem {
  id: string;
  chapterId: ChapterId;
  topic: string;
  frequency: 'Chắc chắn có' | 'Thường xuyên' | 'Phân loại';
  partAppearance: string;
  keySkill: string;
}

export interface ChapterCheatSheet {
  chapterId: ChapterId;
  title: string;
  coreRules: string[];
  fastChecks: { mistake: string; fix: string }[];
  summaryTable: { concept: string; formulaOrRule: string; note: string }[];
}

export interface MethodGuide {
  id: string;
  chapterId: ChapterId | 'chung';
  title: string;
  targetType: string;
  steps: string[];
  proTips: string[];
  workedExample: {
    problem: string;
    approach: string;
    answer: string;
  };
}

export interface BaseQuestion {
  id: string;
  chapterId: ChapterId;
  difficulty: DifficultyLevel;
  prompt: string;
  methodHint: string;
  explanation: string;
  examRelevance?: string;
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq';
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface TrueFalseStatement {
  id: 'a' | 'b' | 'c' | 'd';
  text: string;
  isTrue: boolean;
  explanation: string;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true_false';
  statements: [
    TrueFalseStatement,
    TrueFalseStatement,
    TrueFalseStatement,
    TrueFalseStatement,
  ];
}

export interface ShortAnswerQuestion extends BaseQuestion {
  type: 'short_answer';
  correctValue: number;
  tolerance?: number;
  unit?: string;
  acceptedStrings?: string[];
}

export type Question = McqQuestion | TrueFalseQuestion | ShortAnswerQuestion;

export interface ExamPaper {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  description: string;
  tags: string[];
  part1: McqQuestion[];
  part2: TrueFalseQuestion[];
  part3: ShortAnswerQuestion[];
}

export interface ExamUserAnswers {
  part1: Record<string, number>;
  part2: Record<string, Partial<Record<'a' | 'b' | 'c' | 'd', boolean>>>;
  part3: Record<string, string>;
}

export interface ExamAttemptRecord {
  id: string;
  examId: string;
  examTitle: string;
  submittedAt: string;
  durationSecondsUsed: number;
  totalScore: number;
  part1Score: number;
  part2Score: number;
  part3Score: number;
  chapterAccuracy: Record<ChapterId, { earned: number; max: number }>;
}
