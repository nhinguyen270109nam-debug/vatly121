import React, { useMemo, useState } from 'react';
import {
  Atom,
  BookOpen,
  Compass,
  FileCheck2,
  FlaskConical,
  LayoutDashboard,
  Menu,
  Moon,
  Search,
  Sigma,
  Sun,
  X,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { FORMULAS } from '../data/formulas';
import { METHOD_GUIDES } from '../data/methodsAndExamFocus';
import type { NavTabId } from '../constants/ui';

interface LayoutProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  wrongCount: number;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: NavTabId; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Tổng quan & Tiến độ', icon: LayoutDashboard },
  { id: 'theory', label: 'Lý thuyết Trọng tâm', icon: BookOpen },
  { id: 'formulas', label: 'Sổ tay Công thức', icon: Sigma },
  { id: 'focus', label: 'Trọng tâm & Phương pháp', icon: Compass },
  { id: 'practice', label: 'Ôn tập Bài tập', icon: FlaskConical },
  { id: 'exam', label: 'Luyện Đề Thực chiến', icon: FileCheck2 },
];

export const Layout: React.FC<LayoutProps> = ({
  activeTab,
  onSelectTab,
  darkMode,
  onToggleDarkMode,
  wrongCount,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];

    const results: { title: string; subtitle: string; targetTab: NavTabId }[] = [];

    for (const ch of CHAPTERS) {
      for (const topic of ch.topics) {
        if (
          topic.title.toLowerCase().includes(q) ||
          topic.summary.toLowerCase().includes(q)
        ) {
          results.push({
            title: topic.title,
            subtitle: `Lý thuyết • ${ch.shortTitle}`,
            targetTab: 'theory',
          });
        }
      }
    }

    for (const f of FORMULAS) {
      if (f.name.toLowerCase().includes(q) || f.latex.toLowerCase().includes(q)) {
        results.push({
          title: f.name,
          subtitle: 'Sổ tay Công thức',
          targetTab: 'formulas',
        });
      }
    }

    for (const m of METHOD_GUIDES) {
      if (m.title.toLowerCase().includes(q) || m.targetType.toLowerCase().includes(q)) {
        results.push({
          title: m.title,
          subtitle: 'Phương pháp giải nhanh',
          targetTab: 'focus',
        });
      }
    }

    return results.slice(0, 7);
  }, [searchQuery]);

  const handleNavClick = (id: NavTabId) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 z-30">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
            <Atom className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-base tracking-tight text-slate-900 dark:text-white leading-tight">
              Vật Lý 12 Master
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ôn thi THPT • CT GDPT 2018
            </p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </span>
                {item.id === 'practice' && wrongCount > 0 && (
                  <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                    {wrongCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <div className="rounded-xl bg-slate-100 dark:bg-slate-800/80 p-3.5 text-xs text-slate-600 dark:text-slate-300 space-y-1">
            <p className="font-semibold text-slate-800 dark:text-slate-100">
              Cấu trúc đề 2025+
            </p>
            <p>18 TN (4,5đ) • 4 Đ/S (4,0đ) • 6 TLN (1,5đ)</p>
            <p className="text-indigo-600 dark:text-indigo-400 font-medium">
              Thời gian: 50 phút
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 lg:pl-72 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="no-print sticky top-0 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Mở menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <span className="lg:hidden font-bold text-slate-900 dark:text-white">
              Vật Lý 12 Master
            </span>
          </div>

          {/* Global Quick Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              placeholder="Tìm nhanh: Clapeyron, phóng xạ, định luật I..."
              className="w-full pl-9 pr-3 py-1.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {searchFocused && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg overflow-hidden z-40">
                {searchResults.map((item, idx) => (
                  <button
                    key={idx}
                    onMouseDown={() => {
                      handleNavClick(item.targetTab);
                      setSearchQuery('');
                    }}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 border-b last:border-b-0 border-slate-100 dark:border-slate-800 cursor-pointer"
                  >
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 line-clamp-1">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {item.subtitle}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title={darkMode ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="no-print lg:hidden fixed inset-x-0 top-16 bottom-0 z-30 bg-white dark:bg-slate-900 p-4 space-y-2 overflow-y-auto border-b border-slate-200 dark:border-slate-800">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium ${
                    active
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  {item.id === 'practice' && wrongCount > 0 && (
                    <span className="px-2 py-0.5 text-xs rounded-full bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                      {wrongCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
