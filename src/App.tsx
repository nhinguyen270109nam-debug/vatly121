import { useState } from 'react';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { TheoryPage } from './pages/TheoryPage';
import { FormulasPage } from './pages/FormulasPage';
import { FocusAndMethodsPage } from './pages/FocusAndMethodsPage';
import { PracticePage } from './pages/PracticePage';
import { ExamRoomPage } from './pages/ExamRoomPage';
import { useStudyProgress } from './hooks/useStudyProgress';
import type { NavTabId } from './constants/ui';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTabId>('dashboard');
  const {
    progress,
    toggleTopicCompleted,
    toggleFormulaMastered,
    toggleFormulaStarred,
    recordPracticeAnswer,
    addExamAttempt,
    toggleDarkMode,
    resetProgress,
  } = useStudyProgress();

  return (
    <Layout
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      darkMode={progress.darkMode}
      onToggleDarkMode={toggleDarkMode}
      wrongCount={progress.wrongQuestionIds.length}
    >
      {activeTab === 'dashboard' && (
        <DashboardPage
          progress={progress}
          onNavigate={setActiveTab}
          onResetProgress={resetProgress}
        />
      )}
      {activeTab === 'theory' && (
        <TheoryPage
          completedTopics={progress.completedTopics}
          onToggleTopic={toggleTopicCompleted}
        />
      )}
      {activeTab === 'formulas' && (
        <FormulasPage
          masteredFormulas={progress.masteredFormulas}
          starredFormulas={progress.starredFormulas}
          onToggleMastered={toggleFormulaMastered}
          onToggleStarred={toggleFormulaStarred}
        />
      )}
      {activeTab === 'focus' && <FocusAndMethodsPage />}
      {activeTab === 'practice' && (
        <PracticePage
          solvedQuestions={progress.solvedQuestions}
          wrongQuestionIds={progress.wrongQuestionIds}
          onRecordAnswer={recordPracticeAnswer}
        />
      )}
      {activeTab === 'exam' && <ExamRoomPage onSaveAttempt={addExamAttempt} />}
    </Layout>
  );
}

export default App;
