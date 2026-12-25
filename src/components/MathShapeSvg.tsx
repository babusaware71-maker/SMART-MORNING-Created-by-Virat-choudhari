import { Shape2DKey, Shape3DKey } from '../types';

export function Shape2DSvg({ shape }: { shape: Shape2DKey }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className="w-16 h-16 mx-auto shrink-0"
      aria-hidden="true"
    >
      {shape === 'circle' && (
        <circle cx="40" cy="40" r="28" fill="#38bdf8" stroke="#0284c7" strokeWidth="4" />
      )}
      {shape === 'square' && (
        <rect x="15" y="15" width="50" height="50" rx="3" fill="#fb923c" stroke="#c2410c" strokeWidth="4" />
      )}
      {shape === 'triangle' && (
        <polygon points="40,12 68,64 12,64" fill="#4ade80" stroke="#15803d" strokeWidth="4" strokeLinejoin="round" />
      )}
      {shape === 'rectangle' && (
        <rect x="8" y="22" width="64" height="36" rx="3" fill="#a78bfa" stroke="#6d28d9" strokeWidth="4" />
      )}
      {shape === 'pentagon' && (
        <polygon points="40,10 68,31 57,64 23,64 12,31" fill="#facc15" stroke="#a16207" strokeWidth="4" strokeLinejoin="round" />
      )}
      {shape === 'hexagon' && (
        <polygon points="40,10 66,25 66,55 40,70 14,55 14,25" fill="#fb7185" stroke="#be123c" strokeWidth="4" strokeLinejoin="round" />
      )}
      {shape === 'oval' && (
        <ellipse cx="40" cy="40" rx="31" ry="21" fill="#2dd4bf" stroke="#0f766e" strokeWidth="4" />
      )}
    </svg>
  );
}

export function Shape3DSvg({ shape }: { shape: Shape3DKey }) {
  return (
    <svg
      viewBox="0 0 88 80"
      className="w-18 h-16 mx-auto shrink-0"
      aria-hidden="true"
    >
      {shape === 'cube' && (
        <g stroke="#0f766e" strokeWidth="2.5" strokeLinejoin="round">
          <polygon points="44,10 70,24 44,38 18,24" fill="#5eead4" />
          <polygon points="18,24 44,38 44,68 18,54" fill="#14b8a6" />
          <polygon points="70,24 44,38 44,68 70,54" fill="#0d9488" />
        </g>
      )}
      {shape === 'cuboid' && (
        <g stroke="#1d4ed8" strokeWidth="2.5" strokeLinejoin="round">
          <polygon points="34,16 78,24 54,36 10,28" fill="#93c5fd" />
          <polygon points="10,28 54,36 54,64 10,56" fill="#3b82f6" />
          <polygon points="78,24 54,36 54,64 78,52" fill="#2563eb" />
        </g>
      )}
      {shape === 'sphere' && (
        <g>
          <defs>
            <radialGradient id="sphereGrad" cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="45%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </radialGradient>
          </defs>
          <circle cx="44" cy="40" r="28" fill="url(#sphereGrad)" stroke="#92400e" strokeWidth="2.5" />
          <ellipse cx="44" cy="40" rx="28" ry="9" fill="none" stroke="#fef3c7" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.7" />
        </g>
      )}
      {shape === 'cone' && (
        <g stroke="#be123c" strokeWidth="2.5" strokeLinejoin="round">
          <polygon points="44,10 68,58 20,58" fill="#fb7185" />
          <ellipse cx="44" cy="58" rx="24" ry="9" fill="#f43f5e" />
        </g>
      )}
      {shape === 'cylinder' && (
        <g stroke="#6d28d9" strokeWidth="2.5" strokeLinejoin="round">
          <rect x="22" y="20" width="44" height="40" fill="#a78bfa" />
          <ellipse cx="44" cy="60" rx="22" ry="9" fill="#8b5cf6" />
          <ellipse cx="44" cy="20" rx="22" ry="9" fill="#ddd6fe" />
        </g>
      )}
    </svg>
  );
}
