import React from 'react';

interface SkillLogoProps {
  name: string;
}

/**
 * Crisp full-color vector brand icons for the 3D Skills coverflow cards.
 * Zero external network dependencies — renders instantaneously and offline.
 */
export const SkillLogo: React.FC<SkillLogoProps> = ({ name }) => {
  const key = name.toLowerCase();

  if (key === 'python') {
    return (
      <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
        <defs>
          <linearGradient id="pyBlue" x1="10%" y1="10%" x2="80%" y2="80%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#1e6bff" />
          </linearGradient>
          <linearGradient id="pyYellow" x1="10%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#ffe45e" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <path
          fill="url(#pyBlue)"
          d="M63.4 14c-24.2 0-22.7 10.5-22.7 10.5l.03 10.9h23.1v3.3H31.6S16 37 16 61.5s13.6 23.6 13.6 23.6h8.1V73.7s-.4-13.6 13.4-13.6h23.1s13 .2 13-12.6V26.6S89.2 14 63.4 14zm-12.8 7.5a4.2 4.2 0 110 8.4 4.2 4.2 0 010-8.4z"
        />
        <path
          fill="url(#pyYellow)"
          d="M64.6 114c24.2 0 22.7-10.5 22.7-10.5l-.03-10.9H64.2v-3.3h32.2S112 91 112 66.5 98.4 42.9 98.4 42.9h-8.1v11.4s.4 13.6-13.4 13.6H53.8s-13-.2-13 12.6v20.9S38.8 114 64.6 114zm12.8-7.5a4.2 4.2 0 110-8.4 4.2 4.2 0 010 8.4z"
        />
      </svg>
    );
  }

  if (key === 'java') {
    return (
      <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
        <path fill="#e76f00" d="M62 12c7 11-12 18-7 30 3 6 11 9 7 18 11-8 1-19-2-25-2-5 10-14 2-23zm16 14c4 8-8 13-5 22 2 5 7 7 5 13 8-6 1-13-1-18-1-4 6-10 1-17z" />
        <path fill="#5382a1" d="M44 74s-8 5 6 7c17 2 25 2 43-2 0 0 5 3 11 6-39 17-89-1-60-11zm-5 16s-9 7 5 8c19 2 34 2 59-3 0 0 3 3 8 5-46 13-96 1-72-10zm46 13c10-2 15-7 16-7-1 3-8 12-27 16-19 4-39-1-44-4 0 0 21 3 55-5z" />
        <path fill="#5382a1" d="M98 70c8 0 13 4 13 10 0 8-8 13-19 15l2-5c6-1 11-4 11-9 0-3-3-5-7-5h-3l3-6z" />
        <ellipse cx="62" cy="112" rx="34" ry="5" fill="#1e6bff" opacity="0.35" />
      </svg>
    );
  }

  if (key === 'react.js' || key === 'react') {
    return (
      <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
        <circle cx="64" cy="64" r="10.5" fill="#5ee7ff" />
        <g fill="none" stroke="#5ee7ff" strokeWidth="5">
          <ellipse cx="64" cy="64" rx="50" ry="19" />
          <ellipse cx="64" cy="64" rx="50" ry="19" transform="rotate(60 64 64)" />
          <ellipse cx="64" cy="64" rx="50" ry="19" transform="rotate(120 64 64)" />
        </g>
      </svg>
    );
  }

  if (key === 'fastapi') {
    return (
      <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
        <defs>
          <linearGradient id="faGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <circle cx="64" cy="64" r="48" fill="url(#faGrad)" />
        <path fill="#ffffff" d="M68 24L38 72h23l-4 32 33-48H67l1-32z" />
      </svg>
    );
  }

  if (key === 'django') {
    return (
      <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
        <rect x="16" y="16" width="96" height="96" rx="22" fill="#0c4b33" stroke="#34d399" strokeWidth="3" />
        <text x="64" y="84" textAnchor="middle" fill="#ffffff" fontFamily="Anton, Impact, sans-serif" fontSize="62" letterSpacing="-2">
          dj
        </text>
      </svg>
    );
  }

  if (key === 'flask') {
    return (
      <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
        <path
          fill="none"
          stroke="#e0f2fe"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M48 20h32M54 20v30l-28 46c-4 7 1 16 9 16h58c8 0 13-9 9-16L74 50V20"
        />
        <path
          fill="#22b8ff"
          opacity="0.85"
          d="M42 78c10-6 18 6 28 2s10-6 16-2l12 20c2 4 0 8-5 8H35c-5 0-7-4-5-8l12-20z"
        />
        <circle cx="56" cy="92" r="4" fill="#ffffff" />
        <circle cx="72" cy="98" r="3" fill="#ffffff" opacity="0.85" />
      </svg>
    );
  }

  if (key === 'machine learning') {
    return (
      <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
        <defs>
          <linearGradient id="mlGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5ee7ff" />
            <stop offset="100%" stopColor="#1e6bff" />
          </linearGradient>
        </defs>
        <g stroke="#22b8ff" strokeWidth="3.5" opacity="0.7">
          <line x1="28" y1="34" x2="64" y2="26" />
          <line x1="28" y1="34" x2="64" y2="64" />
          <line x1="28" y1="64" x2="64" y2="26" />
          <line x1="28" y1="64" x2="64" y2="64" />
          <line x1="28" y1="64" x2="64" y2="102" />
          <line x1="28" y1="94" x2="64" y2="64" />
          <line x1="28" y1="94" x2="64" y2="102" />
          <line x1="64" y1="26" x2="100" y2="48" />
          <line x1="64" y1="64" x2="100" y2="48" />
          <line x1="64" y1="64" x2="100" y2="82" />
          <line x1="64" y1="102" x2="100" y2="82" />
        </g>
        {[
          [28, 34], [28, 64], [28, 94],
          [64, 26], [64, 64], [64, 102],
          [100, 48], [100, 82],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="9" fill="url(#mlGrad)" stroke="#e0f9ff" strokeWidth="2.5" />
        ))}
      </svg>
    );
  }

  if (key === 'tensorflow') {
    return (
      <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
        <defs>
          <linearGradient id="tfGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff9e00" />
            <stop offset="100%" stopColor="#ff6f00" />
          </linearGradient>
        </defs>
        <path fill="url(#tfGrad)" d="M62 16L18 41v20l18-10v14l14-8V39l12-7v80l16-9V72l14 8V63l-14-8V41l18 10V31L62 16z" />
        <path fill="#ffb703" opacity="0.9" d="M64 16l44 25v20L64 36V16z" />
      </svg>
    );
  }

  if (key === 'opencv') {
    return (
      <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
        <path fill="#ef4444" d="M64 14a26 26 0 100 52 26 26 0 000-52zm0 37a11 11 0 110-22 11 11 0 010 22z" />
        <path fill="#22c55e" d="M36 62a26 26 0 100 52 26 26 0 000-52zm0 37a11 11 0 110-22 11 11 0 010 22z" />
        <path fill="#3b82f6" d="M92 62a26 26 0 100 52 26 26 0 000-52zm0 37a11 11 0 110-22 11 11 0 010 22z" />
      </svg>
    );
  }

  if (key === 'javascript') {
    return (
      <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
        <rect x="16" y="16" width="96" height="96" rx="18" fill="#f7df1e" />
        <text x="80" y="96" textAnchor="middle" fill="#111827" fontFamily="Anton, Impact, sans-serif" fontSize="56">
          JS
        </text>
      </svg>
    );
  }

  if (key === 'node.js') {
    return (
      <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
        <polygon points="64,12 110,38 110,90 64,116 18,90 18,38" fill="#15803d" stroke="#4ade80" strokeWidth="4" />
        <text x="64" y="79" textAnchor="middle" fill="#ffffff" fontFamily="Anton, Impact, sans-serif" fontSize="42" letterSpacing="1">
          JS
        </text>
      </svg>
    );
  }

  if (key === 'mongodb') {
    return (
      <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
        <defs>
          <linearGradient id="mgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>
        </defs>
        <path fill="url(#mgGrad)" d="M64 14s28 24 28 54c0 24-16 39-24 44l-4 6-4-6c-8-5-24-20-24-44 0-30 28-54 28-54z" />
        <path fill="#14532d" opacity="0.45" d="M64 14v98l4-6c8-5 24-20 24-44 0-30-28-54-28-54z" />
        <rect x="61.5" y="102" width="5" height="16" rx="2" fill="#86efac" />
      </svg>
    );
  }

  if (key === 'mysql' || key === 'sql') {
    return (
      <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
        <defs>
          <linearGradient id="sqlGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0b4dff" />
          </linearGradient>
        </defs>
        <ellipse cx="64" cy="30" rx="40" ry="15" fill="url(#sqlGrad)" />
        <path fill="#0b4dff" d="M24 30v24c0 8.3 17.9 15 40 15s40-6.7 40-15V30c0 8.3-17.9 15-40 15S24 38.3 24 30z" />
        <path fill="#1e6bff" d="M24 54v24c0 8.3 17.9 15 40 15s40-6.7 40-15V54c0 8.3-17.9 15-40 15S24 62.3 24 54z" />
        <path fill="#0c4a6e" d="M24 78v20c0 8.3 17.9 15 40 15s40-6.7 40-15V78c0 8.3-17.9 15-40 15S24 86.3 24 78z" />
        <text x="88" y="102" textAnchor="middle" fill="#e0f9ff" fontFamily="Anton, Impact, sans-serif" fontSize="28" letterSpacing="1">
          SQL
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 128 128" className="slide-logo" aria-hidden="true">
      <rect x="20" y="20" width="88" height="88" rx="22" fill="#0b4dff" stroke="#5ee7ff" strokeWidth="4" />
      <text x="64" y="80" textAnchor="middle" fill="#ffffff" fontFamily="Anton, Impact, sans-serif" fontSize="40">
        {name.slice(0, 2).toUpperCase()}
      </text>
    </svg>
  );
};
