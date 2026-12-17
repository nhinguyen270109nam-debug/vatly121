import { useCallback, useEffect, useState } from 'react';
import type { ExamAttemptRecord } from '../types/physics';

export interface StudyProgressState {
  completedTopics: string[];
  masteredFormulas: string[];
  starredFormulas: string[];
  solvedQuestions: Record<string, boolean>;
  wrongQuestionIds: string[];
  examHistory: ExamAttemptRecord[];
  darkMode: boolean;
}

const STORAGE_KEY = 'vatly12_master_progress_v1';

const DEFAULT_STATE: StudyProgressState = {
  completedTopics: [],
  masteredFormulas: [],
  starredFormulas: [],
  solvedQuestions: {},
  wrongQuestionIds: [],
  examHistory: [],
  darkMode: false,
};

function loadInitialState(): StudyProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<StudyProgressState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.darkMode]);

  const toggleTopicCompleted = useCallback((topicId: string) => {
    setProgress((prev) => {
      const exists = prev.completedTopics.includes(topicId);
      return {
        ...prev,
        completedTopics: exists
          ? prev.completedTopics.filter((id) => id !== topicId)
          : [...prev.completedTopics, topicId],
      };
    });
  }, []);

  const toggleFormulaMastered = useCallback((formulaId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredFormulas.includes(formulaId);
      return {
        ...prev,
        masteredFormulas: exists
          ? prev.masteredFormulas.filter((id) => id !== formulaId)
          : [...prev.masteredFormulas, formulaId],
      };
    });
  }, []);

  const toggleFormulaStarred = useCallback((formulaId: string) => {
    setProgress((prev) => {
      const exists = prev.starredFormulas.includes(formulaId);
      return {
        ...prev,
        starredFormulas: exists
          ? prev.starredFormulas.filter((id) => id !== formulaId)
          : [...prev.starredFormulas, formulaId],
      };
    });
  }, []);

  const recordPracticeAnswer = useCallback((questionId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const nextWrong = isCorrect
        ? prev.wrongQuestionIds.filter((id) => id !== questionId)
        : prev.wrongQuestionIds.includes(questionId)
          ? prev.wrongQuestionIds
          : [...prev.wrongQuestionIds, questionId];

      return {
        ...prev,
        solvedQuestions: {
          ...prev.solvedQuestions,
          [questionId]: isCorrect,
        },
        wrongQuestionIds: nextWrong,
      };
    });
  }, []);

  const addExamAttempt = useCallback((record: ExamAttemptRecord) => {
    setProgress((prev) => ({
      ...prev,
      examHistory: [record, ...prev.examHistory].slice(0, 20),
    }));
  }, []);

  const toggleDarkMode = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      darkMode: !prev.darkMode,
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({
      ...DEFAULT_STATE,
      darkMode: prev.darkMode,
    }));
  }, []);

  return {
    progress,
    toggleTopicCompleted,
    toggleFormulaMastered,
    toggleFormulaStarred,
    recordPracticeAnswer,
    addExamAttempt,
    toggleDarkMode,
    resetProgress,
  };
}
