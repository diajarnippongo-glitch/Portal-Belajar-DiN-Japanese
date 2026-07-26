import { ArrowLeft, Wallet, CheckCircle2, XCircle, MessageCircle } from 'lucide-react';
import { studentBilling, APP_NAME } from '@/data/mockData';
import { SENSEI_WHATSAPP } from '@/data/teacherData';

interface TagihanSayaProps {
  onBack: () => void;
}

export default function TagihanSaya({ onBack }: TagihanSayaProps) {
  const lunasCount = studentBilling.filter((b) => b.status === 'lunas').length;
  const belumCount = studentBilling.filter((b) => b.status === 'belum').length;
  const totalOutstanding = studentBilling
    .filter((b) => b.status === 'belum')
    .reduce((sum, b) => sum + b.amount, 0);

  function contactSensei() {
    const message = `Halo Sensei, saya ingin menanyakan mengenai status tagihan saya di ${APP_NAME}.`;
    const url = `https://wa.me/${SENSEI_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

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
            <Wallet className="w-5 h-5 text-blue-600" />
            <h1 className="font-bold text-slate-800">Status Tagihan Saya</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-green-100 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">{lunasCount}</p>
              <p className="text-xs text-slate-500">Tagihan Lunas</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-red-100 flex items-center justify-center">
              <XCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">{belumCount}</p>
              <p className="text-xs text-slate-500">Belum Lunas</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-800">Rp{totalOutstanding.toLocaleString('id-ID')}</p>
              <p className="text-xs text-slate-500">Total Tertunggak</p>
            </div>
          </div>
        </div>

        {/* Billing list */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Periode</th>
                <th className="text-right px-4 py-3 font-semibold">Jumlah</th>
                <th className="text-center px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {studentBilling.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-50 transition">
                  <td className="px-4 py-3 font-medium text-slate-800">{rec.period}</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700">
                    Rp{rec.amount.toLocaleString('id-ID')}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {rec.status === 'lunas' ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Lunas
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-red-100 text-red-700">
                        <XCircle className="w-3.5 h-3.5" />
                        Belum Lunas
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Contact Sensei */}
        <div className="mt-6 bg-white rounded-2xl border border-green-200 p-5 flex items-center justify-between">
          <div>
            <p className="font-semibold text-slate-800">Ada pertanyaan mengenai tagihan?</p>
            <p className="text-sm text-slate-500">Hubungi Sensei langsung via WhatsApp.</p>
          </div>
          <button
            onClick={contactSensei}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold transition shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Hubungi Sensei
          </button>
        </div>
      </main>
    </div>
  );
}
