import React from 'react';
import { ArtMotif, RealmId } from '../types';

interface ArtifactArtProps {
  motif: ArtMotif;
  realm: RealmId;
  variant?: 'gallery' | 'dark' | 'light';
  className?: string;
}

const REALM_BG: Record<RealmId, { from: string; to: string; accent: string; secondary: string }> = {
  suryavansha: {
    from: '#1E1811',
    to: '#3B2814',
    accent: '#C9A962',
    secondary: '#F2ECE1',
  },
  patala: {
    from: '#160E12',
    to: '#3E111E',
    accent: '#D4A857',
    secondary: '#9D344C',
  },
  devaloka: {
    from: '#151821',
    to: '#2B2F3D',
    accent: '#D9BE7B',
    secondary: '#EAE0C6',
  },
  vanavasa: {
    from: '#141B14',
    to: '#263322',
    accent: '#C9A962',
    secondary: '#95A67E',
  },
  kailasa: {
    from: '#141619',
    to: '#2A2F36',
    accent: '#C9A962',
    secondary: '#B8C0CC',
  },
};

export const ArtifactArt: React.FC<ArtifactArtProps> = ({
  motif,
  realm,
  variant = 'gallery',
  className = '',
}) => {
  const palette = REALM_BG[realm];
  const uid = React.useId().replace(/:/g, '');

  const bgTop = variant === 'light' ? '#F6F0E5' : palette.from;
  const bgBottom = variant === 'light' ? '#E9DFCE' : palette.to;
  const strokeMain = variant === 'light' ? '#6B1D2F' : palette.accent;
  const strokeSub = variant === 'light' ? '#8E6F2E' : palette.secondary;

  return (
    <svg
      viewBox="0 0 320 360"
      className={`h-full w-full select-none ${className}`}
      role="img"
      aria-label={`${motif} sacred artifact illustration`}
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={bgTop} />
          <stop offset="100%" stopColor={bgBottom} />
        </linearGradient>
        <radialGradient id={`halo-${uid}`} cx="50%" cy="44%" r="48%">
          <stop offset="0%" stopColor={strokeMain} stopOpacity="0.28" />
          <stop offset="70%" stopColor={strokeMain} stopOpacity="0.06" />
          <stop offset="100%" stopColor={strokeMain} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`metal-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EAD6A4" />
          <stop offset="50%" stopColor="#B59449" />
          <stop offset="100%" stopColor="#6D521E" />
        </linearGradient>
      </defs>

      {/* Backdrop */}
      <rect width="320" height="360" fill={`url(#bg-${uid})`} />
      <circle cx="160" cy="158" r="132" fill={`url(#halo-${uid})`} />

      {/* Architectural Editorial Frame */}
      <rect
        x="14"
        y="14"
        width="292"
        height="332"
        fill="none"
        stroke={strokeMain}
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <rect
        x="22"
        y="22"
        width="276"
        height="316"
        fill="none"
        stroke={strokeSub}
        strokeOpacity="0.18"
        strokeWidth="0.75"
      />

      {/* Corner Rosettes */}
      {[
        [22, 22],
        [298, 22],
        [22, 338],
        [298, 338],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="3" fill={strokeMain} fillOpacity="0.7" />
        </g>
      ))}

      {/* Subtle Sacred Meridian Rings */}
      <circle
        cx="160"
        cy="160"
        r="102"
        fill="none"
        stroke={strokeMain}
        strokeOpacity="0.24"
        strokeDasharray="3 5"
        strokeWidth="1"
      />
      <circle
        cx="160"
        cy="160"
        r="82"
        fill="none"
        stroke={strokeSub}
        strokeOpacity="0.18"
        strokeWidth="0.75"
      />

      {/* Plinth Base */}
      <g>
        <path
          d="M 88 286 L 232 286 L 244 304 L 76 304 Z"
          fill={variant === 'light' ? '#2E2A26' : '#0E0D0C'}
          stroke={strokeMain}
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <rect
          x="128"
          y="291"
          width="64"
          height="8"
          rx="1"
          fill={`url(#metal-${uid})`}
          opacity="0.85"
        />
      </g>

      {/* Motif Sculpture Vector */}
      {motif === 'surya-chariot' && (
        <g transform="translate(160 162)">
          {/* 12 Solar Spokes */}
          {Array.from({ length: 12 }).map((_, idx) => (
            <line
              key={idx}
              x1="0"
              y1="0"
              x2={Math.cos((idx * Math.PI) / 6) * 76}
              y2={Math.sin((idx * Math.PI) / 6) * 76}
              stroke={`url(#metal-${uid})`}
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))}
          <circle cx="0" cy="0" r="64" fill="none" stroke={`url(#metal-${uid})`} strokeWidth="4" />
          <circle cx="0" cy="0" r="52" fill="none" stroke={strokeSub} strokeWidth="1" opacity="0.6" />
          {/* Charioteer Silhouette */}
          <path
            d="M -22 52 L -16 14 Q 0 -10 16 14 L 22 52 Z"
            fill={variant === 'light' ? '#1C1A18' : '#11100F'}
            stroke={`url(#metal-${uid})`}
            strokeWidth="1.5"
          />
          <circle cx="0" cy="-12" r="11" fill={`url(#metal-${uid})`} />
          <path d="M -30 56 L 30 56 L 38 118 L -38 118 Z" fill="none" stroke={`url(#metal-${uid})`} strokeWidth="1.5" />
          <polygon points="0,-90 6,-74 -6,-74" fill={`url(#metal-${uid})`} />
        </g>
      )}

      {motif === 'agni-chakra' && (
        <g transform="translate(160 160)">
          <ellipse cx="0" cy="0" rx="74" ry="26" transform="rotate(-24)" fill="none" stroke={`url(#metal-${uid})`} strokeWidth="2.5" />
          <ellipse cx="0" cy="0" rx="74" ry="26" transform="rotate(24)" fill="none" stroke={`url(#metal-${uid})`} strokeWidth="2.5" />
          <circle cx="0" cy="0" r="54" fill="none" stroke={strokeSub} strokeWidth="1.5" strokeDasharray="6 4" />
          {/* Twin Flame Core */}
          <path
            d="M 0 -46 C 18 -20, 22 6, 0 28 C -22 6, -18 -20, 0 -46 Z"
            fill={`url(#metal-${uid})`}
          />
          <path
            d="M 0 -24 C 9 -10, 10 4, 0 16 C -10 4, -9 -10, 0 -24 Z"
            fill="#6B1D2F"
          />
          <line x1="0" y1="54" x2="0" y2="124" stroke={`url(#metal-${uid})`} strokeWidth="3" />
          <circle cx="0" cy="88" r="7" fill={`url(#metal-${uid})`} />
        </g>
      )}

      {motif === 'kali-trishula' && (
        <g transform="translate(160 160)">
          {/* Volcanic Arch */}
          <path
            d="M -56 122 L -44 -20 L 0 -86 L 44 -20 L 56 122 Z"
            fill={variant === 'light' ? '#1C1A18' : '#0E0C0D'}
            stroke="#6B1D2F"
            strokeWidth="2"
          />
          {/* Burgundy Urushi Drapery */}
          <path
            d="M -32 122 C -26 52, 26 52, 32 122 Z"
            fill="#6B1D2F"
            opacity="0.9"
          />
          {/* Trident Spire */}
          <line x1="0" y1="-98" x2="0" y2="122" stroke={`url(#metal-${uid})`} strokeWidth="3.5" />
          <path
            d="M -30 -54 C -30 -18, 30 -18, 30 -54"
            fill="none"
            stroke={`url(#metal-${uid})`}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <polygon points="0,-112 6,-92 -6,-92" fill={`url(#metal-${uid})`} />
          <polygon points="-30,-68 -24,-50 -36,-50" fill={`url(#metal-${uid})`} />
          <polygon points="30,-68 36,-50 24,-50" fill={`url(#metal-${uid})`} />
          <circle cx="0" cy="-16" r="9" fill="#86263C" stroke={`url(#metal-${uid})`} strokeWidth="1.5" />
        </g>
      )}

      {motif === 'naga-crown' && (
        <g transform="translate(160 165)">
          {/* Seven Serpent Hood Rays */}
          {[-48, -32, -16, 0, 16, 32, 48].map((x, idx) => (
            <path
              key={idx}
              d={`M ${x * 0.45} 40 Q ${x * 1.15} -22 ${x} -66 Q ${x * 0.8} -44 ${x * 0.35} 30 Z`}
              fill={`url(#metal-${uid})`}
              opacity={idx === 3 ? 1 : 0.8}
            />
          ))}
          {/* Crowned Bust */}
          <path
            d="M -34 118 L -22 30 Q 0 14 22 30 L 34 118 Z"
            fill={variant === 'light' ? '#1C1A18' : '#121011'}
            stroke={`url(#metal-${uid})`}
            strokeWidth="1.5"
          />
          <ellipse cx="0" cy="2" rx="18" ry="24" fill={`url(#metal-${uid})`} />
          {/* Nagamani Emerald */}
          <polygon points="0,-46 10,-32 0,-18 -10,-32" fill="#2A7A58" stroke="#EAE0C6" strokeWidth="1.5" />
        </g>
      )}

      {motif === 'indra-vajra' && (
        <g transform="translate(160 160) rotate(-18)">
          {/* Central Grip */}
          <ellipse cx="0" cy="0" rx="14" ry="20" fill={`url(#metal-${uid})`} />
          <rect x="-16" y="-5" width="32" height="10" rx="4" fill="#6B1D2F" stroke={`url(#metal-${uid})`} strokeWidth="1.5" />
          {/* Upper & Lower Prongs */}
          <path d="M 0 -20 L 0 -92 M -10 -20 C -26 -46, -24 -70, -6 -84 M 10 -20 C 26 -46, 24 -70, 6 -84" fill="none" stroke={`url(#metal-${uid})`} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 0 20 L 0 92 M -10 20 C -26 46, -24 70, -6 84 M 10 20 C 26 46, 24 70, 6 84" fill="none" stroke={`url(#metal-${uid})`} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="0" cy="-94" r="4" fill="#EAE0C6" />
          <circle cx="0" cy="94" r="4" fill="#EAE0C6" />
        </g>
      )}

      {motif === 'soma-chalice' && (
        <g transform="translate(160 168)">
          {/* Chalice Bowl */}
          <path
            d="M -46 -46 Q 0 -36 46 -46 C 42 8, 22 24, 0 28 C -22 24, -42 8, -46 -46 Z"
            fill="rgba(234, 224, 198, 0.14)"
            stroke={`url(#metal-${uid})`}
            strokeWidth="2.5"
          />
          {/* Crescent Cradle */}
          <path
            d="M -52 -12 A 54 54 0 0 0 52 -12 A 44 44 0 0 1 -52 -12 Z"
            fill={`url(#metal-${uid})`}
          />
          <line x1="0" y1="28" x2="0" y2="108" stroke={`url(#metal-${uid})`} strokeWidth="5" />
          <circle cx="0" cy="58" r="10" fill="#EAE0C6" stroke={`url(#metal-${uid})`} strokeWidth="2" />
          <path d="M -32 114 L 32 114 L 20 98 L -20 98 Z" fill={`url(#metal-${uid})`} />
        </g>
      )}

      {motif === 'yaksha-lantern' && (
        <g transform="translate(160 162)">
          {/* Hanging Bail */}
          <path d="M -18 -72 A 18 18 0 0 1 18 -72" fill="none" stroke={`url(#metal-${uid})`} strokeWidth="3" />
          <polygon points="-42,-52 42,-52 24,-72 -24,-72" fill={`url(#metal-${uid})`} />
          {/* Glowing Amber Core */}
          <rect x="-32" y="-50" width="64" height="106" rx="8" fill="rgba(201,169,98,0.22)" stroke={`url(#metal-${uid})`} strokeWidth="2" />
          <ellipse cx="0" cy="4" rx="18" ry="30" fill="#E8AE42" opacity="0.85" />
          <ellipse cx="0" cy="4" rx="9" ry="18" fill="#FFF4D1" />
          {/* Filigree Lattice */}
          <line x1="-32" y1="-15" x2="32" y2="20" stroke={`url(#metal-${uid})`} strokeWidth="1.5" />
          <line x1="32" y1="-15" x2="-32" y2="20" stroke={`url(#metal-${uid})`} strokeWidth="1.5" />
          <rect x="-42" y="56" width="84" height="14" rx="2" fill={`url(#metal-${uid})`} />
          <rect x="-12" y="70" width="24" height="52" fill="#3B2B1C" stroke={`url(#metal-${uid})`} strokeWidth="1" />
        </g>
      )}

      {motif === 'shiva-monolith' && (
        <g transform="translate(160 164)">
          {/* Forged Iron Prabhamandala Ring */}
          <circle cx="0" cy="-8" r="72" fill="none" stroke={`url(#metal-${uid})`} strokeWidth="4" />
          {Array.from({ length: 16 }).map((_, idx) => {
            const angle = (idx * Math.PI) / 8;
            return (
              <circle
                key={idx}
                cx={Math.cos(angle) * 78}
                cy={-8 + Math.sin(angle) * 78}
                r="2.5"
                fill={`url(#metal-${uid})`}
              />
            );
          })}
          {/* Basalt Monolith Silhouette */}
          <polygon
            points="0,-54 28,-10 38,118 -38,118 -28,-10"
            fill={variant === 'light' ? '#24272B' : '#181B1F'}
            stroke={strokeSub}
            strokeWidth="1.5"
          />
          {/* Crescent & Damaru */}
          <path d="M 10 -64 A 10 10 0 1 1 24 -52 A 8 8 0 1 0 10 -64 Z" fill="#EAE0C6" />
          <polygon points="-14,-10 14,-10 0,8" fill={`url(#metal-${uid})`} />
          <polygon points="-14,26 14,26 0,8" fill={`url(#metal-${uid})`} />
        </g>
      )}

      {(motif === 'garuda-crest' || motif === 'maya-veil' || motif === 'varuna-astrolabe') && (
        <g transform="translate(160 162)">
          <circle cx="0" cy="0" r="64" fill="none" stroke={`url(#metal-${uid})`} strokeWidth="6" />
          <circle cx="0" cy="0" r="48" fill={variant === 'light' ? '#1C1A18' : '#11100F'} stroke={strokeSub} strokeWidth="1.5" />
          {motif === 'garuda-crest' ? (
            <path
              d="M -34 -8 C -18 -28, -4 -12, 0 -30 C 4 -12, 18 -28, 34 -8 L 16 14 L 0 34 L -16 14 Z"
              fill={`url(#metal-${uid})`}
            />
          ) : (
            <path
              d="M -18 -24 C 12 -24, 24 0, 0 18 C -20 32, 18 36, 22 14"
              fill="none"
              stroke={`url(#metal-${uid})`}
              strokeWidth="4"
              strokeLinecap="round"
            />
          )}
          <circle cx="0" cy="0" r="8" fill="#6B1D2F" stroke="#EAE0C6" strokeWidth="1.5" />
          <line x1="0" y1="64" x2="0" y2="122" stroke={`url(#metal-${uid})`} strokeWidth="2.5" />
        </g>
      )}

      {motif === 'codex-mandala' && (
        <g transform="translate(160 162)">
          {/* Folio Frame */}
          <rect
            x="-58"
            y="-78"
            width="116"
            height="156"
            rx="3"
            fill={variant === 'light' ? '#1C1A18' : '#161311'}
            stroke={`url(#metal-${uid})`}
            strokeWidth="2.5"
          />
          <rect
            x="-48"
            y="-68"
            width="96"
            height="136"
            fill="none"
            stroke={`url(#metal-${uid})`}
            strokeOpacity="0.6"
            strokeWidth="1"
          />
          {/* Mandala Geometry */}
          <circle cx="0" cy="0" r="34" fill="none" stroke={`url(#metal-${uid})`} strokeWidth="1.5" />
          <rect x="-24" y="-24" width="48" height="48" transform="rotate(45)" fill="none" stroke={`url(#metal-${uid})`} strokeWidth="1.2" />
          <rect x="-24" y="-24" width="48" height="48" fill="none" stroke={strokeSub} strokeWidth="1" opacity="0.7" />
          <circle cx="0" cy="0" r="8" fill="#6B1D2F" stroke={`url(#metal-${uid})`} strokeWidth="1.5" />
          <line x1="-30" y1="54" x2="30" y2="54" stroke={`url(#metal-${uid})`} strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
};
