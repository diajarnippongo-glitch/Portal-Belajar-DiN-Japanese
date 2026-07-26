import { ArrowLeft, CalendarDays, Clock, CheckCircle2, ExternalLink, BookOpen } from 'lucide-react';
import { studySchedule, APP_NAME } from '@/data/mockData';

interface JadwalProps {
  onBack: () => void;
}

function isSessionPast(session: { month: string; date: string }): boolean {
  const monthMap: Record<string, number> = { September: 8, Oktober: 9, November: 10 };
  const monthIdx = monthMap[session.month];
  if (!monthIdx) return false;
  const now = new Date();
  const year = now.getFullYear();
  const sessionDate = new Date(year, monthIdx - 1, parseInt(session.date, 10), 23, 59, 59);
  return now > sessionDate;
}

const monthOrder = ['September', 'Oktober', 'November'];

export default function Jadwal({ onBack }: JadwalProps) {
  const months = monthOrder;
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
            <CalendarDays className="w-5 h-5 text-blue-600" />
            <h1 className="font-bold text-slate-800">Jadwal Belajar</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <p className="text-sm text-slate-500 mb-2">
          Kelas dilaksanakan dua kali seminggu (Selasa & Kamis) di {APP_NAME}.
        </p>
        <p className="text-xs text-slate-400 mb-8">
          Sesi yang sudah berlalu otomatis ditandai "Telah Belajar" dan dapat diakses materinya.
        </p>

        <div className="space-y-10">
          {months.map((month) => {
            const sessions = studySchedule.filter((s) => s.month === month);
            return (
              <section key={month}>
                <div className="flex items-center gap-2 mb-4">
                  <h2 className="text-lg font-bold text-slate-800">{month}</h2>
                  <span className="text-xs text-slate-400">({sessions.length} sesi)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {sessions.map((item) => {
                    const past = isSessionPast(item);
                    return (
                      <div key={item.id} className={`rounded-2xl border p-5 transition ${past ? 'bg-green-50 border-green-200' : 'bg-white border-slate-200 hover:shadow-md'}`}>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold px-2.5 py-1 rounded-full bg-blue-100 text-blue-700">
                              {item.day}
                            </span>
                            <span className="text-sm font-semibold text-slate-700">
                              {item.date} {item.month}
                            </span>
                          </div>
                          {past ? (
                            <span className="flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-100 px-2.5 py-1 rounded-full">
                              <CheckCircle2 className="w-3 h-3" />
                              Telah Belajar
                            </span>
                          ) : (
                            <CalendarDays className="w-5 h-5 text-slate-300" />
                          )}
                        </div>
                        <h3 className="font-bold text-slate-800 mb-2">{item.subject}</h3>
                        <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                          <Clock className="w-4 h-4" />
                          <span>{item.time}</span>
                        </div>
                        {past && (
                          <a
                            href={item.driveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs font-semibold transition"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Lihat Rekaman & Materi
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-10 p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-start gap-2">
          <BookOpen className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-600">
            Materi dan rekaman setiap sesi tersimpan di Google Drive. Klik "Lihat Rekaman & Materi" pada sesi yang sudah selesai untuk mengaksesnya.
          </p>
        </div>
      </main>
    </div>
  );
}
