import React, { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Filter, RotateCcw } from 'lucide-react';
import { PRACTICE_QUESTIONS } from '../data/practiceQuestions';
import { QuestionCard } from '../components/QuestionCard';
import { CHAPTER_META } from '../constants/ui';
import type { ChapterId, DifficultyLevel, Question } from '../types/physics';

interface PracticePageProps {
  solvedQuestions: Record<string, boolean>;
  wrongQuestionIds: string[];
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
}

export const PracticePage: React.FC<PracticePageProps> = ({
  solvedQuestions,
  wrongQuestionIds,
  onRecordAnswer,
}) => {
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | Question['type']>('all');
  const [diffFilter, setDiffFilter] = useState<'all' | DifficultyLevel>('all');
  const [onlyWrong, setOnlyWrong] = useState(false);

  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [tfAnswers, setTfAnswers] = useState<
    Record<string, Partial<Record<'a' | 'b' | 'c' | 'd', boolean>>>
  >({});
  const [shortAnswers, setShortAnswers] = useState<Record<string, string>>({});

  const filteredQuestions = useMemo(() => {
    return PRACTICE_QUESTIONS.filter((q) => {
      if (chapterFilter !== 'all' && q.chapterId !== chapterFilter) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      if (diffFilter !== 'all' && q.difficulty !== diffFilter) return false;
      if (onlyWrong && !wrongQuestionIds.includes(q.id)) return false;
      return true;
    });
  }, [chapterFilter, typeFilter, diffFilter, onlyWrong, wrongQuestionIds]);

  const correctTotal = Object.values(solvedQuestions).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Ôn tập Bài tập Phân dạng theo Chương
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Luyện tập đủ 3 dạng câu hỏi mới (Trắc nghiệm 4 lựa chọn, Đúng/Sai, Trả lời ngắn) kèm gợi ý tư duy và giải chi tiết.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Đã đúng: {correctTotal}/{PRACTICE_QUESTIONS.length}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <Filter className="w-3.5 h-3.5" />
          Bộ lọc bài tập
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setChapterFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              chapterFilter === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            Tất cả chương
          </button>
          {(['c1-nhiet', 'c2-khi', 'c3-tu', 'c4-hatnhan'] as ChapterId[]).map(
            (cid) => (
              <button
                key={cid}
                onClick={() => setChapterFilter(cid)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                  chapterFilter === cid
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {CHAPTER_META[cid].shortTitle}
              </button>
            )
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'all' | Question['type'])}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
          >
            <option value="all">Mọi dạng câu hỏi</option>
            <option value="mcq">Phần I: Trắc nghiệm 4 chọn 1</option>
            <option value="true_false">Phần II: Đúng / Sai</option>
            <option value="short_answer">Phần III: Trả lời ngắn</option>
          </select>

          <select
            value={diffFilter}
            onChange={(e) => setDiffFilter(e.target.value as 'all' | DifficultyLevel)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
          >
            <option value="all">Mọi mức độ</option>
            <option value="nhan-biet">Nhận biết</option>
            <option value="thong-hieu">Thông hiểu</option>
            <option value="van-dung">Vận dụng</option>
            <option value="van-dung-cao">Vận dụng cao</option>
          </select>

          <button
            onClick={() => setOnlyWrong((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
              onlyWrong
                ? 'bg-rose-600 border-rose-600 text-white'
                : 'border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 bg-rose-50/70 dark:bg-rose-950/30'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            Chỉ ôn câu làm sai ({wrongQuestionIds.length})
          </button>

          {(chapterFilter !== 'all' ||
            typeFilter !== 'all' ||
            diffFilter !== 'all' ||
            onlyWrong) && (
            <button
              onClick={() => {
                setChapterFilter('all');
                setTypeFilter('all');
                setDiffFilter('all');
                setOnlyWrong(false);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Xóa bộ lọc
            </button>
          )}
        </div>
      </div>

      {/* Question List */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center space-y-2">
          <p className="font-bold text-slate-700 dark:text-slate-200">
            {onlyWrong
              ? 'Tuyệt vời! Bạn không còn câu làm sai nào cần ôn lại.'
              : 'Không có bài tập nào khớp với bộ lọc hiện tại.'}
          </p>
          <p className="text-xs text-slate-500">
            Hãy thử bỏ bớt điều kiện lọc để xem thêm bài tập.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => (
            <QuestionCard
              key={q.id}
              indexLabel={`Bài ${idx + 1}`}
              question={q}
              mode="practice"
              mcqAnswer={mcqAnswers[q.id]}
              tfAnswer={tfAnswers[q.id]}
              shortAnswer={shortAnswers[q.id]}
              onChangeMcq={(choice) =>
                setMcqAnswers((prev) => ({ ...prev, [q.id]: choice }))
              }
              onChangeTf={(stmtId, val) =>
                setTfAnswers((prev) => ({
                  ...prev,
                  [q.id]: { ...(prev[q.id] ?? {}), [stmtId]: val },
                }))
              }
              onChangeShort={(val) =>
                setShortAnswers((prev) => ({ ...prev, [q.id]: val }))
              }
              onPracticeCheck={onRecordAnswer}
            />
          ))}
        </div>
      )}
    </div>
  );
};
