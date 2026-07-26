import { useState } from 'react';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';
import Quiz from '@/pages/Quiz';
import Result from '@/pages/Result';
import CategoryList from '@/pages/CategoryList';
import PartList from '@/pages/PartList';
import DataProgres from '@/pages/DataProgres';
import Keuangan from '@/pages/Keuangan';
import Jadwal from '@/pages/Jadwal';
import TagihanSaya from '@/pages/TagihanSaya';
import BurgerMenu, { type MenuView } from '@/components/BurgerMenu';
import type { ModuleId, QuizQuestion, ReviewPondasiId } from '@/types';
import { modules, reviewPondasiModules, quizParts, getQuizQuestionsForPart, getReviewQuestions } from '@/data/mockData';

type View =
  | { name: 'dashboard' }
  | { name: 'menu'; view: MenuView }
  | { name: 'categoryList'; mode: 'review' | 'quiz' }
  | { name: 'partList'; mode: 'review' | 'quiz'; reviewId?: ReviewPondasiId; moduleId?: ModuleId }
  | { name: 'quiz'; mode: 'review' | 'quiz'; reviewId?: ReviewPondasiId; moduleId?: ModuleId; partId: string; questions: QuizQuestion[] }
  | { name: 'result'; mode: 'review' | 'quiz'; reviewId?: ReviewPondasiId; moduleId?: ModuleId; partId: string; answers: Record<string, string>; questions: QuizQuestion[] };

function getAllReviewPartIds(): string[] {
  return reviewPondasiModules.flatMap((m) => m.parts.map((p) => p.id));
}

function getAllQuizPartIds(): string[] {
  return quizParts.map((p) => p.id);
}

function AppContent() {
  const { student } = useAuth();
  const [view, setView] = useState<View>({ name: 'dashboard' });
  const [unlockedReviewParts, setUnlockedReviewParts] = useState<string[]>(() => {
    const first = reviewPondasiModules[0]?.parts[0]?.id;
    return first ? [first] : [];
  });
  const [unlockedQuizParts, setUnlockedQuizParts] = useState<string[]>(() => {
    const first = quizParts[0]?.id;
    return first ? [first] : [];
  });

  if (!student) return <Login />;

  function buildQuestions(mode: 'review' | 'quiz', reviewId: ReviewPondasiId | undefined, moduleId: ModuleId | undefined, partId: string): QuizQuestion[] {
    if (mode === 'review' && reviewId) {
      return getReviewQuestions(reviewId, partId);
    }
    if (mode === 'quiz' && moduleId) {
      return getQuizQuestionsForPart(moduleId, partId);
    }
    return [];
  }

  function handleFinish(
    mode: 'review' | 'quiz',
    reviewId: ReviewPondasiId | undefined,
    moduleId: ModuleId | undefined,
    partId: string,
    answers: Record<string, string>,
    questions: QuizQuestion[],
  ) {
    const correct = questions.filter((q) => answers[q.id] === q.correctOptionId).length;
    const score = Math.round((correct / Math.max(questions.length, 1)) * 100);
    const passingScore = 85;

    if (score >= passingScore) {
      if (mode === 'review' && reviewId) {
        setUnlockedReviewParts((prev) => {
          if (prev.includes(partId)) return prev;
          const mod = reviewPondasiModules.find((m) => m.id === reviewId);
          if (!mod) return prev;
          const idx = mod.parts.findIndex((p) => p.id === partId);
          const next = [...prev, partId];
          if (idx >= 0 && idx < mod.parts.length - 1) next.push(mod.parts[idx + 1].id);
          return next;
        });
      } else if (mode === 'quiz') {
        setUnlockedQuizParts((prev) => {
          if (prev.includes(partId)) return prev;
          const idx = quizParts.findIndex((p) => p.id === partId);
          const next = [...prev, partId];
          if (idx >= 0 && idx < quizParts.length - 1) next.push(quizParts[idx + 1].id);
          return next;
        });
      }
    }
  }

  if (view.name === 'categoryList') {
    return (
      <CategoryList
        mode={view.mode}
        onBack={() => setView({ name: 'dashboard' })}
        onSelectReview={(id) => setView({ name: 'partList', mode: 'review', reviewId: id })}
        onSelectQuiz={(id) => setView({ name: 'partList', mode: 'quiz', moduleId: id })}
      />
    );
  }

  if (view.name === 'partList') {
    return (
      <PartList
        mode={view.mode}
        reviewId={view.reviewId}
        moduleId={view.moduleId}
        onBack={() => setView({ name: 'categoryList', mode: view.mode })}
        onStart={(partId) => {
          const questions = buildQuestions(view.mode, view.reviewId, view.moduleId, partId);
          setView({ name: 'quiz', mode: view.mode, reviewId: view.reviewId, moduleId: view.moduleId, partId, questions });
        }}
        unlockedParts={view.mode === 'review' ? unlockedReviewParts : unlockedQuizParts}
      />
    );
  }

  if (view.name === 'quiz') {
    return (
      <Quiz
        mode={view.mode}
        reviewId={view.reviewId}
        moduleId={view.moduleId}
        partId={view.partId}
        questions={view.questions}
        onExit={() => setView({ name: 'partList', mode: view.mode, reviewId: view.reviewId, moduleId: view.moduleId })}
        onFinish={(answers, questions) => {
          handleFinish(view.mode, view.reviewId, view.moduleId, view.partId, answers, questions);
          setView({ name: 'result', mode: view.mode, reviewId: view.reviewId, moduleId: view.moduleId, partId: view.partId, answers, questions });
        }}
      />
    );
  }

  if (view.name === 'result') {
    return (
      <Result
        mode={view.mode}
        reviewId={view.reviewId}
        moduleId={view.moduleId}
        partId={view.partId}
        answers={view.answers}
        questions={view.questions}
        onRetry={() => {
          const questions = buildQuestions(view.mode, view.reviewId, view.moduleId, view.partId);
          setView({ name: 'quiz', mode: view.mode, reviewId: view.reviewId, moduleId: view.moduleId, partId: view.partId, questions });
        }}
        onHome={() => setView({ name: 'dashboard' })}
      />
    );
  }

  if (view.name === 'menu') {
    const back = () => setView({ name: 'dashboard' });
    switch (view.view) {
      case 'data-progres':
        return <DataProgres onBack={back} />;
      case 'keuangan':
        return <Keuangan onBack={back} />;
      case 'jadwal':
        return <Jadwal onBack={back} />;
      case 'tagihan-saya':
        return <TagihanSaya onBack={back} />;
      case 'dashboard':
      default:
        setView({ name: 'dashboard' });
        return null;
    }
  }

  return (
    <Dashboard
      onOpenReview={() => setView({ name: 'categoryList', mode: 'review' })}
      onOpenQuiz={() => setView({ name: 'categoryList', mode: 'quiz' })}
      onNavigate={(v) => setView({ name: 'menu', view: v })}
    />
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
