import React from 'react';

export const ParkBackground: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden -z-10"
      aria-hidden="true"
    >
      {/* Soft Pastel Sky to Meadow Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #E3F5FF 0%, #EEFBF3 48%, #DCF5E4 100%)',
        }}
      />

      {/* Warm Pastel Sun */}
      <div className="absolute top-6 right-10 w-24 h-24 rounded-full bg-[#FEF08A] opacity-80 shadow-[0_0_60px_20px_rgba(254,240,138,0.65)]" />

      {/* Fluffy Clouds */}
      <svg
        viewBox="0 0 220 90"
        className="absolute top-8 left-[6%] w-40 opacity-85 animate-cloud-drift"
      >
        <path
          d="M35 72 H175 C192 72, 202 58, 198 44 C194 31, 179 24, 166 28 C159 12, 138 6, 122 14 C109 2, 84 4, 74 20 C56 18, 40 30, 38 46 C24 48, 18 62, 35 72 Z"
          fill="#FFFFFF"
        />
      </svg>

      <svg
        viewBox="0 0 220 90"
        className="absolute top-16 right-[18%] w-32 opacity-75 animate-cloud-drift"
        style={{ animationDelay: '-4s' }}
      >
        <path
          d="M35 72 H175 C192 72, 202 58, 198 44 C194 31, 179 24, 166 28 C159 12, 138 6, 122 14 C109 2, 84 4, 74 20 C56 18, 40 30, 38 46 C24 48, 18 62, 35 72 Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* Rolling Pastel Park Hills & Bamboo Grove */}
      <svg
        viewBox="0 0 1440 340"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-56 sm:h-72"
      >
        {/* Back Hill */}
        <path
          d="M0 160 Q360 70 740 150 T1440 130 L1440 340 L0 340 Z"
          fill="#C6EDD3"
        />
        {/* Front Hill */}
        <path
          d="M0 215 Q420 145 860 210 T1440 185 L1440 340 L0 340 Z"
          fill="#AEE5C0"
        />

        {/* Left Park Tree */}
        <rect x="64" y="135" width="16" height="80" rx="6" fill="#B4835A" />
        <circle cx="72" cy="115" r="42" fill="#7ED49E" />
        <circle cx="48" cy="130" r="28" fill="#6AC98E" />
        <circle cx="96" cy="128" r="28" fill="#8EE0AC" />

        {/* Right Bamboo Stalks */}
        <g fill="#5EC282">
          <rect x="1320" y="90" width="12" height="165" rx="4" />
          <rect x="1344" y="65" width="14" height="190" rx="4" fill="#4EB473" />
          <rect x="1370" y="110" width="11" height="145" rx="4" />
          <ellipse cx="1312" cy="115" rx="16" ry="6" transform="rotate(-24 1312 115)" />
          <ellipse cx="1364" cy="95" rx="18" ry="6" transform="rotate(22 1364 95)" />
          <ellipse cx="1386" cy="135" rx="16" ry="6" transform="rotate(18 1386 135)" />
        </g>

        {/* Little Pastel Flowers */}
        <g>
          <circle cx="210" cy="242" r="7" fill="#FDE047" />
          <circle cx="210" cy="242" r="3" fill="#F97316" />

          <circle cx="340" cy="264" r="6" fill="#F9A8D4" />
          <circle cx="340" cy="264" r="2.5" fill="#FEF08A" />

          <circle cx="1140" cy="252" r="7" fill="#F9A8D4" />
          <circle cx="1140" cy="252" r="3" fill="#FEF08A" />

          <circle cx="1235" cy="236" r="6" fill="#93C5FD" />
          <circle cx="1235" cy="236" r="2.5" fill="#FFFFFF" />
        </g>
      </svg>
    </div>
  );
};
