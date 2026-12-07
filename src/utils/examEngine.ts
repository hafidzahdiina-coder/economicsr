import { QUESTION_MAP } from '../data/topicPackages';
import {
  AnswerValue,
  ExamAttemptRecord,
  ExamPackage,
  Question,
  QuestionOption,
  QuestionResultItem,
} from '../types/exam';

const HISTORY_STORAGE_KEY = 'cuanquiz_ekonomi_history_v1';
const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Prepares questions for an exam run.
 * When `shuffleAll` is true (retry after score < 78), both question order
 * AND answer option positions (A/B/C/D/E) are randomized with remapped keys.
 */
export function prepareQuestions(pkg: ExamPackage, shuffleAll: boolean): Question[] {
  const baseQuestions = pkg.questionIds
    .map((id) => QUESTION_MAP[id])
    .filter((q): q is Question => Boolean(q));

  if (!shuffleAll) {
    return baseQuestions.map((q) => ({ ...q }));
  }

  const shuffledQs = shuffleArray(baseQuestions);
  return shuffledQs.map((q) => {
    if ((q.type === 'pg' || q.type === 'pgk') && q.options && q.options.length > 0) {
      const tagged = q.options.map((opt) => ({
        text: opt.text,
        isCorrect: q.correctAnswers.includes(opt.id),
      }));
      const mixed = shuffleArray(tagged);
      const newOptions: QuestionOption[] = mixed.map((item, idx) => ({
        id: OPTION_LETTERS[idx] || String(idx + 1),
        text: item.text,
      }));
      const newCorrectAnswers = mixed
        .map((item, idx) => (item.isCorrect ? OPTION_LETTERS[idx] || String(idx + 1) : null))
        .filter((v): v is string => v !== null);

      return {
        ...q,
        options: newOptions,
        correctAnswers: newCorrectAnswers,
      };
    }
    return { ...q };
  });
}

function normalizeIsian(raw: string): string {
  const trimmed = raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/^rp\.?\s*/i, '')
    .replace(/\s*(%|rupiah|units?|jiwa)$/i, '')
    .trim();
  // Remove thousand-separator dots in pure numeric inputs like 40.000
  if (/^\d{1,3}(\.\d{3})+$/.test(trimmed)) {
    return trimmed.replace(/\./g, '');
  }
  return trimmed;
}

function formatAnswerDisplay(q: Question, ans: AnswerValue | null): string {
  if (ans === null || ans === undefined) return 'Tidak dijawab';
  if (Array.isArray(ans)) {
    if (ans.length === 0) return 'Tidak dijawab';
    return ans
      .slice()
      .sort()
      .map((letter) => {
        const opt = q.options?.find((o) => o.id === letter);
        return opt ? `${letter}. ${opt.text}` : letter;
      })
      .join(' | ');
  }
  const str = String(ans).trim();
  if (!str) return 'Tidak dijawab';
  if (q.type === 'pg' && q.options) {
    const opt = q.options.find((o) => o.id === str);
    return opt ? `${str}. ${opt.text}` : str;
  }
  return str;
}

function formatCorrectDisplay(q: Question): string {
  if ((q.type === 'pg' || q.type === 'pgk') && q.options) {
    return q.correctAnswers
      .slice()
      .sort()
      .map((letter) => {
        const opt = q.options?.find((o) => o.id === letter);
        return opt ? `${letter}. ${opt.text}` : letter;
      })
      .join(' | ');
  }
  if (q.id === 'xi-28') {
    return '400 (Rubrik PSAS) / 40.000';
  }
  return q.correctAnswers[0] ?? '-';
}

export function gradeExam(params: {
  studentName: string;
  studentClass: string;
  pkg: ExamPackage;
  questions: Question[];
  answers: Record<string, AnswerValue>;
  violationsCount: number;
  violationReasons: string[];
  disqualified: boolean;
  durationSeconds: number;
  totalAllowedSeconds: number;
}): ExamAttemptRecord {
  const {
    studentName,
    studentClass,
    pkg,
    questions,
    answers,
    violationsCount,
    violationReasons,
    disqualified,
    durationSeconds,
    totalAllowedSeconds,
  } = params;

  let totalEarned = 0;
  let totalMax = 0;
  const counts = { correct: 0, partial: 0, wrong: 0, blank: 0 };

  const breakdown: QuestionResultItem[] = questions.map((q) => {
    const weight = pkg.useOfficialRubricWeights && q.rubricWeight ? q.rubricWeight : 1;
    totalMax += weight;

    const rawAns = answers[q.id] ?? null;
    let ratio = 0;
    let status: QuestionResultItem['status'] = 'wrong';

    if (q.type === 'pg') {
      const val = typeof rawAns === 'string' ? rawAns.trim() : '';
      if (!val) {
        status = 'blank';
        ratio = 0;
      } else if (q.correctAnswers.includes(val)) {
        status = 'correct';
        ratio = 1;
      } else {
        status = 'wrong';
        ratio = 0;
      }
    } else if (q.type === 'bs') {
      const val = typeof rawAns === 'string' ? rawAns.trim() : '';
      if (!val) {
        status = 'blank';
        ratio = 0;
      } else if (q.correctAnswers.some((c) => c.toLowerCase() === val.toLowerCase())) {
        status = 'correct';
        ratio = 1;
      } else {
        status = 'wrong';
        ratio = 0;
      }
    } else if (q.type === 'pgk') {
      const selected = Array.isArray(rawAns) ? rawAns : [];
      if (selected.length === 0) {
        status = 'blank';
        ratio = 0;
      } else {
        const correctSet = new Set(q.correctAnswers);
        let hits = 0;
        let mistakes = 0;
        selected.forEach((optId) => {
          if (correctSet.has(optId)) hits += 1;
          else mistakes += 1;
        });
        ratio = Math.max(0, (hits - mistakes) / Math.max(1, correctSet.size));
        if (Math.abs(ratio - 1) < 1e-6) {
          ratio = 1;
          status = 'correct';
        } else if (ratio > 0) {
          status = 'partial';
        } else {
          status = 'wrong';
        }
      }
    } else if (q.type === 'isian') {
      const val = typeof rawAns === 'string' ? normalizeIsian(rawAns) : '';
      if (!val) {
        status = 'blank';
        ratio = 0;
      } else {
        const isMatch = q.correctAnswers.some((c) => normalizeIsian(c) === val);
        if (isMatch) {
          status = 'correct';
          ratio = 1;
        } else {
          status = 'wrong';
          ratio = 0;
        }
      }
    }

    counts[status] += 1;
    const earnedPoints = Number((ratio * weight).toFixed(2));
    totalEarned += earnedPoints;

    return {
      question: q,
      studentAnswer: rawAns,
      studentAnswerDisplay: formatAnswerDisplay(q, rawAns),
      correctAnswerDisplay: formatCorrectDisplay(q),
      earnedPoints,
      maxPoints: weight,
      status,
    };
  });

  const score = totalMax > 0 ? Math.round((totalEarned / totalMax) * 100) : 0;
  const passed = !disqualified && score >= 78;

  return {
    id: `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    studentName: studentName.trim(),
    studentClass: studentClass.trim(),
    packageId: pkg.id,
    packageTitle: pkg.title,
    mode: pkg.mode,
    score,
    earnedPoints: Number(totalEarned.toFixed(2)),
    maxPoints: Number(totalMax.toFixed(2)),
    passed,
    disqualified,
    violationsCount,
    violationReasons,
    durationSeconds,
    totalAllowedSeconds,
    submittedAtIso: new Date().toISOString(),
    counts,
    breakdown,
  };
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatTanggalIndonesia(iso: string): string {
  try {
    return new Date(iso).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function loadExamHistory(): ExamAttemptRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveExamAttempt(record: ExamAttemptRecord): ExamAttemptRecord[] {
  const current = loadExamHistory();
  const updated = [record, ...current].slice(0, 100);
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage quota errors
  }
  return updated;
}

export function deleteExamAttempt(id: string): ExamAttemptRecord[] {
  const updated = loadExamHistory().filter((item) => item.id !== id);
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

export function clearExamHistory(): ExamAttemptRecord[] {
  try {
    localStorage.removeItem(HISTORY_STORAGE_KEY);
  } catch {
    // ignore
  }
  return [];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function generateStudentReportHtml(record: ExamAttemptRecord, includeDetails = false): string {
  const statusLabel = record.disqualified
    ? 'DISKUALIFIKASI (Pelanggaran > 3x)'
    : record.passed
      ? 'LULUS (Memenuhi KKM 78)'
      : 'BELUM LULUS (Nilai < 78)';
  const statusBg = record.disqualified
    ? '#FEE2E2;color:#991B1B'
    : record.passed
      ? '#D1FAE5;color:#065F46'
      : '#FEF3C7;color:#92400E';

  const rowsHtml = includeDetails
    ? record.breakdown
        .map((item, idx) => {
          const badge =
            item.status === 'correct'
              ? '<span style="background:#D1FAE5;color:#065F46;padding:3px 8px;border-radius:6px;font-weight:700;">Benar Sempurna</span>'
              : item.status === 'partial'
                ? '<span style="background:#FEF3C7;color:#92400E;padding:3px 8px;border-radius:6px;font-weight:700;">Benar Sebagian</span>'
                : item.status === 'blank'
                  ? '<span style="background:#E2E8F0;color:#475569;padding:3px 8px;border-radius:6px;font-weight:700;">Kosong</span>'
                  : '<span style="background:#FEE2E2;color:#991B1B;padding:3px 8px;border-radius:6px;font-weight:700;">Salah</span>';

          return `
        <div style="border:1px solid #E2E8F0;border-radius:14px;padding:16px;margin-bottom:14px;background:#FFFFFF;page-break-inside:avoid;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:8px;">
            <strong style="font-size:14px;color:#0F172A;">Soal #${idx + 1} · ${escapeHtml(item.question.topicName)}</strong>
            <div style="font-size:12px;">${badge} <span style="margin-left:8px;color:#475569;font-family:monospace;">(${item.earnedPoints}/${item.maxPoints} poin)</span></div>
          </div>
          ${item.question.contextBody ? `<div style="font-size:12.5px;color:#475569;background:#F8FAFC;padding:10px;border-radius:8px;margin-bottom:8px;white-space:pre-line;">${escapeHtml(item.question.contextBody)}</div>` : ''}
          <p style="margin:0 0 10px 0;font-size:14px;line-height:1.55;color:#1E293B;white-space:pre-line;">${escapeHtml(item.question.prompt)}</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:13px;">
            <div style="background:#F8FAFC;padding:10px;border-radius:8px;border:1px solid #E2E8F0;">
              <div style="font-size:11px;color:#64748B;font-weight:700;">JAWABAN PESERTA</div>
              <div style="margin-top:4px;color:#0F172A;">${escapeHtml(item.studentAnswerDisplay)}</div>
            </div>
            <div style="background:#ECFDF5;padding:10px;border-radius:8px;border:1px solid #A7F3D0;">
              <div style="font-size:11px;color:#065F46;font-weight:700;">KUNCI JAWABAN BENAR</div>
              <div style="margin-top:4px;color:#064E3B;">${escapeHtml(item.correctAnswerDisplay)}</div>
            </div>
          </div>
          <div style="margin-top:8px;font-size:12.5px;color:#334155;"><strong>Pembahasan:</strong> ${escapeHtml(item.question.explanation)}</div>
        </div>
      `;
        })
        .join('')
    : '';

  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Laporan Hasil Ujian - ${escapeHtml(record.studentName)}</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; background: #F8FAFC; color: #1E293B; margin: 0; padding: 24px; }
  .wrap { max-width: 920px; margin: 0 auto; }
  .card { background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 18px; padding: 24px; margin-bottom: 20px; }
  .grid4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-top: 16px; }
  .stat { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 12px; text-align: center; }
  @media (max-width: 640px) { .grid4 { grid-template-columns: repeat(2, 1fr); } }
  @media print { body { background: #fff; padding: 0; } .no-print { display: none; } }
</style>
</head>
<body>
  <div class="wrap">
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
        <div>
          <div style="font-size:12px;color:#64748B;font-weight:700;">LAPORAN HASIL UJIAN EKONOMI · CuanQuiz SMA</div>
          <h1 style="margin:6px 0 4px 0;font-size:24px;color:#0F172A;">${escapeHtml(record.studentName)} (${escapeHtml(record.studentClass)})</h1>
          <div style="font-size:14px;color:#475569;">${escapeHtml(record.packageTitle)} · ${escapeHtml(formatTanggalIndonesia(record.submittedAtIso))}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:38px;font-weight:800;color:#0F172A;line-height:1;">${record.score}<span style="font-size:16px;color:#64748B;">/100</span></div>
          <div style="display:inline-block;margin-top:6px;padding:4px 10px;border-radius:8px;font-size:12px;font-weight:700;background:${statusBg};">${statusLabel}</div>
        </div>
      </div>
      <div class="grid4">
        <div class="stat"><div style="font-size:11px;color:#64748B;">Total Poin</div><strong style="font-size:18px;">${record.earnedPoints} / ${record.maxPoints}</strong></div>
        <div class="stat"><div style="font-size:11px;color:#64748B;">Benar / Sebagian / Salah / Kosong</div><strong style="font-size:16px;">${record.counts.correct} / ${record.counts.partial} / ${record.counts.wrong} / ${record.counts.blank}</strong></div>
        <div class="stat"><div style="font-size:11px;color:#64748B;">Durasi Pengerjaan</div><strong style="font-size:18px;">${formatDuration(record.durationSeconds)}</strong></div>
        <div class="stat"><div style="font-size:11px;color:#64748B;">Pelanggaran Layar</div><strong style="font-size:18px;">${record.violationsCount}x</strong></div>
      </div>
      <div class="no-print" style="margin-top:16px;">
        <button onclick="window.print()" style="background:#0F172A;color:#fff;border:none;padding:10px 18px;border-radius:10px;font-weight:700;cursor:pointer;">Cetak / Simpan PDF</button>
      </div>
    </div>
    ${includeDetails ? `<h2 style="font-size:18px;margin:0 0 12px 0;color:#0F172A;">Rincian Jawaban &amp; Pembahasan (${record.breakdown.length} Soal)</h2>` : ''}
    ${rowsHtml}
  </div>
</body>
</html>`;
}

export function generateRecapReportHtml(records: ExamAttemptRecord[]): string {
  const total = records.length;
  const passedCount = records.filter((r) => r.passed).length;
  const avg = total > 0 ? Math.round(records.reduce((acc, r) => acc + r.score, 0) / total) : 0;

  const tableRows = records
    .map(
      (r, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${escapeHtml(r.studentName)}</strong></td>
        <td>${escapeHtml(r.studentClass)}</td>
        <td>${escapeHtml(r.packageTitle)}</td>
        <td style="text-align:right;font-family:monospace;font-weight:700;">${r.score}</td>
        <td style="text-align:center;font-family:monospace;">${r.counts.correct}/${r.counts.partial}/${r.counts.wrong}/${r.counts.blank}</td>
        <td style="text-align:center;font-family:monospace;">${r.violationsCount}x</td>
        <td style="text-align:center;font-family:monospace;">${formatDuration(r.durationSeconds)}</td>
        <td>${r.disqualified ? 'Diskualifikasi' : r.passed ? 'Lulus' : 'Belum Lulus'}</td>
        <td>${escapeHtml(formatTanggalIndonesia(r.submittedAtIso))}</td>
      </tr>`
    )
    .join('');

  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Rekap Nilai Seluruh Siswa - CuanQuiz Ekonomi</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; background: #F8FAFC; color: #1E293B; margin: 0; padding: 24px; }
  .wrap { max-width: 1120px; margin: 0 auto; background: #fff; border: 1px solid #E2E8F0; border-radius: 18px; padding: 24px; }
  table { width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 13px; }
  th, td { border-bottom: 1px solid #E2E8F0; padding: 10px 8px; text-align: left; }
  th { background: #F1F5F9; font-weight: 700; color: #334155; }
  @media print { body { background: #fff; padding: 0; } .no-print { display: none; } }
</style>
</head>
<body>
  <div class="wrap">
    <h1 style="margin:0 0 6px 0;font-size:22px;">Rekap Nilai Ujian Ekonomi SMA (${total} Peserta)</h1>
    <p style="margin:0 0 14px 0;color:#475569;font-size:14px;">Rata-rata Skor: <strong>${avg}</strong> · Lulus KKM (>=78): <strong>${passedCount}/${total}</strong> · Dicetak: ${escapeHtml(formatTanggalIndonesia(new Date().toISOString()))}</p>
    <div class="no-print" style="margin-bottom:14px;">
      <button onclick="window.print()" style="background:#0F172A;color:#fff;border:none;padding:9px 16px;border-radius:10px;font-weight:700;cursor:pointer;">Cetak / Simpan PDF</button>
    </div>
    <table>
      <thead>
        <tr>
          <th>No</th>
          <th>Nama Peserta</th>
          <th>Kelas</th>
          <th>Paket Soal</th>
          <th style="text-align:right;">Skor</th>
          <th style="text-align:center;">B/Sb/S/K</th>
          <th style="text-align:center;">Pelanggaran</th>
          <th style="text-align:center;">Durasi</th>
          <th>Status</th>
          <th>Tanggal</th>
        </tr>
      </thead>
      <tbody>${tableRows}</tbody>
    </table>
  </div>
</body>
</html>`;
}

export function downloadHtmlFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
