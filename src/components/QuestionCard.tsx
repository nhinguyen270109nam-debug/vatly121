import React, { useState } from 'react';
import {
  CheckCircle2,
  Flag,
  HelpCircle,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import { MathText } from './MathText';
import { CHAPTER_META, DIFFICULTY_META } from '../constants/ui';
import type { Question } from '../types/physics';
import { isShortAnswerCorrect, scoreTrueFalseQuestion } from '../utils/scoring';

interface QuestionCardProps {
  indexLabel: string;
  question: Question;
  mode: 'practice' | 'exam' | 'review';
  mcqAnswer?: number;
  tfAnswer?: Partial<Record<'a' | 'b' | 'c' | 'd', boolean>>;
  shortAnswer?: string;
  flagged?: boolean;
  onToggleFlag?: () => void;
  onChangeMcq?: (idx: number) => void;
  onChangeTf?: (stmtId: 'a' | 'b' | 'c' | 'd', value: boolean) => void;
  onChangeShort?: (val: string) => void;
  onPracticeCheck?: (questionId: string, isCorrect: boolean) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuestionCard: React.FC<QuestionCardProps> = ({
  indexLabel,
  question,
  mode,
  mcqAnswer,
  tfAnswer,
  shortAnswer,
  flagged,
  onToggleFlag,
  onChangeMcq,
  onChangeTf,
  onChangeShort,
  onPracticeCheck,
}) => {
  const [showHint, setShowHint] = useState(false);
  const [checkedPractice, setCheckedPractice] = useState(false);

  const chapterMeta = CHAPTER_META[question.chapterId];
  const diffMeta = DIFFICULTY_META[question.difficulty];
  const showSolution = mode === 'review' || (mode === 'practice' && checkedPractice);

  const hasAnyAnswer = (() => {
    if (question.type === 'mcq') return typeof mcqAnswer === 'number';
    if (question.type === 'true_false') {
      return Boolean(tfAnswer && Object.keys(tfAnswer).length > 0);
    }
    return Boolean(shortAnswer && shortAnswer.trim().length > 0);
  })();

  const isQuestionFullyCorrect = (() => {
    if (question.type === 'mcq') return mcqAnswer === question.correctIndex;
    if (question.type === 'true_false') {
      return scoreTrueFalseQuestion(question, tfAnswer).correctCount === 4;
    }
    return isShortAnswerCorrect(question, shortAnswer);
  })();

  const handleCheckPractice = () => {
    setCheckedPractice(true);
    onPracticeCheck?.(question.id, isQuestionFullyCorrect);
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
      {/* Header Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs font-bold">
            {indexLabel}
          </span>
          <span
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${chapterMeta.badgeBg} ${chapterMeta.badgeText}`}
          >
            {chapterMeta.shortTitle}
          </span>
          <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${diffMeta.badgeClass}`}>
            {diffMeta.label}
          </span>
          {question.examRelevance && (
            <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60">
              {question.examRelevance}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {mode === 'practice' && (
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              {showHint ? 'Ẩn gợi ý' : 'Gợi ý phương pháp'}
            </button>
          )}
          {mode === 'exam' && onToggleFlag && (
            <button
              type="button"
              onClick={onToggleFlag}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                flagged
                  ? 'bg-amber-100 border-amber-300 text-amber-800 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              {flagged ? 'Đã gắn cờ' : 'Đặt cờ'}
            </button>
          )}
        </div>
      </div>

      {/* Prompt */}
      <div className="text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-100">
        <MathText text={question.prompt} />
      </div>

      {/* Hint Box */}
      {showHint && !showSolution && (
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 p-3.5 text-sm text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
          <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
          <div>
            <span className="font-semibold">Hướng dẫn tư duy: </span>
            <MathText text={question.methodHint} />
          </div>
        </div>
      )}

      {/* Question Body by Type */}
      {question.type === 'mcq' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {question.options.map((opt, idx) => {
            const isSelected = mcqAnswer === idx;
            const isCorrectOpt = idx === question.correctIndex;

            let styleClass =
              'border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 bg-slate-50/70 dark:bg-slate-800/50';
            if (showSolution) {
              if (isCorrectOpt) {
                styleClass =
                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
              } else if (isSelected && !isCorrectOpt) {
                styleClass =
                  'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
              } else {
                styleClass = 'border-slate-200 dark:border-slate-800 opacity-65';
              }
            } else if (isSelected) {
              styleClass =
                'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 ring-1 ring-indigo-600';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={mode === 'review'}
                onClick={() => {
                  if (mode === 'practice') setCheckedPractice(false);
                  onChangeMcq?.(idx);
                }}
                className={`text-left p-3.5 rounded-xl border text-sm transition-all flex items-start gap-2.5 ${
                  mode !== 'review' ? 'cursor-pointer' : 'cursor-default'
                } ${styleClass}`}
              >
                <span
                  className={`w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                    isSelected
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {LETTERS[idx]}
                </span>
                <span className="flex-1 leading-relaxed">
                  <MathText text={opt} />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {question.type === 'true_false' && (
        <div className="space-y-2.5">
          {question.statements.map((stmt) => {
            const picked = tfAnswer?.[stmt.id];
            const isCorrectStmt = typeof picked === 'boolean' && picked === stmt.isTrue;

            return (
              <div
                key={stmt.id}
                className={`rounded-xl border p-3.5 transition-colors ${
                  showSolution
                    ? isCorrectStmt
                      ? 'border-emerald-400/70 bg-emerald-50/60 dark:bg-emerald-950/20'
                      : 'border-rose-400/70 bg-rose-50/60 dark:bg-rose-950/20'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-sm leading-relaxed flex-1">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 mr-1.5">
                      {stmt.id})
                    </span>
                    <MathText text={stmt.text} />
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {(['true', 'false'] as const).map((choice) => {
                      const val = choice === 'true';
                      const active = picked === val;
                      return (
                        <button
                          key={choice}
                          type="button"
                          disabled={mode === 'review'}
                          onClick={() => {
                            if (mode === 'practice') setCheckedPractice(false);
                            onChangeTf?.(stmt.id, val);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                            mode !== 'review' ? 'cursor-pointer' : 'cursor-default'
                          } ${
                            active
                              ? val
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'bg-rose-600 border-rose-600 text-white'
                              : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {val ? 'Đúng' : 'Sai'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {showSolution && (
                  <div className="mt-2.5 pt-2.5 border-t border-slate-200/80 dark:border-slate-700/80 text-xs leading-relaxed flex items-start gap-2">
                    {isCorrectStmt ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div className="text-slate-700 dark:text-slate-300">
                      <span className="font-bold mr-1">
                        Đáp án: {stmt.isTrue ? 'Đúng' : 'Sai'}.
                      </span>
                      <MathText text={stmt.explanation} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {question.type === 'short_answer' && (
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Đáp số của bạn:
            </label>
            <input
              type="text"
              inputMode="decimal"
              disabled={mode === 'review'}
              value={shortAnswer ?? ''}
              onChange={(e) => {
                if (mode === 'practice') setCheckedPractice(false);
                onChangeShort?.(e.target.value);
              }}
              placeholder="Ví dụ: 22,8"
              className="w-36 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 font-mono text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-75"
            />
            {question.unit && (
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                ({question.unit})
              </span>
            )}
          </div>

          {showSolution && (
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold ${
                isQuestionFullyCorrect
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
              }`}
            >
              {isQuestionFullyCorrect ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <XCircle className="w-4 h-4" />
              )}
              Đáp án chuẩn: {String(question.correctValue).replace('.', ',')}
              {question.unit ? ` ${question.unit}` : ''}
            </span>
          )}
        </div>
      )}

      {/* Practice Check Action */}
      {mode === 'practice' && !checkedPractice && (
        <div className="pt-1">
          <button
            type="button"
            disabled={!hasAnyAnswer}
            onClick={handleCheckPractice}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            Kiểm tra đáp án
          </button>
        </div>
      )}

      {/* Solution & Explanation */}
      {showSolution && (
        <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 text-sm space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900 dark:text-white">
              Lời giải chi tiết
            </span>
            {question.type === 'true_false' && (
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                Đúng {scoreTrueFalseQuestion(question, tfAnswer).correctCount}/4 ý (+
                {scoreTrueFalseQuestion(question, tfAnswer).points} điểm)
              </span>
            )}
          </div>
          <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
            <MathText text={question.explanation} />
          </div>
        </div>
      )}
    </div>
  );
};
