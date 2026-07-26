import { ArrowLeft, ChevronRight, BookOpen, Target } from 'lucide-react';
import { reviewPondasiModules, modules, APP_NAME } from '@/data/mockData';
import type { ModuleId, ReviewPondasiId } from '@/types';

interface CategoryListProps {
  mode: 'review' | 'quiz';
  onBack: () => void;
  onSelectReview: (id: ReviewPondasiId) => void;
  onSelectQuiz: (id: ModuleId) => void;
}

const reviewIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles: BookOpen,
  Repeat: BookOpen,
  Layers: BookOpen,
  ScrollText: BookOpen,
  MessageSquare: BookOpen,
};

const quizIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  PenTool: BookOpen,
  BookOpen: BookOpen,
  ScrollText: BookOpen,
  FileText: BookOpen,
  Headphones: BookOpen,
};

export default function CategoryList({ mode, onBack, onSelectReview, onSelectQuiz }: CategoryListProps) {
  const isReview = mode === 'review';
  const title = isReview ? 'Review Pondasi' : 'Quiz Kompetensi';
  const subtitle = isReview ? 'Pilih kategori review dasar' : 'Pilih kategori kuis kompetensi';

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <button onClick={onBack} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium transition">
            <ArrowLeft className="w-4 h-4" />
            Beranda
          </button>
          <div className="h-5 w-px bg-slate-200" />
          <div className="flex items-center gap-2">
            {isReview ? <BookOpen className="w-5 h-5 text-blue-600" /> : <Target className="w-5 h-5 text-red-600" />}
            <h1 className="font-bold text-slate-800">{title}</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <p className="text-sm text-slate-500 mb-6">{subtitle}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {isReview
            ? reviewPondasiModules.map((cat) => {
                const Icon = reviewIcons[cat.icon] ?? BookOpen;
                return (
                  <button
                    key={cat.id}
                    onClick={() => onSelectReview(cat.id)}
                    className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition text-left group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2">
                        <h3 className="font-bold text-slate-800">{cat.title}</h3>
                        <span className="text-sm font-semibold text-blue-600">{cat.titleJp}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{cat.description}</p>
                      <p className="text-xs text-slate-400 mt-1">9 bagian · Bagian 1-8: 10 soal · Bagian Akhir: 100 soal</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition shrink-0" />
                  </button>
                );
              })
            : modules.map((cat) => {
                const Icon = quizIcons[cat.icon] ?? BookOpen;
                return (
                  <button
                    key={cat.id}
                    onClick={() => onSelectQuiz(cat.id)}
                    className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-red-300 hover:shadow-md transition text-left group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2">
                        <h3 className="font-bold text-slate-800">{cat.title}</h3>
                        <span className="text-sm font-semibold text-red-600">{cat.titleJp}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{cat.description}</p>
                      <p className="text-xs text-slate-400 mt-1">Minggu 1 Bagian 1 - Minggu 12 Bagian 2</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-red-500 transition shrink-0" />
                  </button>
                );
              })}
        </div>
      </main>
    </div>
  );
}
