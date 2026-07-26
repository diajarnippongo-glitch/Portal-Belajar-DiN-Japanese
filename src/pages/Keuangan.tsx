import { useState } from 'react';
import { ArrowLeft, Wallet, MessageCircle, CheckCircle2, XCircle } from 'lucide-react';
import {
  mockBilling,
  billingPeriods,
  buildWhatsAppReminder,
  type ClassLevel,
  type BillingRecord,
} from '@/data/teacherData';

interface KeuanganProps {
  onBack: () => void;
}

export default function Keuangan({ onBack }: KeuanganProps) {
  const [activeClass, setActiveClass] = useState<ClassLevel>('N3');

  const records = mockBilling.filter((b) => b.classLevel === activeClass);

  const lunasCount = records.filter((r) => r.status === 'lunas').length;
  const belumCount = records.filter((r) => r.status === 'belum').length;
  const totalOutstanding = records
    .filter((r) => r.status === 'belum')
    .reduce((sum, r) => sum + r.amount, 0);

  function openWhatsApp(rec: BillingRecord) {
    const message = buildWhatsAppReminder(rec.studentName, rec.period, rec.amount);
    const url = `https://wa.me/${rec.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Beranda
          </button>
          <div className="h-5 w-px bg-slate-200" />
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-blue-600" />
            <h1 className="font-bold text-slate-800">Informasi Keuangan & Tagihan</h1>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Class filter */}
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
              <p className="text-xl font-bold text-slate-800">
                Rp{totalOutstanding.toLocaleString('id-ID')}
              </p>
              <p className="text-xs text-slate-500">Total Tertunggak</p>
            </div>
          </div>
        </div>

        {/* Billing table */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold">Nama Siswa</th>
                  <th className="text-left px-4 py-3 font-semibold hidden sm:table-cell">Kelas</th>
                  <th className="text-left px-4 py-3 font-semibold">Periode</th>
                  <th className="text-right px-4 py-3 font-semibold">Jumlah</th>
                  <th className="text-center px-4 py-3 font-semibold">Status</th>
                  <th className="text-center px-4 py-3 font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {records.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50 transition">
                    <td className="px-4 py-3 font-medium text-slate-800">{rec.studentName}</td>
                    <td className="px-4 py-3 text-slate-500 hidden sm:table-cell">{rec.className}</td>
                    <td className="px-4 py-3 text-slate-600">{rec.period}</td>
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
                    <td className="px-4 py-3 text-center">
                      {rec.status === 'belum' ? (
                        <button
                          onClick={() => openWhatsApp(rec)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs font-semibold transition shadow-sm"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Ingatkan via</span> WhatsApp
                        </button>
                      ) : (
                        <span className="text-xs text-slate-300">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-3">
          Periode tagihan: {billingPeriods.join(', ')}. Tombol WhatsApp membuka pesan pengingat otomatis untuk siswa yang belum membayar.
        </p>
      </main>
    </div>
  );
}
