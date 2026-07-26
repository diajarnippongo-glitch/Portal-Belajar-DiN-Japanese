import type { LearningModule, ModuleProgress, QuizQuestion, Student, ReviewPondasiModule, QuizPartConfig } from '@/types';

export const APP_NAME = 'Portal Belajar DiN Japanese';

export const SENSEI_EMAIL = 'sensei@dinjapanese.com';

export const mockStudent: Student = {
  id: 'stu-001',
  name: 'Aiko Tanaka',
  email: 'aiko.tanaka@example.com',
  className: 'JLPT N3 - Kelas Pagi',
  role: 'student',
};

export const mockTeacher: Student = {
  id: 'tch-001',
  name: 'Sensei DiN',
  email: SENSEI_EMAIL,
  className: 'Pengajar',
  role: 'teacher',
};

export const reviewPondasiModules: ReviewPondasiModule[] = [
  {
    id: 'partikel', title: 'Partikel', titleJp: '助詞', description: 'Penggunaan partikel bahasa Jepang', icon: 'Sparkles',
    parts: [
      { id: 'partikel-1', label: 'Bagian 1', questionCount: 10 },
      { id: 'partikel-2', label: 'Bagian 2', questionCount: 10 },
      { id: 'partikel-3', label: 'Bagian 3', questionCount: 10 },
      { id: 'partikel-4', label: 'Bagian 4', questionCount: 10 },
      { id: 'partikel-5', label: 'Bagian 5', questionCount: 10 },
      { id: 'partikel-6', label: 'Bagian 6', questionCount: 10 },
      { id: 'partikel-7', label: 'Bagian 7', questionCount: 10 },
      { id: 'partikel-8', label: 'Bagian 8', questionCount: 10 },
      { id: 'partikel-9', label: 'Bagian Akhir (Review)', questionCount: 100 },
    ],
  },
  {
    id: 'kata-kerja', title: 'Perubahan', titleJp: '動詞変化', description: 'Konjugasi dan perubahan bentuk kata kerja', icon: 'Repeat',
    parts: [
      { id: 'kata-kerja-1', label: 'Bagian 1', questionCount: 10 },
      { id: 'kata-kerja-2', label: 'Bagian 2', questionCount: 10 },
      { id: 'kata-kerja-3', label: 'Bagian 3', questionCount: 10 },
      { id: 'kata-kerja-4', label: 'Bagian 4', questionCount: 10 },
      { id: 'kata-kerja-5', label: 'Bagian 5', questionCount: 10 },
      { id: 'kata-kerja-6', label: 'Bagian 6', questionCount: 10 },
      { id: 'kata-kerja-7', label: 'Bagian 7', questionCount: 10 },
      { id: 'kata-kerja-8', label: 'Bagian 8', questionCount: 10 },
      { id: 'kata-kerja-9', label: 'Bagian Akhir (Review)', questionCount: 100 },
    ],
  },
  {
    id: 'kosakata', title: 'Pengelompokkan', titleJp: '単語整理', description: 'Klasifikasi kosakata berdasarkan tema', icon: 'Layers',
    parts: [
      { id: 'kosakata-1', label: 'Bagian 1', questionCount: 10 },
      { id: 'kosakata-2', label: 'Bagian 2', questionCount: 10 },
      { id: 'kosakata-3', label: 'Bagian 3', questionCount: 10 },
      { id: 'kosakata-4', label: 'Bagian 4', questionCount: 10 },
      { id: 'kosakata-5', label: 'Bagian 5', questionCount: 10 },
      { id: 'kosakata-6', label: 'Bagian 6', questionCount: 10 },
      { id: 'kosakata-7', label: 'Bagian 7', questionCount: 10 },
      { id: 'kosakata-8', label: 'Bagian 8', questionCount: 10 },
      { id: 'kosakata-9', label: 'Bagian Akhir (Review)', questionCount: 100 },
    ],
  },
  {
    id: 'bunpou-review', title: 'Tata Bahasa', titleJp: '文法', description: 'Tinjauan pola tata bahasa', icon: 'ScrollText',
    parts: [
      { id: 'bunpou-review-1', label: 'Bagian 1', questionCount: 10 },
      { id: 'bunpou-review-2', label: 'Bagian 2', questionCount: 10 },
      { id: 'bunpou-review-3', label: 'Bagian 3', questionCount: 10 },
      { id: 'bunpou-review-4', label: 'Bagian 4', questionCount: 10 },
      { id: 'bunpou-review-5', label: 'Bagian 5', questionCount: 10 },
      { id: 'bunpou-review-6', label: 'Bagian 6', questionCount: 10 },
      { id: 'bunpou-review-7', label: 'Bagian 7', questionCount: 10 },
      { id: 'bunpou-review-8', label: 'Bagian 8', questionCount: 10 },
      { id: 'bunpou-review-9', label: 'Bagian Akhir (Review)', questionCount: 100 },
    ],
  },
  {
    id: 'kaiwa', title: 'Percakapan', titleJp: '会話表現', description: 'Ekspresi percakapan sehari-hari', icon: 'MessageSquare',
    parts: [
      { id: 'kaiwa-1', label: 'Bagian 1', questionCount: 10 },
      { id: 'kaiwa-2', label: 'Bagian 2', questionCount: 10 },
      { id: 'kaiwa-3', label: 'Bagian 3', questionCount: 10 },
      { id: 'kaiwa-4', label: 'Bagian 4', questionCount: 10 },
      { id: 'kaiwa-5', label: 'Bagian 5', questionCount: 10 },
      { id: 'kaiwa-6', label: 'Bagian 6', questionCount: 10 },
      { id: 'kaiwa-7', label: 'Bagian 7', questionCount: 10 },
      { id: 'kaiwa-8', label: 'Bagian 8', questionCount: 10 },
      { id: 'kaiwa-9', label: 'Bagian Akhir (Review)', questionCount: 100 },
    ],
  },
];

export const modules: LearningModule[] = [
  {
    id: 'moji', title: 'Moji', titleJp: '文字', description: 'Karakter kanji dan tulisan', icon: 'PenTool',
    totalQuestions: 14, passingScore: 85,
    mondai: [
      { id: 'moji-m1', label: '問題1', range: [1, 8] },
      { id: 'moji-m2', label: '問題2', range: [9, 14] },
    ],
  },
  {
    id: 'goi', title: 'Goi', titleJp: '語彙', description: 'Kosakata dan penggunaan kata', icon: 'BookOpen',
    totalQuestions: 21, passingScore: 85,
    mondai: [
      { id: 'goi-m1', label: '問題1', range: [1, 11] },
      { id: 'goi-m2', label: '問題2', range: [12, 16] },
      { id: 'goi-m3', label: '問題3', range: [17, 21] },
    ],
  },
  {
    id: 'bunpou', title: 'Bunpou', titleJp: '文法', description: 'Pola tata bahasa dan struktur kalimat', icon: 'ScrollText',
    totalQuestions: 23, passingScore: 85,
    mondai: [
      { id: 'bunpou-m1', label: '問題1', range: [1, 13] },
      { id: 'bunpou-m2', label: '問題2', range: [14, 18] },
      { id: 'bunpou-m3', label: '問題3', range: [19, 23], scroll: true },
    ],
  },
  {
    id: 'dokkai', title: 'Dokkai', titleJp: '読解', description: 'Pemahaman bacaan', icon: 'FileText',
    totalQuestions: 18, passingScore: 85,
    mondai: [
      { id: 'dokkai-m1', label: '問題1', range: [1, 4] },
      { id: 'dokkai-m2', label: '問題2', range: [5, 7] },
      { id: 'dokkai-m3', label: '問題3', range: [8, 10] },
      { id: 'dokkai-m4', label: '問題4', range: [11, 15] },
      { id: 'dokkai-m5', label: '問題5', range: [16, 18] },
    ],
  },
  {
    id: 'choukai', title: 'Choukai', titleJp: '聴解', description: 'Latihan mendengarkan dengan audio', icon: 'Headphones',
    totalQuestions: 28, passingScore: 85,
    mondai: [
      { id: 'choukai-m1', label: '問題1', range: [1, 6] },
      { id: 'choukai-m2', label: '問題2', range: [7, 12] },
      { id: 'choukai-m3', label: '問題3', range: [13, 15] },
      { id: 'choukai-m4', label: '問題4', range: [16, 19] },
      { id: 'choukai-m5', label: '問題5', range: [20, 28] },
    ],
  },
];

export const quizParts: QuizPartConfig[] = (() => {
  const parts: QuizPartConfig[] = [];
  for (let week = 1; week <= 12; week++) {
    for (let part = 1; part <= 2; part++) {
      parts.push({ id: `w${week}p${part}`, label: `Minggu ${week} Bagian ${part}`, week, part });
    }
  }
  return parts;
})();

export function getQuizQuestionsForPart(moduleId: string, partId: string): QuizQuestion[] {
  const mod = modules.find((m) => m.id === moduleId);
  if (!mod) return [];
  const allQs = allQuizQuestions[moduleId] ?? [];
  const result: QuizQuestion[] = [];
  for (const m of mod.mondai) {
    const slice = allQs.slice(m.range[0] - 1, m.range[1]);
    result.push(...shuffle(slice).map(shuffleQuestion));
  }
  return result;
}

export const mockProgress: ModuleProgress[] = [
  { moduleId: 'moji', label: 'Moji', completed: 14, total: 14, accuracy: 85, lastScore: 85, passed: true },
  { moduleId: 'goi', label: 'Goi', completed: 7, total: 21, accuracy: 0, lastScore: 0, passed: false },
  { moduleId: 'bunpou', label: 'Bunpou', completed: 0, total: 23, accuracy: 0, passed: false },
  { moduleId: 'dokkai', label: 'Dokkai', completed: 0, total: 18, accuracy: 0, passed: false },
  { moduleId: 'choukai', label: 'Choukai', completed: 0, total: 28, accuracy: 0, passed: false },
];

export const studentReviewPondasiProgress: Record<string, number> = {
  Partikel: 82,
  'Perubahan Kata Kerja': 75,
  'Pengelompokkan Kosakata': 88,
  'Bunpou Review': 70,
  'Kaiwa Hyougen': 65,
};

export const studentQuizScores: Record<string, number> = {
  Moji: 85,
  Goi: 0,
  Bunpou: 0,
  Dokkai: 0,
  Choukai: 0,
};

export const studentHafalanProgress = 78;

export const studentBilling = [
  { id: 'sb1', period: 'September', amount: 500000, status: 'lunas' as const },
  { id: 'sb2', period: 'Oktober', amount: 500000, status: 'lunas' as const },
  { id: 'sb3', period: 'November', amount: 500000, status: 'belum' as const },
];

export const DRIVE_LINK = 'https://drive.google.com/drive/folders/d/example-folder-id';

export interface ScheduleSession {
  id: string;
  month: string;
  day: string;
  date: string;
  time: string;
  subject: string;
  driveLink: string;
}

export const studySchedule: ScheduleSession[] = [
  { id: 'sep-1', month: 'September', day: 'Selasa', date: '3', time: '16:00 - 17:30', subject: 'Moji & Goi', driveLink: DRIVE_LINK },
  { id: 'sep-2', month: 'September', day: 'Kamis', date: '5', time: '16:00 - 17:30', subject: 'Bunpou', driveLink: DRIVE_LINK },
  { id: 'sep-3', month: 'September', day: 'Selasa', date: '10', time: '16:00 - 17:30', subject: 'Dokkai & Choukai', driveLink: DRIVE_LINK },
  { id: 'sep-4', month: 'September', day: 'Kamis', date: '12', time: '16:00 - 17:30', subject: 'Review Pondasi', driveLink: DRIVE_LINK },
  { id: 'sep-5', month: 'September', day: 'Selasa', date: '17', time: '16:00 - 17:30', subject: 'Moji & Goi', driveLink: DRIVE_LINK },
  { id: 'sep-6', month: 'September', day: 'Kamis', date: '19', time: '16:00 - 17:30', subject: 'Bunpou', driveLink: DRIVE_LINK },
  { id: 'sep-7', month: 'September', day: 'Selasa', date: '24', time: '16:00 - 17:30', subject: 'Dokkai & Choukai', driveLink: DRIVE_LINK },
  { id: 'sep-8', month: 'September', day: 'Kamis', date: '26', time: '16:00 - 17:30', subject: 'Review Pondasi', driveLink: DRIVE_LINK },
  { id: 'oct-1', month: 'Oktober', day: 'Selasa', date: '1', time: '16:00 - 17:30', subject: 'Moji & Goi', driveLink: DRIVE_LINK },
  { id: 'oct-2', month: 'Oktober', day: 'Kamis', date: '3', time: '16:00 - 17:30', subject: 'Bunpou', driveLink: DRIVE_LINK },
  { id: 'oct-3', month: 'Oktober', day: 'Selasa', date: '8', time: '16:00 - 17:30', subject: 'Dokkai & Choukai', driveLink: DRIVE_LINK },
  { id: 'oct-4', month: 'Oktober', day: 'Kamis', date: '10', time: '16:00 - 17:30', subject: 'Review Pondasi', driveLink: DRIVE_LINK },
  { id: 'oct-5', month: 'Oktober', day: 'Selasa', date: '15', time: '16:00 - 17:30', subject: 'Moji & Goi', driveLink: DRIVE_LINK },
  { id: 'oct-6', month: 'Oktober', day: 'Kamis', date: '17', time: '16:00 - 17:30', subject: 'Bunpou', driveLink: DRIVE_LINK },
  { id: 'oct-7', month: 'Oktober', day: 'Selasa', date: '22', time: '16:00 - 17:30', subject: 'Dokkai & Choukai', driveLink: DRIVE_LINK },
  { id: 'oct-8', month: 'Oktober', day: 'Kamis', date: '24', time: '16:00 - 17:30', subject: 'Review Pondasi', driveLink: DRIVE_LINK },
  { id: 'oct-9', month: 'Oktober', day: 'Selasa', date: '29', time: '16:00 - 17:30', subject: 'Moji & Goi', driveLink: DRIVE_LINK },
  { id: 'oct-10', month: 'Oktober', day: 'Kamis', date: '31', time: '16:00 - 17:30', subject: 'Bunpou', driveLink: DRIVE_LINK },
  { id: 'nov-1', month: 'November', day: 'Selasa', date: '5', time: '16:00 - 17:30', subject: 'Dokkai & Choukai', driveLink: DRIVE_LINK },
  { id: 'nov-2', month: 'November', day: 'Kamis', date: '7', time: '16:00 - 17:30', subject: 'Review Pondasi', driveLink: DRIVE_LINK },
  { id: 'nov-3', month: 'November', day: 'Selasa', date: '12', time: '16:00 - 17:30', subject: 'Moji & Goi', driveLink: DRIVE_LINK },
  { id: 'nov-4', month: 'November', day: 'Kamis', date: '14', time: '16:00 - 17:30', subject: 'Bunpou', driveLink: DRIVE_LINK },
  { id: 'nov-5', month: 'November', day: 'Selasa', date: '19', time: '16:00 - 17:30', subject: 'Dokkai & Choukai', driveLink: DRIVE_LINK },
  { id: 'nov-6', month: 'November', day: 'Kamis', date: '21', time: '16:00 - 17:30', subject: 'Review Pondasi', driveLink: DRIVE_LINK },
  { id: 'nov-7', month: 'November', day: 'Selasa', date: '26', time: '16:00 - 17:30', subject: 'Moji & Goi', driveLink: DRIVE_LINK },
  { id: 'nov-8', month: 'November', day: 'Kamis', date: '28', time: '16:00 - 17:30', subject: 'Bunpou', driveLink: DRIVE_LINK },
];

export const dailyMotivations: { greeting: string; quote: string }[] = [
  { greeting: 'Selamat pagi, semangat!', quote: '"Belajar bahasa Jepang itu kayak nge-grind di game — awalnya susah, tapi setelah naik level, auto berasa OP. Gaskeun!"' },
  { greeting: 'Selamat pagi, jangan nanggung!', quote: '"Hari ini kamu lebih kuat dari kemarin. Tapi tetap rendah hati, no cap. いってきます！"' },
  { greeting: 'Selamat pagi, pejuang!', quote: '"Yang susah itu sementara, tapi skill bahasa Jepangmu itu permanen. Keep pushing, bestie!"' },
  { greeting: 'Selamat pagi, semangat ya!', quote: '"Jangan bandingkan progresmu dengan orang lain. Kamu punya timeline sendiri. Slowly but surely, がんばろう！"' },
  { greeting: 'Selamat pagi, jangan menyerah!', quote: '"Merasa stuck? Itu artinya kamu lagi naik level. Emang nggak gampang, tapi worth it. Trust the process!"' },
  { greeting: 'Selamat pagi, weekend warrior!', quote: '"Belajar sambil ngopi, hidup jadi lebih bermakna. Kanji demi kanji, kamu pasti bisa. いける！"' },
  { greeting: 'Selamat pagi, Sunday mood!', quote: '"Istirahat itu penting, tapi jangan lupa review kosakata ya. Sedikit demi sedikit, lama-lama jadi gunung. ふぁいと！"' },
];

export function getDailyMotivation(): { greeting: string; quote: string } {
  const day = new Date().getDay();
  return dailyMotivations[day] ?? dailyMotivations[0];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleQuestion(q: QuizQuestion): QuizQuestion {
  return { ...q, options: shuffle(q.options) };
}

const mojiKanji = ['学', '生', '本', '人', '日', '月', '水', '火', '木', '金', '土', '山', '川', '田'];
const mojiReadings = ['がく', 'せい', 'ほん', 'ひと', 'にち', 'つき', 'みず', 'ひ', 'き', 'かね', 'つち', 'やま', 'かわ', 'た'];
const mojiWrong = ['こう', 'まん', 'しょ', 'にん', 'じつ', 'げつ', 'すい', 'か', 'もく', 'こん', 'ど', 'さん', 'せん', 'でん'];

const mojiQuestions: QuizQuestion[] = Array.from({ length: 14 }, (_, i) => ({
  id: `moji-q${i + 1}`,
  question: `Apa bacaan yang benar untuk kanji "${mojiKanji[i]}"?`,
  options: [
    { id: 'a', label: mojiReadings[i] },
    { id: 'b', label: mojiWrong[i] },
    { id: 'c', label: mojiReadings[i] + 'ん' },
    { id: 'd', label: mojiWrong[i] + 'う' },
  ],
  correctOptionId: 'a',
}));

const goiWords = ['勉強', '学校', '先生', '友達', '宿題', '試験', '授業', '図書館', '教室', '黒板', '電車', '会社', '朝ごはん', '晩ご飯', '天気', '新聞', '映画', '音楽', '料理', '旅行', '病院'];
const goiMeanings = ['Belajar', 'Sekolah', 'Guru', 'Teman', 'PR', 'Ujian', 'Pelajaran', 'Perpustakaan', 'Ruang kelas', 'Papan tulis', 'Kereta', 'Perusahaan', 'Sarapan', 'Makan malam', 'Cuaca', 'Koran', 'Film', 'Musik', 'Memasak', 'Perjalanan', 'Rumah sakit'];
const goiWrong1 = ['Bermain', 'Taman', 'Dokter', 'Keluarga', 'Permainan', 'Olahraga', 'Rapat', 'Taman', 'Lorong', 'Jendela', 'Bus', 'Toko', 'Makan siang', 'Sarapan', 'Hujan', 'Majalah', 'Drama', 'Lukisan', 'Mencuci', 'Liburan', 'Apotek'];
const goiWrong2 = ['Bekerja', 'Toko', 'Siswa', 'Tetangga', 'Buku', 'Nilai', 'Pelajaran', 'Dapur', 'Kantor', 'Meja', 'Taksi', 'Restoran', 'Makan malam', 'Sarapan', 'Angin', 'Buku', 'TV', 'Game', 'Belanja', 'Tiket', 'Klinik'];

const goiQuestions: QuizQuestion[] = Array.from({ length: 21 }, (_, i) => ({
  id: `goi-q${i + 1}`,
  question: `Pilih arti yang benar untuk kata "${goiWords[i]}".`,
  options: [
    { id: 'a', label: goiMeanings[i] },
    { id: 'b', label: goiWrong1[i] },
    { id: 'c', label: goiWrong2[i] },
    { id: 'd', label: goiWrong1[i] + ' rumah' },
  ],
  correctOptionId: 'a',
}));

const bunpouPatterns = [
  '私は毎日___勉強します。', '彼は学校___行きます。', '本を___読みます。', 'これは___ペンです。',
  '昨日、友達___会った。', '日本___行きたいです。', 'ご飯を___後に、出かけます。', '雨が___いる。',
  '先生___質問しました。', 'もう___したことがありますか。', '来年、日本___留学します。', 'この本は___難しいです。',
  '毎朝、コーヒー___飲みます。', '彼は医者___働いています。', '週末、映画___見に行きます。', '日本語___勉強しています。',
  '駅___降りて、右___曲がります。', 'このケーキは___おいしいです。', '明日、友達___遊ぶ___です。',
  '私は日本___行った___があります。', '彼はピアノ___弾く___できます。', 'この問題は___難しく___分かりません。', '先生___言った___覚えていますか。', '毎日___散歩___しています。',
];
const bunpouAnswers = ['日本語を', 'に', '静かに', '私の', 'と', 'へ', '食べ', '降って', 'に', '見', 'に', 'とても', 'を', 'として', 'に', 'で', 'で/に', 'とても', 'と/に', 'に/こと', 'が/こと', 'が/のが', 'すぎて/よく', 'に/ことを', 'を/を'];
const bunpouWrong1 = ['日本語が', 'で', '静か', '私は', 'に', 'で', '食べる', '降る', 'と', '見た', 'で', 'とてもて', 'が', 'にして', 'で', 'に', 'に/で', 'とてもな', 'に/の', 'で/こと', 'を/こと', 'を/のが', 'すぎて/て', 'で/が', 'が/が'];
const bunpouWrong2 = ['日本語で', 'を', '静かな', '私', 'の', 'に', '食べた', '降り', 'で', '見て', 'と', '少し', 'に', 'と', 'を', 'が', 'を/が', '少し', 'の/こと', 'に/のが', 'が/のが', 'に/のが', 'て/あまり', 'を/のを', 'に/に'];

const bunpouQuestions: QuizQuestion[] = Array.from({ length: 23 }, (_, i) => ({
  id: `bunpou-q${i + 1}`,
  question: `Lengkapi bagian yang kosong: "${bunpouPatterns[i]}"`,
  options: [
    { id: 'a', label: bunpouAnswers[i] },
    { id: 'b', label: bunpouWrong1[i] },
    { id: 'c', label: bunpouWrong2[i] },
    { id: 'd', label: bunpouWrong1[i] + '?' },
  ],
  correctOptionId: 'a',
}));

const dokkaiQuestions: QuizQuestion[] = Array.from({ length: 18 }, (_, i) => ({
  id: `dokkai-q${i + 1}`,
  question: `Baca wacana berikut lalu jawab. "田中さんは毎朝7時に起きて、コーヒーを飲みます。それから、電車で会社に行きます。" Soal ${i + 1}: Pukul berapa Tanaka bangun?`,
  options: [
    { id: 'a', label: '7時' },
    { id: 'b', label: '8時' },
    { id: 'c', label: '6時' },
    { id: 'd', label: '9時' },
  ],
  correctOptionId: 'a',
}));

const choukaiQuestions: QuizQuestion[] = Array.from({ length: 28 }, (_, i) => ({
  id: `choukai-q${i + 1}`,
  question: `Dengarkan audio lalu pilih jawaban yang benar. (Soal ${i + 1})`,
  audioUrl: `https://example-supabase.storage.supabase.co/choukai/q${i + 1}.mp3`,
  options: [
    { id: 'a', label: ['駅前', '学校', '会社', '病院', '図書館', '銀行', '郵便局', 'レストラン', '公園', 'スーパー', '空港', '工場', '店', '薬局', '本屋', '花屋', '肉屋', '魚屋', '八百屋', 'パン屋', '海', '山', '川', '湖', '森', '橋', '道', '交差点'][i] },
    { id: 'b', label: ['空港', '工場', '店', '薬局', '本屋', '花屋', '肉屋', '魚屋', '八百屋', 'パン屋', '海', '山', '川', '湖', '森', '橋', '道', '交差点', '角', '信号', '家', 'アパート', 'マンション', 'ホテル', '旅館', '宿', '別荘', '寮'][i] },
    { id: 'c', label: ['学校', '会社', '病院', '図書館', '銀行', '郵便局', 'レストラン', '公園', 'スーパー', '駅前', '工場', '店', '薬局', '本屋', '花屋', '肉屋', '魚屋', '八百屋', 'パン屋', '空港', '山', '川', '湖', '森', '橋', '道', '交差点', '角'][i] },
    { id: 'd', label: ['会社', '病院', '図書館', '銀行', '郵便局', 'レストラン', '公園', 'スーパー', '駅前', '学校', '店', '薬局', '本屋', '花屋', '肉屋', '魚屋', '八百屋', 'パン屋', '空港', '工場', '川', '湖', '森', '橋', '道', '交差点', '角', '信号'][i] },
  ],
  correctOptionId: 'a',
}));

const allQuizQuestions: Record<string, QuizQuestion[]> = {
  moji: mojiQuestions,
  goi: goiQuestions,
  bunpou: bunpouQuestions,
  dokkai: dokkaiQuestions,
  choukai: choukaiQuestions,
};

export function getQuizForModule(moduleId: string): QuizQuestion[] {
  const mod = modules.find((m) => m.id === moduleId);
  if (!mod) return [];
  const allQs = allQuizQuestions[moduleId] ?? [];
  const result: QuizQuestion[] = [];
  for (const m of mod.mondai) {
    const slice = allQs.slice(m.range[0] - 1, m.range[1]);
    result.push(...shuffle(slice).map(shuffleQuestion));
  }
  return result;
}

const reviewQuestionTemplates: Record<string, { q: string; correct: string; wrong: string[] }[]> = {
  partikel: Array.from({ length: 100 }, (_, i) => ({
    q: `Lengkapi partikel yang tepat: "私は学校${i % 3 === 0 ? '___' : 'から'}来ました。" (Soal ${i + 1})`,
    correct: 'から',
    wrong: ['に', 'で', 'を'],
  })),
  'kata-kerja': Array.from({ length: 100 }, (_, i) => ({
    q: `Bentuk te-form dari kata kerja "飲む" (Soal ${i + 1})`,
    correct: '飲んで',
    wrong: ['飲みて', '飲んだ', '飲むて'],
  })),
  kosakata: Array.from({ length: 100 }, (_, i) => ({
    q: `Pilih kelompok yang tepat untuk kata "先生" (Soal ${i + 1})`,
    correct: 'Profesi',
    wrong: ['Makanan', 'Transportasi', 'Warna'],
  })),
  'bunpou-review': Array.from({ length: 100 }, (_, i) => ({
    q: `Pilih pola tata bahasa yang benar (Soal ${i + 1})`,
    correct: '〜ている',
    wrong: ['〜た', '〜ない', '〜る'],
  })),
  kaiwa: Array.from({ length: 100 }, (_, i) => ({
    q: `Pilih ekspresi percakapan yang tepat untuk situasi: "Sapaan pagi" (Soal ${i + 1})`,
    correct: 'おはようございます',
    wrong: ['こんにちは', 'こんばんは', 'さようなら'],
  })),
};

export function getReviewQuestions(reviewId: string, partId: string): QuizQuestion[] {
  const mod = reviewPondasiModules.find((m) => m.id === reviewId);
  if (!mod) return [];
  const part = mod.parts.find((p) => p.id === partId);
  if (!part) return [];
  const templates = reviewQuestionTemplates[reviewId] ?? [];
  const count = Math.min(part.questionCount, templates.length);
  const slice = templates.slice(0, count);
  return shuffle(slice).map((t, i) => {
    const opts = shuffle([
      { id: 'a', label: t.correct },
      { id: 'b', label: t.wrong[0] },
      { id: 'c', label: t.wrong[1] },
      { id: 'd', label: t.wrong[2] },
    ]);
    return {
      id: `${reviewId}-${partId}-q${i + 1}`,
      question: t.q,
      options: opts,
      correctOptionId: opts.find((o) => o.label === t.correct)!.id,
    };
  });
}
