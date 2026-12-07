import React from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  Home,
  Printer,
  RefreshCw,
  ShieldCheck,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { ExamAttemptRecord } from '../types/exam';
import {
  downloadHtmlFile,
  formatDuration,
  formatTanggalIndonesia,
  generateStudentReportHtml,
} from '../utils/examEngine';
import { ConfettiCanvas } from './ConfettiCanvas';
import { EconVisual } from './EconVisual';
import { MascotSvg } from './MascotSvg';

interface ResultReportViewProps {
  record: ExamAttemptRecord;
  isTeacherView?: boolean;
  canRetry: boolean;
  onRetryShuffled: () => void;
  onBackHome: () => void;
}

export const ResultReportView: React.FC<ResultReportViewProps> = ({
  record,
  isTeacherView = false,
  canRetry,
  onRetryShuffled,
  onBackHome,
}) => {
  const handleDownloadHtml = () => {
    const html = generateStudentReportHtml(record, isTeacherView);
    const safeName = record.studentName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    downloadHtmlFile(`hasil-ekonomi-${safeName}-${record.score}.html`, html);
  };

  const honestyLabel =
    record.violationsCount === 0
      ? '0 Pelanggaran · Bersih Sejujur Neraca Audit!'
      : record.disqualified
        ? `${record.violationsCount} Pelanggaran · Kena Tilang Polisi Ekonomi`
        : `${record.violationsCount} Pelanggaran · Sempat Melirik Sedikit`;

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-slate-800 py-8 px-4">
      <ConfettiCanvas active={record.passed && !isTeacherView} />

      <div className="max-w-5xl mx-auto space-y-6 print-full-width">
        {/* Top Action Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="btn-bouncy inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm border-2 border-slate-200"
          >
            <Home className="w-4 h-4" />
            Kembali ke Beranda
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-bouncy inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm"
            >
              <Printer className="w-4 h-4" />
              Cetak / Simpan PDF
            </button>
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="btn-bouncy inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm"
            >
              <Download className="w-4 h-4" />
              {isTeacherView ? 'Unduh Laporan Guru (.HTML)' : 'Unduh Hasil Akhir (.HTML)'}
            </button>
          </div>
        </div>

        {/* Hero Outcome Banner (Disqualified / Failed < 78 / Passed >= 78) */}
        {record.disqualified ? (
          <div className="rounded-3xl border-4 border-rose-500 bg-rose-50 p-6 sm:p-8 text-center print-break-inside-avoid">
            <div className="flex justify-center mb-3">
              <MascotSvg mood="cry" size={120} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-rose-800 mb-2">
              DISKUALIFIKASI KARENA KEBANYAKAN JALAN-JALAN! 🚓
            </h1>
            <p className="text-sm sm:text-base text-rose-900 max-w-2xl mx-auto mb-4">
              Waduh, <strong>{record.studentName}</strong>! Kamu tercatat melanggar batas layar sebanyak{' '}
              <strong>{record.violationsCount} kali</strong>. Ujian otomatis dihentikan dan dicatat ke rekap nilai guru.
            </p>
            {record.violationReasons.length > 0 && (
              <div className="max-w-xl mx-auto bg-white rounded-2xl border border-rose-200 p-3.5 text-left text-xs text-rose-800 space-y-1 mb-5">
                <div className="font-bold">Catatan Pelanggaran:</div>
                {record.violationReasons.map((r, i) => (
                  <div key={i}>
                    {i + 1}. {r}
                  </div>
                ))}
              </div>
            )}
            {canRetry && !isTeacherView && (
              <button
                type="button"
                onClick={onRetryShuffled}
                className="no-print btn-bouncy inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-base border-2 border-slate-900"
              >
                <RefreshCw className="w-5 h-5" />
                Kerjakan Ulang (Demi Harga Diri!)
              </button>
            )}
          </div>
        ) : !record.passed ? (
          <div className="rounded-3xl border-4 border-amber-400 bg-amber-50 p-6 sm:p-8 text-center print-break-inside-avoid">
            <div className="flex justify-center mb-3">
              <MascotSvg mood="cry" size={120} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-amber-950 mb-2">
              Yah, Neraca Nilaimu Masih Defisit (Skor {record.score} &lt; KKM 78)!
            </h1>
            <p className="text-sm sm:text-base text-slate-700 max-w-2xl mx-auto mb-5">
              Jangan galau, <strong>{record.studentName}</strong>! Resesi nilai itu cuma sementara—yang penting semangat belajarnya jangan sampai kena inflasi.{' '}
              {!isTeacherView
                ? 'Yuk coba kerjakan ulang dengan urutan soal dan pilihan yang diacak baru!'
                : 'Pembahasan soal tersedia di bagian bawah untuk evaluasi guru.'}
            </p>
            {canRetry && !isTeacherView && (
              <button
                type="button"
                onClick={onRetryShuffled}
                className="no-print btn-bouncy inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white font-extrabold text-base shadow-md border-2 border-slate-900"
              >
                <RefreshCw className="w-5 h-5" />
                Kerjakan Ulang (Demi Harga Diri!)
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-5 print-break-inside-avoid">
            <div className="rounded-3xl border-4 border-emerald-400 bg-emerald-50 p-6 sm:p-8 text-center">
              <div className="flex justify-center mb-2">
                <MascotSvg mood="party" size={125} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mb-2">
                GOKIL! NERACA NILAI SURPLUS PARAH! 🎉
              </h1>
              <p className="text-sm sm:text-base text-emerald-900 max-w-2xl mx-auto">
                Selamat <strong>{record.studentName}</strong>! Skor kamu tembus <strong>{record.score}</strong> (melampaui KKM 78). Inflasi prestasi terdeteksi—dompet ilmu makin tebal dan siap jadi ekonom masa depan!
              </p>
            </div>

            {/* Kartu Sertifikat Kelulusan */}
            <div className="rounded-3xl border-4 border-amber-400 bg-gradient-to-br from-amber-50 via-white to-sky-50 p-6 sm:p-8 shadow-sm">
              <div className="border-2 border-dashed border-amber-400 rounded-2xl p-5 sm:p-7 text-center">
                <div className="inline-flex items-center gap-2 text-amber-800 font-bold text-xs tracking-wider uppercase mb-2">
                  <Award className="w-4 h-4" />
                  Sertifikat Kelulusan Ekonomi SMA
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
                  {record.studentName}
                </h2>
                <div className="text-sm font-semibold text-slate-600 mb-4">
                  Kelas {record.studentClass} · {record.packageTitle}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto text-left">
                  <div className="bg-white rounded-2xl border border-amber-200 p-3.5">
                    <div className="text-xs text-slate-500 font-semibold">Skor Akhir (KKM 78)</div>
                    <div className="text-2xl font-extrabold text-emerald-700 font-mono tabular-nums mt-0.5">
                      {record.score} / 100
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl border border-sky-200 p-3.5">
                    <div className="text-xs text-slate-500 font-semibold">Status Kejujuran</div>
                    <div className="text-sm font-bold text-slate-900 mt-1 flex items-center gap-1.5">
                      {record.violationsCount === 0 ? (
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
                      )}
                      <span>{honestyLabel}</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl border border-pink-200 p-3.5">
                    <div className="text-xs text-slate-500 font-semibold">Tanggal Ujian</div>
                    <div className="text-sm font-bold text-slate-900 mt-1">
                      {formatTanggalIndonesia(record.submittedAtIso)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Complete Summary Metrics Card */}
        <div className="bg-white rounded-3xl border-2 border-slate-200 p-5 sm:p-6 print-break-inside-avoid">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Hasil Akhir · {record.studentName} ({record.studentClass})
              </h2>
              <p className="text-xs text-slate-500">
                {record.packageTitle} · {formatTanggalIndonesia(record.submittedAtIso)}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-semibold text-slate-500">Skor Akhir</span>
              <div className="text-3xl font-extrabold font-mono tabular-nums text-slate-900">
                {record.score}
                <span className="text-sm text-slate-400">/100</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3 text-center">
              <div className="text-xs text-sky-800 font-semibold">Total Poin</div>
              <div className="text-lg font-extrabold font-mono tabular-nums text-sky-950 mt-0.5">
                {record.earnedPoints}/{record.maxPoints}
              </div>
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-center">
              <div className="text-xs text-emerald-800 font-semibold">Benar Sempurna</div>
              <div className="text-lg font-extrabold font-mono tabular-nums text-emerald-950 mt-0.5">
                {record.counts.correct}
              </div>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-center">
              <div className="text-xs text-amber-800 font-semibold">Benar Sebagian</div>
              <div className="text-lg font-extrabold font-mono tabular-nums text-amber-950 mt-0.5">
                {record.counts.partial}
              </div>
            </div>
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3 text-center">
              <div className="text-xs text-rose-800 font-semibold">Salah</div>
              <div className="text-lg font-extrabold font-mono tabular-nums text-rose-950 mt-0.5">
                {record.counts.wrong}
              </div>
            </div>
            <div className="rounded-2xl bg-slate-100 border border-slate-200 p-3 text-center">
              <div className="text-xs text-slate-600 font-semibold">Kosong</div>
              <div className="text-lg font-extrabold font-mono tabular-nums text-slate-900 mt-0.5">
                {record.counts.blank}
              </div>
            </div>
            <div className="rounded-2xl bg-pink-50 border border-pink-200 p-3 text-center">
              <div className="text-xs text-pink-800 font-semibold">Durasi / Pelanggaran</div>
              <div className="text-sm font-extrabold font-mono tabular-nums text-pink-950 mt-1">
                {formatDuration(record.durationSeconds)} · {record.violationsCount}x
              </div>
            </div>
          </div>

          {!isTeacherView && (
            <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs text-slate-600 text-center">
              Rincian kunci jawaban dan pembahasan soal hanya dapat dibuka oleh Guru melalui Mode Guru pada halaman utama.
            </div>
          )}
        </div>

        {/* Full Item-by-Item Breakdown + Pembahasan — TEACHER MODE ONLY */}
        {isTeacherView && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-slate-900">
              Rincian Soal, Jawaban Siswa, Kunci &amp; Pembahasan — Akses Guru ({record.breakdown.length} Soal)
            </h2>

            {record.breakdown.map((item, idx) => {
              const statusStyle =
                item.status === 'correct'
                  ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                  : item.status === 'partial'
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : item.status === 'blank'
                      ? 'bg-slate-200 text-slate-700 border-slate-300'
                      : 'bg-rose-100 text-rose-900 border-rose-300';

              const statusText =
                item.status === 'correct'
                  ? 'Benar Sempurna'
                  : item.status === 'partial'
                    ? 'Benar Sebagian'
                    : item.status === 'blank'
                      ? 'Kosong'
                      : 'Salah';

              return (
                <div
                  key={item.question.id + '-' + idx}
                  className="bg-white rounded-3xl border-2 border-slate-200 p-5 sm:p-6 print-break-inside-avoid"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
                    <div className="text-sm font-bold text-slate-900">
                      Soal #{idx + 1} · {item.question.topicName}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold border ${statusStyle}`}>
                        {item.status === 'correct' ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : item.status === 'wrong' ? (
                          <XCircle className="w-3.5 h-3.5" />
                        ) : null}
                        {statusText}
                      </span>
                      <span className="font-mono tabular-nums text-xs font-bold text-slate-600">
                        {item.earnedPoints}/{item.maxPoints} poin
                      </span>
                    </div>
                  </div>

                  {item.question.contextBody && (
                    <div className="mb-3 rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                      {item.question.contextBody}
                    </div>
                  )}

                  {item.question.visual && <EconVisual visual={item.question.visual} compact />}

                  <p className="text-sm sm:text-[15px] font-semibold text-slate-900 leading-relaxed whitespace-pre-line mb-4">
                    {item.question.prompt}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5">
                      <div className="text-xs font-bold text-slate-500 mb-1">Jawaban Siswa</div>
                      <div className="text-sm font-semibold text-slate-900">{item.studentAnswerDisplay}</div>
                    </div>
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5">
                      <div className="text-xs font-bold text-emerald-800 mb-1">Kunci Jawaban Benar</div>
                      <div className="text-sm font-semibold text-emerald-950">{item.correctAnswerDisplay}</div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-sky-50/70 border border-sky-200 p-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <strong className="text-sky-900">Pembahasan: </strong>
                    {item.question.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
