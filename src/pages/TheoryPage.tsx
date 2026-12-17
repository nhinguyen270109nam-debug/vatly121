import React, { useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  CheckCircle2,
  Flame,
  Sparkles,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { MathText } from '../components/MathText';
import { CHAPTER_META } from '../constants/ui';
import type { ChapterId } from '../types/physics';

interface TheoryPageProps {
  completedTopics: string[];
  onToggleTopic: (topicId: string) => void;
}

export const TheoryPage: React.FC<TheoryPageProps> = ({
  completedTopics,
  onToggleTopic,
}) => {
  const [selectedChapter, setSelectedChapter] = useState<ChapterId>('c1-nhiet');

  const activeChapter =
    CHAPTERS.find((c) => c.id === selectedChapter) ?? CHAPTERS[0];
  const meta = CHAPTER_META[activeChapter.id];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Lý thuyết Trọng tâm theo từng Chương
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Lọc bỏ phần lan man, chỉ giữ lại kiến thức cốt lõi, bảng so sánh và các bẫy hay mất điểm trong đề thi THPT.
        </p>
      </div>

      {/* Chapter Selector Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {CHAPTERS.map((ch) => {
          const isSelected = ch.id === selectedChapter;
          const chMeta = CHAPTER_META[ch.id];
          const doneCount = ch.topics.filter((t) =>
            completedTopics.includes(t.id)
          ).length;

          return (
            <button
              key={ch.id}
              onClick={() => setSelectedChapter(ch.id)}
              className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                isSelected
                  ? `bg-white dark:bg-slate-900 border-indigo-600 ring-2 ring-indigo-600/20 shadow-sm`
                  : 'bg-white/60 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${chMeta.badgeBg} ${chMeta.badgeText}`}
                >
                  Chương {ch.number}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {doneCount}/{ch.topics.length}
                </span>
              </div>
              <p className="mt-2 font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                {ch.shortTitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Chapter Overview Card */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {activeChapter.title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {activeChapter.subtitle}
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold ${meta.badgeBg} ${meta.badgeText}`}
          >
            Tỷ trọng đề THPT: {activeChapter.examWeight}
          </span>
        </div>
        <p className="mt-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {activeChapter.overview}
        </p>
      </div>

      {/* Topics List */}
      <div className="space-y-5">
        {activeChapter.topics.map((topic, idx) => {
          const isDone = completedTopics.includes(topic.id);

          return (
            <article
              key={topic.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-5"
            >
              {/* Topic Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      Phần {activeChapter.number}.{idx + 1}
                    </span>
                    {topic.mustKnow && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 text-[11px] font-bold">
                        <Flame className="w-3 h-3" />
                        Trọng tâm thi
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-medium">
                      Tần suất ra đề: {topic.examFrequency}
                    </span>
                  </div>
                  <h4 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    <MathText text={topic.title} />
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <MathText text={topic.summary} />
                  </p>
                </div>

                <button
                  onClick={() => onToggleTopic(topic.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-colors cursor-pointer ${
                    isDone
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {isDone ? (
                    <>
                      <BookmarkCheck className="w-4 h-4" />
                      Đã nắm vững
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Đánh dấu đã thuộc
                    </>
                  )}
                </button>
              </div>

              {/* Key Points */}
              <div className="space-y-3">
                {topic.keyPoints.map((kp, kIdx) => (
                  <div
                    key={kIdx}
                    className={`rounded-xl p-4 border ${
                      kp.highlight
                        ? 'bg-indigo-50/70 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/70'
                        : 'bg-slate-50/80 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-800'
                    }`}
                  >
                    <h5 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                      {kp.highlight && (
                        <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      )}
                      <MathText text={kp.title} />
                    </h5>
                    <div className="mt-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                      <MathText text={kp.content} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Optional Comparison Table */}
              {topic.comparisonTable && (
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                      <tr>
                        {topic.comparisonTable.headers.map((h, hIdx) => (
                          <th key={hIdx} className="px-3.5 py-2.5 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {topic.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="bg-white dark:bg-slate-900">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3.5 py-2.5 ${
                                cIdx === 0
                                  ? 'font-semibold text-slate-900 dark:text-white'
                                  : 'text-slate-600 dark:text-slate-300'
                              }`}
                            >
                              <MathText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Common Traps */}
              {topic.commonTraps.length > 0 && (
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    Bẫy đề thi & Lưu ý chống mất điểm
                  </p>
                  <ul className="space-y-1.5 text-sm text-amber-950 dark:text-amber-100 list-disc pl-5">
                    {topic.commonTraps.map((trap, tIdx) => (
                      <li key={tIdx} className="leading-relaxed">
                        <MathText text={trap} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Quick Example */}
              {topic.quickExample && (
                <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60 p-4 space-y-2 text-sm">
                  <p className="font-bold text-emerald-800 dark:text-emerald-300">
                    Ví dụ minh họa nhanh
                  </p>
                  <p className="text-slate-800 dark:text-slate-200">
                    <MathText text={topic.quickExample.question} />
                  </p>
                  <p className="text-emerald-900 dark:text-emerald-200 pt-1 border-t border-emerald-200/70 dark:border-emerald-800/60">
                    <span className="font-semibold">Giải nhanh: </span>
                    <MathText text={topic.quickExample.solution} />
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
