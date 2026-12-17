import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  Compass,
  Flame,
  Lightbulb,
  Printer,
  ShieldAlert,
  Target,
} from 'lucide-react';
import {
  CHAPTER_CHEAT_SHEETS,
  EXAM_FOCUS_ITEMS,
  EXAM_STRUCTURE_2025,
  METHOD_GUIDES,
} from '../data/methodsAndExamFocus';
import { CHAPTER_META } from '../constants/ui';
import { MathText } from '../components/MathText';
import type { ChapterId } from '../types/physics';

export const FocusAndMethodsPage: React.FC = () => {
  const [subTab, setSubTab] = useState<'exam-focus' | 'summary-methods'>(
    'exam-focus'
  );
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>('all');

  const filteredFocus = useMemo(() => {
    if (chapterFilter === 'all') return EXAM_FOCUS_ITEMS;
    return EXAM_FOCUS_ITEMS.filter((item) => item.chapterId === chapterFilter);
  }, [chapterFilter]);

  const filteredCheatSheets = useMemo(() => {
    if (chapterFilter === 'all') return CHAPTER_CHEAT_SHEETS;
    return CHAPTER_CHEAT_SHEETS.filter((cs) => cs.chapterId === chapterFilter);
  }, [chapterFilter]);

  const filteredMethods = useMemo(() => {
    if (chapterFilter === 'all') return METHOD_GUIDES;
    return METHOD_GUIDES.filter(
      (mg) => mg.chapterId === 'chung' || mg.chapterId === chapterFilter
    );
  }, [chapterFilter]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Trọng tâm THPT & Tài liệu Tổng ôn – Phương pháp giải
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Nắm chắc ma trận đề thi 2025+, các phần thường ra nhất và quy trình làm bài hiệu quả theo từng dạng.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          In tài liệu tổng ôn
        </button>
      </div>

      {/* Sub-tabs */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1">
          <button
            onClick={() => setSubTab('exam-focus')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
              subTab === 'exam-focus'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            Phần thường ra trong THPT
          </button>
          <button
            onClick={() => setSubTab('summary-methods')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
              subTab === 'summary-methods'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5" />
            Tài liệu Tổng ôn & Phương pháp giải
          </button>
        </div>

        {/* Chapter Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setChapterFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              chapterFilter === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            Tất cả
          </button>
          {(['c1-nhiet', 'c2-khi', 'c3-tu', 'c4-hatnhan'] as ChapterId[]).map(
            (cid) => (
              <button
                key={cid}
                onClick={() => setChapterFilter(cid)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                  chapterFilter === cid
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {CHAPTER_META[cid].shortTitle}
              </button>
            )
          )}
        </div>
      </div>

      {subTab === 'exam-focus' ? (
        <div className="space-y-6">
          {/* Exam Structure 2025+ */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Cấu trúc đề thi Tốt nghiệp THPT môn Vật lý (từ 2025)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {EXAM_STRUCTURE_2025.map((row, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-2"
                >
                  <p className="text-sm font-extrabold text-indigo-700 dark:text-indigo-300">
                    {row.part}
                  </p>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {row.questionCount} • {row.maxScore}
                  </p>
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {row.pointsPerQuestion}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {row.focus}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Top High-Yield Topics */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              12 Chuyên đề trọng tâm hay xuất hiện nhất trong đề THPT
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredFocus.map((item) => {
                const meta = CHAPTER_META[item.chapterId];
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2 bg-slate-50/40 dark:bg-slate-800/30"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${meta.badgeBg} ${meta.badgeText}`}
                      >
                        {meta.shortTitle}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                          <Flame className="w-3 h-3" />
                          {item.frequency}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-200/80 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                          {item.partAppearance}
                        </span>
                      </div>
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                      <MathText text={item.topic} />
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Kỹ năng cần đạt:{' '}
                      </span>
                      <MathText text={item.keySkill} />
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Cheat Sheets */}
          <section className="space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Tài liệu Tổng ôn nhanh các chương (Cheat-sheet)
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {filteredCheatSheets.map((cs) => {
                const meta = CHAPTER_META[cs.chapterId];
                return (
                  <div
                    key={cs.chapterId}
                    className={`rounded-2xl border-l-4 ${meta.borderAccent} border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                        {cs.title}
                      </h4>
                      <span
                        className={`px-2.5 py-0.5 rounded-lg text-xs font-bold ${meta.badgeBg} ${meta.badgeText}`}
                      >
                        {meta.shortTitle}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                          Quy tắc vàng cần nhớ
                        </p>
                        <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                          {cs.coreRules.map((rule, rIdx) => (
                            <li key={rIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>
                                <MathText text={rule} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                          <ShieldAlert className="w-4 h-4" />
                          Lỗi hay mất điểm & Cách sửa
                        </p>
                        <div className="space-y-2">
                          {cs.fastChecks.map((fc, fIdx) => (
                            <div
                              key={fIdx}
                              className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-900/60 p-3 text-xs space-y-1"
                            >
                              <p className="font-bold text-rose-800 dark:text-rose-300">
                                Lỗi: {fc.mistake}
                              </p>
                              <p className="text-slate-700 dark:text-slate-300">
                                Khắc phục: {fc.fix}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Summary Mini Table */}
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                          <tr>
                            <th className="px-3.5 py-2 font-bold">Nội dung</th>
                            <th className="px-3.5 py-2 font-bold">Công thức / Quy tắc</th>
                            <th className="px-3.5 py-2 font-bold">Ghi chú thi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {cs.summaryTable.map((row, idx) => (
                            <tr key={idx}>
                              <td className="px-3.5 py-2 font-semibold text-slate-900 dark:text-white">
                                {row.concept}
                              </td>
                              <td className="px-3.5 py-2 text-indigo-700 dark:text-indigo-300">
                                <MathText text={row.formulaOrRule} />
                              </td>
                              <td className="px-3.5 py-2 text-slate-600 dark:text-slate-300">
                                <MathText text={row.note} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Effective Problem-Solving Methods */}
          <section className="space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Phương pháp làm bài hiệu quả & Kỹ thuật giải nhanh
            </h3>
            <div className="space-y-4">
              {filteredMethods.map((mg) => (
                <article
                  key={mg.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 text-xs font-bold">
                      {mg.targetType}
                    </span>
                    {mg.chapterId !== 'chung' && (
                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold ${CHAPTER_META[mg.chapterId].badgeBg} ${CHAPTER_META[mg.chapterId].badgeText}`}
                      >
                        {CHAPTER_META[mg.chapterId].shortTitle}
                      </span>
                    )}
                  </div>

                  <h4 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    <MathText text={mg.title} />
                  </h4>

                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Quy trình thực hiện từng bước
                    </p>
                    <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      {mg.steps.map((step, sIdx) => (
                        <li
                          key={sIdx}
                          className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800 p-3 leading-relaxed"
                        >
                          <MathText text={step} />
                        </li>
                      ))}
                    </ol>
                  </div>

                  {mg.proTips.length > 0 && (
                    <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 p-4 space-y-1.5">
                      <p className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                        <Lightbulb className="w-4 h-4" />
                        Mẹo giải nhanh phòng thi
                      </p>
                      {mg.proTips.map((tip, tIdx) => (
                        <p
                          key={tIdx}
                          className="text-sm text-amber-950 dark:text-amber-100 leading-relaxed"
                        >
                          • <MathText text={tip} />
                        </p>
                      ))}
                    </div>
                  )}

                  <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60 p-4 space-y-2 text-sm">
                    <p className="font-bold text-emerald-800 dark:text-emerald-300">
                      Ví dụ áp dụng thực tế
                    </p>
                    <p className="text-slate-800 dark:text-slate-200">
                      <span className="font-semibold">Đề bài: </span>
                      <MathText text={mg.workedExample.problem} />
                    </p>
                    <p className="text-slate-700 dark:text-slate-300">
                      <span className="font-semibold">Hướng giải: </span>
                      <MathText text={mg.workedExample.approach} />
                    </p>
                    <p className="font-bold text-emerald-700 dark:text-emerald-400">
                      Đáp số: <MathText text={mg.workedExample.answer} />
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
