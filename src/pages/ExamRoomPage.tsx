import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  Play,
  RotateCcw,
  Send,
} from 'lucide-react';
import { MOCK_EXAMS } from '../data/mockExams';
import { QuestionCard } from '../components/QuestionCard';
import { CHAPTER_META } from '../constants/ui';
import { gradeExam, type GradedExamResult } from '../utils/scoring';
import type {
  ChapterId,
  ExamAttemptRecord,
  ExamPaper,
  ExamUserAnswers,
} from '../types/physics';

interface ExamRoomPageProps {
  onSaveAttempt: (record: ExamAttemptRecord) => void;
}

const EMPTY_ANSWERS: ExamUserAnswers = {
  part1: {},
  part2: {},
  part3: {},
};

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ExamRoomPage: React.FC<ExamRoomPageProps> = ({ onSaveAttempt }) => {
  const [selectedExam, setSelectedExam] = useState<ExamPaper | null>(null);
  const [timedMode, setTimedMode] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(50 * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [answers, setAnswers] = useState<ExamUserAnswers>(EMPTY_ANSWERS);
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [activeSection, setActiveSection] = useState<'all' | 'p1' | 'p2' | 'p3'>('all');
  const [confirmingSubmit, setConfirmingSubmit] = useState(false);
  const [gradedResult, setGradedResult] = useState<GradedExamResult | null>(null);

  const startExam = (exam: ExamPaper, isTimed: boolean) => {
    setSelectedExam(exam);
    setTimedMode(isTimed);
    setSecondsLeft(exam.durationMinutes * 60);
    setElapsedSeconds(0);
    setAnswers({ part1: {}, part2: {}, part3: {} });
    setFlaggedIds([]);
    setActiveSection('all');
    setConfirmingSubmit(false);
    setGradedResult(null);
  };

  const handleSubmit = useCallback(() => {
    if (!selectedExam || gradedResult) return;
    const result = gradeExam(selectedExam, answers);
    setGradedResult(result);
    setConfirmingSubmit(false);
    onSaveAttempt({
      id: `${selectedExam.id}-${Date.now()}`,
      examId: selectedExam.id,
      examTitle: selectedExam.title,
      submittedAt: new Date().toISOString(),
      durationSecondsUsed: elapsedSeconds,
      totalScore: result.totalScore,
      part1Score: result.part1Score,
      part2Score: result.part2Score,
      part3Score: result.part3Score,
      chapterAccuracy: result.chapterAccuracy,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedExam, gradedResult, answers, elapsedSeconds, onSaveAttempt]);

  useEffect(() => {
    if (!selectedExam || gradedResult) return;

    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (timedMode) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [selectedExam, gradedResult, timedMode]);

  useEffect(() => {
    if (selectedExam && timedMode && !gradedResult && secondsLeft === 0) {
      handleSubmit();
    }
  }, [selectedExam, timedMode, gradedResult, secondsLeft, handleSubmit]);

  const answeredCount = useMemo(() => {
    if (!selectedExam) return 0;
    const p1 = selectedExam.part1.filter(
      (q) => typeof answers.part1[q.id] === 'number'
    ).length;
    const p2 = selectedExam.part2.filter((q) => {
      const a = answers.part2[q.id];
      return a && Object.keys(a).length > 0;
    }).length;
    const p3 = selectedExam.part3.filter(
      (q) => (answers.part3[q.id] ?? '').trim().length > 0
    ).length;
    return p1 + p2 + p3;
  }, [selectedExam, answers]);

  const totalQuestionCount = selectedExam
    ? selectedExam.part1.length +
      selectedExam.part2.length +
      selectedExam.part3.length
    : 28;

  const toggleFlag = (id: string) => {
    setFlaggedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const scrollToQuestion = (domId: string, sec: 'p1' | 'p2' | 'p3') => {
    if (activeSection !== 'all' && activeSection !== sec) {
      setActiveSection('all');
    }
    window.setTimeout(() => {
      document.getElementById(domId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 40);
  };

  // ================= 1. EXAM SELECTION SCREEN =================
  if (!selectedExam) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Phòng Luyện Đề Thực chiến (Chuẩn THPT 2025+)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Mỗi đề gồm đủ 28 câu chia 3 phần (18 TN + 4 Đúng/Sai + 6 Trả lời ngắn), áp dụng thang điểm chính thức của Bộ GD&ĐT.
          </p>
        </div>

        <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 p-4 text-xs sm:text-sm text-indigo-950 dark:text-indigo-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-bold">Quy tắc chấm điểm tự động: </span>
            Phần I: 0,25đ/câu • Phần II: 1 ý đúng = 0,1đ; 2 ý = 0,25đ; 3 ý = 0,5đ; 4 ý = 1,0đ • Phần III: 0,25đ/câu.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {MOCK_EXAMS.map((exam) => (
            <div
              key={exam.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {exam.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {exam.title}
                </h3>
                <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {exam.subtitle}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {exam.description}
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => startExam(exam, true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer transition-colors"
                >
                  <Play className="w-4 h-4" />
                  Thi thật ({exam.durationMinutes} phút)
                </button>
                <button
                  onClick={() => startExam(exam, false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Clock className="w-3.5 h-3.5" />
                  Chế độ Tự luyện (Không giới hạn giờ)
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ================= 2. EXAM REVIEW / RESULT SCREEN =================
  if (gradedResult) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setSelectedExam(null)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại danh sách đề
          </button>

          <button
            onClick={() => startExam(selectedExam, timedMode)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Làm lại đề này
          </button>
        </div>

        {/* Score Summary Card */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <Award className="w-4 h-4" />
                KẾT QUẢ BÀI THI THỰC CHIẾN
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {selectedExam.title}
              </h2>
              <p className="text-xs text-slate-500">
                Thời gian làm bài: {Math.floor(elapsedSeconds / 60)} phút{' '}
                {elapsedSeconds % 60} giây
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="px-6 py-4 rounded-2xl bg-indigo-600 text-white text-center shadow">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-indigo-100">
                  Tổng điểm
                </p>
                <p className="text-3xl font-extrabold font-mono">
                  {gradedResult.totalScore.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* 3 Parts Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 border border-slate-200 dark:border-slate-700">
              <p className="text-xs text-slate-500 font-semibold">
                Phần I (Trắc nghiệm 4 chọn 1)
              </p>
              <p className="mt-1 text-lg font-extrabold font-mono text-slate-900 dark:text-white">
                {gradedResult.part1Score.toFixed(2)} / 4,50 đ
              </p>
              <p className="text-xs text-slate-500">
                Đúng {gradedResult.part1Correct} / {selectedExam.part1.length} câu
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 border border-slate-200 dark:border-slate-700">
              <p className="text-xs text-slate-500 font-semibold">
                Phần II (Đúng / Sai 4 ý)
              </p>
              <p className="mt-1 text-lg font-extrabold font-mono text-slate-900 dark:text-white">
                {gradedResult.part2Score.toFixed(2)} / 4,00 đ
              </p>
              <p className="text-xs text-slate-500">
                Tính theo thang lũy tiến Bộ GD&ĐT
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 border border-slate-200 dark:border-slate-700">
              <p className="text-xs text-slate-500 font-semibold">
                Phần III (Trả lời ngắn)
              </p>
              <p className="mt-1 text-lg font-extrabold font-mono text-slate-900 dark:text-white">
                {gradedResult.part3Score.toFixed(2)} / 1,50 đ
              </p>
              <p className="text-xs text-slate-500">
                Đúng {gradedResult.part3Correct} / {selectedExam.part3.length} câu
              </p>
            </div>
          </div>

          {/* Per-Chapter Accuracy */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Phân tích năng lực theo từng Chương
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {(['c1-nhiet', 'c2-khi', 'c3-tu', 'c4-hatnhan'] as ChapterId[]).map(
                (cid) => {
                  const stat = gradedResult.chapterAccuracy[cid];
                  const pct =
                    stat.max > 0 ? Math.round((stat.earned / stat.max) * 100) : 0;
                  const meta = CHAPTER_META[cid];
                  return (
                    <div
                      key={cid}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className={`font-bold ${meta.badgeText}`}>
                          {meta.shortTitle}
                        </span>
                        <span className="font-mono font-bold">{pct}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${meta.barColor}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 font-mono">
                        Đạt {stat.earned.toFixed(2)} / {stat.max.toFixed(2)} điểm
                      </p>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        </section>

        {/* Detailed Solutions Review */}
        <section className="space-y-6">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Xem lại Đáp án & Lời giải chi tiết 28 câu
          </h3>

          <div className="space-y-4">
            <h4 className="font-bold text-indigo-700 dark:text-indigo-400">
              PHẦN I: Trắc nghiệm nhiều lựa chọn (18 câu)
            </h4>
            {selectedExam.part1.map((q, idx) => (
              <QuestionCard
                key={q.id}
                indexLabel={`Phần I • Câu ${idx + 1}`}
                question={q}
                mode="review"
                mcqAnswer={answers.part1[q.id]}
              />
            ))}
          </div>

          <div className="space-y-4 pt-4">
            <h4 className="font-bold text-indigo-700 dark:text-indigo-400">
              PHẦN II: Trắc nghiệm Đúng / Sai (4 câu)
            </h4>
            {selectedExam.part2.map((q, idx) => (
              <QuestionCard
                key={q.id}
                indexLabel={`Phần II • Câu ${idx + 1}`}
                question={q}
                mode="review"
                tfAnswer={answers.part2[q.id]}
              />
            ))}
          </div>

          <div className="space-y-4 pt-4">
            <h4 className="font-bold text-indigo-700 dark:text-indigo-400">
              PHẦN III: Trắc nghiệm Trả lời ngắn (6 câu)
            </h4>
            {selectedExam.part3.map((q, idx) => (
              <QuestionCard
                key={q.id}
                indexLabel={`Phần III • Câu ${idx + 1}`}
                question={q}
                mode="review"
                shortAnswer={answers.part3[q.id]}
              />
            ))}
          </div>
        </section>
      </div>
    );
  }

  // ================= 3. ACTIVE EXAM TAKING SCREEN =================
  return (
    <div className="space-y-5">
      {/* Sticky Exam Control Bar */}
      <div className="sticky top-16 z-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelectedExam(null)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            title="Thoát phòng thi"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
              {selectedExam.title}
            </h2>
            <p className="text-xs text-slate-500">
              Đã làm: <span className="font-bold text-indigo-600">{answeredCount}</span>/{totalQuestionCount} câu
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`px-3.5 py-2 rounded-xl font-mono text-sm font-bold flex items-center gap-2 ${
              timedMode && secondsLeft <= 300
                ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 animate-pulse'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100'
            }`}
          >
            <Clock className="w-4 h-4" />
            {timedMode ? formatTime(secondsLeft) : formatTime(elapsedSeconds)}
          </div>

          {!confirmingSubmit ? (
            <button
              onClick={() => setConfirmingSubmit(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Nộp bài
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={handleSubmit}
                className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
              >
                Xác nhận nộp ({answeredCount}/{totalQuestionCount})
              </button>
              <button
                onClick={() => setConfirmingSubmit(false)}
                className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Làm tiếp
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: 'Tất cả (28 câu)' },
          { id: 'p1', label: 'Phần I: Trắc nghiệm (18)' },
          { id: 'p2', label: 'Phần II: Đúng / Sai (4)' },
          { id: 'p3', label: 'Phần III: Trả lời ngắn (6)' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id as 'all' | 'p1' | 'p2' | 'p3')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
              activeSection === tab.id
                ? 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Questions Column */}
        <div className="xl:col-span-8 space-y-6">
          {(activeSection === 'all' || activeSection === 'p1') && (
            <div className="space-y-4">
              <div className="rounded-xl bg-indigo-50 dark:bg-indigo-950/40 px-4 py-2.5 border border-indigo-200 dark:border-indigo-800/60">
                <h3 className="font-extrabold text-sm text-indigo-900 dark:text-indigo-200">
                  PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (0,25 điểm / câu)
                </h3>
              </div>
              {selectedExam.part1.map((q, idx) => (
                <div key={q.id} id={`q-${q.id}`}>
                  <QuestionCard
                    indexLabel={`Câu ${idx + 1}`}
                    question={q}
                    mode="exam"
                    mcqAnswer={answers.part1[q.id]}
                    flagged={flaggedIds.includes(q.id)}
                    onToggleFlag={() => toggleFlag(q.id)}
                    onChangeMcq={(choice) =>
                      setAnswers((prev) => ({
                        ...prev,
                        part1: { ...prev.part1, [q.id]: choice },
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          )}

          {(activeSection === 'all' || activeSection === 'p2') && (
            <div className="space-y-4">
              <div className="rounded-xl bg-sky-50 dark:bg-sky-950/40 px-4 py-2.5 border border-sky-200 dark:border-sky-800/60">
                <h3 className="font-extrabold text-sm text-sky-900 dark:text-sky-200">
                  PHẦN II. Câu trắc nghiệm Đúng / Sai (Tối đa 1,0 điểm / câu)
                </h3>
              </div>
              {selectedExam.part2.map((q, idx) => (
                <div key={q.id} id={`q-${q.id}`}>
                  <QuestionCard
                    indexLabel={`Phần II • Câu ${idx + 1}`}
                    question={q}
                    mode="exam"
                    tfAnswer={answers.part2[q.id]}
                    flagged={flaggedIds.includes(q.id)}
                    onToggleFlag={() => toggleFlag(q.id)}
                    onChangeTf={(stmtId, val) =>
                      setAnswers((prev) => ({
                        ...prev,
                        part2: {
                          ...prev.part2,
                          [q.id]: { ...(prev.part2[q.id] ?? {}), [stmtId]: val },
                        },
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          )}

          {(activeSection === 'all' || activeSection === 'p3') && (
            <div className="space-y-4">
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 px-4 py-2.5 border border-emerald-200 dark:border-emerald-800/60">
                <h3 className="font-extrabold text-sm text-emerald-900 dark:text-emerald-200">
                  PHẦN III. Câu trắc nghiệm Trả lời ngắn (0,25 điểm / câu)
                </h3>
              </div>
              {selectedExam.part3.map((q, idx) => (
                <div key={q.id} id={`q-${q.id}`}>
                  <QuestionCard
                    indexLabel={`Phần III • Câu ${idx + 1}`}
                    question={q}
                    mode="exam"
                    shortAnswer={answers.part3[q.id]}
                    flagged={flaggedIds.includes(q.id)}
                    onToggleFlag={() => toggleFlag(q.id)}
                    onChangeShort={(val) =>
                      setAnswers((prev) => ({
                        ...prev,
                        part3: { ...prev.part3, [q.id]: val },
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Question Palette Sidebar */}
        <aside className="xl:col-span-4 xl:sticky xl:top-36 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4 text-indigo-600" />
              Bảng câu hỏi (28 câu)
            </h3>
            <span className="text-xs font-mono font-bold text-slate-500">
              {answeredCount}/28
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <p className="font-bold text-slate-500 mb-1.5">Phần I (1–18)</p>
              <div className="grid grid-cols-6 gap-1.5">
                {selectedExam.part1.map((q, idx) => {
                  const done = typeof answers.part1[q.id] === 'number';
                  const flag = flaggedIds.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      onClick={() => scrollToQuestion(`q-${q.id}`, 'p1')}
                      className={`h-8 rounded-lg font-mono font-bold border cursor-pointer ${
                        flag
                          ? 'bg-amber-100 border-amber-400 text-amber-800'
                          : done
                            ? 'bg-indigo-600 border-indigo-600 text-white'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-bold text-slate-500 mb-1.5">Phần II: Đúng/Sai (1–4)</p>
              <div className="grid grid-cols-4 gap-1.5">
                {selectedExam.part2.map((q, idx) => {
                  const a = answers.part2[q.id];
                  const doneCount = a ? Object.keys(a).length : 0;
                  const flag = flaggedIds.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      onClick={() => scrollToQuestion(`q-${q.id}`, 'p2')}
                      className={`h-8 rounded-lg font-mono font-bold border cursor-pointer ${
                        flag
                          ? 'bg-amber-100 border-amber-400 text-amber-800'
                          : doneCount === 4
                            ? 'bg-indigo-600 border-indigo-600 text-white'
                            : doneCount > 0
                              ? 'bg-indigo-100 border-indigo-300 text-indigo-800'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      II.{idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-bold text-slate-500 mb-1.5">Phần III: Trả lời ngắn (1–6)</p>
              <div className="grid grid-cols-6 gap-1.5">
                {selectedExam.part3.map((q, idx) => {
                  const done = (answers.part3[q.id] ?? '').trim().length > 0;
                  const flag = flaggedIds.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      onClick={() => scrollToQuestion(`q-${q.id}`, 'p3')}
                      className={`h-8 rounded-lg font-mono font-bold border cursor-pointer ${
                        flag
                          ? 'bg-amber-100 border-amber-400 text-amber-800'
                          : done
                            ? 'bg-indigo-600 border-indigo-600 text-white'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-3 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-indigo-600 inline-block" /> Đã làm
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-amber-300 inline-block" /> Đặt cờ
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Chấm chuẩn Bộ GD
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
};
