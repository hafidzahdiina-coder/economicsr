import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Lock,
  Play,
  Printer,
  ShieldCheck,
  Trash2,
  Trophy,
  Unlock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ExamRunner } from './components/ExamRunner';
import { MascotSvg } from './components/MascotSvg';
import { ResultReportView } from './components/ResultReportView';
import { EXAM_PACKAGES } from './data/topicPackages';
import { ExamAttemptRecord, ExamPackage, Question } from './types/exam';
import {
  clearExamHistory,
  deleteExamAttempt,
  downloadHtmlFile,
  formatDuration,
  formatTanggalIndonesia,
  generateRecapReportHtml,
  loadExamHistory,
  prepareQuestions,
  saveExamAttempt,
} from './utils/examEngine';
import { soundFX } from './utils/soundEffects';

type AppView = 'home' | 'exam' | 'result';

const ACCENT_CARD_STYLES: Record<ExamPackage['accentColor'], string> = {
  amber: 'border-amber-300 bg-amber-50/70 hover:border-amber-400',
  sky: 'border-sky-300 bg-sky-50/70 hover:border-sky-400',
  pink: 'border-pink-300 bg-pink-50/70 hover:border-pink-400',
  emerald: 'border-emerald-300 bg-emerald-50/70 hover:border-emerald-400',
};

const ACCENT_BTN_STYLES: Record<ExamPackage['accentColor'], string> = {
  amber: 'bg-amber-400 hover:bg-amber-500 text-slate-950',
  sky: 'bg-sky-500 hover:bg-sky-600 text-white',
  pink: 'bg-pink-500 hover:bg-pink-600 text-white',
  emerald: 'bg-emerald-500 hover:bg-emerald-600 text-white',
};

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [activeTab, setActiveTab] = useState<'psas' | 'materi'>('psas');
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('X');
  const [formError, setFormError] = useState('');
  const [muted, setMuted] = useState(false);

  const [activePackage, setActivePackage] = useState<ExamPackage | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [runKey, setRunKey] = useState(0);

  const [currentResult, setCurrentResult] = useState<ExamAttemptRecord | null>(null);
  const [resultTeacherMode, setResultTeacherMode] = useState(false);
  const [history, setHistory] = useState<ExamAttemptRecord[]>(() => loadExamHistory());
  const [clearConfirm, setClearConfirm] = useState(false);
  const [teacherUnlocked, setTeacherUnlocked] = useState(false);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const TEACHER_PIN = '2026';

  const psasPackages = useMemo(
    () => EXAM_PACKAGES.filter((p) => p.mode === 'psas'),
    []
  );
  const materiPackages = useMemo(
    () => EXAM_PACKAGES.filter((p) => p.mode === 'materi'),
    []
  );

  const handleToggleMute = () => {
    const nextMuted = soundFX.toggleMute();
    setMuted(nextMuted);
  };

  const handleStartPackage = (pkg: ExamPackage, shuffleAll = false) => {
    if (!studentName.trim()) {
      setFormError('Isi dulu nama lengkapmu ya sebelum masuk ruang ujian—nanti sertifikatnya kosong dong!');
      const input = document.getElementById('student-name-input');
      input?.focus();
      input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setFormError('');
    soundFX.playClickTing();
    const prepared = prepareQuestions(pkg, shuffleAll);
    setActivePackage(pkg);
    setActiveQuestions(prepared);
    setRunKey((k) => k + 1);
    setView('exam');
  };

  const handleExamFinish = (record: ExamAttemptRecord) => {
    const updated = saveExamAttempt(record);
    setHistory(updated);
    setCurrentResult(record);
    setResultTeacherMode(false);
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryShuffled = () => {
    if (!currentResult) return;
    const pkg = EXAM_PACKAGES.find((p) => p.id === currentResult.packageId);
    if (!pkg) return;
    soundFX.playClickTing();
    const prepared = prepareQuestions(pkg, true); // Shuffle BOTH questions AND A/B/C/D/E options!
    setActivePackage(pkg);
    setActiveQuestions(prepared);
    setRunKey((k) => k + 1);
    setView('exam');
  };

  const handleOpenHistoryResult = (record: ExamAttemptRecord) => {
    setCurrentResult(record);
    setResultTeacherMode(teacherUnlocked);
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTeacherUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === TEACHER_PIN) {
      soundFX.playClickTing();
      setTeacherUnlocked(true);
      setPinModalOpen(false);
      setPinInput('');
      setPinError('');
    } else {
      soundFX.playAlertSiren();
      setPinError('PIN Guru salah! Hanya guru yang boleh membuka kunci jawaban & pembahasan.');
    }
  };

  const handleDownloadRecapHtml = () => {
    const html = generateRecapReportHtml(history);
    downloadHtmlFile('rekap-nilai-ekonomi-siswa.html', html);
  };

  if (view === 'exam' && activePackage) {
    return (
      <ExamRunner
        key={runKey}
        studentName={studentName.trim()}
        studentClass={studentClass.trim() || 'Umum'}
        pkg={activePackage}
        questions={activeQuestions}
        muted={muted}
        onToggleMute={handleToggleMute}
        onFinish={handleExamFinish}
      />
    );
  }

  if (view === 'result' && currentResult) {
    const canRetry = EXAM_PACKAGES.some((p) => p.id === currentResult.packageId);
    return (
      <ResultReportView
        record={currentResult}
        isTeacherView={resultTeacherMode}
        canRetry={canRetry}
        onRetryShuffled={handleRetryShuffled}
        onBackHome={() => {
          setView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  const displayedPackages = activeTab === 'psas' ? psasPackages : materiPackages;

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-slate-800">
      {/* 3-Zone Top Navigation Bar */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b-2 border-amber-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#beranda"
            className="font-display text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            CuanQuiz Ekonomi
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#paket-ujian" className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0">
              Paket Ujian
            </a>
            <a href="#rekap-guru" className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0">
              Rekap Nilai
            </a>
            <a
              href="/ujian-ekonomi-lengkap.html"
              download="ujian-ekonomi-lengkap.html"
              className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0"
            >
              Unduh 1-File HTML
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleToggleMute}
              className="btn-bouncy inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold border border-amber-300 whitespace-nowrap shrink-0"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              {muted ? 'Suara Mati' : 'Efek Suara Aktif'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Hero Section & Student Identity Form */}
        <section
          id="beranda"
          className="no-print grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-sky-200 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="text-xs font-bold text-sky-800 mb-2">
                SMA AR ROHMAH BOGOR IIBS · KKM 78 · Ekonomi Kelas X &amp; XI Soshum
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 leading-tight mb-3">
                Ujian Ekonomi Seru, Neraca Nilai Harus Seimbang!
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                Jangan sampai saldo nilaimu menipis atau kena inflasi remedial! Pilih paket Ujian Utama PSAS atau Tugas Tambahan Per Materi, aktifkan layar penuh, dan buktikan kepiawaian ekonomimu.
              </p>

              {/* Student Identity Inputs */}
              <div className="rounded-2xl bg-sky-50/70 border border-sky-200 p-4 sm:p-5 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="student-name-input"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      Nama Lengkap Peserta
                    </label>
                    <input
                      id="student-name-input"
                      type="text"
                      value={studentName}
                      onChange={(e) => {
                        setStudentName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="Contoh: Ahmad Fauzan"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-sky-200 focus:border-sky-500 focus:outline-none text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="student-class-select"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      Kelas
                    </label>
                    <select
                      id="student-class-select"
                      value={studentClass}
                      onChange={(e) => setStudentClass(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-sky-200 focus:border-sky-500 focus:outline-none text-sm font-semibold text-slate-900"
                    >
                      <option value="X">Kelas X</option>
                      <option value="X Academic">X Academic</option>
                      <option value="X Cambridge">X Cambridge</option>
                      <option value="X Tahfidz">X Tahfidz</option>
                      <option value="XI Soshum">XI Soshum</option>
                    </select>
                  </div>
                </div>
                {formError && (
                  <p className="text-xs font-bold text-rose-700 bg-rose-100 border border-rose-200 rounded-xl px-3 py-2">
                    {formError}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-500">
                Anti-curang Layar Penuh aktif (maks 3x pelanggaran) · 2 menit/soal
              </span>
              <a
                href="/ujian-ekonomi-lengkap.html"
                download="ujian-ekonomi-lengkap.html"
                className="btn-bouncy inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-pink-100 hover:bg-pink-200 text-pink-900 text-xs font-bold border border-pink-300"
              >
                <Download className="w-3.5 h-3.5" />
                Unduh Versi 1-File HTML Siap Pakai
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-amber-100 via-yellow-50 to-emerald-50 rounded-3xl border-2 border-amber-300 p-6 sm:p-8 flex flex-col items-center justify-center text-center">
            <MascotSvg
              mood="happy"
              size={135}
              caption="Halo! Aku Si Koin Cuan. Siap ngegas nilai di atas KKM 78? Jangan pindah tab ya, nanti aku melotot!"
            />
            <div className="grid grid-cols-3 gap-2.5 w-full mt-5 text-left">
              <div className="bg-white/90 rounded-2xl border border-amber-200 p-3">
                <div className="text-xs text-slate-500 font-semibold">Bank Soal</div>
                <div className="text-lg font-extrabold font-mono tabular-nums text-slate-900">77+</div>
              </div>
              <div className="bg-white/90 rounded-2xl border border-amber-200 p-3">
                <div className="text-xs text-slate-500 font-semibold">KKM Lulus</div>
                <div className="text-lg font-extrabold font-mono tabular-nums text-emerald-700">78</div>
              </div>
              <div className="bg-white/90 rounded-2xl border border-amber-200 p-3">
                <div className="text-xs text-slate-500 font-semibold">Batas Lirik</div>
                <div className="text-lg font-extrabold font-mono tabular-nums text-rose-700">3x</div>
              </div>
            </div>
          </div>
        </section>

        {/* Tabbed Exam & Topic Assignment Selector */}
        <section id="paket-ujian" className="no-print space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-950">
                Pilih Mode Pengerjaan
              </h2>
              <p className="text-sm text-slate-600">
                Pisahkan fokus antara Ujian Utama PSAS dan Tugas Tambahan Per Bab Materi.
              </p>
            </div>

            <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200 self-start">
              <button
                type="button"
                onClick={() => {
                  soundFX.playClickTing();
                  setActiveTab('psas');
                }}
                className={`btn-bouncy inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 ${
                  activeTab === 'psas'
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Ujian Utama / PSAS
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFX.playClickTing();
                  setActiveTab('materi');
                }}
                className={`btn-bouncy inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 ${
                  activeTab === 'materi'
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                Tugas Tambahan Per Materi
              </button>
            </div>
          </div>

          {/* Package Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayedPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-3xl border-2 p-5 sm:p-6 flex flex-col justify-between transition-colors ${ACCENT_CARD_STYLES[pkg.accentColor]}`}
              >
                <div>
                  <div className="text-xs font-bold text-slate-600 mb-1.5">
                    {pkg.badgeLabel}
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-950 leading-snug mb-2">
                    {pkg.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {pkg.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between gap-2">
                  <span className="text-xs font-mono tabular-nums font-bold text-slate-700">
                    {pkg.gradeLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStartPackage(pkg, false)}
                    className={`btn-bouncy inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold shadow-sm whitespace-nowrap shrink-0 ${ACCENT_BTN_STYLES[pkg.accentColor]}`}
                  >
                    <Play className="w-3.5 h-3.5" />
                    Mulai Kerjakan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Teacher Recap & History Section */}
        <section
          id="rekap-guru"
          className="bg-white rounded-3xl border-2 border-slate-200 p-5 sm:p-7 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-slate-950 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                Rekap &amp; Pembahasan Soal (Khusus Guru)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                {teacherUnlocked
                  ? 'Mode Guru aktif: dapat membuka rincian jawaban, kunci, pembahasan, cetak PDF, dan unduh rekap HTML.'
                  : 'Terkunci untuk siswa. Masukkan PIN Guru untuk melihat pembahasan soal, kunci jawaban, dan rekap kelas.'}
              </p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2">
              {!teacherUnlocked ? (
                <button
                  type="button"
                  onClick={() => {
                    setPinError('');
                    setPinModalOpen(true);
                  }}
                  className="btn-bouncy inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Masuk Mode Guru
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setTeacherUnlocked(false)}
                    className="btn-bouncy inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold border border-amber-300"
                  >
                    <Unlock className="w-3.5 h-3.5" />
                    Kunci Mode Guru
                  </button>
                  {history.length > 0 && (
                    <>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="btn-bouncy inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 text-xs font-bold border border-sky-300"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Cetak Rekap PDF
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadRecapHtml}
                        className="btn-bouncy inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Unduh Rekap Semua (.HTML)
                      </button>
                      {!clearConfirm ? (
                        <button
                          type="button"
                          onClick={() => setClearConfirm(true)}
                          className="btn-bouncy inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Bersihkan
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setHistory(clearExamHistory());
                            setClearConfirm(false);
                          }}
                          className="btn-bouncy inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
                        >
                          Yakin Hapus Semua?
                        </button>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </div>

          {!teacherUnlocked ? (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-7 text-center">
              <Lock className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <div className="text-sm font-bold text-slate-800">
                Akses Rekap &amp; Pembahasan Terkunci ({history.length} riwayat tersimpan)
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Siswa hanya melihat hasil akhirnya saja setelah ujian selesai. Klik &ldquo;Masuk Mode Guru&rdquo; untuk membuka detail pembahasan.
              </p>
            </div>
          ) : history.length === 0 ? (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-8 text-center">
              <FileText className="w-9 h-9 text-slate-400 mx-auto mb-2" />
              <div className="text-sm font-bold text-slate-700">
                Belum ada riwayat pengerjaan ujian
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Setelah peserta menyelesaikan ujian atau tugas materi, nilainya otomatis muncul di sini.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                    <th className="px-3 py-2.5 font-bold">Peserta</th>
                    <th className="px-3 py-2.5 font-bold">Paket Soal</th>
                    <th className="px-3 py-2.5 font-bold text-right">Skor</th>
                    <th className="px-3 py-2.5 font-bold text-center">B / Sb / S / K</th>
                    <th className="px-3 py-2.5 font-bold text-center">Pelanggaran</th>
                    <th className="px-3 py-2.5 font-bold text-center">Durasi</th>
                    <th className="px-3 py-2.5 font-bold">Status</th>
                    <th className="px-3 py-2.5 font-bold no-print text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((rec) => (
                    <tr key={rec.id} className="border-b border-slate-100 hover:bg-amber-50/40">
                      <td className="px-3 py-3">
                        <div className="font-bold text-slate-900">{rec.studentName}</div>
                        <div className="text-xs text-slate-500">
                          {rec.studentClass} · {formatTanggalIndonesia(rec.submittedAtIso)}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-xs font-medium text-slate-700 max-w-[240px]">
                        {rec.packageTitle}
                      </td>
                      <td className="px-3 py-3 text-right font-mono tabular-nums font-extrabold text-base text-slate-900">
                        {rec.score}
                      </td>
                      <td className="px-3 py-3 text-center font-mono tabular-nums text-xs text-slate-700">
                        {rec.counts.correct}/{rec.counts.partial}/{rec.counts.wrong}/{rec.counts.blank}
                      </td>
                      <td className="px-3 py-3 text-center font-mono tabular-nums text-xs font-bold">
                        {rec.violationsCount}x
                      </td>
                      <td className="px-3 py-3 text-center font-mono tabular-nums text-xs text-slate-700">
                        {formatDuration(rec.durationSeconds)}
                      </td>
                      <td className="px-3 py-3 text-xs font-bold">
                        {rec.disqualified ? (
                          <span className="text-rose-700">Diskualifikasi</span>
                        ) : rec.passed ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Lulus
                          </span>
                        ) : (
                          <span className="text-amber-700">Belum Lulus</span>
                        )}
                      </td>
                      <td className="px-3 py-3 text-right no-print">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenHistoryResult(rec)}
                            className="btn-bouncy inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-100 hover:bg-sky-200 text-sky-900 text-xs font-bold"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Buka Pembahasan
                          </button>
                          <button
                            type="button"
                            onClick={() => setHistory(deleteExamAttempt(rec.id))}
                            aria-label={`Hapus riwayat ${rec.studentName}`}
                            className="btn-bouncy p-1.5 rounded-lg bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Teacher PIN Modal */}
        {pinModalOpen && (
          <div className="no-print fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
            <form
              onSubmit={handleTeacherUnlockSubmit}
              className="max-w-sm w-full bg-white rounded-3xl border-2 border-sky-300 p-6 shadow-xl space-y-4"
            >
              <div className="flex items-center gap-2 text-slate-900 font-extrabold text-lg">
                <Lock className="w-5 h-5 text-sky-600" />
                Masuk Mode Guru
              </div>
              <p className="text-xs text-slate-600">
                Masukkan PIN Guru untuk mengakses rekap nilai kelas, kunci jawaban, dan pembahasan seluruh soal.
              </p>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (pinError) setPinError('');
                }}
                placeholder="Masukkan PIN Guru"
                autoFocus
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-sky-200 focus:border-sky-500 focus:outline-none text-sm font-bold text-slate-900"
              />
              {pinError && (
                <p className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                  {pinError}
                </p>
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPinModalOpen(false);
                    setPinInput('');
                    setPinError('');
                  }}
                  className="btn-bouncy flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn-bouncy flex-1 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold"
                >
                  Buka Akses
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      <footer className="no-print border-t border-amber-200 bg-white py-5 px-4 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            CuanQuiz Ekonomi · SMA Ar Rohmah Bogor IIBS (KKM 78 · Ekspor .HTML &amp; PDF)
          </span>
          <span>Data soal bersumber dari PSAS Ekonomi Kelas X &amp; XI Soshum + latihan terfokus.</span>
        </div>
      </footer>
    </div>
  );
}
