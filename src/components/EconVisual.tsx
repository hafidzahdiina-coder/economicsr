import React from 'react';
import { QuestionVisual } from '../types/exam';

interface EconVisualProps {
  visual: QuestionVisual;
  compact?: boolean;
}

export const EconVisual: React.FC<EconVisualProps> = ({ visual, compact = false }) => {
  if (visual.type === 'table' && visual.table) {
    return (
      <div className="my-3 rounded-2xl border border-sky-200 bg-white overflow-hidden">
        {visual.title && (
          <div className="px-4 py-2 bg-sky-50 border-b border-sky-100 text-xs font-semibold text-sky-900">
            {visual.title}
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {visual.table.headers.map((h, idx) => (
                  <th
                    key={idx}
                    className={`px-4 py-2.5 font-semibold text-slate-700 ${idx > 0 ? 'text-right' : ''}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visual.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-slate-100 last:border-b-0 even:bg-slate-50/50">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-2 text-slate-800 ${cIdx > 0 ? 'text-right font-mono tabular-nums font-medium' : ''}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  const maxW = compact ? 'max-w-md' : 'max-w-lg';

  return (
    <div className={`my-3 rounded-2xl border border-amber-200 bg-white p-3.5 ${maxW}`}>
      {visual.title && (
        <div className="text-xs font-semibold text-slate-700 mb-2 text-center">
          {visual.title}
        </div>
      )}

      {visual.type === 'supply-curve-x5' && (
        <svg viewBox="0 0 360 220" className="w-full h-auto" role="img" aria-label="Kurva Penawaran">
          {/* Grid */}
          <line x1="50" y1="20" x2="50" y2="185" stroke="#334155" strokeWidth="2" />
          <line x1="50" y1="185" x2="335" y2="185" stroke="#334155" strokeWidth="2" />
          <text x="20" y="25" fontSize="12" fontWeight="700" fill="#0F172A">P (Rp)</text>
          <text x="315" y="205" fontSize="12" fontWeight="700" fill="#0F172A">Q (Unit)</text>

          {/* Dashed guides */}
          <line x1="50" y1="125" x2="170" y2="125" stroke="#94A3B8" strokeDasharray="4 4" />
          <line x1="170" y1="125" x2="170" y2="185" stroke="#94A3B8" strokeDasharray="4 4" />
          <line x1="50" y1="55" x2="275" y2="55" stroke="#94A3B8" strokeDasharray="4 4" />
          <line x1="275" y1="55" x2="275" y2="185" stroke="#94A3B8" strokeDasharray="4 4" />

          {/* Supply Line */}
          <line x1="95" y1="177" x2="305" y2="35" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <text x="292" y="30" fontSize="12" fontWeight="700" fill="#0284C7">Kurva S</text>

          {/* Points */}
          <circle cx="170" cy="125" r="5.5" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
          <circle cx="275" cy="55" r="5.5" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />

          {/* Axis Labels */}
          <text x="26" y="129" fontSize="11" className="tabular-nums" fill="#334155">20</text>
          <text x="26" y="59" fontSize="11" className="tabular-nums" fill="#334155">40</text>
          <text x="163" y="202" fontSize="11" className="tabular-nums" fill="#334155">50</text>
          <text x="268" y="202" fontSize="11" className="tabular-nums" fill="#334155">90</text>
          <text x="178" y="138" fontSize="10.5" fontWeight="600" fill="#0F172A">(50, 20)</text>
          <text x="225" y="48" fontSize="10.5" fontWeight="600" fill="#0F172A">(90, 40)</text>
        </svg>
      )}

      {visual.type === 'equilibrium-x6' && (
        <svg viewBox="0 0 360 225" className="w-full h-auto" role="img" aria-label="Kurva Keseimbangan Pasar">
          <line x1="50" y1="20" x2="50" y2="190" stroke="#334155" strokeWidth="2" />
          <line x1="50" y1="190" x2="335" y2="190" stroke="#334155" strokeWidth="2" />
          <text x="18" y="24" fontSize="12" fontWeight="700" fill="#0F172A">P</text>
          <text x="322" y="208" fontSize="12" fontWeight="700" fill="#0F172A">Q</text>

          {/* Pd: P = -0.5Q + 15 => (0,15) to (30,0) */}
          <line x1="50" y1="40" x2="305" y2="190" stroke="#EC4899" strokeWidth="3" />
          <text x="262" y="156" fontSize="11.5" fontWeight="700" fill="#DB2777">D (Pd)</text>

          {/* Ps: P = 0.5Q - 5 => (10,0) to (30,10) */}
          <line x1="135" y1="190" x2="305" y2="90" stroke="#0284C7" strokeWidth="3" />
          <text x="285" y="84" fontSize="11.5" fontWeight="700" fill="#0284C7">S (Ps)</text>

          {/* Equilibrium (Q=20, P=5) -> x=220, y=140 */}
          <line x1="50" y1="140" x2="220" y2="140" stroke="#64748B" strokeDasharray="4 4" />
          <line x1="220" y1="140" x2="220" y2="190" stroke="#64748B" strokeDasharray="4 4" />
          <circle cx="220" cy="140" r="6" fill="#10B981" stroke="#0F172A" strokeWidth="2" />
          <text x="228" y="136" fontSize="11.5" fontWeight="700" fill="#047857">E (Qe, Pe)</text>

          <text x="28" y="44" fontSize="11" fill="#475569">15</text>
          <text x="25" y="144" fontSize="11" fontWeight="700" fill="#047857">Pe=?</text>
          <text x="128" y="206" fontSize="11" fill="#475569">10</text>
          <text x="210" y="206" fontSize="11" fontWeight="700" fill="#047857">Qe=?</text>
          <text x="298" y="206" fontSize="11" fill="#475569">30</text>
        </svg>
      )}

      {visual.type === 'equilibrium-x28' && (
        <svg viewBox="0 0 360 220" className="w-full h-auto" role="img" aria-label="Kurva Keseimbangan Pasar Jeruk">
          <line x1="50" y1="20" x2="50" y2="185" stroke="#334155" strokeWidth="2" />
          <line x1="50" y1="185" x2="335" y2="185" stroke="#334155" strokeWidth="2" />
          <text x="18" y="24" fontSize="12" fontWeight="700" fill="#0F172A">P</text>
          <text x="322" y="205" fontSize="12" fontWeight="700" fill="#0F172A">Q</text>

          {/* Qd = 6 - P */}
          <line x1="50" y1="35" x2="290" y2="185" stroke="#F97316" strokeWidth="3" />
          <text x="255" y="155" fontSize="11" fontWeight="700" fill="#EA580C">Qd = 6 - P</text>

          {/* Qs = 3 + 2P */}
          <line x1="170" y1="185" x2="310" y2="65" stroke="#0EA5E9" strokeWidth="3" />
          <text x="248" y="56" fontSize="11" fontWeight="700" fill="#0284C7">Qs = 3 + 2P</text>

          {/* Intersection (Q=5, P=1) */}
          <line x1="50" y1="160" x2="250" y2="160" stroke="#94A3B8" strokeDasharray="4 4" />
          <line x1="250" y1="160" x2="250" y2="185" stroke="#94A3B8" strokeDasharray="4 4" />
          <circle cx="250" cy="160" r="6" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
          <text x="258" y="156" fontSize="11" fontWeight="700" fill="#1E293B">E (Qe, Pe)</text>

          <text x="24" y="164" fontSize="11" fontWeight="700" fill="#0F172A">Pe</text>
          <text x="242" y="202" fontSize="11" fontWeight="700" fill="#0F172A">Qe</text>
          <text x="166" y="202" fontSize="10.5" fill="#64748B">3</text>
          <text x="286" y="202" fontSize="10.5" fill="#64748B">6</text>
        </svg>
      )}

      {visual.type === 'import-bar-x15' && (
        <svg viewBox="0 0 380 200" className="w-full h-auto" role="img" aria-label="Grafik Impor Baju Bekas">
          <line x1="48" y1="20" x2="48" y2="165" stroke="#334155" strokeWidth="1.5" />
          <line x1="48" y1="165" x2="360" y2="165" stroke="#334155" strokeWidth="1.5" />
          {[
            { label: '2021', val: 7, h: 4, x: 70, color: '#94A3B8' },
            { label: '2022', val: 12, h: 6, x: 130, color: '#94A3B8' },
            { label: '2023', val: 12, h: 6, x: 190, color: '#94A3B8' },
            { label: '2024', val: 3600, h: 125, x: 250, color: '#EC4899' },
            { label: 'Agt 2025', val: 1800, h: 63, x: 310, color: '#F59E0B' },
          ].map((b) => (
            <g key={b.label}>
              <rect x={b.x} y={165 - b.h} width="36" height={b.h} rx="4" fill={b.color} />
              <text x={b.x + 18} y={165 - b.h - 6} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">
                {b.val.toLocaleString('id-ID')} t
              </text>
              <text x={b.x + 18} y="182" textAnchor="middle" fontSize="11" fill="#334155">
                {b.label}
              </text>
            </g>
          ))}
        </svg>
      )}

      {visual.type === 'inequality-bar-xi14' && (
        <svg viewBox="0 0 400 160" className="w-full h-auto" role="img" aria-label="Perbandingan Kepemilikan Kekayaan Global">
          <line x1="145" y1="18" x2="145" y2="120" stroke="#334155" strokeWidth="1.5" />
          <line x1="145" y1="120" x2="375" y2="120" stroke="#334155" strokeWidth="1.5" />
          {/* 1% richest: 45% */}
          <text x="138" y="47" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#1E293B">1% orang terkaya</text>
          <rect x="145" y="28" width="198" height="28" rx="4" fill="#9333EA" />
          <text x="350" y="47" fontSize="12" fontWeight="700" fill="#1E293B">45%</text>
          {/* 50% poorest: 8% */}
          <text x="138" y="88" textAnchor="end" fontSize="11" fontWeight="600" fill="#1E293B">50% penduduk terendah</text>
          <rect x="145" y="72" width="35" height="28" rx="4" fill="#16A34A" />
          <text x="187" y="91" fontSize="12" fontWeight="700" fill="#1E293B">8%</text>

          {[0, 10, 20, 30, 40, 50].map((v) => {
            const x = 145 + v * 4.4;
            return (
              <g key={v}>
                <line x1={x} y1="120" x2={x} y2="125" stroke="#475569" />
                <text x={x} y="137" textAnchor="middle" fontSize="10" fill="#475569">{v}</text>
              </g>
            );
          })}
          <text x="260" y="153" textAnchor="middle" fontSize="10.5" fill="#475569">Persentase dari total kekayaan global (%)</text>
        </svg>
      )}

      {visual.type === 'ppc-curve' && (
        <svg viewBox="0 0 360 220" className="w-full h-auto" role="img" aria-label="Kurva Batas Kemungkinan Produksi">
          <line x1="55" y1="20" x2="55" y2="185" stroke="#334155" strokeWidth="2" />
          <line x1="55" y1="185" x2="330" y2="185" stroke="#334155" strokeWidth="2" />
          <text x="15" y="24" fontSize="11" fontWeight="700" fill="#0F172A">Barang Modal</text>
          <text x="242" y="206" fontSize="11" fontWeight="700" fill="#0F172A">Barang Konsumsi</text>

          <path d="M55 45 Q210 55 280 185" stroke="#0284C7" strokeWidth="3.5" fill="none" />
          {/* Point A */}
          <circle cx="145" cy="64" r="6" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
          <text x="155" y="62" fontSize="12" fontWeight="700" fill="#1E293B">A</text>
          {/* Point B */}
          <circle cx="222" cy="112" r="6" fill="#F472B6" stroke="#1E293B" strokeWidth="2" />
          <text x="232" y="110" fontSize="12" fontWeight="700" fill="#1E293B">B</text>
          {/* Arrow A -> B */}
          <path d="M156 72 Q195 82 212 103" stroke="#0F172A" strokeWidth="2" strokeDasharray="3 3" fill="none" />
          {/* Point C inside */}
          <circle cx="130" cy="145" r="5" fill="#94A3B8" />
          <text x="139" y="149" fontSize="10.5" fill="#475569">C (Tidak efisien)</text>
        </svg>
      )}

      {visual.type === 'circular-flow' && (
        <svg viewBox="0 0 380 220" className="w-full h-auto" role="img" aria-label="Diagram Circular Flow">
          <rect x="24" y="82" width="98" height="54" rx="12" fill="#FEF08A" stroke="#1E293B" strokeWidth="2.5" />
          <text x="73" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Rumah Tangga</text>
          <text x="73" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Konsumen (RTK)</text>

          <rect x="258" y="82" width="98" height="54" rx="12" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.5" />
          <text x="307" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Rumah Tangga</text>
          <text x="307" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Produsen (RTP)</text>

          <rect x="142" y="16" width="96" height="36" rx="10" fill="#A7F3D0" stroke="#1E293B" strokeWidth="2" />
          <text x="190" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">Pemerintah</text>

          <rect x="142" y="168" width="96" height="36" rx="10" fill="#FBCFE8" stroke="#1E293B" strokeWidth="2" />
          <text x="190" y="190" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">Luar Negeri</text>

          {/* Arus 3: Faktor Produksi RTK -> RTP */}
          <path d="M124 96 Q190 66 254 96" stroke="#0284C7" strokeWidth="2.5" fill="none" />
          <polygon points="256,97 247,91 249,100" fill="#0284C7" />
          <text x="190" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0284C7">
            3. Pasar Faktor Produksi →
          </text>

          {/* Arus Barang RTP -> RTK */}
          <path d="M256 124 Q190 152 126 124" stroke="#EC4899" strokeWidth="2.5" fill="none" />
          <polygon points="124,123 133,120 131,129" fill="#EC4899" />
          <text x="190" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#DB2777">
            ← Barang &amp; Jasa
          </text>
        </svg>
      )}

      {visual.type === 'elasticity-curve' && (
        <svg viewBox="0 0 360 215" className="w-full h-auto" role="img" aria-label="Kurva Elastisitas Permintaan">
          <line x1="50" y1="20" x2="50" y2="180" stroke="#334155" strokeWidth="2" />
          <line x1="50" y1="180" x2="330" y2="180" stroke="#334155" strokeWidth="2" />
          <text x="20" y="24" fontSize="12" fontWeight="700" fill="#0F172A">P</text>
          <text x="318" y="198" fontSize="12" fontWeight="700" fill="#0F172A">Q</text>

          <line x1="50" y1="65" x2="290" y2="65" stroke="#94A3B8" strokeDasharray="4 4" />
          <line x1="50" y1="125" x2="290" y2="125" stroke="#94A3B8" strokeDasharray="4 4" />
          <text x="25" y="69" fontSize="11" fontWeight="700" fill="#334155">P₂</text>
          <text x="25" y="129" fontSize="11" fontWeight="700" fill="#334155">P₁</text>

          {/* D1 steep (inelastic) */}
          <line x1="110" y1="35" x2="145" y2="170" stroke="#0284C7" strokeWidth="3.5" />
          <text x="148" y="168" fontSize="12" fontWeight="700" fill="#0284C7">D₁</text>

          {/* D2 flat (elastic) */}
          <line x1="90" y1="55" x2="305" y2="150" stroke="#EC4899" strokeWidth="3.5" />
          <text x="306" y="152" fontSize="12" fontWeight="700" fill="#DB2777">D₂</text>
        </svg>
      )}

      {visual.type === 'lorenz-curve' && (
        <svg viewBox="0 0 340 220" className="w-full h-auto" role="img" aria-label="Kurva Lorenz">
          <rect x="60" y="25" width="160" height="160" fill="#F8FAFC" stroke="#334155" strokeWidth="2" />
          {/* Perfect equality line */}
          <line x1="60" y1="185" x2="220" y2="25" stroke="#10B981" strokeWidth="2.5" strokeDasharray="5 4" />
          <text x="228" y="34" fontSize="10.5" fontWeight="700" fill="#047857">Garis Pemerataan</text>

          {/* Curve A */}
          <path d="M60 185 Q150 155 220 25" stroke="#0284C7" strokeWidth="3" fill="none" />
          <text x="135" y="124" fontSize="11.5" fontWeight="700" fill="#0284C7">Kurva A</text>

          {/* Curve B */}
          <path d="M60 185 Q195 180 220 25" stroke="#EC4899" strokeWidth="3" fill="none" />
          <text x="195" y="166" fontSize="11.5" fontWeight="700" fill="#DB2777">Kurva B</text>

          <text x="140" y="205" textAnchor="middle" fontSize="10.5" fill="#334155">% Kumulatif Penduduk</text>
          <text x="28" y="110" textAnchor="middle" fontSize="10.5" fill="#334155" transform="rotate(-90 28 110)">% Pendapatan</text>
        </svg>
      )}

      {visual.type === 'growth-inflation-chart' && (
        <svg viewBox="0 0 380 205" className="w-full h-auto" role="img" aria-label="Grafik Pertumbuhan PDB vs Inflasi">
          <line x1="50" y1="20" x2="50" y2="165" stroke="#334155" strokeWidth="1.5" />
          <line x1="50" y1="165" x2="355" y2="165" stroke="#334155" strokeWidth="1.5" />
          {[
            { yr: '2022', gdp: 4.8, inf: 4.2, x: 75 },
            { yr: '2023', gdp: 5.0, inf: 3.1, x: 145 },
            { yr: '2024', gdp: 5.3, inf: 2.4, x: 215 },
            { yr: '2025', gdp: 5.1, inf: 2.8, x: 285 },
          ].map((d) => (
            <g key={d.yr}>
              <rect x={d.x} y={165 - d.gdp * 22} width="22" height={d.gdp * 22} rx="3" fill="#0EA5E9" />
              <text x={d.x + 11} y={165 - d.gdp * 22 - 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0369A1">
                {d.gdp}%
              </text>
              <rect x={d.x + 26} y={165 - d.inf * 22} width="22" height={d.inf * 22} rx="3" fill="#F43F5E" />
              <text x={d.x + 37} y={165 - d.inf * 22 - 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#BE123C">
                {d.inf}%
              </text>
              <text x={d.x + 24} y="182" textAnchor="middle" fontSize="11" fill="#334155">{d.yr}</text>
            </g>
          ))}
          <rect x="85" y="190" width="10" height="10" rx="2" fill="#0EA5E9" />
          <text x="100" y="199" fontSize="10.5" fill="#334155">Pertumbuhan PDB Riil</text>
          <rect x="225" y="190" width="10" height="10" rx="2" fill="#F43F5E" />
          <text x="240" y="199" fontSize="10.5" fill="#334155">Laju Inflasi</text>
        </svg>
      )}
    </div>
  );
};
