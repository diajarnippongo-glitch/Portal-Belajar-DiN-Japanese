import { useState } from 'react';
import { ArrowLeft, ChevronRight, GraduationCap } from 'lucide-react';
import {
  mockStudents, mogiShikenGrade, avgReviewPondasi, avgQuiz,
  reviewPondasiAxes, quizAxes,
  type ClassLevel, type StudentRecord,
} from '@/data/teacherData';
import StudentDetailModal from '@/components/StudentDetailModal';

interface DataProgresProps {
  onBack: () => void;
}

const gradeColors: Record<string, string> = {
  red: 'bg-red-100 text-red-700',
  amber: 'bg-amber-100 text-amber-700',
  green: 'bg-green-100 text-green-700',
};

export default function DataProgres({ onBack }: DataProgresProps) {
  const [activeClass, setActiveClass] = useState<ClassLevel>('N3');
  const [selected, setSelected] = useState<StudentRecord | null>(null);

  const students = mockStudents.filter((s) => s.classLevel === activeClass);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <button onClick={onBack} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium transition">
            <ArrowLeft className="w-4 h-4" />
            Beranda
          </button>
          <div className="h-5 w-px bg-slate-200" />
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-600" />
            <h1 className="font-bold text-slate-800">Data Progres Belajar</h1>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-3 mb-6">
          {(['N3', 'N4'] as ClassLevel[]).map((level) => (
            <button
              key={level}
              onClick={() => setActiveClass(level)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
                activeClass === level
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md shadow-blue-200'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              Kelas {level}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold">Nama</th>
                  <th className="text-left px-4 py-3 font-semibold hidden sm:table-cell">Kelas</th>
                  <th className="text-center px-4 py-3 font-semibold">Progres Review Pondasi</th>
                  <th className="text-center px-4 py-3 font-semibold">Progres Quiz</th>
                  <th className="text-center px-4 py-3 font-semibold">Hafalan Kosakata</th>
                  <th className="text-center px-4 py-3 font-semibold">Mogi Shiken</th>
                  <th className="text-center px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((s) => {
                  const grade = mogiShikenGrade(s.mogiShikenTotal);
                  return (
                    <tr key={s.id} onClick={() => setSelected(s)} className="hover:bg-blue-50/50 cursor-pointer transition">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-slate-800 hover:text-blue-600 transition">{s.name}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-500 hidden sm:table-cell">{s.className}</td>
                      <td className="text-center px-4 py-3">
                        <span className="font-bold text-blue-600">{avgReviewPondasi(s)}%</span>
                      </td>
                      <td className="text-center px-4 py-3">
                        <span className="font-bold text-red-500">{avgQuiz(s)}%</span>
                      </td>
                      <td className="text-center px-4 py-3">
                        <span className="font-bold text-slate-700">{s.hafalanKosakata}%</span>
                      </td>
                      <td className="text-center px-4 py-3">
                        <span className="font-bold text-slate-800">{s.mogiShikenTotal}</span>
                        <span className="text-xs text-slate-400">/180</span>
                      </td>
                      <td className="text-center px-4 py-3">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${gradeColors[grade.color]}`}>
                          {grade.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-xs text-slate-400 mb-2">Rincian 5 Sumbu Review Pondasi & 5 Sumbu Quiz per siswa:</p>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="text-left px-3 py-2.5 font-semibold sticky left-0 bg-slate-50">Nama</th>
                  {reviewPondasiAxes.map((a) => (
                    <th key={a} className="text-center px-2 py-2.5 font-semibold">
                      <span className="block text-[10px] text-slate-400 font-normal">Review</span>
                      {a.length > 10 ? a.slice(0, 8) + '…' : a}
                    </th>
                  ))}
                  {quizAxes.map((a) => (
                    <th key={`q-${a}`} className="text-center px-2 py-2.5 font-semibold">
                      <span className="block text-[10px] text-slate-400 font-normal">Kuis</span>
                      {a}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-700 sticky left-0 bg-white">{s.name}</td>
                    {reviewPondasiAxes.map((a) => (
                      <td key={a} className="text-center px-2 py-2.5 text-blue-600 font-medium">{s.reviewPondasiScores[a]}</td>
                    ))}
                    {quizAxes.map((a) => (
                      <td key={`q-${a}`} className="text-center px-2 py-2.5 text-red-500 font-medium">{s.quizScores[a]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-3">Klik nama siswa untuk melihat grafik jaring laba-laba detail.</p>
      </main>

      {selected && <StudentDetailModal student={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
