import React from 'react';
import { BRAND_COLORS } from './theme';

export const DESIGN_STYLES = [
  {
    id: 'cinematic',
    label: 'Poster 3D',
    shortDesc: 'Arte 3D IA + tarjetas Glass con profundidad',
    baseLayout: 'cinematic',
  },
  {
    id: 'editorial',
    label: 'Editorial Split',
    shortDesc: 'Composición asimétrica tipo revista científica',
    baseLayout: 'editorial',
  },
  {
    id: 'kinetic',
    label: 'Tech Dinámico',
    shortDesc: 'Bento modular + diagonales energéticas',
    baseLayout: 'kinetic',
  },
  {
    id: 'neon-cyber',
    label: 'Neón Bio-Cyber',
    shortDesc: 'Marco holográfico brillante + energía futurista',
    baseLayout: 'kinetic',
  },
  {
    id: 'minimal-swiss',
    label: 'Minimal Suizo',
    shortDesc: 'Retícula tipográfica limpia y contraste puro',
    baseLayout: 'editorial',
  },
  {
    id: 'glass-aurora',
    label: 'Aurora Cristal',
    shortDesc: 'Glassmorphism iridiscente con destellos suaves',
    baseLayout: 'cinematic',
  },
  {
    id: 'academic-gold',
    label: 'Gala Académica',
    shortDesc: 'Marco ceremonial dorado estilo congreso IEEE',
    baseLayout: 'editorial',
  },
  {
    id: 'blueprint-lab',
    label: 'Plano Técnico Lab',
    shortDesc: 'Estética CAD / osciloscopio con cotas biomédicas',
    baseLayout: 'kinetic',
  },
  {
    id: 'christmas-festive',
    label: 'Navidad Festiva',
    shortDesc: 'Marco dorado navideño con estrellas colgantes y nieve',
    baseLayout: 'cinematic',
  },
];

export function resolveBaseLayout(designStyle = 'cinematic') {
  const found = DESIGN_STYLES.find((s) => s.id === designStyle);
  return found?.baseLayout || 'cinematic';
}

export const VISUAL_ARTWORKS = [
  { id: 'xmas-dna-tree', label: 'Navidad: Árbol ADN 3D', src: './assets/visuals/visual-xmas-dna-tree.jpg', bestFor: 'dark' },
  { id: 'xmas-crimson-ornaments', label: 'Navidad: Rojo & Oro', src: './assets/visuals/visual-xmas-crimson-ornaments.jpg', bestFor: 'dark' },
  { id: 'xmas-emerald-pine', label: 'Navidad: Pino Esmeralda', src: './assets/visuals/visual-xmas-emerald-pine.jpg', bestFor: 'dark' },
  { id: 'xmas-andes-snow', label: 'Navidad: Illimani Nevado', src: './assets/visuals/visual-xmas-andes-snow.jpg', bestFor: 'dark' },
  { id: 'xmas-ecg-star', label: 'Navidad: Estrella ECG', src: './assets/visuals/visual-xmas-ecg-star.jpg', bestFor: 'dark' },
  { id: 'xmas-heart-gold', label: 'Navidad: Corazón & Luces', src: './assets/visuals/visual-xmas-heart-gold.jpg', bestFor: 'dark' },
  { id: 'xmas-winter-aurora', label: 'Navidad: Noche Polar', src: './assets/visuals/visual-xmas-winter-aurora.jpg', bestFor: 'dark' },
  { id: 'xmas-snow-crystal-light', label: 'Navidad: Cristal Claro', src: './assets/visuals/visual-xmas-snow-crystal-light.jpg', bestFor: 'light' },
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
    artworkId === 'aurora-light' ||
    artworkId === 'xmas-snow-crystal-light';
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
  const ds = theme.designStyle || 'cinematic';
  const customTint = theme.customSurfaceTint;

  if (ds === 'minimal-swiss') {
    const line = theme.isDark ? '1.5px solid rgba(226, 232, 240, 0.24)' : '1.5px solid #CBD5E1';
    return {
      background: customTint
        ? theme.bgSurface
        : theme.isDark
          ? 'rgba(15, 23, 42, 0.94)'
          : '#FFFFFF',
      borderTop: line,
      borderRight: line,
      borderBottom: line,
      borderLeft: accentColor ? `5px solid ${accentColor}` : line,
      boxShadow: theme.isDark ? '0 10px 26px rgba(0,0,0,0.35)' : '0 4px 16px rgba(15,23,42,0.06)',
    };
  }

  if (ds === 'neon-cyber') {
    const neonBorder = theme.isDark
      ? `1.5px solid ${theme.borderStrong || 'rgba(0, 229, 255, 0.58)'}`
      : '1.5px solid rgba(0, 119, 200, 0.35)';
    return {
      background: customTint
        ? theme.bgSurface
        : theme.isDark
          ? 'linear-gradient(145deg, rgba(6, 18, 46, 0.90) 0%, rgba(12, 8, 34, 0.92) 100%)'
          : 'linear-gradient(145deg, rgba(255, 255, 255, 0.94) 0%, rgba(242, 246, 255, 0.92) 100%)',
      backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      borderTop: neonBorder,
      borderRight: neonBorder,
      borderBottom: neonBorder,
      borderLeft: accentColor ? `5px solid ${accentColor}` : `4px solid ${theme.accentPrimary || '#00E5FF'}`,
      boxShadow: theme.isDark
        ? '0 18px 44px rgba(0, 0, 0, 0.62), 0 0 26px rgba(0, 229, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.18)'
        : '0 12px 30px rgba(0, 98, 155, 0.14)',
    };
  }

  if (ds === 'glass-aurora') {
    const auroraBorder = theme.isDark
      ? '1.5px solid rgba(255, 255, 255, 0.28)'
      : '1.5px solid rgba(255, 255, 255, 0.85)';
    return {
      background: customTint
        ? theme.bgSurface
        : theme.isDark
          ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.14) 0%, rgba(92, 225, 230, 0.08) 52%, rgba(168, 85, 247, 0.12) 100%)'
          : 'linear-gradient(135deg, rgba(255, 255, 255, 0.86) 0%, rgba(243, 247, 255, 0.72) 100%)',
      backdropFilter: 'blur(22px)',
      WebkitBackdropFilter: 'blur(22px)',
      borderTop: auroraBorder,
      borderRight: auroraBorder,
      borderBottom: auroraBorder,
      borderLeft: accentColor ? `5px solid ${accentColor}` : auroraBorder,
      boxShadow: theme.isDark
        ? '0 22px 50px rgba(4, 10, 28, 0.45), inset 0 1.5px 1px rgba(255, 255, 255, 0.30)'
        : '0 16px 36px rgba(74, 42, 130, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
    };
  }

  if (ds === 'academic-gold') {
    const goldBorder = theme.isDark
      ? '1.5px solid rgba(255, 184, 51, 0.42)'
      : '1.5px solid rgba(196, 118, 0, 0.36)';
    return {
      background: customTint
        ? theme.bgSurface
        : theme.isDark
          ? 'linear-gradient(155deg, rgba(8, 28, 62, 0.92) 0%, rgba(4, 16, 38, 0.95) 100%)'
          : 'linear-gradient(155deg, #FFFFFF 0%, #FDF8EE 100%)',
      borderTop: goldBorder,
      borderRight: goldBorder,
      borderBottom: goldBorder,
      borderLeft: accentColor ? `5px solid ${accentColor}` : `5px solid ${theme.accentPrimary || '#C47600'}`,
      boxShadow: theme.isDark
        ? '0 18px 42px rgba(0, 6, 18, 0.56), inset 0 1px 0 rgba(255, 212, 128, 0.22)'
        : '0 12px 28px rgba(140, 82, 0, 0.10)',
    };
  }

  if (ds === 'blueprint-lab') {
    const cadBorder = theme.isDark
      ? '1.5px dashed rgba(100, 216, 255, 0.48)'
      : '1.5px dashed rgba(0, 98, 155, 0.42)';
    return {
      background: customTint
        ? theme.bgSurface
        : theme.isDark
          ? 'rgba(4, 34, 72, 0.86)'
          : 'rgba(255, 255, 255, 0.92)',
      borderTop: cadBorder,
      borderRight: cadBorder,
      borderBottom: cadBorder,
      borderLeft: accentColor ? `5px solid ${accentColor}` : `4px solid ${theme.accentPrimary || '#64D8FF'}`,
      boxShadow: theme.isDark ? '0 12px 28px rgba(0, 12, 30, 0.45)' : '0 8px 22px rgba(0, 98, 155, 0.08)',
    };
  }

  if (ds === 'christmas-festive') {
    const goldEdge = theme.isDark
      ? '1.5px solid rgba(255, 204, 102, 0.40)'
      : '1.5px solid rgba(196, 118, 0, 0.34)';
    return {
      background: customTint
        ? theme.bgSurface
        : theme.isDark
          ? 'linear-gradient(145deg, rgba(16, 30, 56, 0.80) 0%, rgba(10, 18, 36, 0.86) 100%)'
          : 'linear-gradient(145deg, rgba(255, 255, 255, 0.94) 0%, rgba(253, 248, 236, 0.90) 100%)',
      backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      borderTop: goldEdge,
      borderRight: goldEdge,
      borderBottom: goldEdge,
      borderLeft: accentColor ? `5px solid ${accentColor}` : `4px solid ${theme.accentPrimary || '#FFB833'}`,
      boxShadow: theme.isDark
        ? '0 20px 46px rgba(0, 6, 18, 0.56), inset 0 1px 0 rgba(255, 232, 178, 0.28)'
        : '0 14px 32px rgba(140, 82, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
    };
  }

  if (theme.isDark) {
    const baseBorder = '1.5px solid rgba(185, 230, 253, 0.24)';
    return {
      background: customTint
        ? theme.bgSurface
        : 'linear-gradient(145deg, rgba(14, 38, 76, 0.82) 0%, rgba(7, 22, 46, 0.88) 100%)',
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
    background: customTint
      ? theme.bgSurface
      : 'linear-gradient(145deg, rgba(255, 255, 255, 0.92) 0%, rgba(244, 248, 253, 0.86) 100%)',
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
 * Architectural & atmospheric decorative frame overlay for the 5 new design styles
 * (Renders cleanly in preview, PNG/JPG export, and @media print PDF without blocking clicks).
 */
export function DesignStyleOverlay({
  designStyle = 'cinematic',
  theme,
  width = 1080,
  height = 1350,
  transparent = false,
}) {
  if (transparent) return null;
  if (['cinematic', 'editorial', 'kinetic'].includes(designStyle)) return null;

  const pri = theme?.accentPrimary || BRAND_COLORS.ieeeCyan;
  const sec = theme?.accentEmbsText || BRAND_COLORS.embsOrchidText;
  const isDark = theme?.isDark ?? true;
  const m = Math.round(Math.min(width, height) * 0.022);
  const corner = Math.round(Math.min(width, height) * 0.055);

  if (designStyle === 'neon-cyber') {
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 18 }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cyber-rail-grad" x1="0" y1="0" x2={width} y2={height} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={pri} />
            <stop offset="50%" stopColor={sec} />
            <stop offset="100%" stopColor={pri} />
          </linearGradient>
        </defs>
        <rect
          x={m}
          y={m}
          width={width - m * 2}
          height={height - m * 2}
          rx={18}
          fill="none"
          stroke="url(#cyber-rail-grad)"
          strokeWidth={2.5}
          strokeOpacity={isDark ? 0.52 : 0.4}
        />
        {/* Glowing L-bracket corners */}
        <path
          d={`M ${m - 4} ${m + corner} V ${m - 4} H ${m + corner} M ${width - m - corner} ${m - 4} H ${width - m + 4} V ${m + corner} M ${m - 4} ${height - m - corner} V ${height - m + 4} H ${m + corner} M ${width - m - corner} ${height - m + 4} H ${width - m + 4} V ${height - m - corner}`}
          fill="none"
          stroke={pri}
          strokeWidth={5}
          strokeLinecap="round"
        />
        {/* Top scanning cyber bar */}
        <rect x={width * 0.36} y={m - 4} width={width * 0.28} height={6} rx={3} fill={sec} opacity={0.85} />
      </svg>
    );
  }

  if (designStyle === 'minimal-swiss') {
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 18 }}
        aria-hidden="true"
      >
        {/* Crisp Swiss architectural top accent block + pure hairline border */}
        <rect x={0} y={0} width={width} height={10} fill={pri} />
        <rect x={0} y={0} width={Math.round(width * 0.26)} height={10} fill={sec} />
        <rect
          x={m}
          y={m + 6}
          width={width - m * 2}
          height={height - m * 2 - 6}
          fill="none"
          stroke={isDark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.16)'}
          strokeWidth={1.5}
        />
      </svg>
    );
  }

  if (designStyle === 'glass-aurora') {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 18,
          boxShadow: isDark
            ? `inset 0 0 0 ${Math.max(2, Math.round(m * 0.12))}px rgba(255,255,255,0.16), inset 0 0 90px rgba(92, 225, 230, 0.14)`
            : 'inset 0 0 0 3px rgba(255,255,255,0.75), inset 0 0 80px rgba(168, 85, 247, 0.08)',
        }}
        aria-hidden="true"
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '14%',
            right: '14%',
            height: 4,
            borderRadius: 99,
            background: `linear-gradient(90deg, transparent 0%, ${pri} 35%, ${sec} 65%, transparent 100%)`,
            opacity: 0.9,
          }}
        />
      </div>
    );
  }

  if (designStyle === 'academic-gold') {
    const gold = isDark ? '#FFB833' : '#C47600';
    const inset2 = m + 10;
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 18 }}
        aria-hidden="true"
      >
        <rect
          x={m}
          y={m}
          width={width - m * 2}
          height={height - m * 2}
          fill="none"
          stroke={gold}
          strokeWidth={3}
          strokeOpacity={0.78}
        />
        <rect
          x={inset2}
          y={inset2}
          width={width - inset2 * 2}
          height={height - inset2 * 2}
          fill="none"
          stroke={gold}
          strokeWidth={1.25}
          strokeOpacity={0.45}
        />
        {/* Four precision ceremonial corner diamonds */}
        {[
          [m, m],
          [width - m, m],
          [m, height - m],
          [width - m, height - m],
        ].map(([cx, cy], idx) => (
          <polygon
            key={idx}
            points={`${cx},${cy - 8} ${cx + 8},${cy} ${cx},${cy + 8} ${cx - 8},${cy}`}
            fill={gold}
          />
        ))}
      </svg>
    );
  }

  if (designStyle === 'blueprint-lab') {
    const lineCol = isDark ? 'rgba(100, 216, 255, 0.36)' : 'rgba(0, 98, 155, 0.28)';
    const strongCol = isDark ? '#64D8FF' : '#00629B';
    const ticks = [];
    for (let x = m + 60; x < width - m - 40; x += 60) {
      ticks.push(<line key={`tx-${x}`} x1={x} y1={m} x2={x} y2={m + 9} stroke={lineCol} strokeWidth={1.5} />);
      ticks.push(<line key={`bx-${x}`} x1={x} y1={height - m - 9} x2={x} y2={height - m} stroke={lineCol} strokeWidth={1.5} />);
    }
    for (let y = m + 60; y < height - m - 40; y += 60) {
      ticks.push(<line key={`ly-${y}`} x1={m} y1={y} x2={m + 9} y2={y} stroke={lineCol} strokeWidth={1.5} />);
      ticks.push(<line key={`ry-${y}`} x1={width - m - 9} y1={y} x2={width - m} y2={y} stroke={lineCol} strokeWidth={1.5} />);
    }
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 18 }}
        aria-hidden="true"
      >
        <rect
          x={m}
          y={m}
          width={width - m * 2}
          height={height - m * 2}
          fill="none"
          stroke={lineCol}
          strokeWidth={1.5}
          strokeDasharray="8 6"
        />
        {ticks}
        {/* Corner CAD crosshair targets */}
        {[
          [m, m],
          [width - m, m],
          [m, height - m],
          [width - m, height - m],
        ].map(([cx, cy], idx) => (
          <g key={idx} stroke={strongCol} strokeWidth={2}>
            <line x1={cx - 12} y1={cy} x2={cx + 12} y2={cy} />
            <line x1={cx} y1={cy - 12} x2={cx} y2={cy + 12} />
            <circle cx={cx} cy={cy} r={4.5} fill="none" />
          </g>
        ))}
      </svg>
    );
  }

  if (designStyle === 'christmas-festive') {
    const gold = isDark ? '#FFD27A' : '#C47600';
    const goldDeep = isDark ? '#FFA300' : '#9E6200';
    const innerM = m + 8;
    const starPath = (cx, cy, r) =>
      `M ${cx} ${cy - r} Q ${cx} ${cy} ${cx + r} ${cy} Q ${cx} ${cy} ${cx} ${cy + r} Q ${cx} ${cy} ${cx - r} ${cy} Q ${cx} ${cy} ${cx} ${cy - r} Z`;

    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 18 }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="xmas-gold-frame" x1="0" y1="0" x2={width} y2={height} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={gold} stopOpacity="0.95" />
            <stop offset="50%" stopColor={goldDeep} stopOpacity="0.55" />
            <stop offset="100%" stopColor={gold} stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Warm festive outer shimmer line + fine double gold border */}
        <rect x={m} y={m} width={width - m * 2} height={height - m * 2} rx={16} fill="none" stroke="url(#xmas-gold-frame)" strokeWidth={2.8} />
        <rect x={innerM} y={innerM} width={width - innerM * 2} height={height - innerM * 2} rx={12} fill="none" stroke={gold} strokeWidth={1.1} strokeOpacity={0.45} />

        {/* Delicate hanging golden star ornaments strictly in outer corners (clear of logo & badges) */}
        {[
          { x: Math.round(width * 0.042), len: 30, r: 8.5 },
          { x: Math.round(width * 0.958), len: 30, r: 8.5 },
          { x: Math.round(width * 0.44), len: 18, r: 5.5 },
          { x: Math.round(width * 0.56), len: 24, r: 6.5 },
        ].map((o, i) => (
          <g key={i}>
            <line x1={o.x} y1={m} x2={o.x} y2={m + o.len} stroke={gold} strokeWidth={1.4} strokeOpacity={0.85} />
            <circle cx={o.x} cy={m + o.len} r={o.r * 0.48} fill={gold} opacity={0.28} />
            <path d={starPath(o.x, m + o.len, o.r)} fill={gold} />
          </g>
        ))}

        {/* Small twinkling corner stars */}
        {[
          [m + 18, height - m - 18, 7],
          [width - m - 18, height - m - 18, 7],
          [width * 0.5, m, 9],
          [width * 0.5, height - m, 8],
        ].map(([cx, cy, r], idx) => (
          <path key={`cs-${idx}`} d={starPath(cx, cy, r)} fill={gold} opacity={0.92} />
        ))}
      </svg>
    );
  }

  return null;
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
