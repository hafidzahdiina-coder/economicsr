import fs from 'node:fs';
import path from 'node:path';
import { ALL_QUESTIONS, EXAM_PACKAGES } from '../src/data/topicPackages';

const outDir = path.resolve(process.cwd(), 'public');
const outFile = path.join(outDir, 'ujian-ekonomi-lengkap.html');
fs.mkdirSync(outDir, { recursive: true });

const payloadJson = JSON.stringify({
  questions: ALL_QUESTIONS,
  packages: EXAM_PACKAGES,
});

// Escape </script> inside JSON just in case
const safePayload = payloadJson.replace(/<\/script/gi, '<\\/script');

const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CuanQuiz Ekonomi — Ujian Interaktif Lengkap (Versi 1-File HTML)</title>
  <style>
    :root {
      --bg: #FFFDF7;
      --card: #FFFFFF;
      --ink: #1E293B;
      --muted: #64748B;
      --amber: #FACC15;
      --sky: #0EA5E9;
      --pink: #EC4899;
      --mint: #10B981;
      --rose: #E11D48;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.5;
    }
    h1, h2, h3 { font-family: 'Outfit', system-ui, sans-serif; margin: 0; }
    .tabular-nums { font-variant-numeric: tabular-nums; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    .wrap { max-width: 1100px; margin: 0 auto; padding: 20px 16px 48px; }
    .topbar {
      position: sticky; top: 0; z-index: 30; background: rgba(255,255,255,0.95);
      backdrop-filter: blur(8px); border-bottom: 2px solid #FDE68A; padding: 12px 16px;
    }
    .topbar-inner { max-width: 1100px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .brand { font-weight: 800; font-size: 20px; color: #0F172A; }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      border: 2px solid transparent; border-radius: 14px; padding: 10px 16px;
      font-weight: 700; font-size: 13px; cursor: pointer;
      transition: transform 150ms ease, background-color 150ms ease;
    }
    .btn:hover:not(:disabled) { transform: translateY(-2px); }
    .btn:active:not(:disabled) { transform: scale(0.97); }
    .btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .btn-amber { background: #FACC15; color: #0F172A; border-color: #EAB308; }
    .btn-sky { background: #0EA5E9; color: #fff; }
    .btn-pink { background: #EC4899; color: #fff; }
    .btn-mint { background: #10B981; color: #fff; }
    .btn-ghost { background: #F1F5F9; color: #1E293B; border-color: #CBD5E1; }
    .btn-danger { background: #E11D48; color: #fff; }
    .card { background: #fff; border: 2px solid #E2E8F0; border-radius: 24px; padding: 22px; }
    .hero-grid { display: grid; grid-template-columns: 1.35fr 1fr; gap: 20px; margin-bottom: 28px; }
    .pkg-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    .pkg-card { border-radius: 22px; border: 2px solid #CBD5E1; padding: 18px; display: flex; flex-direction: column; justify-content: space-between; background: #fff; }
    .pkg-amber { background: #FEFCE8; border-color: #FDE047; }
    .pkg-sky { background: #F0F9FF; border-color: #7DD3FC; }
    .pkg-pink { background: #FDF2F8; border-color: #F9A8D4; }
    .pkg-emerald { background: #ECFDF5; border-color: #6EE7B7; }
    .tabs { display: inline-flex; gap: 6px; padding: 6px; background: #F1F5F9; border-radius: 16px; border: 1px solid #E2E8F0; }
    .tab-btn { border: none; background: transparent; padding: 9px 16px; border-radius: 12px; font-weight: 700; font-size: 13px; cursor: pointer; color: #475569; }
    .tab-btn.active { background: #FACC15; color: #0F172A; }
    .tab-btn.active.sky { background: #0EA5E9; color: #fff; }
    .field { width: 100%; padding: 10px 14px; border-radius: 12px; border: 2px solid #BAE6FD; font-size: 14px; font-weight: 600; background: #fff; color: #0F172A; }
    .exam-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; align-items: start; }
    .opt-btn {
      width: 100%; text-align: left; display: flex; align-items: flex-start; gap: 12px;
      padding: 13px 15px; border-radius: 16px; border: 2px solid #E2E8F0;
      background: #F8FAFC; cursor: pointer; font-size: 14px; font-weight: 500; margin-bottom: 10px;
      transition: transform 150ms ease, background-color 150ms ease;
    }
    .opt-btn:hover { background: #F0F9FF; transform: translateY(-1px); }
    .opt-btn.selected { background: #FEF3C7; border-color: #F59E0B; font-weight: 700; }
    .opt-btn.selected-pink { background: #FCE7F3; border-color: #EC4899; font-weight: 700; }
    .opt-badge { width: 30px; height: 30px; border-radius: 10px; background: #fff; border: 1px solid #CBD5E1; display: inline-flex; align-items: center; justify-content: center; font-weight: 800; flex-shrink: 0; }
    .opt-btn.selected .opt-badge { background: #F59E0B; color: #fff; border-color: #F59E0B; }
    .opt-btn.selected-pink .opt-badge { background: #EC4899; color: #fff; border-color: #EC4899; }
    .nav-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
    .num-btn { height: 38px; border-radius: 10px; border: 2px solid #E2E8F0; background: #F8FAFC; font-weight: 700; cursor: pointer; }
    .num-btn.current { background: #0EA5E9; color: #fff; border-color: #0369A1; }
    .num-btn.filled { background: #D1FAE5; color: #065F46; border-color: #34D399; }
    .modal-backdrop {
      position: fixed; inset: 0; z-index: 90; background: rgba(136, 19, 55, 0.85);
      display: flex; align-items: center; justify-content: center; padding: 16px;
    }
    .modal-box { max-width: 480px; width: 100%; background: #fff; border: 4px solid #E11D48; border-radius: 26px; padding: 26px; text-align: center; }
    .tbl-wrap { overflow-x: auto; border: 1px solid #BAE6FD; border-radius: 14px; margin: 12px 0; background: #fff; }
    table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
    th, td { padding: 9px 12px; border-bottom: 1px solid #E2E8F0; text-align: left; }
    th { background: #F0F9FF; font-weight: 700; }
    .stat-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; margin-top: 14px; }
    .stat-box { border-radius: 14px; padding: 10px; text-align: center; border: 1px solid #E2E8F0; background: #F8FAFC; }
    #confetti-canvas { position: fixed; inset: 0; pointer-events: none; z-index: 80; }
    @media (max-width: 900px) {
      .hero-grid, .exam-grid { grid-template-columns: 1fr; }
      .pkg-grid { grid-template-columns: 1fr 1fr; }
      .stat-grid { grid-template-columns: repeat(3, 1fr); }
    }
    @media (max-width: 600px) {
      .pkg-grid { grid-template-columns: 1fr; }
      .stat-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media print {
      body { background: #fff; }
      .no-print { display: none !important; }
      .card, .pkg-card { break-inside: avoid; }
    }
  </style>
</head>
<body>
  <canvas id="confetti-canvas"></canvas>
  <div id="app"></div>

  <script id="exam-payload" type="application/json">${safePayload}</script>
  <script>
  (function () {
    const DATA = JSON.parse(document.getElementById('exam-payload').textContent);
    const QUESTION_MAP = Object.fromEntries(DATA.questions.map(q => [q.id, q]));
    const HISTORY_KEY = 'cuanquiz_ekonomi_standalone_v1';
    const LETTERS = ['A', 'B', 'C', 'D', 'E'];

    const state = {
      view: 'home',
      tab: 'psas',
      studentName: '',
      studentClass: 'X',
      formError: '',
      muted: false,
      activePkg: null,
      questions: [],
      currentIndex: 0,
      answers: {},
      secondsLeft: 0,
      totalAllowedSeconds: 0,
      violations: 0,
      violationReasons: [],
      warningOpen: false,
      lastWarningMsg: '',
      mascotMood: 'happy',
      mascotCaption: 'Halo! Aku Si Koin Cuan. Siap tembus KKM 78?',
      result: null,
      resultTeacherMode: false,
      teacherUnlocked: false,
      pinModalOpen: false,
      pinError: '',
      history: loadHistory(),
    };
    const TEACHER_PIN = '2026';

    let timerHandle = null;
    let startedAtMs = 0;
    let finished = false;
    let lastViolationMs = 0;
    let graceUntilMs = 0;
    let hadFullscreen = false;

    // --- Web Audio API Synthesizer ---
    let audioCtx = null;
    function getAudio() {
      if (state.muted) return null;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    }
    function playTing() {
      const ctx = getAudio(); if (!ctx) return;
      const t = ctx.currentTime;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(880, t); o.frequency.exponentialRampToValueAtTime(1320, t + 0.08);
      g.gain.setValueAtTime(0.001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.19);
    }
    function playSiren() {
      const ctx = getAudio(); if (!ctx) return;
      const t = ctx.currentTime;
      for (let i = 0; i < 3; i++) {
        const s = t + i * 0.22;
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(520, s); o.frequency.linearRampToValueAtTime(860, s + 0.1); o.frequency.linearRampToValueAtTime(480, s + 0.2);
        g.gain.setValueAtTime(0.001, s); g.gain.linearRampToValueAtTime(0.24, s + 0.03); g.gain.exponentialRampToValueAtTime(0.001, s + 0.21);
        o.connect(g); g.connect(ctx.destination); o.start(s); o.stop(s + 0.22);
      }
    }
    function playSadTrombone() {
      const ctx = getAudio(); if (!ctx) return;
      const t = ctx.currentTime;
      [[311,0,0.28],[293,0.3,0.28],[277,0.6,0.28],[261,0.9,0.72,220]].forEach(n => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(n[0], t + n[1]);
        if (n[3]) o.frequency.linearRampToValueAtTime(n[3], t + n[1] + n[2]);
        g.gain.setValueAtTime(0.001, t + n[1]); g.gain.linearRampToValueAtTime(0.12, t + n[1] + 0.04); g.gain.exponentialRampToValueAtTime(0.001, t + n[1] + n[2]);
        o.connect(g); g.connect(ctx.destination); o.start(t + n[1]); o.stop(t + n[1] + n[2] + 0.02);
      });
    }
    function playFanfare() {
      const ctx = getAudio(); if (!ctx) return;
      const t = ctx.currentTime;
      [[523,0,0.14],[659,0.14,0.14],[784,0.28,0.14],[1046,0.44,0.42],[784,0.68,0.14],[1046,0.84,0.55]].forEach(n => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(n[0], t + n[1]);
        g.gain.setValueAtTime(0.001, t + n[1]); g.gain.linearRampToValueAtTime(0.2, t + n[1] + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + n[1] + n[2]);
        o.connect(g); g.connect(ctx.destination); o.start(t + n[1]); o.stop(t + n[1] + n[2] + 0.02);
      });
    }

    // --- Helpers ---
    function esc(s) {
      return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }
    function fmtTime(sec) {
      const s = Math.max(0, Math.floor(sec));
      return String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0');
    }
    function fmtDate(iso) {
      try { return new Date(iso).toLocaleString('id-ID', { day:'numeric', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit' }); }
      catch { return iso; }
    }
    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }
    function loadHistory() {
      try { const r = localStorage.getItem(HISTORY_KEY); return r ? JSON.parse(r) : []; } catch { return []; }
    }
    function saveHistory(list) {
      try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 100))); } catch {}
    }

    function mascotSvg(mood, size) {
      let face = '';
      let hat = '';
      if (mood === 'party') {
        hat = '<polygon points="70,6 50,36 90,36" fill="#F472B6" stroke="#1E293B" stroke-width="3"/><circle cx="70" cy="6" r="5" fill="#FACC15" stroke="#1E293B" stroke-width="2"/>';
        face = '<rect x="38" y="63" width="26" height="15" rx="4" fill="#0F172A"/><rect x="76" y="63" width="26" height="15" rx="4" fill="#0F172A"/><line x1="64" y1="69" x2="76" y2="69" stroke="#1E293B" stroke-width="3"/><path d="M54 86 Q70 103 86 86 Z" fill="#FB7185" stroke="#1E293B" stroke-width="3"/>';
      } else if (mood === 'panic') {
        face = '<circle cx="52" cy="71" r="11" fill="#fff" stroke="#1E293B" stroke-width="3"/><circle cx="52" cy="71" r="3.5" fill="#1E293B"/><circle cx="88" cy="71" r="11" fill="#fff" stroke="#1E293B" stroke-width="3"/><circle cx="88" cy="71" r="3.5" fill="#1E293B"/><ellipse cx="70" cy="93" rx="8" ry="10" fill="#FB7185" stroke="#1E293B" stroke-width="3"/><path d="M106 46 C106 46,114 57,106 62 C98 57,106 46,106 46 Z" fill="#38BDF8" stroke="#1E293B" stroke-width="2"/>';
      } else if (mood === 'cry') {
        face = '<path d="M46 76 L43 108 Q49 112 55 108 L58 76 Z" fill="#7DD3FC"/><path d="M82 76 L79 108 Q85 112 91 108 L94 76 Z" fill="#7DD3FC"/><path d="M44 74 Q52 67 60 74" stroke="#1E293B" stroke-width="3.5" fill="none"/><path d="M80 74 Q88 67 96 74" stroke="#1E293B" stroke-width="3.5" fill="none"/><path d="M56 96 Q70 84 84 96" stroke="#1E293B" stroke-width="3.5" fill="none"/>';
      } else if (mood === 'thinking') {
        face = '<circle cx="53" cy="72" r="5.5" fill="#1E293B"/><circle cx="87" cy="71" r="5.5" fill="#1E293B"/><path d="M60 90 Q70 87 80 91" stroke="#1E293B" stroke-width="3.2" fill="none"/><text x="112" y="42" fill="#0284C7" font-size="20" font-weight="800">?</text>';
      } else {
        face = '<circle cx="53" cy="72" r="6.5" fill="#1E293B"/><circle cx="55" cy="70" r="2.2" fill="#fff"/><circle cx="87" cy="72" r="6.5" fill="#1E293B"/><circle cx="89" cy="70" r="2.2" fill="#fff"/><path d="M56 88 Q70 100 84 88" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" fill="none"/>';
      }
      return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 140 140" fill="none">' +
        '<ellipse cx="70" cy="129" rx="36" ry="7" fill="#CBD5E1" opacity="0.55"/>' +
        hat +
        '<circle cx="70" cy="76" r="46" fill="#FDE047" stroke="#1E293B" stroke-width="4"/>' +
        '<circle cx="70" cy="76" r="38" fill="#FEF08A" stroke="#EAB308" stroke-width="2.5" stroke-dasharray="5 4"/>' +
        '<text x="70" y="46" text-anchor="middle" fill="#CA8A04" font-size="11" font-weight="800">Rp</text>' +
        '<ellipse cx="44" cy="84" rx="6" ry="3.5" fill="#FB7185" opacity="0.65"/>' +
        '<ellipse cx="96" cy="84" rx="6" ry="3.5" fill="#FB7185" opacity="0.65"/>' +
        face + '</svg>';
    }

    function renderVisual(v) {
      if (!v) return '';
      if (v.type === 'table' && v.table) {
        const ths = v.table.headers.map((h, i) => '<th style="'+(i>0?'text-align:right;':'')+'">'+esc(h)+'</th>').join('');
        const trs = v.table.rows.map(r => '<tr>'+r.map((c,i) => '<td style="'+(i>0?'text-align:right;font-family:monospace;font-weight:600;':'')+'">'+esc(c)+'</td>').join('')+'</tr>').join('');
        return '<div class="tbl-wrap">'+(v.title?'<div style="padding:8px 12px;background:#F0F9FF;font-size:12px;font-weight:700;border-bottom:1px solid #BAE6FD;">'+esc(v.title)+'</div>':'')+'<table><thead><tr>'+ths+'</tr></thead><tbody>'+trs+'</tbody></table></div>';
      }
      const svgs = {
        'supply-curve-x5': '<svg viewBox="0 0 360 220" style="width:100%;max-width:440px;"><line x1="50" y1="20" x2="50" y2="185" stroke="#334155" stroke-width="2"/><line x1="50" y1="185" x2="335" y2="185" stroke="#334155" stroke-width="2"/><text x="20" y="25" font-size="12" font-weight="700">P</text><text x="315" y="205" font-size="12" font-weight="700">Q</text><line x1="95" y1="177" x2="305" y2="35" stroke="#0284C7" stroke-width="3.5"/><circle cx="170" cy="125" r="5.5" fill="#F59E0B" stroke="#1E293B" stroke-width="2"/><circle cx="275" cy="55" r="5.5" fill="#F59E0B" stroke="#1E293B" stroke-width="2"/><text x="178" y="138" font-size="11" font-weight="700">(50, 20)</text><text x="225" y="48" font-size="11" font-weight="700">(90, 40)</text></svg>',
        'equilibrium-x6': '<svg viewBox="0 0 360 225" style="width:100%;max-width:440px;"><line x1="50" y1="20" x2="50" y2="190" stroke="#334155" stroke-width="2"/><line x1="50" y1="190" x2="335" y2="190" stroke="#334155" stroke-width="2"/><line x1="50" y1="40" x2="305" y2="190" stroke="#EC4899" stroke-width="3"/><line x1="135" y1="190" x2="305" y2="90" stroke="#0284C7" stroke-width="3"/><circle cx="220" cy="140" r="6" fill="#10B981" stroke="#0F172A" stroke-width="2"/><text x="228" y="136" font-size="11.5" font-weight="700" fill="#047857">E (Qe, Pe)</text></svg>',
        'equilibrium-x28': '<svg viewBox="0 0 360 220" style="width:100%;max-width:440px;"><line x1="50" y1="20" x2="50" y2="185" stroke="#334155" stroke-width="2"/><line x1="50" y1="185" x2="335" y2="185" stroke="#334155" stroke-width="2"/><line x1="50" y1="35" x2="290" y2="185" stroke="#F97316" stroke-width="3"/><line x1="170" y1="185" x2="310" y2="65" stroke="#0EA5E9" stroke-width="3"/><circle cx="250" cy="160" r="6" fill="#FACC15" stroke="#1E293B" stroke-width="2"/><text x="258" y="156" font-size="11" font-weight="700">E (Qe, Pe)</text></svg>',
        'import-bar-x15': '<svg viewBox="0 0 380 190" style="width:100%;max-width:440px;"><line x1="48" y1="20" x2="48" y2="165" stroke="#334155" stroke-width="1.5"/><line x1="48" y1="165" x2="360" y2="165" stroke="#334155" stroke-width="1.5"/><rect x="70" y="161" width="36" height="4" fill="#94A3B8"/><rect x="130" y="159" width="36" height="6" fill="#94A3B8"/><rect x="190" y="159" width="36" height="6" fill="#94A3B8"/><rect x="250" y="40" width="36" height="125" fill="#EC4899"/><text x="268" y="34" text-anchor="middle" font-size="10.5" font-weight="700">3.600 t</text><rect x="310" y="102" width="36" height="63" fill="#F59E0B"/><text x="328" y="96" text-anchor="middle" font-size="10.5" font-weight="700">1.800 t</text></svg>',
        'inequality-bar-xi14': '<svg viewBox="0 0 400 140" style="width:100%;max-width:460px;"><line x1="145" y1="18" x2="145" y2="115" stroke="#334155" stroke-width="1.5"/><line x1="145" y1="115" x2="375" y2="115" stroke="#334155" stroke-width="1.5"/><text x="138" y="47" text-anchor="end" font-size="11.5" font-weight="600">1% orang terkaya</text><rect x="145" y="28" width="198" height="28" rx="4" fill="#9333EA"/><text x="350" y="47" font-size="12" font-weight="700">45%</text><text x="138" y="88" text-anchor="end" font-size="11" font-weight="600">50% penduduk terendah</text><rect x="145" y="72" width="35" height="28" rx="4" fill="#16A34A"/><text x="187" y="91" font-size="12" font-weight="700">8%</text></svg>',
        'ppc-curve': '<svg viewBox="0 0 360 220" style="width:100%;max-width:440px;"><line x1="55" y1="20" x2="55" y2="185" stroke="#334155" stroke-width="2"/><line x1="55" y1="185" x2="330" y2="185" stroke="#334155" stroke-width="2"/><path d="M55 45 Q210 55 280 185" stroke="#0284C7" stroke-width="3.5" fill="none"/><circle cx="145" cy="64" r="6" fill="#FACC15" stroke="#1E293B" stroke-width="2"/><text x="155" y="62" font-size="12" font-weight="700">A</text><circle cx="222" cy="112" r="6" fill="#F472B6" stroke="#1E293B" stroke-width="2"/><text x="232" y="110" font-size="12" font-weight="700">B</text></svg>',
        'circular-flow': '<svg viewBox="0 0 380 210" style="width:100%;max-width:450px;"><rect x="24" y="82" width="98" height="54" rx="12" fill="#FEF08A" stroke="#1E293B" stroke-width="2"/><text x="73" y="112" text-anchor="middle" font-size="11" font-weight="700">RTK</text><rect x="258" y="82" width="98" height="54" rx="12" fill="#BAE6FD" stroke="#1E293B" stroke-width="2"/><text x="307" y="112" text-anchor="middle" font-size="11" font-weight="700">RTP</text><path d="M124 96 Q190 66 254 96" stroke="#0284C7" stroke-width="2.5" fill="none"/><text x="190" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0284C7">3. Pasar Faktor Produksi →</text><path d="M256 124 Q190 152 126 124" stroke="#EC4899" stroke-width="2.5" fill="none"/><text x="190" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#DB2777">← Barang & Jasa</text></svg>',
        'elasticity-curve': '<svg viewBox="0 0 360 210" style="width:100%;max-width:440px;"><line x1="50" y1="20" x2="50" y2="180" stroke="#334155" stroke-width="2"/><line x1="50" y1="180" x2="330" y2="180" stroke="#334155" stroke-width="2"/><line x1="110" y1="35" x2="145" y2="170" stroke="#0284C7" stroke-width="3.5"/><text x="148" y="168" font-size="12" font-weight="700" fill="#0284C7">D₁</text><line x1="90" y1="55" x2="305" y2="150" stroke="#EC4899" stroke-width="3.5"/><text x="306" y="152" font-size="12" font-weight="700" fill="#DB2777">D₂</text></svg>',
        'lorenz-curve': '<svg viewBox="0 0 340 210" style="width:100%;max-width:420px;"><rect x="60" y="25" width="160" height="160" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><line x1="60" y1="185" x2="220" y2="25" stroke="#10B981" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M60 185 Q150 155 220 25" stroke="#0284C7" stroke-width="3" fill="none"/><text x="135" y="124" font-size="11.5" font-weight="700" fill="#0284C7">Kurva A</text><path d="M60 185 Q195 180 220 25" stroke="#EC4899" stroke-width="3" fill="none"/><text x="195" y="166" font-size="11.5" font-weight="700" fill="#DB2777">Kurva B</text></svg>',
        'growth-inflation-chart': '<svg viewBox="0 0 380 195" style="width:100%;max-width:450px;"><line x1="50" y1="20" x2="50" y2="165" stroke="#334155" stroke-width="1.5"/><line x1="50" y1="165" x2="355" y2="165" stroke="#334155" stroke-width="1.5"/><rect x="75" y="59" width="22" height="106" fill="#0EA5E9"/><rect x="101" y="72" width="22" height="93" fill="#F43F5E"/><rect x="145" y="55" width="22" height="110" fill="#0EA5E9"/><rect x="171" y="96" width="22" height="69" fill="#F43F5E"/><rect x="215" y="48" width="22" height="117" fill="#0EA5E9"/><rect x="241" y="112" width="22" height="53" fill="#F43F5E"/><rect x="285" y="52" width="22" height="113" fill="#0EA5E9"/><rect x="311" y="103" width="22" height="62" fill="#F43F5E"/></svg>',
      };
      const svg = svgs[v.type] || '';
      if (!svg) return '';
      return '<div style="margin:12px 0;padding:14px;border:1px solid #FDE68A;border-radius:16px;background:#fff;text-align:center;">' +
        (v.title ? '<div style="font-size:12px;font-weight:700;margin-bottom:8px;color:#334155;">'+esc(v.title)+'</div>' : '') + svg + '</div>';
    }

    function prepareQuestions(pkg, shuffleAll) {
      const qs = pkg.questionIds.map(id => QUESTION_MAP[id]).filter(Boolean);
      if (!shuffleAll) return qs.map(q => Object.assign({}, q));
      return shuffle(qs).map(q => {
        const copy = Object.assign({}, q);
        if ((q.type === 'pg' || q.type === 'pgk') && q.options) {
          const tagged = shuffle(q.options.map(o => ({ text: o.text, ok: q.correctAnswers.includes(o.id) })));
          copy.options = tagged.map((t, i) => ({ id: LETTERS[i], text: t.text }));
          copy.correctAnswers = tagged.map((t, i) => t.ok ? LETTERS[i] : null).filter(Boolean);
        }
        return copy;
      });
    }

    function normalizeIsian(raw) {
      let s = String(raw || '').trim().toLowerCase().replace(/\\s+/g,' ').replace(/^rp\\.?\\s*/i,'').replace(/\\s*(%|rupiah|units?|jiwa)$/i,'').trim();
      if (/^\\d{1,3}(\\.\\d{3})+$/.test(s)) s = s.replace(/\\./g,'');
      return s;
    }

    function gradeAndFinish(disqualified) {
      if (finished) return;
      finished = true;
      clearInterval(timerHandle);
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});

      const duration = Math.min(state.totalAllowedSeconds, Math.max(1, Math.round((Date.now() - startedAtMs) / 1000)));
      let earned = 0, maxP = 0;
      const counts = { correct: 0, partial: 0, wrong: 0, blank: 0 };

      const breakdown = state.questions.map(q => {
        const w = (state.activePkg.useOfficialRubricWeights && q.rubricWeight) ? q.rubricWeight : 1;
        maxP += w;
        const ans = state.answers[q.id];
        let ratio = 0, status = 'wrong';
        if (q.type === 'pg' || q.type === 'bs') {
          const v = typeof ans === 'string' ? ans.trim() : '';
          if (!v) status = 'blank';
          else if (q.correctAnswers.some(c => c.toLowerCase() === v.toLowerCase())) { status = 'correct'; ratio = 1; }
        } else if (q.type === 'pgk') {
          const sel = Array.isArray(ans) ? ans : [];
          if (!sel.length) status = 'blank';
          else {
            const cset = new Set(q.correctAnswers);
            let h = 0, m = 0;
            sel.forEach(x => cset.has(x) ? h++ : m++);
            ratio = Math.max(0, (h - m) / Math.max(1, cset.size));
            if (Math.abs(ratio - 1) < 1e-6) { ratio = 1; status = 'correct'; }
            else if (ratio > 0) status = 'partial';
          }
        } else if (q.type === 'isian') {
          const v = typeof ans === 'string' ? normalizeIsian(ans) : '';
          if (!v) status = 'blank';
          else if (q.correctAnswers.some(c => normalizeIsian(c) === v)) { status = 'correct'; ratio = 1; }
        }
        counts[status]++;
        const ep = Number((ratio * w).toFixed(2));
        earned += ep;

        const studentDisplay = Array.isArray(ans)
          ? (ans.length ? ans.slice().sort().map(l => { const o = q.options?.find(x=>x.id===l); return o ? l+'. '+o.text : l; }).join(' | ') : 'Tidak dijawab')
          : (ans && String(ans).trim() ? (q.type==='pg' && q.options ? (q.options.find(x=>x.id===ans)?.id+'. '+q.options.find(x=>x.id===ans)?.text) : String(ans)) : 'Tidak dijawab');

        const keyDisplay = (q.type==='pg' || q.type==='pgk') && q.options
          ? q.correctAnswers.slice().sort().map(l => { const o = q.options.find(x=>x.id===l); return o ? l+'. '+o.text : l; }).join(' | ')
          : (q.id === 'xi-28' ? '400 (Rubrik PSAS) / 40.000' : q.correctAnswers[0]);

        return { question: q, studentAnswerDisplay: studentDisplay, correctAnswerDisplay: keyDisplay, earnedPoints: ep, maxPoints: w, status };
      });

      const score = maxP > 0 ? Math.round((earned / maxP) * 100) : 0;
      const passed = !disqualified && score >= 78;
      const rec = {
        id: 'att-' + Date.now(),
        studentName: state.studentName,
        studentClass: state.studentClass,
        packageId: state.activePkg.id,
        packageTitle: state.activePkg.title,
        score, earnedPoints: Number(earned.toFixed(2)), maxPoints: maxP,
        passed, disqualified,
        violationsCount: state.violations,
        violationReasons: state.violationReasons.slice(),
        durationSeconds: duration,
        submittedAtIso: new Date().toISOString(),
        counts, breakdown
      };

      state.history = [rec, ...state.history].slice(0, 100);
      saveHistory(state.history);
      state.result = rec;
      state.resultTeacherMode = false;
      state.view = 'result';
      if (passed) { playFanfare(); launchConfetti(); } else { playSadTrombone(); }
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function launchConfetti() {
      const c = document.getElementById('confetti-canvas');
      if (!c) return;
      const ctx = c.getContext('2d');
      c.width = window.innerWidth; c.height = window.innerHeight;
      const cols = ['#FACC15','#38BDF8','#F472B6','#34D399','#FB923C'];
      const pcs = Array.from({length: 110}, () => ({ x: Math.random()*c.width, y: Math.random()*-c.height, vy: 2.5+Math.random()*3.5, vx: (Math.random()-0.5)*3, col: cols[Math.floor(Math.random()*cols.length)] }));
      const start = performance.now();
      function step(now) {
        ctx.clearRect(0,0,c.width,c.height);
        pcs.forEach(p => { p.x+=p.vx; p.y+=p.vy; ctx.fillStyle=p.col; ctx.fillRect(p.x,p.y,8,8); });
        if (now - start < 5500) requestAnimationFrame(step); else ctx.clearRect(0,0,c.width,c.height);
      }
      requestAnimationFrame(step);
    }

    function requestFs() {
      const el = document.documentElement;
      if (el.requestFullscreen) el.requestFullscreen().then(()=>{ hadFullscreen = true; }).catch(()=>{});
    }

    function triggerViolation(reason) {
      if (state.view !== 'exam' || finished) return;
      const now = Date.now();
      if (now < graceUntilMs || now - lastViolationMs < 1200) return;
      lastViolationMs = now;
      state.violations++;
      state.violationReasons.push(reason);
      playSiren();
      if (state.violations > 3) {
        gradeAndFinish(true);
      } else {
        state.mascotMood = 'panic';
        state.lastWarningMsg = reason;
        state.warningOpen = true;
        render();
      }
    }

    document.addEventListener('visibilitychange', () => { if (document.hidden) triggerViolation('Pindah tab / menyembunyikan layar'); });
    window.addEventListener('blur', () => triggerViolation('Keluar fokus jendela ujian'));
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && hadFullscreen && state.view === 'exam' && !finished) {
        triggerViolation('Keluar dari mode Layar Penuh (Fullscreen)');
      }
    });
    document.addEventListener('contextmenu', e => { if (state.view === 'exam') { e.preventDefault(); triggerViolation('Klik kanan saat ujian'); } });
    window.addEventListener('keydown', e => {
      if (state.view !== 'exam') return;
      const k = e.key.toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      if (e.key === 'F12' || (ctrl && e.shiftKey && ['i','j','c'].includes(k)) || (ctrl && ['c','v','x','u','s','p'].includes(k))) {
        e.preventDefault();
        triggerViolation('Tombol terlarang (' + e.key + ')');
      }
    });

    function startExam(pkg, shuffleAll) {
      if (!state.studentName.trim()) {
        state.formError = 'Isi nama lengkapmu dulu ya sebelum ujian!';
        render();
        return;
      }
      state.formError = '';
      playTing();
      state.activePkg = pkg;
      state.questions = prepareQuestions(pkg, shuffleAll);
      state.currentIndex = 0;
      state.answers = {};
      state.totalAllowedSeconds = state.questions.length * 120;
      state.secondsLeft = state.totalAllowedSeconds;
      state.violations = 0;
      state.violationReasons = [];
      state.warningOpen = false;
      state.mascotMood = 'happy';
      state.mascotCaption = 'Semangat! Neraca otak harus seimbang!';
      finished = false;
      startedAtMs = Date.now();
      graceUntilMs = Date.now() + 1500;
      state.view = 'exam';
      requestFs();
      clearInterval(timerHandle);
      timerHandle = setInterval(() => {
        state.secondsLeft--;
        if (state.secondsLeft <= 0) {
          gradeAndFinish(false);
        } else {
          const el = document.getElementById('exam-timer');
          if (el) el.textContent = fmtTime(state.secondsLeft);
        }
      }, 1000);
      render();
    }

    function downloadHtml(filename, htmlStr) {
      const b = new Blob([htmlStr], { type: 'text/html;charset=utf-8' });
      const u = URL.createObjectURL(b);
      const a = document.createElement('a');
      a.href = u; a.download = filename; a.click();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
    }

    function buildStudentHtml(r, includeDetails) {
      const items = includeDetails
        ? r.breakdown.map((b, i) => '<div style="border:1px solid #E2E8F0;border-radius:12px;padding:14px;margin-bottom:10px;page-break-inside:avoid;"><strong>Soal #'+(i+1)+' ('+esc(b.status)+', '+b.earnedPoints+'/'+b.maxPoints+' poin)</strong><p>'+esc(b.question.prompt)+'</p><div><strong>Jawaban Siswa:</strong> '+esc(b.studentAnswerDisplay)+'</div><div style="color:#065F46;"><strong>Kunci:</strong> '+esc(b.correctAnswerDisplay)+'</div><div style="font-size:12px;color:#475569;margin-top:6px;">'+esc(b.question.explanation)+'</div></div>').join('')
        : '';
      return '<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Hasil - '+esc(r.studentName)+'</title></head><body style="font-family:sans-serif;max-width:900px;margin:24px auto;padding:0 16px;"><h1>'+esc(r.studentName)+' ('+esc(r.studentClass)+') — Skor: '+r.score+'/100</h1><p>'+esc(r.packageTitle)+' · Pelanggaran: '+r.violationsCount+'x · Durasi: '+fmtTime(r.durationSeconds)+'</p><button onclick="window.print()">Cetak / PDF</button><hr/>'+items+'</body></html>';
    }

    function buildRecapHtml() {
      const rows = state.history.map((r, i) => '<tr><td>'+(i+1)+'</td><td>'+esc(r.studentName)+'</td><td>'+esc(r.studentClass)+'</td><td>'+esc(r.packageTitle)+'</td><td>'+r.score+'</td><td>'+r.counts.correct+'/'+r.counts.partial+'/'+r.counts.wrong+'/'+r.counts.blank+'</td><td>'+r.violationsCount+'x</td><td>'+(r.disqualified?'Diskualifikasi':r.passed?'Lulus':'Belum Lulus')+'</td></tr>').join('');
      return '<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Rekap Nilai Ekonomi</title></head><body style="font-family:sans-serif;max-width:1040px;margin:24px auto;padding:0 16px;"><h1>Rekap Nilai Ujian Ekonomi</h1><button onclick="window.print()">Cetak / PDF</button><table border="1" cellspacing="0" cellpadding="8" style="width:100%;margin-top:12px;border-collapse:collapse;"><thead><tr><th>No</th><th>Nama</th><th>Kelas</th><th>Paket</th><th>Skor</th><th>B/Sb/S/K</th><th>Pelanggaran</th><th>Status</th></tr></thead><tbody>'+rows+'</tbody></table></body></html>';
    }

    function render() {
      const root = document.getElementById('app');
      if (state.view === 'home') {
        const pkgs = DATA.packages.filter(p => p.mode === state.tab);
        const cardsHtml = pkgs.map(p => (
          '<div class="pkg-card pkg-'+p.accentColor+'">' +
            '<div><div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:6px;">'+esc(p.badgeLabel)+'</div>' +
            '<h3 style="font-size:17px;margin-bottom:8px;">'+esc(p.title)+'</h3>' +
            '<p style="font-size:13px;color:#475569;margin:0 0 14px 0;">'+esc(p.subtitle)+'</p></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(0,0,0,0.08);">' +
              '<span class="tabular-nums" style="font-size:12px;font-weight:700;">'+esc(p.gradeLabel)+'</span>' +
              '<button class="btn btn-'+(p.accentColor==='emerald'?'mint':p.accentColor)+'" data-start="'+esc(p.id)+'">Mulai Kerjakan</button>' +
            '</div>' +
          '</div>'
        )).join('');

        const histRows = state.history.map(r => (
          '<tr>' +
            '<td><strong>'+esc(r.studentName)+'</strong><br/><span style="font-size:11px;color:#64748B;">'+esc(r.studentClass)+' · '+esc(fmtDate(r.submittedAtIso))+'</span></td>' +
            '<td style="font-size:12px;">'+esc(r.packageTitle)+'</td>' +
            '<td class="tabular-nums" style="font-weight:800;font-size:16px;">'+r.score+'</td>' +
            '<td class="tabular-nums">'+r.counts.correct+'/'+r.counts.partial+'/'+r.counts.wrong+'/'+r.counts.blank+'</td>' +
            '<td class="tabular-nums">'+r.violationsCount+'x</td>' +
            '<td>'+(r.disqualified?'<span style="color:#E11D48;font-weight:700;">Diskualifikasi</span>':r.passed?'<span style="color:#059669;font-weight:700;">Lulus</span>':'<span style="color:#D97706;font-weight:700;">Belum Lulus</span>')+'</td>' +
            '<td class="no-print"><button class="btn btn-ghost" style="padding:6px 10px;font-size:12px;" data-open="'+esc(r.id)+'">Buka</button></td>' +
          '</tr>'
        )).join('');

        root.innerHTML =
          '<header class="topbar no-print"><div class="topbar-inner"><div class="brand">CuanQuiz Ekonomi (1-File HTML)</div><button id="mute-btn" class="btn btn-amber">'+(state.muted?'Suara Mati':'Efek Suara Aktif')+'</button></div></header>' +
          '<div class="wrap">' +
            '<div class="hero-grid no-print">' +
              '<div class="card" style="border-color:#BAE6FD;">' +
                '<div style="font-size:12px;font-weight:700;color:#0369A1;margin-bottom:8px;">SMA AR ROHMAH BOGOR IIBS · KKM 78 · Ekonomi X & XI Soshum</div>' +
                '<h1 style="font-size:30px;margin-bottom:10px;">Ujian Ekonomi Seru, Neraca Nilai Harus Seimbang!</h1>' +
                '<p style="font-size:14px;color:#475569;margin-bottom:16px;">Jangan sampai saldo nilaimu kena inflasi remedial! Isi nama lengkap, pilih mode PSAS atau Tugas Per Materi, dan buktikan kepiawaian ekonomimu.</p>' +
                '<div style="display:grid;grid-template-columns:2fr 1fr;gap:10px;background:#F0F9FF;padding:14px;border-radius:16px;border:1px solid #BAE6FD;">' +
                  '<div><label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Nama Lengkap Peserta</label><input id="inp-name" class="field" value="'+esc(state.studentName)+'" placeholder="Contoh: Ahmad Fauzan" /></div>' +
                  '<div><label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Kelas</label><select id="inp-class" class="field"><option value="X" '+(state.studentClass==='X'?'selected':'')+'>Kelas X</option><option value="XI Soshum" '+(state.studentClass==='XI Soshum'?'selected':'')+'>XI Soshum</option></select></div>' +
                '</div>' +
                (state.formError ? '<div style="margin-top:10px;color:#BE123C;font-size:12px;font-weight:700;">'+esc(state.formError)+'</div>' : '') +
              '</div>' +
              '<div class="card" style="background:#FEFCE8;border-color:#FDE047;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">' +
                mascotSvg('happy', 125) +
                '<div style="font-size:13px;font-weight:700;margin-top:8px;">Halo! Aku Si Koin Cuan. KKM = 78, maks pelanggaran = 3x!</div>' +
              '</div>' +
            '</div>' +
            '<div class="no-print" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">' +
              '<h2 style="font-size:22px;">Pilih Paket Soal</h2>' +
              '<div class="tabs">' +
                '<button id="tab-psas" class="tab-btn '+(state.tab==='psas'?'active':'')+'">Ujian Utama / PSAS</button>' +
                '<button id="tab-materi" class="tab-btn '+(state.tab==='materi'?'active sky':'')+'">Tugas Tambahan Per Materi</button>' +
              '</div>' +
            '</div>' +
            '<div class="pkg-grid no-print" style="margin-bottom:32px;">'+cardsHtml+'</div>' +
            '<div class="card">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">' +
                '<h2 style="font-size:20px;">Rekap & Pembahasan Soal (Khusus Guru · '+state.history.length+')</h2>' +
                (!state.teacherUnlocked
                  ? '<button id="btn-teacher-login" class="btn btn-ghost no-print">🔒 Masuk Mode Guru</button>'
                  : '<div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;"><button id="btn-teacher-lock" class="btn btn-amber">🔓 Kunci Mode Guru</button>'+(state.history.length ? '<button id="btn-print-recap" class="btn btn-sky">Cetak PDF</button><button id="btn-dl-recap" class="btn btn-mint">Unduh Rekap (.HTML)</button>' : '')+'</div>') +
              '</div>' +
              (!state.teacherUnlocked
                ? '<p style="font-size:13px;color:#64748B;">Terkunci untuk siswa. Pembahasan dan kunci jawaban hanya dapat diakses oleh guru dengan PIN Guru.</p>'
                : (state.history.length ? '<div class="tbl-wrap"><table><thead><tr><th>Peserta</th><th>Paket</th><th>Skor</th><th>B/Sb/S/K</th><th>Pelanggaran</th><th>Status</th><th class="no-print">Aksi</th></tr></thead><tbody>'+histRows+'</tbody></table></div>' : '<p style="font-size:13px;color:#64748B;">Belum ada riwayat pengerjaan.</p>')) +
            '</div>' +
          '</div>' +
          (state.pinModalOpen ? '<div class="modal-backdrop" style="background:rgba(15,23,42,0.6);"><div class="modal-box" style="border-color:#0EA5E9;"><h3 style="margin-bottom:8px;">Masuk Mode Guru</h3><p style="font-size:13px;color:#475569;margin-bottom:12px;">Masukkan PIN Guru untuk mengakses pembahasan soal & rekap kelas.</p><input id="pin-box" type="password" class="field" placeholder="PIN Guru" style="margin-bottom:10px;" />'+(state.pinError?'<div style="color:#E11D48;font-size:12px;font-weight:700;margin-bottom:10px;">'+esc(state.pinError)+'</div>':'')+'<div style="display:flex;gap:8px;"><button id="pin-cancel" class="btn btn-ghost" style="flex:1;">Batal</button><button id="pin-ok" class="btn btn-sky" style="flex:1;">Buka</button></div></div></div>' : '');

        document.getElementById('mute-btn').onclick = () => { state.muted = !state.muted; if (!state.muted) playTing(); render(); };
        document.getElementById('inp-name').oninput = e => { state.studentName = e.target.value; state.formError = ''; };
        document.getElementById('inp-class').onchange = e => { state.studentClass = e.target.value; };
        document.getElementById('tab-psas').onclick = () => { playTing(); state.tab = 'psas'; render(); };
        document.getElementById('tab-materi').onclick = () => { playTing(); state.tab = 'materi'; render(); };
        document.querySelectorAll('[data-start]').forEach(btn => {
          btn.onclick = () => {
            const p = DATA.packages.find(x => x.id === btn.getAttribute('data-start'));
            if (p) startExam(p, false);
          };
        });
        document.querySelectorAll('[data-open]').forEach(btn => {
          btn.onclick = () => {
            const rec = state.history.find(x => x.id === btn.getAttribute('data-open'));
            if (rec) { state.result = rec; state.resultTeacherMode = state.teacherUnlocked; state.view = 'result'; render(); window.scrollTo(0,0); }
          };
        });
        const tl = document.getElementById('btn-teacher-login'); if (tl) tl.onclick = () => { state.pinError = ''; state.pinModalOpen = true; render(); };
        const tlk = document.getElementById('btn-teacher-lock'); if (tlk) tlk.onclick = () => { state.teacherUnlocked = false; render(); };
        const pc = document.getElementById('pin-cancel'); if (pc) pc.onclick = () => { state.pinModalOpen = false; render(); };
        const po = document.getElementById('pin-ok'); if (po) po.onclick = () => {
          const v = document.getElementById('pin-box')?.value?.trim();
          if (v === TEACHER_PIN) { playTing(); state.teacherUnlocked = true; state.pinModalOpen = false; state.pinError = ''; render(); }
          else { playSiren(); state.pinError = 'PIN Guru salah!'; render(); }
        };
        const pr = document.getElementById('btn-print-recap'); if (pr) pr.onclick = () => window.print();
        const dl = document.getElementById('btn-dl-recap'); if (dl) dl.onclick = () => downloadHtml('rekap-nilai-ekonomi.html', buildRecapHtml());
      }
      else if (state.view === 'exam') {
        const q = state.questions[state.currentIndex];
        const ans = state.answers[q.id];
        let inputHtml = '';
        if (q.type === 'pg' && q.options) {
          inputHtml = q.options.map(o => '<button class="opt-btn '+(ans===o.id?'selected':'')+'" data-opt="'+esc(o.id)+'"><span class="opt-badge">'+esc(o.id)+'</span><span>'+esc(o.text)+'</span></button>').join('');
        } else if (q.type === 'pgk' && q.options) {
          const sel = Array.isArray(ans) ? ans : [];
          inputHtml = '<p style="font-size:12px;font-weight:700;color:#BE185D;margin:0 0 8px;">Pilih lebih dari satu pernyataan yang tepat!</p>' +
            q.options.map(o => '<button class="opt-btn '+(sel.includes(o.id)?'selected-pink':'')+'" data-optk="'+esc(o.id)+'"><span class="opt-badge">'+(sel.includes(o.id)?'✓':esc(o.id))+'</span><span>'+esc(o.text)+'</span></button>').join('');
        } else if (q.type === 'bs') {
          inputHtml = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">' +
            ['Benar','Salah'].map(c => '<button class="btn '+(ans===c?(c==='Benar'?'btn-mint':'btn-danger'):'btn-ghost')+'" style="padding:18px;font-size:16px;" data-bs="'+c+'">'+c+'</button>').join('') + '</div>';
        } else {
          inputHtml = '<input id="isian-box" class="field" value="'+esc(typeof ans==='string'?ans:'')+'" placeholder="Ketik jawaban singkat (1 kata/angka)..." />';
        }

        const navHtml = state.questions.map((item, idx) => {
          const v = state.answers[item.id];
          const filled = Array.isArray(v) ? v.length > 0 : (typeof v === 'string' && v.trim().length > 0);
          return '<button class="num-btn '+(idx===state.currentIndex?'current':filled?'filled':'')+'" data-jump="'+idx+'">'+(idx+1)+'</button>';
        }).join('');

        root.innerHTML =
          '<header class="topbar"><div class="topbar-inner">' +
            '<div><strong>Soal '+(state.currentIndex+1)+' / '+state.questions.length+'</strong> · '+esc(state.studentName)+' ('+esc(state.studentClass)+')</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              '<span class="tabular-nums" style="padding:7px 12px;border-radius:12px;background:#FFE4E6;color:#9F1239;font-weight:800;font-size:12px;">Pelanggaran: '+state.violations+'/3</span>' +
              '<span id="exam-timer" class="tabular-nums" style="padding:7px 12px;border-radius:12px;background:#FEF3C7;color:#92400E;font-weight:800;font-size:14px;">'+fmtTime(state.secondsLeft)+'</span>' +
              '<button id="mute-btn" class="btn btn-ghost">'+(state.muted?'🔇':'🔊')+'</button>' +
            '</div>' +
          '</div></header>' +
          '<div class="wrap exam-grid">' +
            '<div class="card" style="border-color:#BAE6FD;">' +
              '<div style="font-size:12px;font-weight:700;color:#0369A1;margin-bottom:10px;">'+esc(q.topicName)+' · '+q.type.toUpperCase()+'</div>' +
              (q.contextBody ? '<div style="background:#FEFCE8;border:1px solid #FDE68A;border-radius:14px;padding:12px;font-size:13px;margin-bottom:12px;white-space:pre-line;">'+esc(q.contextBody)+'</div>' : '') +
              renderVisual(q.visual) +
              '<div style="font-size:16px;font-weight:700;margin-bottom:16px;white-space:pre-line;">'+esc(q.prompt)+'</div>' +
              inputHtml +
              '<div style="display:flex;justify-content:space-between;margin-top:20px;padding-top:14px;border-top:1px solid #E2E8F0;">' +
                '<button id="btn-prev" class="btn btn-ghost" '+(state.currentIndex===0?'disabled':'')+'>← Sebelumnya</button>' +
                (state.currentIndex < state.questions.length - 1
                  ? '<button id="btn-next" class="btn btn-sky">Berikutnya →</button>'
                  : '<button id="btn-finish" class="btn btn-mint">Kumpulkan Ujian</button>') +
              '</div>' +
            '</div>' +
            '<div style="display:flex;flex-direction:column;gap:16px;">' +
              '<div class="card" style="background:#FEFCE8;border-color:#FDE047;text-align:center;">'+mascotSvg(state.mascotMood, 95)+'<div style="font-size:12px;font-weight:600;margin-top:6px;">'+esc(state.mascotCaption)+'</div></div>' +
              '<div class="card"><div style="font-size:13px;font-weight:700;margin-bottom:10px;">Peta Soal</div><div class="nav-grid">'+navHtml+'</div><button id="btn-finish-side" class="btn btn-mint" style="width:100%;margin-top:14px;">Selesai &amp; Hitung Nilai</button></div>' +
            '</div>' +
          '</div>' +
          (state.warningOpen ? '<div class="modal-backdrop"><div class="modal-box">'+mascotSvg('panic',115)+'<h2 style="color:#BE123C;margin:8px 0;">PERINGATAN PELANGGARAN KE-'+state.violations+'/3!</h2><p style="font-size:14px;">'+esc(state.lastWarningMsg)+'. Jangan keluar layar atau nilai kena tilang polisi ekonomi!</p><button id="btn-resume-fs" class="btn btn-amber" style="width:100%;padding:14px;font-size:15px;">Kembali ke Layar Penuh & Lanjut!</button></div></div>' : '');

        document.getElementById('mute-btn').onclick = () => { state.muted = !state.muted; render(); };
        document.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => { playTing(); state.answers[q.id] = b.getAttribute('data-opt'); state.mascotMood='happy'; render(); });
        document.querySelectorAll('[data-optk]').forEach(b => b.onclick = () => {
          playTing();
          const cur = Array.isArray(state.answers[q.id]) ? state.answers[q.id].slice() : [];
          const id = b.getAttribute('data-optk');
          state.answers[q.id] = cur.includes(id) ? cur.filter(x=>x!==id) : cur.concat([id]);
          state.mascotMood='thinking'; render();
        });
        document.querySelectorAll('[data-bs]').forEach(b => b.onclick = () => { playTing(); state.answers[q.id] = b.getAttribute('data-bs'); render(); });
        const ib = document.getElementById('isian-box'); if (ib) ib.oninput = e => { state.answers[q.id] = e.target.value; };
        document.getElementById('btn-prev').onclick = () => { if (state.currentIndex>0) { state.currentIndex--; render(); } };
        const bn = document.getElementById('btn-next'); if (bn) bn.onclick = () => { state.currentIndex++; render(); };
        const bf = document.getElementById('btn-finish'); if (bf) bf.onclick = () => gradeAndFinish(false);
        document.getElementById('btn-finish-side').onclick = () => gradeAndFinish(false);
        document.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => { state.currentIndex = Number(b.getAttribute('data-jump')); render(); });
        const br = document.getElementById('btn-resume-fs'); if (br) br.onclick = () => { state.warningOpen = false; state.mascotMood='happy'; requestFs(); render(); };
      }
      else if (state.view === 'result' && state.result) {
        const r = state.result;
        const isTeacher = state.resultTeacherMode;
        const banner = r.disqualified
          ? '<div class="card" style="background:#FFF1F2;border-color:#E11D48;text-align:center;">'+mascotSvg('cry',115)+'<h1 style="color:#9F1239;margin-top:8px;">DISKUALIFIKASI KARENA KEBANYAKAN JALAN-JALAN! 🚓</h1><p>Tercatat '+r.violationsCount+' pelanggaran layar.</p>'+(!isTeacher?'<button id="btn-retry" class="btn btn-amber no-print">Kerjakan Ulang (Demi Harga Diri!)</button>':'')+'</div>'
          : !r.passed
            ? '<div class="card" style="background:#FFFBEB;border-color:#F59E0B;text-align:center;">'+mascotSvg('cry',115)+'<h1 style="color:#92400E;margin-top:8px;">Skor '+r.score+' (&lt; KKM 78) — Neraca Masih Defisit!</h1><p>Ayo acak ulang soal & pilihan A/B/C/D/E biar makin paham konsepnya!</p>'+(!isTeacher?'<button id="btn-retry" class="btn btn-pink no-print">Kerjakan Ulang (Demi Harga Diri!)</button>':'')+'</div>'
            : '<div class="card" style="background:#ECFDF5;border-color:#10B981;text-align:center;">'+mascotSvg('party',120)+'<h1 style="color:#065F46;margin-top:8px;">LULUS! SERTIFIKAT KELULUSAN EKONOMI 🎉</h1><p><strong>'+esc(r.studentName)+' ('+esc(r.studentClass)+')</strong> · '+esc(r.packageTitle)+' · Skor: <strong>'+r.score+'/100</strong> · Pelanggaran: <strong>'+r.violationsCount+'x</strong> · '+esc(fmtDate(r.submittedAtIso))+'</p></div>';

        const list = isTeacher ? r.breakdown.map((b, i) => (
          '<div class="card" style="margin-top:14px;">' +
            '<div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:8px;"><span>Soal #'+(i+1)+' · '+esc(b.question.topicName)+'</span><span>'+esc(b.status.toUpperCase())+' ('+b.earnedPoints+'/'+b.maxPoints+')</span></div>' +
            renderVisual(b.question.visual) +
            '<p style="font-weight:600;white-space:pre-line;">'+esc(b.question.prompt)+'</p>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:13px;margin:10px 0;">' +
              '<div style="background:#F8FAFC;padding:10px;border-radius:10px;"><strong>Jawaban Siswa:</strong><br/>'+esc(b.studentAnswerDisplay)+'</div>' +
              '<div style="background:#ECFDF5;padding:10px;border-radius:10px;"><strong>Kunci Benar:</strong><br/>'+esc(b.correctAnswerDisplay)+'</div>' +
            '</div>' +
            '<div style="font-size:12.5px;color:#334155;"><strong>Pembahasan:</strong> '+esc(b.question.explanation)+'</div>' +
          '</div>'
        )).join('') : '';

        root.innerHTML =
          '<div class="wrap">' +
            '<div class="no-print" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:16px;">' +
              '<button id="btn-home" class="btn btn-ghost">← Beranda</button>' +
              '<div style="display:flex;gap:8px;"><button id="btn-print" class="btn btn-sky">Cetak / Simpan PDF</button><button id="btn-dl" class="btn btn-mint">'+(isTeacher?'Unduh Laporan Guru (.HTML)':'Unduh Hasil Akhir (.HTML)')+'</button></div>' +
            '</div>' +
            banner +
            '<div class="card" style="margin-top:16px;">' +
              '<h2>Hasil Akhir · '+esc(r.studentName)+' ('+esc(r.studentClass)+') · Skor: '+r.score+'/100</h2>' +
              '<div class="stat-grid">' +
                '<div class="stat-box"><div style="font-size:11px;">Total Poin</div><strong>'+r.earnedPoints+'/'+r.maxPoints+'</strong></div>' +
                '<div class="stat-box"><div style="font-size:11px;">Benar Sempurna</div><strong>'+r.counts.correct+'</strong></div>' +
                '<div class="stat-box"><div style="font-size:11px;">Benar Sebagian</div><strong>'+r.counts.partial+'</strong></div>' +
                '<div class="stat-box"><div style="font-size:11px;">Salah</div><strong>'+r.counts.wrong+'</strong></div>' +
                '<div class="stat-box"><div style="font-size:11px;">Kosong</div><strong>'+r.counts.blank+'</strong></div>' +
                '<div class="stat-box"><div style="font-size:11px;">Durasi / Pelanggaran</div><strong>'+fmtTime(r.durationSeconds)+' · '+r.violationsCount+'x</strong></div>' +
              '</div>' +
              (!isTeacher ? '<p style="margin:14px 0 0;font-size:12px;color:#64748B;text-align:center;">Kunci jawaban & pembahasan soal hanya dapat dibuka oleh Guru melalui Mode Guru.</p>' : '') +
            '</div>' +
            list +
          '</div>';

        document.getElementById('btn-home').onclick = () => { state.view = 'home'; render(); };
        document.getElementById('btn-print').onclick = () => window.print();
        document.getElementById('btn-dl').onclick = () => downloadHtml('hasil-'+r.studentName.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.html', buildStudentHtml(r, isTeacher));
        const br = document.getElementById('btn-retry');
        if (br) br.onclick = () => {
          const pkg = DATA.packages.find(p => p.id === r.packageId);
          if (pkg) startExam(pkg, true);
        };
      }
    }

    render();
  })();
  </script>
</body>
</html>`;

fs.writeFileSync(outFile, html, 'utf-8');
console.log(`Generated standalone file at ${outFile} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);
