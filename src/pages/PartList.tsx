import { ArrowLeft, ChevronRight, Lock, CheckCircle2, BookOpen, Target } from 'lucide-react';
import { reviewPondasiModules, modules, quizParts, APP_NAME } from '@/data/mockData';
import type { ModuleId, ReviewPondasiId } from '@/types';

interface PartListProps {
  mode: 'review' | 'quiz';
  reviewId?: ReviewPondasiId;
  moduleId?: ModuleId;
  onBack: () => void;
  onStart: (partId: string) => void;
  unlockedParts: string[];
}

export default function PartList({ mode, reviewId, moduleId, onBack, onStart, unlockedParts }: PartListProps) {
  const isReview = mode === 'review';
  const reviewMod = isReview ? reviewPondasiModules.find((m) => m.id === reviewId) : null;
  const quizMod = !isReview ? modules.find((m) => m.id === moduleId) : null;

  const title = isReview
    ? `${reviewMod?.title ?? ''} ${reviewMod?.titleJp ?? ''}`
    : `${quizMod?.title ?? ''} ${quizMod?.titleJp ?? ''}`;
  const subtitle = isReview
    ? `Pilih bagian review ${reviewMod?.title ?? ''}`
    : `Pilih minggu dan bagian kuis ${quizMod?.title ?? ''}`;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <button onClick={onBack} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium transition">
            <ArrowLeft className="w-4 h-4" />
            Kategori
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

        {isReview && reviewMod && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviewMod.parts.map((part, idx) => {
              const isUnlocked = unlockedParts.includes(part.id);
              const isFinal = idx === 8;
              return (
                <button
                  key={part.id}
                  onClick={() => isUnlocked && onStart(part.id)}
                  disabled={!isUnlocked}
                  className={`p-5 rounded-2xl border text-left transition ${
                    isUnlocked
                      ? 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-md cursor-pointer'
                      : 'bg-slate-50 border-slate-100 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${isFinal ? 'bg-amber-100 text-amber-700' : 'bg-blue-50 text-blue-600'}`}>
                      {isFinal ? 'Review Akhir' : `Bagian ${idx + 1}`}
                    </span>
                    {isUnlocked ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-300" />
                    )}
                  </div>
                  <h3 className="font-bold text-slate-800 text-sm">{part.label}</h3>
                  <p className="text-xs text-slate-500 mt-1">{part.questionCount} soal acak</p>
                  {isUnlocked && (
                    <div className="flex items-center gap-1 mt-3 text-blue-600 text-xs font-semibold">
                      Mulai <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                  {!isUnlocked && (
                    <p className="text-xs text-slate-400 mt-3">Lulus bagian sebelumnya (≥85%)</p>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {!isReview && quizMod && (
          <div className="space-y-6">
            {Array.from({ length: 12 }, (_, weekIdx) => {
              const week = weekIdx + 1;
              const weekParts = quizParts.filter((p) => p.week === week);
              return (
                <div key={week}>
                  <h3 className="text-sm font-bold text-slate-700 mb-3 px-1">Minggu {week}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {weekParts.map((part) => {
                      const isUnlocked = unlockedParts.includes(part.id);
                      return (
                        <button
                          key={part.id}
                          onClick={() => isUnlocked && onStart(part.id)}
                          disabled={!isUnlocked}
                          className={`p-5 rounded-2xl border text-left transition ${
                            isUnlocked
                              ? 'bg-white border-slate-200 hover:border-red-300 hover:shadow-md cursor-pointer'
                              : 'bg-slate-50 border-slate-100 opacity-60 cursor-not-allowed'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-red-50 text-red-600">
                              {part.label}
                            </span>
                            {isUnlocked ? (
                              <CheckCircle2 className="w-4 h-4 text-green-500" />
                            ) : (
                              <Lock className="w-4 h-4 text-slate-300" />
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-1">{quizMod.totalQuestions} soal · Nilai lulus {quizMod.passingScore}%</p>
                          {isUnlocked && (
                            <div className="flex items-center gap-1 mt-3 text-red-600 text-xs font-semibold">
                              Mulai <ChevronRight className="w-3.5 h-3.5" />
                            </div>
                          )}
                          {!isUnlocked && (
                            <p className="text-xs text-slate-400 mt-3">Lulus bagian sebelumnya (≥85%)</p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
