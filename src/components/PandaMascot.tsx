import React from 'react';

export type PandaMood = 'idle' | 'listening' | 'happy' | 'sad' | 'victory';

interface PandaMascotProps {
  mood: PandaMood;
  message: string;
}

export const PandaMascot: React.FC<PandaMascotProps> = ({ mood, message }) => {
  const animClass =
    mood === 'happy' || mood === 'victory'
      ? 'animate-panda-hop'
      : mood === 'sad'
        ? 'animate-panda-wobble'
        : 'animate-float-slow';

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      {/* Speech Bubble */}
      <div
        className={`relative rounded-2xl px-4 py-3 text-sm sm:text-base font-medium leading-snug text-center shadow-sm border-2 transition-colors duration-200 max-w-xs w-full ${
          mood === 'happy' || mood === 'victory'
            ? 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]'
            : mood === 'sad'
              ? 'bg-[#FFF1F2] border-[#FDA4AF] text-[#9F1239]'
              : mood === 'listening'
                ? 'bg-[#EFF6FF] border-[#93C5FD] text-[#1E40AF]'
                : 'bg-white border-[#CBE5D2] text-[#1B3328]'
        }`}
      >
        <p className="m-0">{message}</p>
        <div
          className={`absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 border-r-2 border-b-2 ${
            mood === 'happy' || mood === 'victory'
              ? 'bg-[#ECFDF5] border-[#6EE7B7]'
              : mood === 'sad'
                ? 'bg-[#FFF1F2] border-[#FDA4AF]'
                : mood === 'listening'
                  ? 'bg-[#EFF6FF] border-[#93C5FD]'
                  : 'bg-white border-[#CBE5D2]'
          }`}
        />
      </div>

      {/* Panda Explorer SVG */}
      <div className={`relative w-40 h-40 sm:w-44 sm:h-44 select-none ${animClass}`}>
        <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-md" aria-label="แพนด้าน้อยนักสำรวจ">
          {/* Ground shadow */}
          <ellipse cx="110" cy="202" rx="54" ry="10" fill="#A7D7B8" opacity="0.55" />

          {/* Celebration stars when happy/victory */}
          {(mood === 'happy' || mood === 'victory') && (
            <g>
              <path
                d="M28 52 L32 60 L40 61 L34 67 L36 75 L28 71 L20 75 L22 67 L16 61 L24 60 Z"
                fill="#FBBF24"
              />
              <path
                d="M190 46 L193 53 L200 54 L195 59 L196 66 L190 62 L184 66 L185 59 L180 54 L187 53 Z"
                fill="#F59E0B"
              />
              <circle cx="42" cy="108" r="4" fill="#34D399" />
              <circle cx="182" cy="104" r="4" fill="#60A5FA" />
            </g>
          )}

          {/* Listening music waves */}
          {mood === 'listening' && (
            <g fill="none" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round">
              <path d="M180 78 C188 86, 188 98, 180 106" />
              <path d="M190 70 C202 82, 202 102, 190 114" opacity="0.7" />
              <circle cx="34" cy="70" r="4" fill="#3B82F6" stroke="none" />
              <path d="M38 70 L38 52 L50 48 L50 64" />
              <circle cx="46" cy="64" r="4" fill="#3B82F6" stroke="none" />
            </g>
          )}

          {/* Body */}
          <ellipse cx="110" cy="158" rx="46" ry="40" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
          {/* Dark shoulder band */}
          <path
            d="M67 146 C76 126, 144 126, 153 146 C148 160, 134 156, 110 156 C86 156, 72 160, 67 146 Z"
            fill="#27303F"
          />

          {/* Explorer Scarf / Neckerchief */}
          <path
            d="M84 134 Q110 148 136 134 L126 152 Q110 158 94 152 Z"
            fill="#F97316"
            stroke="#1E293B"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="110" cy="144" r="5" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.2" />

          {/* Left Arm */}
          {mood === 'happy' || mood === 'victory' ? (
            <g transform="rotate(-38 66 138)">
              <ellipse cx="52" cy="126" rx="14" ry="24" fill="#27303F" stroke="#1E293B" strokeWidth="3" />
              <ellipse cx="50" cy="109" rx="7" ry="6" fill="#FDA4AF" opacity="0.6" />
            </g>
          ) : (
            <g transform="rotate(18 68 144)">
              <ellipse cx="62" cy="158" rx="14" ry="22" fill="#27303F" stroke="#1E293B" strokeWidth="3" />
            </g>
          )}

          {/* Right Arm */}
          {mood === 'happy' || mood === 'victory' ? (
            <g transform="rotate(38 154 138)">
              <ellipse cx="168" cy="126" rx="14" ry="24" fill="#27303F" stroke="#1E293B" strokeWidth="3" />
              <ellipse cx="170" cy="109" rx="7" ry="6" fill="#FDA4AF" opacity="0.6" />
            </g>
          ) : (
            <g transform="rotate(-18 152 144)">
              <ellipse cx="158" cy="158" rx="14" ry="22" fill="#27303F" stroke="#1E293B" strokeWidth="3" />
            </g>
          )}

          {/* Explorer Flag in Victory */}
          {mood === 'victory' && (
            <g>
              <line x1="176" y1="68" x2="176" y2="132" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
              <path d="M178 70 L208 80 L178 92 Z" fill="#10B981" stroke="#1E293B" strokeWidth="2.2" />
            </g>
          )}

          {/* Legs */}
          <ellipse cx="86" cy="191" rx="16" ry="12" fill="#27303F" stroke="#1E293B" strokeWidth="3" />
          <ellipse cx="134" cy="191" rx="16" ry="12" fill="#27303F" stroke="#1E293B" strokeWidth="3" />
          <ellipse cx="86" cy="193" rx="8" ry="5.5" fill="#FDA4AF" opacity="0.7" />
          <ellipse cx="134" cy="193" rx="8" ry="5.5" fill="#FDA4AF" opacity="0.7" />

          {/* Ears */}
          <circle cx="64" cy="64" r="19" fill="#27303F" stroke="#1E293B" strokeWidth="3" />
          <circle cx="156" cy="64" r="19" fill="#27303F" stroke="#1E293B" strokeWidth="3" />

          {/* Head */}
          <ellipse cx="110" cy="96" rx="52" ry="44" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />

          {/* Rosy Cheeks */}
          <ellipse cx="75" cy="110" rx="9" ry="5.5" fill="#FDA4AF" opacity="0.75" />
          <ellipse cx="145" cy="110" rx="9" ry="5.5" fill="#FDA4AF" opacity="0.75" />

          {/* Eye Patches */}
          <ellipse
            cx="87"
            cy="92"
            rx="15"
            ry="18"
            transform="rotate(-14 87 92)"
            fill="#27303F"
          />
          <ellipse
            cx="133"
            cy="92"
            rx="15"
            ry="18"
            transform="rotate(14 133 92)"
            fill="#27303F"
          />

          {/* Eyes by Mood */}
          {mood === 'happy' || mood === 'victory' ? (
            <g fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round">
              <path d="M80 92 Q87 83 94 92" />
              <path d="M126 92 Q133 83 140 92" />
            </g>
          ) : mood === 'sad' ? (
            <g>
              <path
                d="M80 86 L93 96 M93 86 L80 96"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M127 86 L140 96 M140 86 L127 96"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Cute sweat drop */}
              <path
                d="M158 78 C163 86, 163 92, 158 94 C153 92, 153 86, 158 78 Z"
                fill="#7DD3FC"
                stroke="#0284C7"
                strokeWidth="1.8"
              />
            </g>
          ) : (
            <g>
              <circle cx="88" cy="91" r="6.2" fill="#FFFFFF" />
              <circle cx="90" cy="89" r="3" fill="#1E293B" />
              <circle cx="86" cy="87" r="1.8" fill="#FFFFFF" />

              <circle cx="132" cy="91" r="6.2" fill="#FFFFFF" />
              <circle cx="130" cy="89" r="3" fill="#1E293B" />
              <circle cx="128" cy="87" r="1.8" fill="#FFFFFF" />
            </g>
          )}

          {/* Nose */}
          <ellipse cx="110" cy="104" rx="7" ry="4.8" fill="#1E293B" />

          {/* Mouth by Mood */}
          {mood === 'happy' || mood === 'victory' ? (
            <path
              d="M99 112 Q110 126 121 112 Z"
              fill="#FB7185"
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          ) : mood === 'sad' ? (
            <path
              d="M100 120 Q110 112 120 120"
              fill="none"
              stroke="#1E293B"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          ) : mood === 'listening' ? (
            <circle cx="110" cy="116" r="5" fill="#FB7185" stroke="#1E293B" strokeWidth="2.5" />
          ) : (
            <path
              d="M101 113 Q105.5 118 110 113 Q114.5 118 119 113"
              fill="none"
              stroke="#1E293B"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          )}

          {/* Explorer Safari Hat */}
          <g>
            {/* Hat Dome */}
            <path
              d="M72 56 C74 30, 146 30, 148 56 Z"
              fill="#FDE68A"
              stroke="#1E293B"
              strokeWidth="3"
            />
            {/* Hat Ribbon */}
            <path
              d="M73 50 Q110 58 147 50 L148 57 Q110 64 72 57 Z"
              fill="#10B981"
              stroke="#1E293B"
              strokeWidth="2.2"
            />
            {/* Hat Brim */}
            <ellipse
              cx="110"
              cy="58"
              rx="52"
              ry="10"
              fill="#FCD34D"
              stroke="#1E293B"
              strokeWidth="3"
            />
            {/* Bamboo Leaf Badge on Hat */}
            <ellipse
              cx="110"
              cy="43"
              rx="10"
              ry="5.5"
              transform="rotate(-15 110 43)"
              fill="#34D399"
              stroke="#1E293B"
              strokeWidth="2"
            />
            <line x1="103" y1="45" x2="117" y2="41" stroke="#065F46" strokeWidth="1.6" />
          </g>
        </svg>
      </div>
    </div>
  );
};
