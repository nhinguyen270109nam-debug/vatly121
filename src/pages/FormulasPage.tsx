import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  Layers,
  ListFilter,
  RotateCw,
  Search,
  Star,
} from 'lucide-react';
import { FORMULAS } from '../data/formulas';
import { CHAPTER_META, PHYSICS_CONSTANTS } from '../constants/ui';
import { FormulaBox, MathText } from '../components/MathText';
import type { ChapterId } from '../types/physics';

interface FormulasPageProps {
  masteredFormulas: string[];
  starredFormulas: string[];
  onToggleMastered: (id: string) => void;
  onToggleStarred: (id: string) => void;
}

export const FormulasPage: React.FC<FormulasPageProps> = ({
  masteredFormulas,
  starredFormulas,
  onToggleMastered,
  onToggleStarred,
}) => {
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>('all');
  const [onlyMustKnow, setOnlyMustKnow] = useState(false);
  const [onlyStarred, setOnlyStarred] = useState(false);
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'flashcard'>('list');
  const [flashIndex, setFlashIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULAS.filter((f) => {
      if (chapterFilter !== 'all' && f.chapterId !== chapterFilter) return false;
      if (onlyMustKnow && !f.isMustKnow) return false;
      if (onlyStarred && !starredFormulas.includes(f.id)) return false;
      if (q) {
        const hay = `${f.name} ${f.latex} ${f.variables.map((v) => v.meaning).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [chapterFilter, onlyMustKnow, onlyStarred, query, starredFormulas]);

  const currentCard = filtered[flashIndex % Math.max(filtered.length, 1)];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Sổ tay Công thức Trọng tâm & Đơn vị
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Tổng hợp đầy đủ công thức thi THPT kèm giải thích đại lượng, đơn vị chuẩn SI và chế độ Flashcard tự kiểm tra.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1 shrink-0">
          <button
            onClick={() => setViewMode('list')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              viewMode === 'list'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <ListFilter className="w-3.5 h-3.5" />
            Danh sách
          </button>
          <button
            onClick={() => {
              setViewMode('flashcard');
              setFlashIndex(0);
              setRevealed(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              viewMode === 'flashcard'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Flashcard ({filtered.length})
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setChapterFilter('all');
              setFlashIndex(0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              chapterFilter === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            Tất cả ({FORMULAS.length})
          </button>
          {(['c1-nhiet', 'c2-khi', 'c3-tu', 'c4-hatnhan'] as ChapterId[]).map(
            (cid) => (
              <button
                key={cid}
                onClick={() => {
                  setChapterFilter(cid);
                  setFlashIndex(0);
                }}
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

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setFlashIndex(0);
              }}
              placeholder="Lọc theo tên công thức hoặc đại lượng..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setOnlyMustKnow((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                onlyMustKnow
                  ? 'bg-rose-50 border-rose-300 text-rose-700 dark:bg-rose-950/60 dark:border-rose-700 dark:text-rose-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-rose-500" />
              Chỉ phần chắc chắn thi
            </button>

            <button
              onClick={() => setOnlyStarred((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                onlyStarred
                  ? 'bg-amber-50 border-amber-300 text-amber-700 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Star className="w-3.5 h-3.5 text-amber-500" />
              Đã gắn sao ({starredFormulas.length})
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500">
          Không tìm thấy công thức nào khớp với bộ lọc hiện tại.
        </div>
      ) : viewMode === 'flashcard' && currentCard ? (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-md space-y-5">
            <div className="flex items-center justify-between text-xs">
              <span
                className={`px-2.5 py-1 rounded-lg font-bold ${CHAPTER_META[currentCard.chapterId].badgeBg} ${CHAPTER_META[currentCard.chapterId].badgeText}`}
              >
                {CHAPTER_META[currentCard.chapterId].shortTitle}
              </span>
              <span className="font-mono text-slate-500">
                Thẻ {(flashIndex % filtered.length) + 1} / {filtered.length}
              </span>
            </div>

            <div className="text-center py-4 space-y-3">
              <p className="text-xs uppercase tracking-wider font-semibold text-slate-400">
                Hãy tự nhẩm công thức cho:
              </p>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {currentCard.name}
              </h3>
            </div>

            {revealed ? (
              <div className="rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/70 p-5 space-y-4">
                <div className="text-center text-lg sm:text-xl text-slate-900 dark:text-white overflow-x-auto">
                  <FormulaBox latex={currentCard.latex} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {currentCard.variables.map((v, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-white/80 dark:bg-slate-900/70 px-3 py-2 border border-indigo-100 dark:border-indigo-900"
                    >
                      <span className="font-bold text-indigo-700 dark:text-indigo-300">
                        <MathText text={`$${v.symbol}$`} />
                      </span>
                      : {v.meaning} ({v.unit})
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 py-10 text-center">
                <button
                  onClick={() => setRevealed(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  Lật thẻ xem công thức
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onToggleMastered(currentCard.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                    masteredFormulas.includes(currentCard.id)
                      ? 'bg-emerald-600 text-white'
                      : 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {masteredFormulas.includes(currentCard.id)
                    ? 'Đã thuộc'
                    : 'Đánh dấu đã thuộc'}
                </button>
                {revealed && (
                  <button
                    onClick={() => setRevealed(false)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
                  >
                    <EyeOff className="w-3.5 h-3.5" />
                    Ẩn lại
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setFlashIndex(
                      (prev) => (prev - 1 + filtered.length) % filtered.length
                    );
                    setRevealed(false);
                  }}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Thẻ trước
                </button>
                <button
                  onClick={() => {
                    setFlashIndex((prev) => (prev + 1) % filtered.length);
                    setRevealed(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  Thẻ tiếp theo
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((f) => {
            const meta = CHAPTER_META[f.chapterId];
            const isMastered = masteredFormulas.includes(f.id);
            const isStarred = starredFormulas.includes(f.id);

            return (
              <div
                key={f.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${meta.badgeBg} ${meta.badgeText}`}
                      >
                        {meta.shortTitle}
                      </span>
                      {f.examTag && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                          {f.examTag}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => onToggleStarred(f.id)}
                      className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      title="Gắn sao công thức cần nhớ"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          isStarred
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-400'
                        }`}
                      />
                    </button>
                  </div>

                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {f.name}
                  </h3>

                  <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 px-4 py-3 overflow-x-auto text-slate-900 dark:text-white">
                    <FormulaBox latex={f.latex} />
                  </div>

                  <div className="space-y-1.5 text-xs">
                    {f.variables.map((v, idx) => (
                      <div key={idx} className="flex items-baseline gap-2 text-slate-700 dark:text-slate-300">
                        <span className="font-bold text-indigo-600 dark:text-indigo-400 min-w-[3.5rem]">
                          <MathText text={`$${v.symbol}$`} />
                        </span>
                        <span className="flex-1">{v.meaning}</span>
                        <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          {v.unit}
                        </span>
                      </div>
                    ))}
                  </div>

                  {f.unitConversions && f.unitConversions.length > 0 && (
                    <div className="rounded-lg bg-sky-50 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-800/60 px-3 py-2 text-xs text-sky-900 dark:text-sky-200 space-y-0.5">
                      <p className="font-bold">Quy đổi đơn vị hay gặp:</p>
                      {f.unitConversions.map((conv, idx) => (
                        <p key={idx}>• {conv}</p>
                      ))}
                    </div>
                  )}

                  {f.condition && (
                    <p className="text-xs italic text-amber-700 dark:text-amber-300">
                      Lưu ý: <MathText text={f.condition} />
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <button
                    onClick={() => onToggleMastered(f.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                      isMastered
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isMastered ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Physics Constants Reference Table */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Bảng Hằng số Vật lý & Quy đổi chuẩn thường dùng trong đề thi
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PHYSICS_CONSTANTS.map((c, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 p-3 text-xs space-y-1"
            >
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                {c.name}
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                <MathText text={`$${c.symbol} =$ ${c.value}`} />
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
