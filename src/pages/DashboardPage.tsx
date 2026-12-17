import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  FileCheck2,
  RotateCcw,
  Sigma,
  Sparkles,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { FORMULAS } from '../data/formulas';
import { PRACTICE_QUESTIONS } from '../data/practiceQuestions';
import { CHAPTER_META, type NavTabId } from '../constants/ui';
import { MathText } from '../components/MathText';
import type { StudyProgressState } from '../hooks/useStudyProgress';

interface DashboardPageProps {
  progress: StudyProgressState;
  onNavigate: (tab: NavTabId) => void;
  onResetProgress: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  progress,
  onNavigate,
  onResetProgress,
}) => {
  const totalTopics = CHAPTERS.reduce((acc, ch) => acc + ch.topics.length, 0);
  const completedCount = progress.completedTopics.length;
  const masteredCount = progress.masteredFormulas.length;
  const solvedCorrectCount = Object.values(progress.solvedQuestions).filter(Boolean).length;
  const latestExam = progress.examHistory[0];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-sky-700 text-white p-6 sm:p-8 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold backdrop-blur">
              <Sparkles className="w-3.5 h-3.5" />
              Chương trình GDPT 2018 • Ôn thi Tốt nghiệp THPT
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Tổng hợp Trọng tâm & Luyện đề Vật lý 12
            </h2>
            <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
              Học đúng trọng tâm 4 chương cốt lõi, tra cứu nhanh công thức kèm đơn vị chuẩn, nắm chắc ma trận câu hỏi hay ra và thi thử thực chiến 50 phút chuẩn cấu trúc 3 phần.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => onNavigate('exam')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-indigo-700 font-bold text-sm shadow hover:bg-indigo-50 transition-colors cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4" />
              Vào Phòng Thi Thực Chiến
            </button>
            <button
              onClick={() => onNavigate('focus')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm border border-white/20 transition-colors cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              Xem Trọng tâm THPT
            </button>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
            <span>Chuyên đề trọng tâm</span>
            <BookOpen className="w-4 h-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {completedCount} / {totalTopics}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Chuyên đề đã đánh dấu nắm vững
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
            <span>Công thức đã thuộc</span>
            <Sigma className="w-4 h-4 text-sky-500" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {masteredCount} / {FORMULAS.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Trong sổ tay công thức & flashcard
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
            <span>Bài tập tự luyện</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {solvedCorrectCount} / {PRACTICE_QUESTIONS.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {progress.wrongQuestionIds.length > 0
              ? `Còn ${progress.wrongQuestionIds.length} câu làm sai cần ôn lại`
              : 'Chưa có câu sai tồn đọng'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
            <span>Điểm thi gần nhất</span>
            <Award className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {latestExam ? `${latestExam.totalScore} / 10` : 'Chưa thi'}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {latestExam
              ? latestExam.examTitle
              : 'Có 3 đề thi thử chuẩn 2025+'}
          </p>
        </div>
      </section>

      {/* Wrong Questions Alert if any */}
      {progress.wrongQuestionIds.length > 0 && (
        <section className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-sm text-rose-900 dark:text-rose-200">
                Bạn đang có {progress.wrongQuestionIds.length} câu bài tập làm sai cần ôn lại
              </h3>
              <p className="text-xs text-rose-700 dark:text-rose-300 mt-0.5">
                Hệ thống tự động lưu các câu chưa đúng để bạn luyện tập lại cho đến khi làm đúng.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('practice')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0 cursor-pointer"
          >
            Ôn lại ngay
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </section>
      )}

      {/* 4 Chapters Roadmap */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Lộ trình Trọng tâm 4 Chương (Vật lí 12 mới)
          </h3>
          <button
            onClick={() => onNavigate('theory')}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Vào học lý thuyết <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHAPTERS.map((ch) => {
            const meta = CHAPTER_META[ch.id];
            const doneInChapter = ch.topics.filter((t) =>
              progress.completedTopics.includes(t.id)
            ).length;
            const pct = Math.round((doneInChapter / ch.topics.length) * 100);

            return (
              <div
                key={ch.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold ${meta.badgeBg} ${meta.badgeText}`}
                    >
                      {ch.shortTitle}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Tỷ trọng: {ch.examWeight}
                    </span>
                  </div>
                  <h4 className="font-bold text-base text-slate-900 dark:text-white">
                    {ch.subtitle}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    <MathText text={ch.overview} />
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400">
                      Hoàn thành {doneInChapter}/{ch.topics.length} chuyên đề
                    </span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">
                      {pct}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${meta.barColor}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Exam History */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Lịch sử Luyện đề Thực chiến
          </h3>
          <button
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-rose-600 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Đặt lại tiến độ học
          </button>
        </div>

        {progress.examHistory.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Bạn chưa hoàn thành đề thi thử nào. Hãy vào mục <strong>Luyện Đề Thực chiến</strong> để kiểm tra năng lực thực tế với thang điểm chuẩn 2025+.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-4">Đề thi</th>
                  <th className="py-2 pr-4">Tổng điểm</th>
                  <th className="py-2 pr-4">Phần I / II / III</th>
                  <th className="py-2 pr-4">Thời gian làm</th>
                  <th className="py-2">Ngày nộp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {progress.examHistory.map((item) => {
                  const mins = Math.floor(item.durationSecondsUsed / 60);
                  const secs = item.durationSecondsUsed % 60;
                  return (
                    <tr key={item.id}>
                      <td className="py-2.5 pr-4 font-semibold text-slate-800 dark:text-slate-200">
                        {item.examTitle}
                      </td>
                      <td className="py-2.5 pr-4 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {item.totalScore.toFixed(2)} đ
                      </td>
                      <td className="py-2.5 pr-4 text-xs text-slate-600 dark:text-slate-300 font-mono">
                        {item.part1Score} / {item.part2Score} / {item.part3Score}
                      </td>
                      <td className="py-2.5 pr-4 text-xs text-slate-500">
                        {mins}p {secs}s
                      </td>
                      <td className="py-2.5 text-xs text-slate-500">
                        {new Date(item.submittedAt).toLocaleDateString('vi-VN')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
