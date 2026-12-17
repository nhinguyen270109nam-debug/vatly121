import type { ChapterId, DifficultyLevel } from '../types/physics';

export type NavTabId =
  | 'dashboard'
  | 'theory'
  | 'formulas'
  | 'focus'
  | 'practice'
  | 'exam';

export const CHAPTER_META: Record<
  ChapterId,
  {
    shortTitle: string;
    fullTitle: string;
    badgeBg: string;
    badgeText: string;
    barColor: string;
    borderAccent: string;
  }
> = {
  'c1-nhiet': {
    shortTitle: 'Ch.1 Vật lí nhiệt',
    fullTitle: 'Chương 1: Vật lí nhiệt',
    badgeBg: 'bg-amber-100 dark:bg-amber-950/60',
    badgeText: 'text-amber-800 dark:text-amber-300',
    barColor: 'bg-amber-500',
    borderAccent: 'border-amber-400 dark:border-amber-700',
  },
  'c2-khi': {
    shortTitle: 'Ch.2 Khí lí tưởng',
    fullTitle: 'Chương 2: Khí lí tưởng',
    badgeBg: 'bg-sky-100 dark:bg-sky-950/60',
    badgeText: 'text-sky-800 dark:text-sky-300',
    barColor: 'bg-sky-500',
    borderAccent: 'border-sky-400 dark:border-sky-700',
  },
  'c3-tu': {
    shortTitle: 'Ch.3 Từ trường',
    fullTitle: 'Chương 3: Từ trường',
    badgeBg: 'bg-indigo-100 dark:bg-indigo-950/60',
    badgeText: 'text-indigo-800 dark:text-indigo-300',
    barColor: 'bg-indigo-500',
    borderAccent: 'border-indigo-400 dark:border-indigo-700',
  },
  'c4-hatnhan': {
    shortTitle: 'Ch.4 Hạt nhân',
    fullTitle: 'Chương 4: Vật lí hạt nhân',
    badgeBg: 'bg-emerald-100 dark:bg-emerald-950/60',
    badgeText: 'text-emerald-800 dark:text-emerald-300',
    barColor: 'bg-emerald-500',
    borderAccent: 'border-emerald-400 dark:border-emerald-700',
  },
};

export const DIFFICULTY_META: Record<
  DifficultyLevel,
  { label: string; badgeClass: string }
> = {
  'nhan-biet': {
    label: 'Nhận biết',
    badgeClass: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
  'thong-hieu': {
    label: 'Thông hiểu',
    badgeClass: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
  },
  'van-dung': {
    label: 'Vận dụng',
    badgeClass: 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300',
  },
  'van-dung-cao': {
    label: 'Vận dụng cao',
    badgeClass: 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
  },
};

export const PHYSICS_CONSTANTS = [
  { name: 'Hằng số khí lí tưởng', symbol: 'R', value: '$8{,}31\\text{ J/(mol}\\cdot\\text{K)}$' },
  { name: 'Hằng số Boltzmann', symbol: 'k', value: '$1{,}38\\cdot 10^{-23}\\text{ J/K}$' },
  { name: 'Số Avogadro', symbol: 'N_A', value: '$6{,}02\\cdot 10^{23}\\text{ mol}^{-1}$' },
  { name: 'Tốc độ ánh sáng chân không', symbol: 'c', value: '$3\\cdot 10^8\\text{ m/s}$' },
  { name: 'Đơn vị khối lượng nguyên tử', symbol: '1\\text{ u}', value: '$1{,}66055\\cdot 10^{-27}\\text{ kg} \\approx 931{,}5\\text{ MeV}/c^2$' },
  { name: 'Độ lớn điện tích nguyên tố', symbol: 'e', value: '$1{,}6\\cdot 10^{-19}\\text{ C}$' },
  { name: 'Chuyển đổi năng lượng', symbol: '1\\text{ MeV}', value: '$1{,}6\\cdot 10^{-13}\\text{ J}$' },
  { name: 'Chuyển đổi độ phóng xạ', symbol: '1\\text{ Ci}', value: '$3{,}7\\cdot 10^{10}\\text{ Bq}$' },
];
