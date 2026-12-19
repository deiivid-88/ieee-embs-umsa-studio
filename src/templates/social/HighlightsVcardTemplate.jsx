import React from 'react';
import {
  Activity,
  Award,
  Calendar,
  Cpu,
  Dna,
  Globe,
  Handshake,
  HeartPulse,
  Instagram,
  Mail,
  MapPin,
  Mic,
  Phone,
  QrCode,
  Smartphone,
  Users,
} from 'lucide-react';
import BiomedicalLayers from '../../brand/BiomedicalLayers';
import {
  BiomedicalEmblem3D,
  LiveEcgAccentBar,
  VisualArtBackdrop,
  getGlassCardStyle,
} from '../../brand/DynamicVisuals';
import { InstitutionalFooter, InstitutionalHeader } from '../../brand/HeaderFooterBars';
import QrBadge from '../../brand/QrBadge';
import { BRAND_COLORS, BRAND_GRADIENTS, FONTS, LOGOS } from '../../brand/theme';

export const IG_HIGHLIGHTS_PRESETS = [
  {
    id: 'directiva',
    label: 'Directiva 27',
    subtitle: 'GESTIÓN 2027',
    iconKey: 'users',
    emblemKind: 'award',
    accent: '#7B2377',
    accentBright: '#D482D0',
    artworkId: 'dna-glass',
  },
  {
    id: 'eventos',
    label: 'Eventos',
    subtitle: 'AGENDA',
    iconKey: 'calendar',
    emblemKind: 'heart',
    accent: '#00629B',
    accentBright: '#00B5E2',
    artworkId: 'cardiac-ecg',
  },
  {
    id: 'talleres',
    label: 'Talleres',
    subtitle: 'LABS',
    iconKey: 'cpu',
    emblemKind: 'chip',
    accent: '#007377',
    accentBright: '#00B5E2',
    artworkId: 'bio-lab',
  },
  {
    id: 'congreso',
    label: 'Congreso',
    subtitle: 'JORNADAS',
    iconKey: 'mic',
    emblemKind: 'neuro',
    accent: '#7B2377',
    accentBright: '#C96BC5',
    artworkId: 'mri-rings',
  },
  {
    id: 'biomedica',
    label: 'Biomédica',
    subtitle: 'CIENCIA',
    iconKey: 'dna',
    emblemKind: 'dna',
    accent: '#009CA6',
    accentBright: '#5AE4EE',
    artworkId: 'cell-microscopy',
  },
  {
    id: 'voluntarios',
    label: 'Voluntarios',
    subtitle: 'ÚNETE',
    iconKey: 'heart',
    emblemKind: 'heart',
    accent: '#00843D',
    accentBright: '#4CE08E',
    artworkId: 'bionic-neuro',
  },
  {
    id: 'aliados',
    label: 'Aliados',
    subtitle: 'SPONSORS',
    iconKey: 'handshake',
    emblemKind: 'award',
    accent: '#C47600',
    accentBright: '#FFA300',
    artworkId: 'andes-biomed',
  },
  {
    id: 'contacto',
    label: 'Contacto',
    subtitle: 'UMSA',
    iconKey: 'qr',
    emblemKind: 'chip',
    accent: '#00629B',
    accentBright: '#00B5E2',
    artworkId: 'wearable-biosensor',
  },
];

export const HIGHLIGHT_ICON_OPTIONS = [
  { id: 'users', label: 'Directiva / Equipo' },
  { id: 'calendar', label: 'Calendario / Eventos' },
  { id: 'cpu', label: 'Biochip / Talleres' },
  { id: 'mic', label: 'Ponencias / Congreso' },
  { id: 'dna', label: 'ADN / Biomédica' },
  { id: 'heart', label: 'Corazón / Voluntarios' },
  { id: 'handshake', label: 'Alianzas / Sponsors' },
  { id: 'qr', label: 'Contacto / QR' },
  { id: 'activity', label: 'ECG / Telemetría' },
  { id: 'award', label: 'Reconocimiento / IEEE' },
];

const ICON_COMPONENTS = {
  users: Users,
  calendar: Calendar,
  cpu: Cpu,
  mic: Mic,
  dna: Dna,
  heart: HeartPulse,
  handshake: Handshake,
  qr: QrCode,
  activity: Activity,
  award: Award,
};

function renderHighlightIcon(iconKey, size, color, strokeWidth = 1.75) {
  const Icon = ICON_COMPONENTS[iconKey] || Dna;
  return <Icon size={size} color={color} strokeWidth={strokeWidth} />;
}

/**
 * Generates a valid vCard 3.0 payload scannable by iOS & Android cameras.
 */
export function buildVcardString(data = {}) {
  const fullName = (data.fullName || 'Aaron David Alvarez Chura').trim();
  const parts = fullName.split(/\s+/);
  const first = parts.slice(0, Math.ceil(parts.length / 2)).join(' ');
  const last = parts.slice(Math.ceil(parts.length / 2)).join(' ');
  const role = (data.roleTitle || 'Tesorero · Gestión 2027').trim();
  const org = (data.organization || 'IEEE EMBS UMSA').trim();
  const phone = (data.phone || '+591 7000-0000').trim();
  const email = (data.email || 'embs.umsa@ieee.org').trim();
  const rawWeb = (data.web || 'umsa.ieee.org.bo').trim();
  const url = rawWeb.startsWith('http') ? rawWeb : `https://${rawWeb}`;
  const ig = (data.instagram || '@ieee.embs.umsa').trim();
  const city = (data.location || 'La Paz, Bolivia').trim();

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${last};${first};;;`,
    `FN:${fullName}`,
    `ORG:${org}`,
    `TITLE:${role}`,
    phone ? `TEL;TYPE=CELL:${phone}` : null,
    email ? `EMAIL;TYPE=WORK:${email}` : null,
    url ? `URL:${url}` : null,
    `ADR;TYPE=WORK:;;Facultad de Ingenieria UMSA;${city};;;Bolivia`,
    `NOTE:Capitulo Estudiantil IEEE EMBS UMSA | Instagram: ${ig}`,
    'END:VCARD',
  ].filter(Boolean);

  return lines.join('\n');
}

function getInitials(name = 'AA') {
  const parts = String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'EM';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Compact interactive Instagram Highlights strip shown below the canvas in Highlights mode
 */
export function IgHighlightsStripPreview({
  highlights,
  activeIndex,
  onSelectIndex,
  designStyle = 'cinematic',
  theme,
}) {
  const list = highlights && highlights.length ? highlights : IG_HIGHLIGHTS_PRESETS;

  return (
    <div className="mt-5 w-full max-w-[780px] rounded-2xl bg-[#0a182f] border border-slate-700/80 px-5 py-4 shadow-xl">
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#00B5E2]">
            <Instagram size={13} /> Vista Previa Perfil Instagram · @ieee.embs.umsa
          </span>
        </div>
        <span className="text-[11px] text-slate-400">
          Haz clic en cualquier burbuja para editar o exportar las 8 portadas
        </span>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
        {list.map((hl, idx) => {
          const isSel = idx === activeIndex;
          const accent = hl.accentBright || hl.accent || '#00B5E2';
          const bubbleBg =
            designStyle === 'kinetic'
              ? `linear-gradient(135deg, ${BRAND_COLORS.ieeeBlue} 0%, ${hl.accent || BRAND_COLORS.embsPurple} 100%)`
              : designStyle === 'editorial'
                ? theme.isDark
                  ? '#071730'
                  : '#FFFFFF'
                : 'radial-gradient(circle at 30% 25%, #0e3263 0%, #051124 85%)';

          const iconColor =
            designStyle === 'editorial' && !theme.isDark ? hl.accent || BRAND_COLORS.ieeeNavy : '#FFFFFF';

          return (
            <button
              key={hl.id || idx}
              type="button"
              onClick={() => onSelectIndex(idx)}
              className="group flex flex-col items-center gap-1.5 focus:outline-none"
            >
              <div
                className="p-[2.5px] rounded-full transition-transform duration-150 group-hover:scale-105"
                style={{
                  background: isSel
                    ? 'linear-gradient(135deg, #00B5E2 0%, #7B2377 55%, #FFA300 100%)'
                    : 'linear-gradient(135deg, rgba(0,181,226,0.55) 0%, rgba(123,35,119,0.55) 100%)',
                  boxShadow: isSel ? '0 0 18px rgba(0,181,226,0.45)' : 'none',
                }}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center border-2 border-[#0a182f]"
                  style={{ background: bubbleBg }}
                >
                  {renderHighlightIcon(hl.iconKey, 23, iconColor, 1.9)}
                </div>
              </div>
              <span
                className={`text-[10.5px] font-semibold truncate max-w-[74px] ${
                  isSel ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                }`}
              >
                {hl.label}
              </span>
              {isSel && (
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: accent }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Dual-purpose Social Template:
 * - mode === 'highlights': Circular-safe 1080×1080 Instagram Highlight Covers (8 presets, 3 styles)
 * - mode === 'vcard': Scannable Digital Contact Card with real vCard 3.0 QR (Directiva 2027, 3 styles)
 */
export default function HighlightsVcardTemplate({
  data,
  theme,
  width = 1080,
  height = 1080,
  motif = 'dna-helix-lattice',
  seed = 42,
  opacity = 0.11,
  media,
  designStyle = 'cinematic',
  artworkId = 'dna-glass',
  artworkIntensity = 0.78,
  animate = true,
  highlightIndexOverride = null,
  uid = 'hlv',
}) {
  const mode = data.mode || 'highlights';

  // ============================================================================
  // MODE 1: INSTAGRAM HIGHLIGHT COVERS (1080 × 1080 circular-safe)
  // ============================================================================
  if (mode === 'highlights') {
    const highlights = data.highlights && data.highlights.length ? data.highlights : IG_HIGHLIGHTS_PRESETS;
    const idx =
      highlightIndexOverride !== null
        ? highlightIndexOverride
        : Math.min(Math.max(0, data.activeHighlightIndex || 0), highlights.length - 1);
    const activeHl = highlights[idx] || IG_HIGHLIGHTS_PRESETS[0];
    const showLabel = data.showHighlightLabel ?? true;
    const hlArtworkId =
      data.usePerHighlightArt && activeHl.artworkId ? activeHl.artworkId : artworkId;
    const accent = activeHl.accent || BRAND_COLORS.ieeeBlue;
    const accentBright = activeHl.accentBright || BRAND_COLORS.ieeeCyan;

    // STYLE 2: EDITORIAL ARCHITECTURAL COMPASS RING
    if (designStyle === 'editorial') {
      const bg = theme.isDark ? '#051124' : '#F7FAFE';
      const ringColor = theme.isDark ? 'rgba(185, 230, 253, 0.25)' : 'rgba(0, 98, 155, 0.22)';
      const titleColor = theme.isDark ? '#FFFFFF' : BRAND_COLORS.ieeeNavy;
      const subColor = theme.isDark ? accentBright : accent;

      return (
        <div
          style={{
            position: 'relative',
            width,
            height,
            overflow: 'hidden',
            background: theme.isDark
              ? 'radial-gradient(circle at 50% 44%, #0d254d 0%, #051124 72%)'
              : 'radial-gradient(circle at 50% 44%, #FFFFFF 0%, #EEF4FA 82%)',
            backgroundColor: bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.sans,
            boxSizing: 'border-box',
          }}
        >
          <BiomedicalLayers
            motif={motif}
            seed={seed + idx * 7}
            opacity={Math.min(opacity, theme.isDark ? 0.1 : 0.06)}
            width={width}
            height={height}
            theme={theme}
            uid={`${uid}-hl-ed`}
          />

          {/* Precision Concentric Scientific Rings (fully inside IG circular crop) */}
          <svg
            width={820}
            height={820}
            viewBox="0 0 820 820"
            style={{ position: 'absolute', pointerEvents: 'none', zIndex: 2 }}
          >
            <circle
              cx="410"
              cy="410"
              r="386"
              fill="none"
              stroke={ringColor}
              strokeWidth="2.5"
              strokeDasharray="10 14"
            />
            <circle
              cx="410"
              cy="410"
              r="348"
              fill="none"
              stroke={theme.isDark ? accentBright : accent}
              strokeWidth="4"
              strokeOpacity={theme.isDark ? 0.72 : 0.6}
            />
            <circle
              cx="410"
              cy="410"
              r="324"
              fill="none"
              stroke={ringColor}
              strokeWidth="1.5"
            />
          </svg>

          {/* Centered Medallion Content */}
          <div
            style={{
              position: 'relative',
              zIndex: 5,
              width: 600,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: 24,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 23,
                fontWeight: 700,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: subColor,
              }}
            >
              {activeHl.subtitle || 'IEEE EMBS'}
            </span>

            <div
              style={{
                width: 290,
                height: 290,
                borderRadius: '50%',
                background: theme.isDark
                  ? `radial-gradient(circle at 35% 30%, ${accent}55 0%, rgba(8,24,52,0.92) 74%)`
                  : `radial-gradient(circle at 35% 30%, #FFFFFF 0%, #E7F1FA 80%)`,
                border: `3.5px solid ${theme.isDark ? accentBright : accent}`,
                boxShadow: theme.isDark
                  ? `0 24px 60px rgba(0,0,0,0.55), 0 0 42px ${accent}45`
                  : '0 22px 48px rgba(0, 40, 85, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {renderHighlightIcon(
                activeHl.iconKey,
                148,
                theme.isDark ? '#FFFFFF' : BRAND_COLORS.ieeeNavy,
                1.65
              )}
            </div>

            {showLabel && (
              <div
                style={{
                  fontSize: 56,
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: titleColor,
                  lineHeight: 1.05,
                }}
              >
                {activeHl.label}
              </div>
            )}

            <div
              style={{
                width: 96,
                height: 5,
                borderRadius: 99,
                background: BRAND_GRADIENTS.accentBar,
              }}
            />

            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: '0.18em',
                color: theme.textMuted,
              }}
            >
              IEEE EMBS UMSA
            </span>
          </div>
        </div>
      );
    }

    // STYLE 3: KINETIC VIBRANT GRADIENT ORB
    if (designStyle === 'kinetic') {
      return (
        <div
          style={{
            position: 'relative',
            width,
            height,
            overflow: 'hidden',
            background: `linear-gradient(135deg, ${BRAND_COLORS.ieeeNavy} 0%, ${BRAND_COLORS.ieeeBlue} 46%, ${accent} 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.sans,
            boxSizing: 'border-box',
          }}
        >
          {/* Energetic Diagonal Glow Streaks */}
          <div
            style={{
              position: 'absolute',
              top: '-18%',
              right: '-14%',
              width: 720,
              height: 720,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${accentBright}66 0%, rgba(0,181,226,0) 68%)`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '-22%',
              left: '-16%',
              width: 720,
              height: 720,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(123,35,119,0.58) 0%, rgba(123,35,119,0) 68%)',
            }}
          />

          <BiomedicalLayers
            motif="ecg-telemetry"
            seed={seed + idx * 11}
            opacity={0.14}
            width={width}
            height={height}
            theme={{ ...theme, isDark: true, motifColorPrimary: '#FFFFFF', motifColorSecondary: '#00B5E2' }}
            uid={`${uid}-hl-kin`}
          />

          {/* Bold White Circular Safe Ring */}
          <div
            style={{
              position: 'relative',
              zIndex: 5,
              width: 740,
              height: 740,
              borderRadius: '50%',
              border: '6px solid rgba(255,255,255,0.88)',
              boxShadow: '0 28px 80px rgba(0, 12, 34, 0.5), inset 0 0 48px rgba(255,255,255,0.16)',
              background: 'rgba(5, 17, 36, 0.24)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 28,
              padding: 48,
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                width: 280,
                height: 280,
                borderRadius: 68,
                background: 'linear-gradient(145deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.08) 100%)',
                border: '3px solid rgba(255,255,255,0.55)',
                boxShadow: '0 20px 44px rgba(0, 14, 38, 0.36)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {renderHighlightIcon(activeHl.iconKey, 152, '#FFFFFF', 2.0)}
            </div>

            {showLabel && (
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  color: BRAND_COLORS.ieeeNavy,
                  padding: '14px 40px',
                  borderRadius: 999,
                  fontSize: 44,
                  fontWeight: 800,
                  letterSpacing: '-0.015em',
                  boxShadow: '0 14px 32px rgba(0, 14, 38, 0.36)',
                }}
              >
                {activeHl.label}
              </div>
            )}

            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: '0.2em',
                color: 'rgba(255,255,255,0.9)',
                textTransform: 'uppercase',
              }}
            >
              {activeHl.subtitle || 'EMBS UMSA'}
            </span>
          </div>
        </div>
      );
    }

    // STYLE 1 (DEFAULT): CINEMATIC 3D SCULPTURAL MEDALLION
    return (
      <div
        style={{
          position: 'relative',
          width,
          height,
          overflow: 'hidden',
          background: theme.bgCanvasGradient,
          backgroundColor: theme.bgCanvas,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONTS.sans,
          boxSizing: 'border-box',
        }}
      >
        <VisualArtBackdrop
          artworkId={hlArtworkId}
          customArtworkUrl={media?.customArtwork}
          theme={theme}
          intensity={artworkIntensity}
          scrimDirection="subtle"
          animate={animate}
        />
        <BiomedicalLayers
          motif={motif}
          seed={seed + idx * 5}
          opacity={Math.min(opacity, 0.12)}
          width={width}
          height={height}
          theme={theme}
          uid={`${uid}-hl-cin`}
        />

        {/* Circular Luminous Halo Frame (760px diameter = 100% IG circular crop safe) */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            width: 760,
            height: 760,
            borderRadius: '50%',
            padding: 8,
            background: `linear-gradient(135deg, ${BRAND_COLORS.ieeeCyan} 0%, ${accent} 52%, ${BRAND_COLORS.embsPurple} 100%)`,
            boxShadow: theme.isDark
              ? `0 28px 90px rgba(0,0,0,0.65), 0 0 70px ${accent}55`
              : '0 24px 64px rgba(0,40,85,0.22)',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              background: theme.isDark
                ? 'radial-gradient(circle at 50% 36%, rgba(14, 42, 84, 0.86) 0%, rgba(5, 17, 36, 0.94) 76%)'
                : 'radial-gradient(circle at 50% 36%, rgba(255, 255, 255, 0.95) 0%, rgba(237, 244, 250, 0.92) 78%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 24,
              padding: 48,
              boxSizing: 'border-box',
              position: 'relative',
            }}
          >
            {/* Sculptural 3D Emblem or Crisp Icon Orb */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BiomedicalEmblem3D
                kind={activeHl.emblemKind || 'dna'}
                size={250}
                animate={animate}
                uid={`${uid}-emb-${idx}`}
              />
              {/* Crisp foreground Lucide indicator badge so every category is unmistakable even at 48px */}
              <div
                style={{
                  position: 'absolute',
                  right: -18,
                  bottom: -14,
                  width: 92,
                  height: 92,
                  borderRadius: '50%',
                  background: `linear-gradient(145deg, ${accentBright} 0%, ${accent} 100%)`,
                  border: `5px solid ${theme.isDark ? '#051124' : '#FFFFFF'}`,
                  boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {renderHighlightIcon(activeHl.iconKey, 42, '#FFFFFF', 2.2)}
              </div>
            </div>

            {showLabel && (
              <div style={{ textAlign: 'center', marginTop: 8 }}>
                <div
                  style={{
                    fontSize: 58,
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    color: theme.textPrimary,
                    lineHeight: 1.04,
                    textShadow: theme.isDark ? '0 6px 22px rgba(0,0,0,0.65)' : 'none',
                  }}
                >
                  {activeHl.label}
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: FONTS.mono,
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                    color: theme.isDark ? accentBright : accent,
                    textTransform: 'uppercase',
                  }}
                >
                  {activeHl.subtitle || 'IEEE EMBS UMSA'}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // MODE 2: DIGITAL VCARD QR CONTACT CARD (1080×1350 / 1080×1080 / 1080×1920)
  // ============================================================================
  const isStory = height >= 1800;
  const isSquare = width === height;
  const padTop = isStory ? 250 : isSquare ? 46 : 56;
  const padBottom = isStory ? 316 : isSquare ? 42 : 52;
  const padX = 58;

  const vcardPayload = buildVcardString(data);
  const fullName = data.fullName || 'Aaron David Alvarez Chura';
  const roleTitle = data.roleTitle || 'Tesorero · Gestión 2027';
  const chapterLine = data.organization || 'Capítulo Estudiantil IEEE EMBS UMSA';
  const initials = data.initials || getInitials(fullName);
  const boardPhotos = media?.boardPhotos || {};
  const officerPhoto =
    (data.selectedOfficerId && boardPhotos[data.selectedOfficerId]) || media?.photo || null;
  const photoZoom = media?.photoZoom ?? 1;
  const photoX = media?.photoX ?? 0;
  const photoY = media?.photoY ?? 0;

  const glass = getGlassCardStyle(theme);
  const qrSize = isSquare ? 236 : isStory ? 310 : 270;

  const contactItems = [
    { icon: Phone, label: 'TELÉFONO / WHATSAPP', value: data.phone || '+591 7000-0000', color: BRAND_COLORS.ieeeCyan },
    { icon: Mail, label: 'CORREO INSTITUCIONAL', value: data.email || 'embs.umsa@ieee.org', color: BRAND_COLORS.embsOrchidText },
    { icon: Instagram, label: 'INSTAGRAM OFICIAL', value: data.instagram || '@ieee.embs.umsa', color: '#D482D0' },
    { icon: Globe, label: 'PORTAL WEB', value: data.web || 'umsa.ieee.org.bo', color: BRAND_COLORS.ieeeCyan },
  ];

  const renderPortrait = (size = 152) => (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        padding: 5,
        background: BRAND_GRADIENTS.accentBarVertical,
        boxShadow: theme.isDark
          ? '0 14px 36px rgba(0,0,0,0.5), 0 0 28px rgba(0,181,226,0.28)'
          : '0 10px 26px rgba(0,40,85,0.16)',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          overflow: 'hidden',
          background: theme.isDark
            ? 'linear-gradient(145deg, #0e2d5c 0%, #051124 100%)'
            : 'linear-gradient(145deg, #EDF4FA 0%, #D9E8F6 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {officerPhoto ? (
          <img
            src={officerPhoto}
            alt={fullName}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `translate(${photoX}px, ${photoY}px) scale(${photoZoom})`,
              display: 'block',
            }}
          />
        ) : (
          <span
            style={{
              fontSize: Math.round(size * 0.34),
              fontWeight: 800,
              color: theme.isDark ? '#8EE8FF' : BRAND_COLORS.ieeeNavy,
              letterSpacing: '-0.02em',
            }}
          >
            {initials}
          </span>
        )}
      </div>
    </div>
  );

  // ---- VCARD STYLE 2: EDITORIAL SPLIT ----
  if (designStyle === 'editorial') {
    return (
      <div
        style={{
          position: 'relative',
          width,
          height,
          overflow: 'hidden',
          backgroundColor: theme.isDark ? '#051124' : '#F6F9FC',
          color: theme.textPrimary,
          fontFamily: FONTS.sans,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: `${padTop}px ${padX}px ${padBottom}px`,
          boxSizing: 'border-box',
        }}
      >
        <BiomedicalLayers
          motif={motif}
          seed={seed}
          opacity={Math.min(opacity, theme.isDark ? 0.08 : 0.05)}
          width={width}
          height={height}
          theme={theme}
          uid={`${uid}-vc-ed`}
        />

        <InstitutionalHeader
          theme={theme}
          logoHeight={isSquare ? 54 : 60}
          rightTag="TARJETA DIGITAL · VCARD"
          coLogos={media?.coLogos}
        />

        {/* Editorial Split Architectural Body */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '1.12fr 0.88fr',
            gap: 28,
            margin: isSquare ? '24px 0' : '36px 0',
            alignItems: 'stretch',
          }}
        >
          {/* Left Typography & Contact Column */}
          <div
            style={{
              ...glass,
              borderRadius: 24,
              padding: isSquare ? '28px 30px' : '36px 34px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              borderLeft: `6px solid ${BRAND_COLORS.embsPurple}`,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 22 }}>
                {renderPortrait(isSquare ? 104 : 120)}
                <div>
                  <div
                    style={{
                      display: 'inline-block',
                      padding: '6px 14px',
                      borderRadius: 999,
                      backgroundColor: BRAND_COLORS.embsPurple,
                      color: '#FFFFFF',
                      fontFamily: FONTS.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      letterSpacing: '0.09em',
                      textTransform: 'uppercase',
                      marginBottom: 8,
                    }}
                  >
                    {data.ribbon || 'DIRECTIVA 2027'}
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 600, color: theme.textMuted }}>
                    {data.location || 'La Paz, Bolivia'}
                  </div>
                </div>
              </div>

              <h1
                style={{
                  margin: 0,
                  fontSize: isSquare ? 42 : 48,
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: '-0.02em',
                  color: theme.textPrimary,
                }}
              >
                {fullName}
              </h1>

              <div
                style={{
                  marginTop: 12,
                  fontSize: 23,
                  fontWeight: 700,
                  color: theme.isDark ? BRAND_COLORS.ieeeCyan : BRAND_COLORS.ieeeBlue,
                }}
              >
                {roleTitle}
              </div>

              <div style={{ marginTop: 6, fontSize: 18.5, fontWeight: 500, color: theme.textMuted }}>
                {chapterLine}
              </div>
            </div>

            <div
              style={{
                borderTop: `1.5px solid ${theme.borderSubtle}`,
                paddingTop: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: isSquare ? 11 : 14,
              }}
            >
              {contactItems.map((c, idx) => {
                const Icon = c.icon;
                return (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 10,
                        backgroundColor: theme.isDark ? 'rgba(0,98,155,0.34)' : '#EBF4FB',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={20} color={theme.isDark ? c.color : BRAND_COLORS.ieeeBlue} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 700, color: theme.textMuted, letterSpacing: '0.08em' }}>
                        {c.label}
                      </div>
                      <div style={{ fontSize: 20, fontWeight: 700, color: theme.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {c.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Monolith Scannable QR Column */}
          <div
            style={{
              borderRadius: 24,
              background: 'linear-gradient(160deg, #002855 0%, #00629B 55%, #7B2377 100%)',
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#FFFFFF',
              boxShadow: '0 22px 54px rgba(0, 18, 46, 0.34)',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: '0.16em', color: '#9BE9FF' }}>
                ESCANEA CON TU CÁMARA
              </div>
              <div style={{ fontSize: 23, fontWeight: 800, marginTop: 6 }}>
                Guardar Contacto
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 22,
                padding: 16,
                boxShadow: '0 20px 44px rgba(0,0,0,0.35)',
              }}
            >
              <QrBadge
                value={vcardPayload}
                size={qrSize}
                fgColor="#002855"
                bgColor="#FFFFFF"
                padding={6}
                borderColor="transparent"
                label="VCARD 3.0 OFICIAL"
                labelColor="#00629B"
              />
            </div>

            <div style={{ textAlign: 'center', width: '100%' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 17, fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>
                <Smartphone size={18} />
                <span>iOS & Android · Sin app externa</span>
              </div>
            </div>
          </div>
        </div>

        <InstitutionalFooter
          theme={theme}
          instagram={data.instagram}
          web={data.web}
          email={data.email}
          note={data.badgeCode || 'IEEE EMBS UMSA · GESTIÓN 2027'}
          compact={isSquare}
        />
      </div>
    );
  }

  // ---- VCARD STYLE 3: KINETIC BENTO MODULAR ----
  if (designStyle === 'kinetic') {
    return (
      <div
        style={{
          position: 'relative',
          width,
          height,
          overflow: 'hidden',
          background: theme.bgCanvasGradient,
          backgroundColor: theme.bgCanvas,
          color: theme.textPrimary,
          fontFamily: FONTS.sans,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: `${padTop}px ${padX}px ${padBottom}px`,
          boxSizing: 'border-box',
        }}
      >
        {/* Top Angled Accent Ribbon */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 12,
            background: BRAND_GRADIENTS.accentBar,
            zIndex: 10,
          }}
        />
        <BiomedicalLayers
          motif="ecg-telemetry"
          seed={seed}
          opacity={Math.min(opacity, 0.11)}
          width={width}
          height={height}
          theme={theme}
          uid={`${uid}-vc-kin`}
        />

        <InstitutionalHeader
          theme={theme}
          logoHeight={isSquare ? 52 : 58}
          rightTag="CONTACTO DIRECTO · 2027"
          coLogos={media?.coLogos}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 5,
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: isSquare ? 18 : 24,
            margin: isSquare ? '18px 0' : '26px 0',
          }}
        >
          {/* Bento Row 1: Identity Hero + QR Module */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: 20,
              alignItems: 'stretch',
            }}
          >
            <div
              style={{
                borderRadius: 24,
                background: 'linear-gradient(140deg, #002855 0%, #00629B 62%, #7B2377 100%)',
                padding: isSquare ? 28 : 34,
                color: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 20px 48px rgba(0, 18, 46, 0.42)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                {renderPortrait(isSquare ? 112 : 128)}
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    padding: '7px 14px',
                    borderRadius: 10,
                    backgroundColor: 'rgba(255,255,255,0.16)',
                    border: '1.5px solid rgba(255,255,255,0.34)',
                    letterSpacing: '0.1em',
                  }}
                >
                  {data.ribbon || 'TESORERÍA'}
                </span>
              </div>

              <div style={{ marginTop: 18 }}>
                <h1 style={{ margin: 0, fontSize: isSquare ? 40 : 46, fontWeight: 800, lineHeight: 1.07 }}>
                  {fullName}
                </h1>
                <div style={{ marginTop: 10, fontSize: 22, fontWeight: 700, color: '#9BE9FF' }}>
                  {roleTitle}
                </div>
                <div style={{ marginTop: 5, fontSize: 18, color: 'rgba(255,255,255,0.85)' }}>
                  {chapterLine}
                </div>
              </div>
            </div>

            <div
              style={{
                ...glass,
                borderRadius: 24,
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                borderTop: `5px solid ${BRAND_COLORS.ieeeCyan}`,
              }}
            >
              <QrBadge
                value={vcardPayload}
                size={isSquare ? 210 : 254}
                fgColor="#002855"
                bgColor="#FFFFFF"
                padding={10}
                borderColor="#D7E2EC"
              />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15.5,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: theme.isDark ? BRAND_COLORS.ieeeCyan : BRAND_COLORS.ieeeBlue,
                }}
              >
                ESCANEA · GUARDAR VCARD
              </span>
            </div>
          </div>

          <LiveEcgAccentBar height={32} animate={animate} />

          {/* Bento Row 2: 2×2 Contact Tiles */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {contactItems.map((c, idx) => {
              const Icon = c.icon;
              return (
                <div
                  key={idx}
                  style={{
                    ...glass,
                    borderRadius: 18,
                    padding: isSquare ? '16px 20px' : '20px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    borderLeft: `5px solid ${idx % 2 === 0 ? BRAND_COLORS.ieeeBlue : BRAND_COLORS.embsPurple}`,
                  }}
                >
                  <Icon size={26} color={theme.isDark ? c.color : BRAND_COLORS.ieeeBlue} style={{ flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 12.5, fontWeight: 700, color: theme.textMuted, letterSpacing: '0.08em' }}>
                      {c.label}
                    </div>
                    <div style={{ fontSize: 21, fontWeight: 700, color: theme.textPrimary, marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {c.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <InstitutionalFooter
          theme={theme}
          instagram={data.instagram}
          web={data.web}
          email={data.email}
          note={data.location || 'LA PAZ, BOLIVIA · UMSA'}
          compact={isSquare}
        />
      </div>
    );
  }

  // ---- VCARD STYLE 1 (DEFAULT): CINEMATIC 3D GLASS BUSINESS CARD ----
  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        background: theme.bgCanvasGradient,
        backgroundColor: theme.bgCanvas,
        color: theme.textPrimary,
        fontFamily: FONTS.sans,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: `${padTop}px ${padX}px ${padBottom}px`,
        boxSizing: 'border-box',
      }}
    >
      <VisualArtBackdrop
        artworkId={artworkId}
        customArtworkUrl={media?.customArtwork}
        theme={theme}
        intensity={artworkIntensity}
        scrimDirection="radial"
        animate={animate}
      />
      <BiomedicalLayers
        motif={motif}
        seed={seed}
        opacity={Math.min(opacity, 0.11)}
        width={width}
        height={height}
        theme={theme}
        uid={`${uid}-vc-cin`}
      />

      <InstitutionalHeader
        theme={theme}
        logoHeight={isSquare ? 54 : 60}
        rightTag="TARJETA DIGITAL · 2027"
        coLogos={media?.coLogos}
      />

      {/* Central Dimensional Glass vCard */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          ...glass,
          borderRadius: 30,
          padding: isSquare ? '30px 34px' : '40px 42px',
          display: 'flex',
          flexDirection: 'column',
          gap: isSquare ? 22 : 30,
          borderTop: `5px solid ${BRAND_COLORS.ieeeCyan}`,
        }}
      >
        {/* Top Officer Identity Strip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {renderPortrait(isSquare ? 142 : 168)}

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: '6px 14px',
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #00629B 0%, #7B2377 100%)',
                  color: '#FFFFFF',
                }}
              >
                {data.ribbon || 'TESORERÍA · 2027'}
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 600,
                  color: theme.textMuted,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <MapPin size={15} color={theme.accentPrimary} />
                {data.location || 'La Paz, Bolivia'}
              </span>
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: isSquare ? 44 : 52,
                fontWeight: 800,
                lineHeight: 1.07,
                letterSpacing: '-0.02em',
                color: theme.textPrimary,
              }}
            >
              {fullName}
            </h1>

            <div
              style={{
                marginTop: 10,
                fontSize: 25,
                fontWeight: 700,
                color: theme.isDark ? BRAND_COLORS.ieeeCyan : BRAND_COLORS.ieeeBlue,
              }}
            >
              {roleTitle}
            </div>
            <div style={{ marginTop: 4, fontSize: 19, fontWeight: 500, color: theme.textMuted }}>
              {chapterLine}
            </div>
          </div>
        </div>

        {/* Bottom Split: Contact Grid + Scannable vCard QR Dock */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: 24,
            alignItems: 'center',
            paddingTop: isSquare ? 18 : 24,
            borderTop: `1.5px solid ${theme.borderSubtle}`,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: isSquare ? 12 : 16 }}>
            {contactItems.map((c, idx) => {
              const Icon = c.icon;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: isSquare ? '11px 16px' : '13px 18px',
                    borderRadius: 14,
                    backgroundColor: theme.isDark ? 'rgba(5, 17, 36, 0.62)' : '#F3F7FC',
                    border: `1px solid ${theme.borderSubtle}`,
                  }}
                >
                  <Icon size={22} color={theme.isDark ? c.color : BRAND_COLORS.ieeeBlue} style={{ flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 700, color: theme.textMuted, letterSpacing: '0.08em' }}>
                      {c.label}
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 700, color: theme.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {c.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: isSquare ? '18px 16px' : '24px 20px',
              borderRadius: 22,
              backgroundColor: '#FFFFFF',
              boxShadow: '0 18px 44px rgba(0, 12, 34, 0.36)',
              border: `2.5px solid ${BRAND_COLORS.ieeeCyan}`,
              gap: 10,
            }}
          >
            <QrBadge
              value={vcardPayload}
              size={qrSize}
              fgColor="#002855"
              bgColor="#FFFFFF"
              padding={4}
              borderColor="transparent"
            />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 800, color: BRAND_COLORS.ieeeNavy, letterSpacing: '0.08em' }}>
                ESCANEAR VCARD QR
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: '#4E6174', marginTop: 2 }}>
                Guarda contacto en 1 segundo
              </div>
            </div>
          </div>
        </div>
      </div>

      <InstitutionalFooter
        theme={theme}
        instagram={data.instagram}
        web={data.web}
        email={data.email}
        note={data.badgeCode || 'IEEE EMBS UMSA · GESTIÓN 2027'}
        compact={isSquare}
      />
    </div>
  );
}
