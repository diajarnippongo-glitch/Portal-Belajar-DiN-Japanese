import { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Headphones, XCircle, ChevronRight } from 'lucide-react';
import type { ModuleId, QuizQuestion, MondaiConfig, ReviewPondasiId } from '@/types';
import { modules } from '@/data/mockData';

interface QuizProps {
  mode: 'review' | 'quiz';
  reviewId?: ReviewPondasiId;
  moduleId?: ModuleId;
  partId: string;
  questions: QuizQuestion[];
  onFinish: (answers: Record<string, string>, questions: QuizQuestion[]) => void;
  onExit: () => void;
}

interface MondaiGroup {
  config: MondaiConfig;
  questions: QuizQuestion[];
}

export default function Quiz({ mode, moduleId, partId, questions, onFinish, onExit }: QuizProps) {
  const moduleInfo = modules.find((m) => m.id === moduleId);
  const isReview = mode === 'review';

  const mondaiGroups = useMemo<MondaiGroup[]>(() => {
    if (isReview || !moduleInfo) return [];
    const totalPerGroup = moduleInfo.mondai.map((m) => m.range[1] - m.range[0] + 1);
    let offset = 0;
    return moduleInfo.mondai.map((m, idx) => {
      const count = totalPerGroup[idx];
      const slice = questions.slice(offset, offset + count);
      offset += count;
      return { config: m, questions: slice };
    });
  }, [isReview, moduleInfo, questions]);

  const flatQuestions = questions;

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Record<string, boolean>>({});

  const question = flatQuestions[current];
  const selected = question ? answers[question.id] : undefined;
  const isAnswered = question ? feedback[question.id] !== undefined : false;
  const isCorrect = question ? feedback[question.id] : false;
  const isLast = current === flatQuestions.length - 1;

  const currentMondai = mondaiGroups.find((g) => g.questions.some((q) => q.id === question?.id));

  function selectOption(optionId: string, questionId?: string) {
    const qid = questionId ?? question?.id;
    if (!qid) return;
    if (feedback[qid] !== undefined) return;
    const q = flatQuestions.find((x) => x.id === qid);
    if (!q) return;
    setAnswers((prev) => ({ ...prev, [qid]: optionId }));
    setFeedback((prev) => ({ ...prev, [qid]: optionId === q.correctOptionId }));
  }

  function goNext() {
    if (isLast) {
      onFinish(answers, flatQuestions);
    } else {
      setCurrent((c) => c + 1);
    }
  }

  function goPrev() {
    if (current > 0) setCurrent((c) => c - 1);
  }

  if (!question) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500">Belum ada soal untuk bagian ini.</p>
      </div>
    );
  }

  const progress = ((current + 1) / flatQuestions.length) * 100;
  const headerTitle = isReview
    ? `Review · Bagian ${partId}`
    : `Kuis ${moduleInfo?.title ?? ''}`;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <button
            onClick={onExit}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Keluar
          </button>
          <div className="text-center">
            <p className="font-semibold text-slate-800 text-sm">{headerTitle}</p>
            <p className="text-xs text-slate-500">
              {currentMondai?.config.label ? `${currentMondai.config.label} · ` : ''}Soal {current + 1} dari {flatQuestions.length}
            </p>
          </div>
          <div className="w-16" />
        </div>
        <div className="h-1 bg-slate-100">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-red-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {currentMondai?.config.scroll ? (
          <ScrollMondai
            group={currentMondai}
            answers={answers}
            feedback={feedback}
            onSelect={selectOption}
          />
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
            {question.audioUrl && (
              <div className="mb-6 p-4 rounded-xl bg-blue-50 border border-blue-100">
                <div className="flex items-center gap-2 mb-3">
                  <Headphones className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-semibold text-blue-700">Latihan Mendengarkan</span>
                </div>
                <audio controls className="w-full" src={question.audioUrl}>
                  Browser Anda tidak mendukung elemen audio.
                </audio>
              </div>
            )}

            <div className="mb-6">
              <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full mb-3">
                {currentMondai?.config.label ? `${currentMondai.config.label} · ` : ''}Soal {current + 1}
              </span>
              <h2 className="text-lg font-semibold text-slate-800 leading-relaxed">
                {question.question}
              </h2>
            </div>

            <div className="space-y-3">
              {question.options.map((opt, idx) => {
                const isSelected = selected === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => selectOption(opt.id)}
                    disabled={isAnswered}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border text-left transition ${
                      isAnswered && isSelected
                        ? isCorrect
                          ? 'border-green-400 bg-green-50'
                          : 'border-red-400 bg-red-50'
                        : isSelected
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${
                        isAnswered && isSelected
                          ? isCorrect
                            ? 'bg-green-500 text-white'
                            : 'bg-red-500 text-white'
                          : isSelected
                            ? 'bg-blue-500 text-white'
                            : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm text-slate-800 font-medium flex-1">{opt.label}</span>
                    {isAnswered && isSelected && isCorrect && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-500" />}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <p className={`mt-4 text-sm font-medium ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                {isCorrect ? 'Benar! Kerja bagus.' : 'Belum tepat. Lanjutkan ke soal berikutnya.'}
              </p>
            )}
          </div>
        )}

        {!currentMondai?.config.scroll && (
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={goPrev}
              disabled={current === 0}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-semibold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Sebelumnya
            </button>
            <button
              onClick={goNext}
              disabled={!isAnswered}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold shadow-md shadow-blue-200 hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {isLast ? 'Selesai' : 'Berikutnya'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {currentMondai?.config.scroll && (
          <div className="flex justify-end mt-6">
            <button
              onClick={goNext}
              disabled={!flatQuestions.every((q) => feedback[q.id] !== undefined)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold shadow-md shadow-blue-200 hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {isLast ? 'Selesai' : 'Berikutnya'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

function ScrollMondai({
  group,
  answers,
  feedback,
  onSelect,
}: {
  group: MondaiGroup;
  answers: Record<string, string>;
  feedback: Record<string, boolean>;
  onSelect: (optionId: string, questionId: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
        <p className="text-sm font-semibold text-blue-700">{group.config.label} — Halaman Gulir Bersama</p>
        <p className="text-xs text-slate-500 mt-1">Jawab semua soal dalam halaman ini dengan menggulir ke bawah.</p>
      </div>
      {group.questions.map((q, qi) => {
        const selected = answers[q.id];
        const isAnswered = feedback[q.id] !== undefined;
        const isCorrect = feedback[q.id];
        return (
          <div key={q.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            {q.audioUrl && (
              <div className="mb-4 p-3 rounded-xl bg-blue-50 border border-blue-100">
                <div className="flex items-center gap-2 mb-2">
                  <Headphones className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-semibold text-blue-700">Audio</span>
                </div>
                <audio controls className="w-full" src={q.audioUrl} />
              </div>
            )}
            <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full mb-3">
              Soal {qi + 1}
            </span>
            <h2 className="text-base font-semibold text-slate-800 leading-relaxed mb-4">{q.question}</h2>
            <div className="space-y-2.5">
              {q.options.map((opt, idx) => {
                const isSelected = selected === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => onSelect(opt.id, q.id)}
                    disabled={isAnswered}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-left transition ${
                      isAnswered && isSelected
                        ? isCorrect
                          ? 'border-green-400 bg-green-50'
                          : 'border-red-400 bg-red-50'
                        : isSelected
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                        isAnswered && isSelected
                          ? isCorrect
                            ? 'bg-green-500 text-white'
                            : 'bg-red-500 text-white'
                          : isSelected
                            ? 'bg-blue-500 text-white'
                            : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm text-slate-800 font-medium flex-1">{opt.label}</span>
                    {isAnswered && isSelected && isCorrect && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-500" />}
                  </button>
                );
              })}
            </div>
            {isAnswered && (
              <p className={`mt-3 text-sm font-medium ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                {isCorrect ? 'Benar!' : 'Belum tepat.'}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
