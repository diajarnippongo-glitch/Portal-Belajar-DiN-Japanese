import type { QuizAxis, ReviewPondasiAxis } from '@/types';
import { quizAxes, reviewPondasiAxes } from '@/types';

export type ClassLevel = 'N3' | 'N4';
export type PaymentStatus = 'lunas' | 'belum';

export { quizAxes, reviewPondasiAxes };

export interface StudentRecord {
  id: string;
  name: string;
  className: string;
  classLevel: ClassLevel;
  reviewPondasiScores: Record<ReviewPondasiAxis, number>;
  quizScores: Record<QuizAxis, number>;
  hafalanKosakata: number;
  mogiShikenTotal: number;
}

export interface BillingRecord {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  classLevel: ClassLevel;
  period: string;
  amount: number;
  status: PaymentStatus;
  whatsapp: string;
}

export function mogiShikenGrade(score: number, classLevel?: ClassLevel): { label: string; color: string } {
  if (classLevel === 'N4') {
    if (score < 90) return { label: 'Tidak Lulus', color: 'red' };
    return { label: 'Lulus A2', color: 'green' };
  }
  if (score < 95) return { label: 'Tidak Lulus', color: 'red' };
  if (score <= 103) return { label: 'Lulus A2', color: 'amber' };
  return { label: 'Lulus B1', color: 'green' };
}

export const billingPeriods = ['September', 'Oktober', 'November'];

export const SENSEI_WHATSAPP = '6281234567890';

function avg(scores: Record<string, number>): number {
  const vals = Object.values(scores);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

export function avgReviewPondasi(s: StudentRecord): number {
  return avg(s.reviewPondasiScores);
}

export function avgQuiz(s: StudentRecord): number {
  return avg(s.quizScores);
}

export interface RadarMetrics {
  highest: number;
  lowest: number;
  average: number;
}

export function getRadarMetrics(scores: Record<string, number>): RadarMetrics {
  const vals = Object.values(scores);
  return {
    highest: Math.max(...vals),
    lowest: Math.min(...vals),
    average: Math.round(vals.reduce((a, b) => a + b, 0) / vals.length),
  };
}

export const mockStudents: StudentRecord[] = [
  {
    id: 's1', name: 'Aiko Tanaka', className: 'JLPT N3 - Kelas Pagi', classLevel: 'N3',
    reviewPondasiScores: { Partikel: 85, 'Perubahan Kata Kerja': 80, 'Pengelompokkan Kosakata': 88, 'Bunpou Review': 75, 'Kaiwa Hyougen': 90 },
    quizScores: { Moji: 88, Goi: 82, Bunpou: 78, Dokkai: 72, Choukai: 92 },
    hafalanKosakata: 82,
    mogiShikenTotal: 142,
  },
  {
    id: 's2', name: 'Budi Santoso', className: 'JLPT N3 - Kelas Pagi', classLevel: 'N3',
    reviewPondasiScores: { Partikel: 70, 'Perubahan Kata Kerja': 65, 'Pengelompokkan Kosakata': 72, 'Bunpou Review': 60, 'Kaiwa Hyougen': 68 },
    quizScores: { Moji: 72, Goi: 68, Bunpou: 62, Dokkai: 58, Choukai: 70 },
    hafalanKosakata: 65,
    mogiShikenTotal: 98,
  },
  {
    id: 's3', name: 'Citra Dewi', className: 'JLPT N3 - Kelas Pagi', classLevel: 'N3',
    reviewPondasiScores: { Partikel: 92, 'Perubahan Kata Kerja': 88, 'Pengelompokkan Kosakata': 95, 'Bunpou Review': 85, 'Kaiwa Hyougen': 95 },
    quizScores: { Moji: 94, Goi: 90, Bunpou: 88, Dokkai: 92, Choukai: 96 },
    hafalanKosakata: 95,
    mogiShikenTotal: 168,
  },
  {
    id: 's4', name: 'Dian Permata', className: 'JLPT N3 - Kelas Pagi', classLevel: 'N3',
    reviewPondasiScores: { Partikel: 60, 'Perubahan Kata Kerja': 55, 'Pengelompokkan Kosakata': 62, 'Bunpou Review': 52, 'Kaiwa Hyougen': 55 },
    quizScores: { Moji: 62, Goi: 60, Bunpou: 54, Dokkai: 50, Choukai: 58 },
    hafalanKosakata: 55,
    mogiShikenTotal: 82,
  },
  {
    id: 's5', name: 'Eka Wijaya', className: 'JLPT N4 - Kelas Sore', classLevel: 'N4',
    reviewPondasiScores: { Partikel: 78, 'Perubahan Kata Kerja': 72, 'Pengelompokkan Kosakata': 80, 'Bunpou Review': 68, 'Kaiwa Hyougen': 74 },
    quizScores: { Moji: 80, Goi: 74, Bunpou: 70, Dokkai: 68, Choukai: 76 },
    hafalanKosakata: 72,
    mogiShikenTotal: 110,
  },
  {
    id: 's6', name: 'Fajar Nugroho', className: 'JLPT N4 - Kelas Sore', classLevel: 'N4',
    reviewPondasiScores: { Partikel: 65, 'Perubahan Kata Kerja': 60, 'Pengelompokkan Kosakata': 68, 'Bunpou Review': 55, 'Kaiwa Hyougen': 62 },
    quizScores: { Moji: 68, Goi: 62, Bunpou: 58, Dokkai: 52, Choukai: 64 },
    hafalanKosakata: 60,
    mogiShikenTotal: 90,
  },
  {
    id: 's7', name: 'Gita Lestari', className: 'JLPT N4 - Kelas Sore', classLevel: 'N4',
    reviewPondasiScores: { Partikel: 88, 'Perubahan Kata Kerja': 85, 'Pengelompokkan Kosakata': 90, 'Bunpou Review': 82, 'Kaiwa Hyougen': 88 },
    quizScores: { Moji: 90, Goi: 87, Bunpou: 84, Dokkai: 82, Choukai: 90 },
    hafalanKosakata: 88,
    mogiShikenTotal: 155,
  },
  {
    id: 's8', name: 'Hadi Pratama', className: 'JLPT N4 - Kelas Sore', classLevel: 'N4',
    reviewPondasiScores: { Partikel: 72, 'Perubahan Kata Kerja': 68, 'Pengelompokkan Kosakata': 75, 'Bunpou Review': 64, 'Kaiwa Hyougen': 70 },
    quizScores: { Moji: 74, Goi: 70, Bunpou: 66, Dokkai: 62, Choukai: 72 },
    hafalanKosakata: 68,
    mogiShikenTotal: 100,
  },
];

export const mockBilling: BillingRecord[] = [
  { id: 'b1', studentId: 's1', studentName: 'Aiko Tanaka', className: 'JLPT N3 - Kelas Pagi', classLevel: 'N3', period: 'September', amount: 500000, status: 'lunas', whatsapp: '6281234567001' },
  { id: 'b2', studentId: 's1', studentName: 'Aiko Tanaka', className: 'JLPT N3 - Kelas Pagi', classLevel: 'N3', period: 'Oktober', amount: 500000, status: 'lunas', whatsapp: '6281234567001' },
  { id: 'b3', studentId: 's1', studentName: 'Aiko Tanaka', className: 'JLPT N3 - Kelas Pagi', classLevel: 'N3', period: 'November', amount: 500000, status: 'belum', whatsapp: '6281234567001' },
  { id: 'b4', studentId: 's2', studentName: 'Budi Santoso', className: 'JLPT N3 - Kelas Pagi', classLevel: 'N3', period: 'September', amount: 500000, status: 'belum', whatsapp: '6281234567002' },
  { id: 'b5', studentId: 's2', studentName: 'Budi Santoso', className: 'JLPT N3 - Kelas Pagi', classLevel: 'N3', period: 'Oktober', amount: 500000, status: 'belum', whatsapp: '6281234567002' },
  { id: 'b6', studentId: 's3', studentName: 'Citra Dewi', className: 'JLPT N3 - Kelas Pagi', classLevel: 'N3', period: 'September', amount: 500000, status: 'lunas', whatsapp: '6281234567003' },
  { id: 'b7', studentId: 's3', studentName: 'Citra Dewi', className: 'JLPT N3 - Kelas Pagi', classLevel: 'N3', period: 'Oktober', amount: 500000, status: 'lunas', whatsapp: '6281234567003' },
  { id: 'b8', studentId: 's3', studentName: 'Citra Dewi', className: 'JLPT N3 - Kelas Pagi', classLevel: 'N3', period: 'November', amount: 500000, status: 'lunas', whatsapp: '6281234567003' },
  { id: 'b9', studentId: 's4', studentName: 'Dian Permata', className: 'JLPT N3 - Kelas Pagi', classLevel: 'N3', period: 'September', amount: 500000, status: 'belum', whatsapp: '6281234567004' },
  { id: 'b10', studentId: 's5', studentName: 'Eka Wijaya', className: 'JLPT N4 - Kelas Sore', classLevel: 'N4', period: 'September', amount: 450000, status: 'lunas', whatsapp: '6281234567005' },
  { id: 'b11', studentId: 's5', studentName: 'Eka Wijaya', className: 'JLPT N4 - Kelas Sore', classLevel: 'N4', period: 'Oktober', amount: 450000, status: 'belum', whatsapp: '6281234567005' },
  { id: 'b12', studentId: 's6', studentName: 'Fajar Nugroho', className: 'JLPT N4 - Kelas Sore', classLevel: 'N4', period: 'September', amount: 450000, status: 'belum', whatsapp: '6281234567006' },
  { id: 'b13', studentId: 's7', studentName: 'Gita Lestari', className: 'JLPT N4 - Kelas Sore', classLevel: 'N4', period: 'September', amount: 450000, status: 'lunas', whatsapp: '6281234567007' },
  { id: 'b14', studentId: 's7', studentName: 'Gita Lestari', className: 'JLPT N4 - Kelas Sore', classLevel: 'N4', period: 'Oktober', amount: 450000, status: 'lunas', whatsapp: '6281234567007' },
  { id: 'b15', studentId: 's8', studentName: 'Hadi Pratama', className: 'JLPT N4 - Kelas Sore', classLevel: 'N4', period: 'September', amount: 450000, status: 'belum', whatsapp: '6281234567008' },
  { id: 'b16', studentId: 's8', studentName: 'Hadi Pratama', className: 'JLPT N4 - Kelas Sore', classLevel: 'N4', period: 'Oktober', amount: 450000, status: 'belum', whatsapp: '6281234567008' },
];

export function buildWhatsAppReminder(name: string, period: string, amount: number): string {
  return `Halo ${name}, selamat pagi/siang.\n\nKami dari Portal Belajar DiN Japanese ingin mengingatkan dengan hormat bahwa pembayaran biaya les untuk periode *${period}* sebesar *Rp${amount.toLocaleString('id-ID')}* belum kami terima.\n\nMohon kesediaannya untuk segera melakukan pembayaran. Jika sudah membayar, mohon abaikan pesan ini.\n\nTerima kasih atas perhatian dan kerja sama Anda.\n\nSalam hangat,\nTim Portal Belajar DiN Japanese`;
}
