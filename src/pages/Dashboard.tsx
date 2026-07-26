import { useState } from 'react';
import {
  LogOut, ChevronRight, TrendingUp, Target, BookOpen, Award,
  Menu, Sparkles, Brain, BarChart3,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import {
  mockProgress, APP_NAME,
  studentReviewPondasiProgress, studentQuizScores, studentHafalanProgress,
  getDailyMotivation,
} from '@/data/mockData';
import {
  mockStudents, avgReviewPondasi, avgQuiz, mogiShikenGrade, getRadarMetrics,
  type ClassLevel, type StudentRecord,
} from '@/data/teacherData';
import BurgerMenu, { type MenuView } from '@/components/BurgerMenu';
import SakuraBackground from '@/components/SakuraBackground';
import RadarChart from '@/components/RadarChart';
import StudentDetailModal from '@/components/StudentDetailModal';

interface DashboardProps {
  onOpenReview: () => void;
  onOpenQuiz: () => void;
  onNavigate: (view: MenuView) => void;
}

export default function Dashboard({ onOpenReview, onOpenQuiz, onNavigate }: DashboardProps) {
  const { student, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const isTeacher = student?.role === 'teacher';

  return (
    <div className="min-h-screen bg-slate-50 relative">
      <div className="relative z-10">
        <Header onMenu={() => setMenuOpen(true)} onHome={() => onNavigate('dashboard')} onSignOut={signOut} />
        {isTeacher ? (
          <TeacherDashboard />
        ) : (
          <StudentDashboard
            onOpenReview={onOpenReview}
            onOpenQuiz={onOpenQuiz}
            studentName={student?.name ?? ''}
            className={student?.className ?? ''}
          />
        )}
      </div>
      <BurgerMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={onNavigate}
        current="dashboard"
        role={student?.role ?? 'student'}
      />
      <SakuraBackground />
    </div>
  );
}

function Header({ onMenu, onHome, onSignOut }: { onMenu: () => void; onHome: () => void; onSignOut: () => void }) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onMenu} className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-100 transition" aria-label="Menu">
            <Menu className="w-5 h-5" />
          </button>
          <button onClick={onHome} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-red-500 flex items-center justify-center group-hover:scale-105 transition">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <h1 className="font-bold text-slate-800 leading-tight text-sm sm:text-base">{APP_NAME}</h1>
              <p className="text-xs text-slate-500">Kuis & Pelacak Progres</p>
            </div>
          </button>
        </div>
        <button onClick={onSignOut} className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 text-sm font-medium transition">
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Keluar</span>
        </button>
      </div>
    </header>
  );
}

function StudentDashboard({
  onOpenReview, onOpenQuiz, studentName, className,
}: {
  onOpenReview: () => void;
  onOpenQuiz: () => void;
  studentName: string;
  className: string;
}) {
  const motivation = getDailyMotivation();
  const overallAccuracy = Math.round(
    mockProgress.reduce((s, p) => s + (p.completed > 0 ? p.accuracy : 0), 0) /
      Math.max(mockProgress.filter((p) => p.completed > 0).length, 1)
  );
  const overallCompleted = mockProgress.reduce((s, p) => s + p.completed, 0);
  const overallTotal = mockProgress.reduce((s, p) => s + p.total, 0);
  const passedCount = mockProgress.filter((p) => p.passed).length;

  const classLabel = className.includes('N4') ? 'Kelas N4' : 'Kelas N3';

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Daily motivation */}
      <div className="mb-6 bg-gradient-to-r from-blue-50 to-red-50 rounded-2xl border border-slate-100 p-5">
        <p className="text-sm font-semibold text-slate-700">{motivation.greeting}</p>
        <p className="text-xs text-slate-500 mt-0.5">Halo, {studentName.split(' ')[0]}!</p>
        <p className="text-sm text-slate-600 mt-2 italic leading-relaxed">{motivation.quote}</p>
      </div>

      {/* Two main action buttons */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <button
          onClick={onOpenReview}
          className="flex items-center gap-3 p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition text-left group"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="font-bold text-slate-800">Review Pondasi</p>
            <p className="text-xs text-slate-500">5 kategori dasar</p>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition ml-auto" />
        </button>
        <button
          onClick={onOpenQuiz}
          className="flex items-center gap-3 p-5 rounded-2xl bg-white border border-slate-200 hover:border-red-300 hover:shadow-md transition text-left group"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
            <Target className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <p className="font-bold text-slate-800">Quiz Kompetensi</p>
            <p className="text-xs text-slate-500">{classLabel}</p>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-red-500 transition ml-auto" />
        </button>
      </div>

      {/* Two separate progress charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h3 className="text-base font-semibold text-slate-800 mb-1">Grafik Progres Review Pondasi</h3>
          <p className="text-xs text-slate-500 mb-4">5 kategori evaluasi dasar</p>
          <RadarChart scores={studentReviewPondasiProgress} label="Skor Review" color="blue" size={240} showMetrics />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h3 className="text-base font-semibold text-slate-800 mb-1">Grafik Progres Quiz Kompetensi</h3>
          <p className="text-xs text-slate-500 mb-4">5 kategori kuis utama</p>
          <RadarChart scores={studentQuizScores} label="Skor Kuis" color="red" size={240} showMetrics />
        </div>
      </div>

      {/* Stats: accuracy, completed, hafalan */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard icon={<TrendingUp className="w-5 h-5" />} label="Akurasi Keseluruhan" value={`${overallAccuracy}%`} color="blue" />
        <StatCard icon={<Target className="w-5 h-5" />} label="Soal Selesai" value={`${overallCompleted}/${overallTotal}`} color="red" />
        <StatCard icon={<Award className="w-5 h-5" />} label="Modul Lulus" value={`${passedCount}`} color="green" />
      </div>

      {/* Hafalan Kosakata */}
      <section className="mb-10">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Hafalan Kosakata</h3>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-md">
            <Brain className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-sm font-semibold text-slate-700">Progres Hafalan</p>
              <p className="text-sm font-bold text-slate-800">{studentHafalanProgress}%</p>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-red-500 transition-all duration-700" style={{ width: `${studentHafalanProgress}%` }} />
            </div>
          </div>
        </div>
      </section>


    </main>
  );
}

function TeacherDashboard() {
  const [activeClass, setActiveClass] = useState<ClassLevel>('N3');
  const [selected, setSelected] = useState<StudentRecord | null>(null);
  const students = mockStudents.filter((s) => s.classLevel === activeClass);

  const gradeColors: Record<string, string> = {
    red: 'bg-red-100 text-red-700',
    amber: 'bg-amber-100 text-amber-700',
    green: 'bg-green-100 text-green-700',
  };

  const reviewMetrics = getRadarMetrics(
    students.reduce((acc, s) => {
      Object.entries(s.reviewPondasiScores).forEach(([k, v]) => { acc[k] = v; });
      return acc;
    }, {} as Record<string, number>)
  );
  const quizMetrics = getRadarMetrics(
    students.reduce((acc, s) => {
      Object.entries(s.quizScores).forEach(([k, v]) => { acc[k] = v; });
      return acc;
    }, {} as Record<string, number>)
  );

  const classReviewAvg = students.reduce((s, st) => s + avgReviewPondasi(st), 0) / Math.max(students.length, 1);
  const classQuizAvg = students.reduce((s, st) => s + avgQuiz(st), 0) / Math.max(students.length, 1);
  const classReviewScores: Record<string, number> = {};
  const classQuizScores: Record<string, number> = {};
  Object.keys(students[0]?.reviewPondasiScores ?? {}).forEach((k) => {
    classReviewScores[k] = Math.round(students.reduce((s, st) => s + st.reviewPondasiScores[k as keyof typeof st.reviewPondasiScores], 0) / Math.max(students.length, 1));
  });
  Object.keys(students[0]?.quizScores ?? {}).forEach((k) => {
    classQuizScores[k] = Math.round(students.reduce((s, st) => s + st.quizScores[k as keyof typeof st.quizScores], 0) / Math.max(students.length, 1));
  });

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Dashboard Sensei</h2>
        <p className="text-slate-500 mt-1">Pantau perkembangan setiap siswa per kelas</p>
      </div>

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

      {/* Dual radar charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h3 className="text-base font-semibold text-slate-800 mb-1">Radar Review Pondasi — Kelas {activeClass}</h3>
          <p className="text-xs text-slate-500 mb-4">Rata-rata kelas per kategori</p>
          <RadarChart scores={classReviewScores} label="Review Pondasi" color="blue" size={240} showMetrics />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h3 className="text-base font-semibold text-slate-800 mb-1">Radar Quiz Kompetensi — Kelas {activeClass}</h3>
          <p className="text-xs text-slate-500 mb-4">Rata-rata kelas per kategori</p>
          <RadarChart scores={classQuizScores} label="Quiz Kompetensi" color="red" size={240} showMetrics />
        </div>
      </div>

      {/* Student tracking table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Nama Siswa</th>
                <th className="text-center px-4 py-3 font-semibold"><span className="block text-[11px] text-slate-400 font-normal">Progres</span>Review Pondasi</th>
                <th className="text-center px-4 py-3 font-semibold"><span className="block text-[11px] text-slate-400 font-normal">Progres</span>Quiz</th>
                <th className="text-center px-4 py-3 font-semibold"><span className="block text-[11px] text-slate-400 font-normal">Progres</span>Hafalan Kosakata</th>
                <th className="text-center px-4 py-3 font-semibold">Mogi Shiken</th>
                <th className="text-center px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((s) => {
                const grade = mogiShikenGrade(s.mogiShikenTotal, s.classLevel);
                return (
                  <tr key={s.id} onClick={() => setSelected(s)} className="hover:bg-blue-50/50 cursor-pointer transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-slate-800 hover:text-blue-600 transition">{s.name}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
                      </div>
                    </td>
                    <td className="text-center px-4 py-3"><span className="font-bold text-blue-600">{avgReviewPondasi(s)}%</span></td>
                    <td className="text-center px-4 py-3"><span className="font-bold text-red-500">{avgQuiz(s)}%</span></td>
                    <td className="text-center px-4 py-3"><span className="font-bold text-slate-700">{s.hafalanKosakata}%</span></td>
                    <td className="text-center px-4 py-3"><span className="font-bold text-slate-800">{s.mogiShikenTotal}</span><span className="text-xs text-slate-400">/180</span></td>
                    <td className="text-center px-4 py-3"><span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${gradeColors[grade.color]}`}>{grade.label}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-slate-400 mt-3 flex items-center gap-1.5">
        <BarChart3 className="w-3.5 h-3.5" />
        Klik nama siswa untuk melihat grafik jaring laba-laba detail. Kelas N4: skor &lt; 90 = Tidak Lulus, 90–180 = Lulus A2.
      </p>

      {selected && <StudentDetailModal student={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: 'blue' | 'red' | 'green' }) {
  const colors = {
    blue: 'from-blue-500 to-blue-600 shadow-blue-200',
    red: 'from-red-500 to-red-600 shadow-red-200',
    green: 'from-green-500 to-green-600 shadow-green-200',
  };
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors[color]} flex items-center justify-center text-white shadow-md`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-800">{value}</p>
        <p className="text-xs text-slate-500">{label}</p>
      </div>
    </div>
  );
}
