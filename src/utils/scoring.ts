import type {
  ChapterId,
  ExamPaper,
  ExamUserAnswers,
  ShortAnswerQuestion,
  TrueFalseQuestion,
} from '../types/physics';

export function normalizeNumericInput(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(',', '.');
  if (!cleaned) return null;
  if (!/^[+-]?\d*(\.\d+)?$/.test(cleaned)) return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

export function isShortAnswerCorrect(
  question: ShortAnswerQuestion,
  rawInput: string | undefined
): boolean {
  if (!rawInput) return false;
  const normalizedStr = rawInput.trim().replace(/\s+/g, '').replace(',', '.');
  if (question.acceptedStrings?.some((s) => s.replace(',', '.') === normalizedStr)) {
    return true;
  }
  const parsed = normalizeNumericInput(rawInput);
  if (parsed === null) return false;
  const tol = question.tolerance ?? 0.015;
  return Math.abs(parsed - question.correctValue) <= tol;
}

export function scoreTrueFalseQuestion(
  question: TrueFalseQuestion,
  userSelection: Partial<Record<'a' | 'b' | 'c' | 'd', boolean>> | undefined
): { correctCount: number; points: number } {
  if (!userSelection) return { correctCount: 0, points: 0 };

  let correctCount = 0;
  for (const stmt of question.statements) {
    const picked = userSelection[stmt.id];
    if (typeof picked === 'boolean' && picked === stmt.isTrue) {
      correctCount += 1;
    }
  }

  const pointsByCount: Record<number, number> = {
    0: 0,
    1: 0.1,
    2: 0.25,
    3: 0.5,
    4: 1.0,
  };

  return {
    correctCount,
    points: pointsByCount[correctCount] ?? 0,
  };
}

function roundTwo(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export interface GradedExamResult {
  totalScore: number;
  part1Score: number;
  part1Correct: number;
  part2Score: number;
  part2Details: Record<string, { correctCount: number; points: number }>;
  part3Score: number;
  part3Correct: number;
  chapterAccuracy: Record<ChapterId, { earned: number; max: number }>;
}

export function gradeExam(
  exam: ExamPaper,
  answers: ExamUserAnswers
): GradedExamResult {
  const chapterAccuracy: Record<ChapterId, { earned: number; max: number }> = {
    'c1-nhiet': { earned: 0, max: 0 },
    'c2-khi': { earned: 0, max: 0 },
    'c3-tu': { earned: 0, max: 0 },
    'c4-hatnhan': { earned: 0, max: 0 },
  };

  let part1Correct = 0;
  let part1Score = 0;
  for (const q of exam.part1) {
    const isCorrect = answers.part1[q.id] === q.correctIndex;
    const pts = isCorrect ? 0.25 : 0;
    if (isCorrect) part1Correct += 1;
    part1Score += pts;
    chapterAccuracy[q.chapterId].max = roundTwo(chapterAccuracy[q.chapterId].max + 0.25);
    chapterAccuracy[q.chapterId].earned = roundTwo(chapterAccuracy[q.chapterId].earned + pts);
  }

  let part2Score = 0;
  const part2Details: Record<string, { correctCount: number; points: number }> = {};
  for (const q of exam.part2) {
    const res = scoreTrueFalseQuestion(q, answers.part2[q.id]);
    part2Details[q.id] = res;
    part2Score += res.points;
    chapterAccuracy[q.chapterId].max = roundTwo(chapterAccuracy[q.chapterId].max + 1.0);
    chapterAccuracy[q.chapterId].earned = roundTwo(chapterAccuracy[q.chapterId].earned + res.points);
  }

  let part3Correct = 0;
  let part3Score = 0;
  for (const q of exam.part3) {
    const isCorrect = isShortAnswerCorrect(q, answers.part3[q.id]);
    const pts = isCorrect ? 0.25 : 0;
    if (isCorrect) part3Correct += 1;
    part3Score += pts;
    chapterAccuracy[q.chapterId].max = roundTwo(chapterAccuracy[q.chapterId].max + 0.25);
    chapterAccuracy[q.chapterId].earned = roundTwo(chapterAccuracy[q.chapterId].earned + pts);
  }

  const p1 = roundTwo(part1Score);
  const p2 = roundTwo(part2Score);
  const p3 = roundTwo(part3Score);

  return {
    totalScore: roundTwo(p1 + p2 + p3),
    part1Score: p1,
    part1Correct,
    part2Score: p2,
    part2Details,
    part3Score: p3,
    part3Correct,
    chapterAccuracy,
  };
}
