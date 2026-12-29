import React from 'react';

interface BrandMarkProps {
  size?: number;
  showWordmark?: boolean;
  wordmark?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  size = 44,
  showWordmark = true,
  wordmark = 'NAGARAJ',
}) => {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0 overflow-visible"
      >
        <defs>
          <linearGradient id="brandHexGrad" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5ee7ff" />
            <stop offset="55%" stopColor="#1e6bff" />
            <stop offset="100%" stopColor="#0b4dff" />
          </linearGradient>
          <linearGradient id="brandFillGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0c1c3a" />
            <stop offset="100%" stopColor="#040914" />
          </linearGradient>
        </defs>

        <polygon
          points="32,3 58,18 58,46 32,61 6,46 6,18"
          fill="url(#brandFillGrad)"
          stroke="url(#brandHexGrad)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          className="brand-hex-base"
        />
        <polygon
          points="32,3 58,18 58,46 32,61 6,46 6,18"
          fill="none"
          stroke="#e0f9ff"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="brand-hex-pulse"
          opacity="0.85"
        />
        <text
          x="32"
          y="40.5"
          textAnchor="middle"
          fill="url(#brandHexGrad)"
          fontFamily="Anton, Impact, sans-serif"
          fontSize="24"
          letterSpacing="1.2"
        >
          NC
        </text>
        <path
          d="M52 10 L53.5 14 L57.5 15.5 L53.5 17 L52 21 L50.5 17 L46.5 15.5 L50.5 14 Z"
          fill="#5ee7ff"
          className="brand-spark"
        />
      </svg>

      {showWordmark && (
        <span className="font-heading text-[22px] sm:text-[25px] tracking-[0.12em] text-gradient leading-none">
          {wordmark}
        </span>
      )}
    </span>
  );
};
