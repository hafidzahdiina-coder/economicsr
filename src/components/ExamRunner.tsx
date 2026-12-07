import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Maximize2,
  Send,
  ShieldAlert,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnswerValue, ExamAttemptRecord, ExamPackage, Question } from '../types/exam';
import { formatDuration, gradeExam } from '../utils/examEngine';
import { soundFX } from '../utils/soundEffects';
import { EconVisual } from './EconVisual';
import { MascotMood, MascotSvg } from './MascotSvg';

interface ExamRunnerProps {
  studentName: string;
  studentClass: string;
  pkg: ExamPackage;
  questions: Question[];
  muted: boolean;
  onToggleMute: () => void;
  onFinish: (record: ExamAttemptRecord) => void;
}

const MAX_VIOLATIONS = 3;

const VIOLATION_JOKES = [
  'Waduh! Mau kabur ke tab sebelah ya? Saldo kejujuranmu langsung kena pajak progresif!',
  'Eh eh, melirik ke mana tuh?! Jangan sampai nilai ujianmu ikut kena resesi!',
  'Peringatan terakhir bosku! Satu langkah jalan-jalan lagi, langsung diciduk polisi ekonomi!',
];

export const ExamRunner: React.FC<ExamRunnerProps> = ({
  studentName,
  studentClass,
  pkg,
  questions,
  muted,
  onToggleMute,
  onFinish,
}) => {
  const totalAllowedSeconds = questions.length * 120; // 2 minutes per question
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [secondsLeft, setSecondsLeft] = useState(totalAllowedSeconds);
  const [violationsCount, setViolationsCount] = useState(0);
  const [violationReasons, setViolationReasons] = useState<string[]>([]);
  const [warningModalOpen, setWarningModalOpen] = useState(false);
  const [lastViolationMessage, setLastViolationMessage] = useState('');
  const [mascotMood, setMascotMood] = useState<MascotMood>('happy');
  const [mascotNote, setMascotNote] = useState('Semangat! Neraca otak harus seimbang!');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

  const startedAtRef = useRef<number>(Date.now());
  const finishedRef = useRef(false);
  const lastViolationTimestampRef = useRef<number>(0);
  const answersRef = useRef(answers);
  const violationsRef = useRef(violationsCount);
  const reasonsRef = useRef(violationReasons);
  const hadFullscreenRef = useRef(false);

  answersRef.current = answers;
  violationsRef.current = violationsCount;
  reasonsRef.current = violationReasons;

  const requestFullscreenSafe = useCallback(() => {
    const el = document.documentElement;
    if (el.requestFullscreen) {
      el.requestFullscreen()
        .then(() => {
          hadFullscreenRef.current = true;
          setIsFullscreen(true);
        })
        .catch(() => {
          setIsFullscreen(Boolean(document.fullscreenElement));
        });
    }
  }, []);

  const exitFullscreenSafe = useCallback(() => {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  const finalizeExam = useCallback(
    (disqualified: boolean, finalViolationCount?: number, finalReasons?: string[]) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      exitFullscreenSafe();

      const elapsed = Math.min(
        totalAllowedSeconds,
        Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000))
      );

      const record = gradeExam({
        studentName,
        studentClass,
        pkg,
        questions,
        answers: answersRef.current,
        violationsCount: finalViolationCount ?? violationsRef.current,
        violationReasons: finalReasons ?? reasonsRef.current,
        disqualified,
        durationSeconds: elapsed,
        totalAllowedSeconds,
      });

      if (record.passed) {
        soundFX.playVictoryFanfare();
      } else {
        soundFX.playSadTrombone();
      }

      onFinish(record);
    },
    [exitFullscreenSafe, onFinish, pkg, questions, studentClass, studentName, totalAllowedSeconds]
  );

  const registerViolation = useCallback(
    (reason: string) => {
      if (finishedRef.current) return;
      const now = Date.now();
      // Cooldown prevents simultaneous blur + visibilitychange from double-counting
      if (now - lastViolationTimestampRef.current < 1200) return;
      lastViolationTimestampRef.current = now;

      const nextCount = violationsRef.current + 1;
      const nextReasons = [...reasonsRef.current, `${reason} (menit ke-${Math.ceil((totalAllowedSeconds - secondsLeft) / 60) || 1})`];
      violationsRef.current = nextCount;
      reasonsRef.current = nextReasons;

      setViolationsCount(nextCount);
      setViolationReasons(nextReasons);
      soundFX.playAlertSiren();

      if (nextCount > MAX_VIOLATIONS) {
        finalizeExam(true, nextCount, nextReasons);
      } else {
        setMascotMood('panic');
        setMascotNote('AWAS! Detektor anti-curang bunyi!');
        setLastViolationMessage(reason);
        setWarningModalOpen(true);
      }
    },
    [finalizeExam, secondsLeft, totalAllowedSeconds]
  );

  // Initial Fullscreen + Anti-cheat listeners
  useEffect(() => {
    // Small delay allows click gesture to enter fullscreen cleanly
    requestFullscreenSafe();

    // Grace period 1.5s on initial mount so OS fullscreen animation doesn't trigger false blur
    const graceEnd = Date.now() + 1500;

    const handleVisibility = () => {
      if (document.hidden && Date.now() > graceEnd) {
        registerViolation('Pindah tab atau menyembunyikan layar ujian');
      }
    };

    const handleBlur = () => {
      if (Date.now() > graceEnd) {
        registerViolation('Keluar fokus jendela ujian (pindah aplikasi/window)');
      }
    };

    const handleFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      if (active) {
        hadFullscreenRef.current = true;
      } else if (hadFullscreenRef.current && Date.now() > graceEnd && !finishedRef.current) {
        registerViolation('Keluar dari mode Layar Penuh (Fullscreen)');
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      registerViolation('Klik kanan tidak diizinkan saat ujian berlangsung');
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const isCtrlOrMeta = e.ctrlKey || e.metaKey;
      const forbiddenCtrlKeys = ['c', 'v', 'x', 'u', 's', 'p'];
      const isDevTools =
        e.key === 'F12' ||
        (isCtrlOrMeta && e.shiftKey && ['i', 'j', 'c'].includes(key));

      if (isDevTools || (isCtrlOrMeta && forbiddenCtrlKeys.includes(key))) {
        e.preventDefault();
        registerViolation(`Menekan tombol terlarang (${e.key.toUpperCase()})`);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('blur', handleBlur);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [registerViolation, requestFullscreenSafe]);

  // Countdown timer
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finalizeExam(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finalizeExam]);

  const currentQuestion = questions[currentIndex];
  const answeredCount = questions.filter((q) => {
    const val = answers[q.id];
    if (Array.isArray(val)) return val.length > 0;
    return typeof val === 'string' && val.trim().length > 0;
  }).length;

  const handleSelectSingle = (optionId: string) => {
    soundFX.playClickTing();
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
    setMascotMood('happy');
    setMascotNote('Mantap! Lanjut analisis soal berikutnya!');
  };

  const handleToggleComplex = (optionId: string) => {
    soundFX.playClickTing();
    setAnswers((prev) => {
      const existing = Array.isArray(prev[currentQuestion.id])
        ? (prev[currentQuestion.id] as string[])
        : [];
      const next = existing.includes(optionId)
        ? existing.filter((id) => id !== optionId)
        : [...existing, optionId];
      return { ...prev, [currentQuestion.id]: next };
    });
    setMascotMood('thinking');
    setMascotNote('Cek lagi, boleh pilih lebih dari satu ya!');
  };

  const handleIsianChange = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
    setMascotMood('thinking');
    setMascotNote('Ketik satu kata/angka saja, huruf kecil ya!');
  };

  const typeLabel =
    currentQuestion.type === 'pg'
      ? 'Pilihan Ganda'
      : currentQuestion.type === 'pgk'
        ? 'Pilihan Ganda Kompleks (Pilih 2–4 jawaban)'
        : currentQuestion.type === 'bs'
          ? 'Benar / Salah'
          : 'Isian Singkat';

  const isLowTime = secondsLeft <= 120;

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-slate-800 pb-12">
      {/* Top Sticky Exam Bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b-2 border-amber-200 px-4 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-500 truncate">
              {studentName} · {studentClass} · {pkg.title}
            </div>
            <div className="text-sm font-bold text-slate-900">
              Soal {currentIndex + 1} dari {questions.length} · Terjawab {answeredCount}/{questions.length}
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {!isFullscreen && (
              <button
                type="button"
                onClick={requestFullscreenSafe}
                className="btn-bouncy inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 text-xs font-bold border border-sky-300"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Layar Penuh
              </button>
            )}

            <div
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl font-mono text-xs font-bold border ${
                violationsCount > 0
                  ? 'bg-rose-100 text-rose-900 border-rose-300'
                  : 'bg-emerald-100 text-emerald-900 border-emerald-300'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              Pelanggaran: {violationsCount}/{MAX_VIOLATIONS}
            </div>

            <div
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono tabular-nums text-sm font-bold border ${
                isLowTime
                  ? 'bg-rose-500 text-white border-rose-600'
                  : 'bg-amber-100 text-amber-950 border-amber-300'
              }`}
            >
              <Clock className="w-4 h-4" />
              {formatDuration(secondsLeft)}
            </div>

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Nyalakan efek suara' : 'Bisukan efek suara'}
              className="btn-bouncy p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-6xl mx-auto px-4 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Card */}
        <div className="lg:col-span-8 bg-white rounded-3xl border-2 border-sky-200 p-5 sm:p-7 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
            <span className="text-xs font-bold text-sky-800 bg-sky-100 px-3 py-1 rounded-xl">
              {typeLabel}
            </span>
            <span className="text-xs font-medium text-slate-500">
              {currentQuestion.topicName}
              {currentQuestion.sourceNumber ? ` · Naskah ${currentQuestion.sourceClass} #${currentQuestion.sourceNumber}` : ''}
            </span>
          </div>

          {/* Optional Passage Context */}
          {(currentQuestion.contextTitle || currentQuestion.contextBody) && (
            <div className="mb-4 rounded-2xl bg-amber-50/80 border border-amber-200 p-4">
              {currentQuestion.contextTitle && (
                <h3 className="text-sm font-bold text-amber-950 mb-1.5">
                  {currentQuestion.contextTitle}
                </h3>
              )}
              {currentQuestion.contextBody && (
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {currentQuestion.contextBody}
                </p>
              )}
            </div>
          )}

          {/* Optional Table / SVG Visual */}
          {currentQuestion.visual && <EconVisual visual={currentQuestion.visual} />}

          {/* Question Prompt */}
          <div className="text-base sm:text-[17px] font-semibold text-slate-900 leading-relaxed whitespace-pre-line mb-5">
            {currentQuestion.prompt}
          </div>

          {/* Answer Input by Question Type */}
          {currentQuestion.type === 'pg' && currentQuestion.options && (
            <div className="space-y-2.5">
              {currentQuestion.options.map((opt) => {
                const selected = answers[currentQuestion.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectSingle(opt.id)}
                    className={`btn-bouncy w-full text-left flex items-start gap-3 p-3.5 sm:p-4 rounded-2xl border-2 transition-colors ${
                      selected
                        ? 'bg-amber-100 border-amber-500 text-slate-950'
                        : 'bg-slate-50/70 hover:bg-sky-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 shrink-0 rounded-xl flex items-center justify-center font-bold text-sm ${
                        selected ? 'bg-amber-500 text-white' : 'bg-white border border-slate-300 text-slate-700'
                      }`}
                    >
                      {opt.id}
                    </span>
                    <span className="text-sm sm:text-[15px] leading-snug pt-1">{opt.text}</span>
                  </button>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'pgk' && currentQuestion.options && (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-pink-700 mb-2">
                Tip CuanBot: Centang 2, 3, atau 4 pernyataan yang menurut kamu paling tepat! Penilaian proporsional aktif.
              </p>
              {currentQuestion.options.map((opt) => {
                const selectedList = Array.isArray(answers[currentQuestion.id])
                  ? (answers[currentQuestion.id] as string[])
                  : [];
                const selected = selectedList.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleToggleComplex(opt.id)}
                    className={`btn-bouncy w-full text-left flex items-start gap-3 p-3.5 sm:p-4 rounded-2xl border-2 transition-colors ${
                      selected
                        ? 'bg-pink-100 border-pink-500 text-slate-950'
                        : 'bg-slate-50/70 hover:bg-pink-50/50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 shrink-0 rounded-xl flex items-center justify-center font-bold text-sm ${
                        selected ? 'bg-pink-500 text-white' : 'bg-white border border-slate-300 text-slate-700'
                      }`}
                    >
                      {selected ? '✓' : opt.id}
                    </span>
                    <span className="text-sm sm:text-[15px] leading-snug pt-1">{opt.text}</span>
                  </button>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'bs' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {['Benar', 'Salah'].map((choice) => {
                const selected = answers[currentQuestion.id] === choice;
                const isBenar = choice === 'Benar';
                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => handleSelectSingle(choice)}
                    className={`btn-bouncy p-5 rounded-2xl border-2 font-display text-lg font-bold flex items-center justify-center gap-2 ${
                      selected
                        ? isBenar
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                          : 'bg-rose-100 border-rose-500 text-rose-950'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <CheckCircle2 className={`w-5 h-5 ${selected ? 'opacity-100' : 'opacity-30'}`} />
                    {choice}
                  </button>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'isian' && (
            <div className="bg-emerald-50/70 border-2 border-emerald-200 rounded-2xl p-4">
              <label
                htmlFor="isian-input"
                className="block text-xs font-bold text-emerald-900 mb-2"
              >
                Ketik jawaban singkat (satu kata atau angka, huruf kecil):
              </label>
              <input
                id="isian-input"
                type="text"
                value={typeof answers[currentQuestion.id] === 'string' ? (answers[currentQuestion.id] as string) : ''}
                onChange={(e) => handleIsianChange(e.target.value)}
                placeholder="Contoh: prioritas atau 5"
                autoComplete="off"
                className="w-full px-4 py-3 rounded-xl bg-white border-2 border-emerald-300 focus:border-emerald-500 focus:outline-none text-base font-semibold text-slate-900"
              />
            </div>
          )}

          {/* Prev / Next Controls */}
          <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className="btn-bouncy inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 font-bold text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Sebelumnya
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="btn-bouncy inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm shadow-sm"
              >
                Soal Berikutnya
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(true)}
                className="btn-bouncy inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-sm"
              >
                <Send className="w-4 h-4" />
                Kumpulkan Ujian
              </button>
            )}
          </div>
        </div>

        {/* Right Sidebar: Mascot + Question Grid */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-amber-50 rounded-3xl border-2 border-amber-200 p-5 flex flex-col items-center text-center">
            <MascotSvg mood={mascotMood} size={105} caption={mascotNote} />
          </div>

          <div className="bg-white rounded-3xl border-2 border-slate-200 p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              Peta Nomor Soal ({answeredCount}/{questions.length} terisi)
            </h3>
            <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const val = answers[q.id];
                const isAnswered = Array.isArray(val)
                  ? val.length > 0
                  : typeof val === 'string' && val.trim().length > 0;
                const isCurrent = idx === currentIndex;

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`btn-bouncy h-10 rounded-xl font-mono tabular-nums text-xs font-bold border-2 transition-colors ${
                      isCurrent
                        ? 'bg-sky-500 border-sky-700 text-white'
                        : isAnswered
                          ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-amber-50'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              className="btn-bouncy w-full mt-5 py-3 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm"
            >
              <Send className="w-4 h-4" />
              Selesai &amp; Hitung Nilai
            </button>
          </div>
        </div>
      </div>

      {/* Giant Hilarious Anti-Cheat Warning Modal (Violations 1–3) */}
      {warningModalOpen && (
        <div className="fixed inset-0 z-50 bg-rose-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-white rounded-3xl border-4 border-rose-500 p-6 sm:p-8 text-center shadow-2xl">
            <div className="flex justify-center mb-3">
              <MascotSvg mood="panic" size={125} />
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-rose-100 text-rose-900 font-bold text-xs mb-3">
              <AlertTriangle className="w-4 h-4" />
              PERINGATAN ANTI-CURANG · PELANGGARAN KE-{violationsCount} DARI {MAX_VIOLATIONS}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-rose-700 mb-2">
              HEI! MAU KABUR KE MANA?!
            </h2>
            <p className="text-sm sm:text-base font-medium text-slate-700 mb-2">
              {VIOLATION_JOKES[(violationsCount - 1) % VIOLATION_JOKES.length]}
            </p>
            <p className="text-xs text-rose-700 bg-rose-50 rounded-xl p-2.5 border border-rose-200 mb-5">
              Terdeteksi: {lastViolationMessage}. Jika mencapai 4 pelanggaran, kamu langsung didiskualifikasi otomatis!
            </p>
            <button
              type="button"
              onClick={() => {
                setWarningModalOpen(false);
                setMascotMood('happy');
                setMascotNote('Nah gitu dong, fokus lagi ke neraca soal!');
                requestFullscreenSafe();
              }}
              className="btn-bouncy w-full py-3.5 px-5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-base border-2 border-slate-900 inline-flex items-center justify-center gap-2"
            >
              <Maximize2 className="w-5 h-5" />
              Kembali ke Layar Penuh &amp; Lanjut Ujian!
            </button>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {confirmSubmitOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-3xl border-2 border-sky-300 p-6 text-center shadow-xl">
            <div className="flex justify-center mb-2">
              <MascotSvg mood="thinking" size={96} />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-2">
              Yakin Mau Kumpulkan Sekarang?
            </h3>
            <p className="text-sm text-slate-600 mb-5">
              Kamu sudah mengisi <strong>{answeredCount} dari {questions.length}</strong> soal.
              {answeredCount < questions.length
                ? ` Masih ada ${questions.length - answeredCount} soal yang kosong lho—sayang poinnya melayang!`
                : ' Semua soal sudah terisi penuh. Siap cek neraca nilaimu?'}
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="btn-bouncy flex-1 py-2.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm"
              >
                Cek Lagi Dulu
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmSubmitOpen(false);
                  finalizeExam(false);
                }}
                className="btn-bouncy flex-1 py-2.5 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm"
              >
                Kumpulkan Sekarang!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
