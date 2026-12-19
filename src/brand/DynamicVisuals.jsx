import React from 'react';
import { BRAND_COLORS } from './theme';

export const DESIGN_STYLES = [
  {
    id: 'cinematic',
    label: 'Poster 3D',
    shortDesc: 'Arte 3D IA + tarjetas Glass con profundidad',
  },
  {
    id: 'editorial',
    label: 'Editorial Split',
    shortDesc: 'Composición asimétrica tipo revista científica',
  },
  {
    id: 'kinetic',
    label: 'Tech Dinámico',
    shortDesc: 'Bento modular + diagonales energéticas',
  },
];

export const VISUAL_ARTWORKS = [
  { id: 'dna-glass', label: 'ADN Cristal 3D', src: './assets/visuals/visual-dna-glass-dark.jpg', bestFor: 'dark' },
  { id: 'cardiac-ecg', label: 'Corazón ECG 3D', src: './assets/visuals/visual-cardiac-ecg-3d.jpg', bestFor: 'dark' },
  { id: 'bionic-neuro', label: 'Mano Biónica 3D', src: './assets/visuals/visual-bionic-neuro-tech.jpg', bestFor: 'dark' },
  { id: 'brain-neural', label: 'Cerebro Neuronal 3D', src: './assets/visuals/visual-brain-neural-3d.jpg', bestFor: 'dark' },
  { id: 'mri-rings', label: 'Escáner MRI 3D', src: './assets/visuals/visual-mri-rings-3d.jpg', bestFor: 'dark' },
  { id: 'wearable-biosensor', label: 'Biosensor Anillo 3D', src: './assets/visuals/visual-wearable-biosensor-3d.jpg', bestFor: 'dark' },
  { id: 'stethoscope-cyber', label: 'Estetoscopio 3D', src: './assets/visuals/visual-stethoscope-cyber-3d.jpg', bestFor: 'dark' },
  { id: 'bio-lab', label: 'Biochip & Ondas 3D', src: './assets/visuals/visual-bioinstrumentation-lab.jpg', bestFor: 'dark' },
  { id: 'cell-microscopy', label: 'Microscopía Celular', src: './assets/visuals/visual-cell-microscopy-glow.jpg', bestFor: 'dark' },
  { id: 'molecular-stream', label: 'Flujo Molecular 3D', src: './assets/visuals/visual-molecular-stream-3d.jpg', bestFor: 'dark' },
  { id: 'andes-biomed', label: 'Illimani & ECG 3D', src: './assets/visuals/visual-andes-biomed-3d.svg', bestFor: 'dark' },
  { id: 'biophotonics-prism', label: 'Prisma Biofotónico 3D', src: './assets/visuals/visual-biophotonics-prism-3d.svg', bestFor: 'dark' },
  { id: 'biomech-lattice', label: 'Espina Biónica 3D', src: './assets/visuals/visual-biomech-lattice-3d.svg', bestFor: 'dark' },
  { id: 'clinical-light', label: 'Escultura Clínica Clara', src: './assets/visuals/visual-clinical-light-abstract.jpg', bestFor: 'light' },
  { id: 'light-dna-crystal', label: 'ADN Cristal Claro 3D', src: './assets/visuals/visual-light-dna-crystal.jpg', bestFor: 'light' },
  { id: 'aurora-light', label: 'Aurora Clínica Clara', src: './assets/visuals/visual-aurora-clinical-light-3d.svg', bestFor: 'light' },
  { id: 'none', label: 'Solo Degradado', src: null, bestFor: 'any' },
];

export function resolveArtworkSrc(artworkId, customArtworkUrl, isDark) {
  if (artworkId === 'custom' && customArtworkUrl) return customArtworkUrl;
  if (artworkId === 'none') return null;
  const found = VISUAL_ARTWORKS.find((a) => a.id === artworkId);
  if (found && found.src) return found.src;
  return isDark ? VISUAL_ARTWORKS[0].src : VISUAL_ARTWORKS[5].src;
}

/**
 * Multi-layered dimensional backdrop combining AI 3D artwork, volumetric lighting orbs,
 * intelligent contrast scrims (ensuring WCAG AA legibility), and optional live motion!
 */
export function VisualArtBackdrop({
  artworkId = 'dna-glass',
  customArtworkUrl = null,
  theme,
  intensity = 0.65,
  scrimDirection = 'left', // 'left' | 'bottom' | 'radial' | 'top' | 'subtle'
  animate = true,
}) {
  const src = resolveArtworkSrc(artworkId, customArtworkUrl, theme.isDark);
  const clamped = Math.max(0.1, Math.min(1, Number(intensity) || 0.65));

  // If user chose Light mode with a dark artwork, keep artwork softly blended or auto-switch scrim
  const isLightArt =
    artworkId === 'clinical-light' ||
    artworkId === 'light-dna-crystal' ||
    artworkId === 'aurora-light';
  const imgOpacity = theme.isDark
    ? clamped * (isLightArt ? 0.42 : 0.96)
    : clamped * (isLightArt ? 0.95 : 0.28);

  const scrimGradient = (() => {
    if (theme.isDark) {
      if (scrimDirection === 'left') {
        return 'linear-gradient(100deg, rgba(4,14,31,0.90) 0%, rgba(5,17,36,0.64) 44%, rgba(5,17,36,0.14) 100%)';
      }
      if (scrimDirection === 'bottom') {
        return 'linear-gradient(180deg, rgba(5,17,36,0.34) 0%, rgba(5,17,36,0.62) 48%, rgba(4,13,28,0.92) 100%)';
      }
      if (scrimDirection === 'top') {
        return 'linear-gradient(180deg, rgba(4,14,31,0.88) 0%, rgba(5,17,36,0.56) 52%, rgba(5,17,36,0.28) 100%)';
      }
      if (scrimDirection === 'subtle') {
        return 'radial-gradient(circle at 50% 45%, rgba(5,17,36,0.38) 0%, rgba(4,14,31,0.84) 100%)';
      }
      return 'radial-gradient(circle at 75% 35%, rgba(5,17,36,0.16) 0%, rgba(5,17,36,0.74) 68%, rgba(4,14,31,0.92) 100%)';
    } else {
      if (scrimDirection === 'left') {
        return 'linear-gradient(100deg, rgba(255,255,255,0.94) 0%, rgba(248,251,255,0.80) 52%, rgba(246,249,252,0.38) 100%)';
      }
      if (scrimDirection === 'bottom') {
        return 'linear-gradient(180deg, rgba(255,255,255,0.48) 0%, rgba(248,251,255,0.78) 52%, rgba(255,255,255,0.94) 100%)';
      }
      return 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.86) 0%, rgba(246,249,252,0.62) 68%, rgba(238,244,250,0.45) 100%)';
    }
  })();

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {/* Generated 3D Artwork Layer */}
      {src && (
        <img
          src={src}
          alt=""
          className={animate ? 'embs-anim-float-slow' : ''}
          style={{
            position: 'absolute',
            inset: '-3%',
            width: '106%',
            height: '106%',
            objectFit: 'cover',
            opacity: imgOpacity,
            display: 'block',
          }}
        />
      )}

      {/* Volumetric Glowing Orbs for depth */}
      <div
        className={animate ? 'embs-anim-pulse-glow' : ''}
        style={{
          position: 'absolute',
          top: '-12%',
          right: '-8%',
          width: '56%',
          height: '56%',
          borderRadius: '50%',
          background: theme.isDark
            ? 'radial-gradient(circle, rgba(123, 35, 119, 0.36) 0%, rgba(123, 35, 119, 0) 70%)'
            : 'radial-gradient(circle, rgba(185, 230, 253, 0.42) 0%, rgba(185, 230, 253, 0) 70%)',
        }}
      />
      <div
        className={animate ? 'embs-anim-pulse-glow-delayed' : ''}
        style={{
          position: 'absolute',
          bottom: '-14%',
          left: '-10%',
          width: '54%',
          height: '54%',
          borderRadius: '50%',
          background: theme.isDark
            ? 'radial-gradient(circle, rgba(0, 181, 226, 0.28) 0%, rgba(0, 98, 155, 0) 70%)'
            : 'radial-gradient(circle, rgba(251, 207, 232, 0.36) 0%, rgba(251, 207, 232, 0) 70%)',
        }}
      />

      {/* Contrast Protection Scrim */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: scrimGradient,
        }}
      />
    </div>
  );
}

/**
 * Dimensional Glass / 3D Sculptural Biomedical SVG Emblem Icons (non-flat icons!)
 */
export function BiomedicalEmblem3D({
  kind = 'dna', // 'dna' | 'heart' | 'neuro' | 'chip' | 'award'
  size = 68,
  animate = true,
  uid = 'emb',
}) {
  const g1 = `${uid}-g1`;
  const g2 = `${uid}-g2`;
  const gloss = `${uid}-gloss`;

  return (
    <div
      className={animate ? 'embs-anim-bob' : ''}
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.28),
        background:
          'linear-gradient(145deg, rgba(0, 181, 226, 0.26) 0%, rgba(0, 98, 155, 0.45) 50%, rgba(123, 35, 119, 0.52) 100%)',
        border: '1.5px solid rgba(255, 255, 255, 0.32)',
        boxShadow:
          '0 14px 32px rgba(0, 15, 42, 0.45), inset 0 1.5px 2px rgba(255, 255, 255, 0.45), inset 0 -4px 10px rgba(123, 35, 119, 0.35)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      <svg width={Math.round(size * 0.66)} height={Math.round(size * 0.66)} viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id={g1} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8EE8FF" />
            <stop offset="50%" stopColor="#00B5E2" />
            <stop offset="100%" stopColor="#00629B" />
          </linearGradient>
          <linearGradient id={g2} x1="64" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5B2F2" />
            <stop offset="55%" stopColor="#C96BC5" />
            <stop offset="100%" stopColor="#7B2377" />
          </linearGradient>
          <linearGradient id={gloss} x1="32" y1="0" x2="32" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {kind === 'dna' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <line x1="20" y1="14" x2="44" y2="14" stroke={`url(#${g1})`} strokeWidth="4.5" />
            <line x1="15" y1="26" x2="49" y2="26" stroke={`url(#${g2})`} strokeWidth="4.5" />
            <line x1="15" y1="38" x2="49" y2="38" stroke={`url(#${g1})`} strokeWidth="4.5" />
            <line x1="20" y1="50" x2="44" y2="50" stroke={`url(#${g2})`} strokeWidth="4.5" />
            <circle cx="18" cy="14" r="5.5" fill={`url(#${g2})`} />
            <circle cx="46" cy="14" r="5.5" fill={`url(#${g1})`} />
            <circle cx="14" cy="26" r="5.5" fill={`url(#${g1})`} />
            <circle cx="50" cy="26" r="5.5" fill={`url(#${g2})`} />
            <circle cx="14" cy="38" r="5.5" fill={`url(#${g2})`} />
            <circle cx="50" cy="38" r="5.5" fill={`url(#${g1})`} />
            <circle cx="18" cy="50" r="5.5" fill={`url(#${g1})`} />
            <circle cx="46" cy="50" r="5.5" fill={`url(#${g2})`} />
            <circle cx="32" cy="20" r="4" fill="#FFFFFF" fillOpacity="0.9" />
            <circle cx="32" cy="44" r="4" fill="#FFFFFF" fillOpacity="0.9" />
          </g>
        )}

        {kind === 'heart' && (
          <g>
            <path
              d="M32 54C32 54 10 40.5 10 23.5C10 15.8 16 10 23 10C27.5 10 30.8 12.4 32 15.6C33.2 12.4 36.5 10 41 10C48 10 54 15.8 54 23.5C54 40.5 32 54 32 54Z"
              fill={`url(#${g2})`}
              fillOpacity="0.88"
              stroke="#FFFFFF"
              strokeOpacity="0.55"
              strokeWidth="2"
            />
            <path
              d="M14 31H24L27.5 22L32.5 39L36.5 27L40 31H50"
              stroke="#FFFFFF"
              strokeWidth="3.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {kind === 'neuro' && (
          <g>
            <circle cx="32" cy="32" r="10" fill={`url(#${g1})`} stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="14" cy="18" r="5.5" fill={`url(#${g2})`} />
            <circle cx="50" cy="18" r="5.5" fill={`url(#${g2})`} />
            <circle cx="14" cy="48" r="5.5" fill={`url(#${g1})`} />
            <circle cx="50" cy="48" r="5.5" fill={`url(#${g1})`} />
            <circle cx="32" cy="10" r="4.5" fill="#FFFFFF" />
            <path
              d="M24 26L18 21M40 26L46 21M24 38L18 44M40 38L46 44M32 22V14.5"
              stroke="#FFFFFF"
              strokeOpacity="0.85"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        )}

        {kind === 'chip' && (
          <g>
            <rect x="16" y="16" width="32" height="32" rx="7" fill={`url(#${g1})`} stroke="#FFFFFF" strokeWidth="2.2" />
            <rect x="23" y="23" width="18" height="18" rx="4" fill={`url(#${g2})`} />
            <path
              d="M24 8V16M32 8V16M40 8V16M24 48V56M32 48V56M40 48V56M8 24H16M8 32H16M8 40H16M48 24H56M48 32H56M48 40H56"
              stroke="#FFFFFF"
              strokeOpacity="0.9"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="32" cy="32" r="3.5" fill="#FFFFFF" />
          </g>
        )}

        {kind === 'award' && (
          <g>
            <circle cx="32" cy="26" r="16" fill={`url(#${g1})`} stroke="#FFFFFF" strokeWidth="2.2" />
            <circle cx="32" cy="26" r="10" fill={`url(#${g2})`} />
            <path d="M24 40L20 56L32 50L44 56L40 40" fill={`url(#${g2})`} stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="32" cy="26" r="4" fill="#FFFFFF" />
          </g>
        )}

        {/* Specular top gloss */}
        <ellipse cx="32" cy="14" rx="20" ry="7" fill={`url(#${gloss})`} opacity="0.45" />
      </svg>
    </div>
  );
}

/**
 * Dimensional Glass Card Surface style builder (eliminates flat boxes!)
 */
export function getGlassCardStyle(theme, accentColor = null) {
  if (theme.isDark) {
    const baseBorder = '1.5px solid rgba(185, 230, 253, 0.24)';
    return {
      background:
        'linear-gradient(145deg, rgba(14, 38, 76, 0.82) 0%, rgba(7, 22, 46, 0.88) 100%)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderTop: baseBorder,
      borderRight: baseBorder,
      borderBottom: baseBorder,
      borderLeft: accentColor ? `5px solid ${accentColor}` : baseBorder,
      boxShadow:
        '0 18px 40px rgba(0, 8, 22, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
    };
  }
  const baseLightBorder = '1.5px solid rgba(0, 98, 155, 0.18)';
  return {
    background:
      'linear-gradient(145deg, rgba(255, 255, 255, 0.92) 0%, rgba(244, 248, 253, 0.86) 100%)',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    borderTop: baseLightBorder,
    borderRight: baseLightBorder,
    borderBottom: baseLightBorder,
    borderLeft: accentColor ? `5px solid ${accentColor}` : baseLightBorder,
    boxShadow:
      '0 14px 32px rgba(0, 40, 85, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
  };
}

/**
 * Animated live scanning ECG telemetry line accent (for Kinetic / Cinematic styles & Video screens)
 */
export function LiveEcgAccentBar({ width = '100%', height = 42, color = BRAND_COLORS.ieeeCyan, animate = true }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 600 48"
      preserveAspectRatio="none"
      style={{ display: 'block', overflow: 'visible' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ecg-live-grad" x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={BRAND_COLORS.ieeeBlue} stopOpacity="0.2" />
          <stop offset="35%" stopColor={color} stopOpacity="1" />
          <stop offset="72%" stopColor={BRAND_COLORS.embsOrchid} stopOpacity="1" />
          <stop offset="100%" stopColor={BRAND_COLORS.embsPurple} stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <path
        d="M0 28 H140 Q152 20 164 28 H182 L192 34 L204 5 L216 42 L226 28 H258 Q274 16 292 28 H410 Q422 20 434 28 H452 L462 34 L474 8 L486 40 L496 28 H600"
        fill="none"
        stroke="url(#ecg-live-grad)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animate ? 'embs-anim-ecg-draw' : ''}
      />
    </svg>
  );
}
