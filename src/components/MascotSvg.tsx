import React from 'react';

export type MascotMood = 'happy' | 'thinking' | 'panic' | 'cry' | 'party';

interface MascotSvgProps {
  mood: MascotMood;
  size?: number;
  className?: string;
  caption?: string;
}

export const MascotSvg: React.FC<MascotSvgProps> = ({
  mood,
  size = 110,
  className = '',
  caption,
}) => {
  const animClass =
    mood === 'panic'
      ? 'animate-mascot-panic'
      : mood === 'party'
        ? 'animate-mascot-party'
        : mood === 'happy'
          ? 'animate-mascot-happy'
          : '';

  return (
    <div className={`inline-flex flex-col items-center gap-1.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 140 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={animClass}
        role="img"
        aria-label={`Maskot Si Koin Cuan ekspresi ${mood}`}
      >
        {/* Ground Shadow */}
        <ellipse cx="70" cy="129" rx="36" ry="7" fill="#CBD5E1" opacity="0.55" />

        {/* Party Hat */}
        {mood === 'party' && (
          <g>
            <polygon points="70,6 50,36 90,36" fill="#F472B6" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="70" cy="6" r="5" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
            <line x1="59" y1="22" x2="81" y2="22" stroke="#FEF08A" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {/* Arms */}
        {mood === 'party' ? (
          <g>
            <path d="M24 76 C12 58, 16 44, 24 42" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            <path d="M116 76 C128 58, 124 44, 116 42" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          </g>
        ) : mood === 'panic' ? (
          <g>
            <path d="M24 76 C10 66, 12 52, 22 50" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            <path d="M116 76 C130 66, 128 52, 118 50" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <path d="M24 80 C16 86, 18 96, 28 96" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            <path d="M116 80 C124 86, 122 96, 112 96" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {/* Feet */}
        <path d="M52 118 L48 126" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M88 118 L92 126" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />

        {/* Outer Gold Coin Body */}
        <circle cx="70" cy="76" r="46" fill="#FDE047" stroke="#1E293B" strokeWidth="4" />
        <circle cx="70" cy="76" r="38" fill="#FEF08A" stroke="#EAB308" strokeWidth="2.5" strokeDasharray="5 4" />

        {/* Subtle Rp Crown Mark */}
        <text
          x="70"
          y="46"
          textAnchor="middle"
          fill="#CA8A04"
          fontSize="11"
          fontWeight="800"
          fontFamily="Outfit, sans-serif"
        >
          Rp
        </text>

        {/* Cheeks */}
        <ellipse cx="44" cy="84" rx="6" ry="3.5" fill="#FB7185" opacity="0.65" />
        <ellipse cx="96" cy="84" rx="6" ry="3.5" fill="#FB7185" opacity="0.65" />

        {/* Eyes & Eyebrows by Mood */}
        {mood === 'happy' && (
          <g>
            <circle cx="53" cy="72" r="6.5" fill="#1E293B" />
            <circle cx="55" cy="70" r="2.3" fill="#FFFFFF" />
            <circle cx="87" cy="72" r="6.5" fill="#1E293B" />
            <circle cx="89" cy="70" r="2.3" fill="#FFFFFF" />
            {/* Smile */}
            <path d="M56 88 Q70 100 84 88" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            {/* Sparkles */}
            <path d="M114 34 L117 40 L123 43 L117 46 L114 52 L111 46 L105 43 L111 40 Z" fill="#38BDF8" />
          </g>
        )}

        {mood === 'thinking' && (
          <g>
            <path d="M45 62 Q53 58 60 63" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M80 60 Q88 54 96 59" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="53" cy="72" r="5.5" fill="#1E293B" />
            <circle cx="54.5" cy="70" r="2" fill="#FFFFFF" />
            <circle cx="87" cy="71" r="5.5" fill="#1E293B" />
            <circle cx="88.5" cy="69" r="2" fill="#FFFFFF" />
            <path d="M60 90 Q70 87 80 91" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
            <text x="112" y="42" fill="#0284C7" fontSize="20" fontWeight="800">?</text>
          </g>
        )}

        {mood === 'panic' && (
          <g>
            {/* Huge bulging eyes */}
            <circle cx="52" cy="71" r="11" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <circle cx="52" cy="71" r="3.5" fill="#1E293B" />
            <circle cx="88" cy="71" r="11" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <circle cx="88" cy="71" r="3.5" fill="#1E293B" />
            {/* Raised panic brows */}
            <path d="M42 56 Q52 50 61 56" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <path d="M79 56 Q88 50 98 56" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            {/* Screaming O mouth */}
            <ellipse cx="70" cy="93" rx="8" ry="10" fill="#FB7185" stroke="#1E293B" strokeWidth="3" />
            {/* Sweat drop */}
            <path d="M106 46 C106 46, 114 57, 106 62 C98 57, 106 46, 106 46 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
          </g>
        )}

        {mood === 'cry' && (
          <g>
            {/* Tear waterfalls */}
            <path d="M46 76 L43 108 Q49 112 55 108 L58 76 Z" fill="#7DD3FC" opacity="0.85" />
            <path d="M82 76 L79 108 Q85 112 91 108 L94 76 Z" fill="#7DD3FC" opacity="0.85" />
            {/* Squeezed crying eyes */}
            <path d="M44 74 Q52 67 60 74" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M80 74 Q88 67 96 74" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            {/* Sad wavy mouth */}
            <path d="M56 96 Q70 84 84 96" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        )}

        {mood === 'party' && (
          <g>
            {/* Cool shades */}
            <rect x="38" y="63" width="26" height="15" rx="4" fill="#0F172A" stroke="#1E293B" strokeWidth="2.5" />
            <rect x="76" y="63" width="26" height="15" rx="4" fill="#0F172A" stroke="#1E293B" strokeWidth="2.5" />
            <line x1="64" y1="69" x2="76" y2="69" stroke="#1E293B" strokeWidth="3" />
            <line x1="43" y1="67" x2="50" y2="74" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
            <line x1="81" y1="67" x2="88" y2="74" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
            {/* Big joyful grin */}
            <path d="M54 86 Q70 103 86 86 Z" fill="#FB7185" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
            {/* Confetti bits */}
            <circle cx="18" cy="36" r="4" fill="#34D399" />
            <rect x="116" y="30" width="7" height="7" rx="1.5" fill="#F472B6" transform="rotate(20 116 30)" />
            <circle cx="122" cy="60" r="3.5" fill="#38BDF8" />
          </g>
        )}
      </svg>
      {caption && (
        <span className="text-xs font-semibold text-slate-600 text-center max-w-[200px] leading-snug">
          {caption}
        </span>
      )}
    </div>
  );
};
