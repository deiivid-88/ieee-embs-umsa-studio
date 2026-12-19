import React from 'react';
import { Clock, Globe, Instagram, Mail, Radio, Sparkles } from 'lucide-react';
import BiomedicalLayers from '../../brand/BiomedicalLayers';
import {
  BiomedicalEmblem3D,
  LiveEcgAccentBar,
  VisualArtBackdrop,
  getGlassCardStyle,
} from '../../brand/DynamicVisuals';
import QrBadge from '../../brand/QrBadge';
import { BRAND_COLORS, BRAND_GRADIENTS, FONTS } from '../../brand/theme';

/**
 * Stream Start / Break / Outro Screen (1920 x 1080 px) with 3 distinct visual layouts
 */
export default function StreamScreenTemplate({
  data,
  theme,
  width = 1920,
  height = 1080,
  motif,
  seed,
  opacity,
  media,
  designStyle = 'cinematic',
  artworkId = 'dna-glass',
  artworkIntensity = 0.75,
  animate = true,
  uid = 'scr',
}) {
  const statusMap = {
    inicio: { badge: 'TRANSMISIÓN INICIANDO PRONTO', pillBg: BRAND_COLORS.ieeeBlue, icon: Radio },
    espera: { badge: 'PAUSA BREVE · VOLVEMOS ENSEGUIDA', pillBg: BRAND_COLORS.ieeeTeal, icon: Clock },
    cierre: { badge: 'GRACIAS POR PARTICIPAR', pillBg: BRAND_COLORS.embsPurple, icon: Sparkles },
  };
  const current = statusMap[data.screenMode] || statusMap.inicio;
  const StatusIcon = current.icon;
  const glass = getGlassCardStyle(theme);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        background: theme.bgCanvasGradient,
        color: theme.textPrimary,
        fontFamily: FONTS.sans,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '80px 124px 72px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 10, background: BRAND_GRADIENTS.accentBar, zIndex: 6 }} />

      <VisualArtBackdrop
        artworkId={artworkId}
        customArtworkUrl={media?.customArtwork}
        theme={theme}
        intensity={artworkIntensity}
        scrimDirection={designStyle === 'kinetic' ? 'radial' : 'left'}
        animate={animate}
      />

      {designStyle === 'kinetic' && (
        <div
          style={{
            position: 'absolute',
            top: '22%',
            left: '-10%',
            right: '-10%',
            height: 280,
            transform: 'rotate(-4deg)',
            background: 'linear-gradient(90deg, rgba(0,98,155,0.34) 0%, rgba(123,35,119,0.38) 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      )}

      <BiomedicalLayers motif={motif} seed={seed} opacity={opacity * 0.7} width={width} height={height} theme={theme} uid={uid} />

      {/* Top Status Strip */}
      <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div
          className={animate ? 'embs-anim-pulse-glow' : ''}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            fontFamily: FONTS.mono,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#FFFFFF',
            backgroundColor: current.pillBg,
            padding: '12px 28px',
            borderRadius: 999,
            boxShadow: '0 10px 28px rgba(0,0,0,0.35)',
          }}
        >
          <StatusIcon size={24} strokeWidth={2.3} />
          <span>{data.statusLabel || current.badge}</span>
        </div>

        <span style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: '0.1em', color: theme.textMuted, textTransform: 'uppercase' }}>
          {data.sessionTag}
        </span>
      </div>

      {/* Center Stage (3 distinct compositions) */}
      {designStyle === 'kinetic' ? (
        <div style={{ position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 26 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <BiomedicalEmblem3D kind="heart" size={96} animate={animate} uid={`${uid}-k`} />
            <img src={theme.logoStacked} alt="IEEE EMBS UMSA" style={{ height: 195, width: 'auto', objectFit: 'contain' }} />
          </div>
          <h1 style={{ margin: 0, fontSize: 72, fontWeight: 800, lineHeight: 1.05, maxWidth: 1420, color: theme.textPrimary, textShadow: theme.isDark ? '0 10px 34px rgba(0,0,0,0.5)' : 'none' }}>
            {data.eventTitle}
          </h1>
          <div style={{ width: 900 }}>
            <LiveEcgAccentBar height={42} animate={animate} />
          </div>
          {data.subtitle && (
            <p style={{ margin: 0, fontSize: 30, color: theme.textBody, maxWidth: 1180, lineHeight: 1.38 }}>{data.subtitle}</p>
          )}
        </div>
      ) : designStyle === 'editorial' ? (
        <div style={{ position: 'relative', zIndex: 5, display: 'grid', gridTemplateColumns: '480px 1fr', gap: 56, alignItems: 'center' }}>
          <div style={{ ...glass, borderRadius: 28, padding: '44px 36px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, borderTop: `5px solid ${BRAND_COLORS.embsPurple}` }}>
            <img src={theme.logoStacked} alt="IEEE EMBS UMSA" style={{ height: 210, width: 'auto', objectFit: 'contain' }} />
            {data.showQr && (
              <QrBadge value={data.qrUrl} size={180} fgColor="#002855" bgColor="#FFFFFF" padding={12} borderRadius={14} borderColor={theme.borderSubtle} label={data.qrLabel || 'ASISTENCIA'} />
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <BiomedicalEmblem3D kind="dna" size={76} animate={animate} uid={`${uid}-e`} />
            <h1 style={{ margin: 0, fontSize: 74, fontWeight: 800, lineHeight: 1.06, color: theme.textPrimary }}>{data.eventTitle}</h1>
            <LiveEcgAccentBar height={38} animate={animate} />
            {data.subtitle && <p style={{ margin: 0, fontSize: 32, color: theme.textBody, lineHeight: 1.4 }}>{data.subtitle}</p>}
          </div>
        </div>
      ) : (
        /* STYLE 1 (DEFAULT): CINEMATIC FLOATING GLASS STAGE */
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            ...glass,
            borderRadius: 32,
            padding: '50px 58px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 64,
          }}
        >
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <img src={theme.logoStacked} alt="IEEE EMBS UMSA" style={{ height: 190, width: 'auto', objectFit: 'contain', display: 'block' }} />
              <BiomedicalEmblem3D kind="chip" size={82} animate={animate} uid={`${uid}-c`} />
            </div>

            <h1 style={{ margin: 0, fontSize: 66, fontWeight: 800, lineHeight: 1.07, letterSpacing: '-0.025em', color: theme.textPrimary }}>
              {data.eventTitle}
            </h1>

            <LiveEcgAccentBar height={34} animate={animate} />

            {data.subtitle && (
              <p style={{ margin: 0, fontSize: 30, fontWeight: theme.bodyWeight, lineHeight: 1.38, color: theme.textBody }}>
                {data.subtitle}
              </p>
            )}
          </div>

          {data.showQr && (
            <div
              style={{
                backgroundColor: theme.isDark ? 'rgba(5,17,36,0.75)' : '#FFFFFF',
                border: `2px solid ${theme.borderStrong}`,
                borderRadius: 24,
                padding: '30px 26px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
                flexShrink: 0,
              }}
            >
              <QrBadge value={data.qrUrl} size={220} fgColor="#002855" bgColor="#FFFFFF" padding={14} borderRadius={16} borderColor={theme.borderSubtle} />
              <span style={{ fontFamily: FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: '0.1em', color: theme.accentPrimary, textTransform: 'uppercase' }}>
                {data.qrLabel || 'ASISTENCIA / RECURSOS'}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Footer Social Strip */}
      <div style={{ position: 'relative', zIndex: 5 }}>
        <div style={{ height: 4, width: '100%', background: BRAND_GRADIENTS.accentBar, borderRadius: 99, marginBottom: 20 }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 25, fontWeight: 600, color: theme.textBody }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 38 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><Instagram size={25} color={theme.accentEmbsText} />{data.instagram}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><Globe size={25} color={theme.accentPrimary} />{data.web}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><Mail size={25} color={theme.accentPrimary} />{data.email}</span>
          </div>
          <span style={{ fontFamily: FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: '0.08em', color: theme.textMuted }}>
            LA PAZ · BOLIVIA
          </span>
        </div>
      </div>
    </div>
  );
}
