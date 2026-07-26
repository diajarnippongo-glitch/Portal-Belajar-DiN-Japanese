import { X } from 'lucide-react';
import RadarChart from '@/components/RadarChart';
import { mogiShikenGrade, type StudentRecord } from '@/data/teacherData';

interface StudentDetailModalProps {
  student: StudentRecord;
  onClose: () => void;
}

export default function StudentDetailModal({ student, onClose }: StudentDetailModalProps) {
  const grade = mogiShikenGrade(student.mogiShikenTotal, student.classLevel);
  const gradeColors: Record<string, string> = {
    red: 'bg-red-100 text-red-700',
    amber: 'bg-amber-100 text-amber-700',
    green: 'bg-green-100 text-green-700',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div>
            <h3 className="text-lg font-bold text-slate-800">{student.name}</h3>
            <p className="text-sm text-slate-500">{student.className}</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Mogi Shiken score */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-blue-50 to-red-50 border border-slate-100 mb-6">
            <div>
              <p className="text-xs text-slate-500 font-medium">Mogi Shiken (Total)</p>
              <p className="text-2xl font-bold text-slate-800">{student.mogiShikenTotal}<span className="text-sm text-slate-400 font-normal">/180</span></p>
            </div>
            <span className={`text-sm font-semibold px-3 py-1.5 rounded-full ${gradeColors[grade.color]}`}>{grade.label}</span>
          </div>

          {/* Dual radar charts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-sm font-semibold text-slate-700 mb-3 text-center">Radar Review Pondasi</p>
              <RadarChart scores={student.reviewPondasiScores} label="Review" color="blue" size={220} showMetrics />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700 mb-3 text-center">Radar Quiz Kompetensi</p>
              <RadarChart scores={student.quizScores} label="Kuis" color="red" size={220} showMetrics />
            </div>
          </div>

          {/* Hafalan */}
          <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-xs text-slate-500 font-medium mb-1">Hafalan Kosakata</p>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-red-500 transition-all duration-700" style={{ width: `${student.hafalanKosakata}%` }} />
              </div>
              <span className="font-bold text-slate-800 text-sm">{student.hafalanKosakata}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
