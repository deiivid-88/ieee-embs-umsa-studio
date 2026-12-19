import React from 'react';
import BiomedicalLayers from '../../brand/BiomedicalLayers';
import { VisualArtBackdrop, resolveArtworkSrc } from '../../brand/DynamicVisuals';
import { BRAND_COLORS, BRAND_GRADIENTS, FONTS, LOGOS, getThemeTokens } from '../../brand/theme';

/**
 * 16:9 Master Slide Background (1920 x 1080 px) for PowerPoint / Google Slides
 * 3 distinct slide templates:
 * - cinematic: Slide Portada / Keynote con arte 3D biomédico lateral
 * - editorial: Slide Contenido Limpio (espacio máximo despejado para texto y gráficos)
 * - kinetic: Slide Sección / Split (panel izquierdo 28% marca + 72% área limpia)
 */
export default function OfficeSlideMaster({
  mode = 'light',
  motif = 'ecg-telemetry',
  seed = 42,
  designStyle = 'cinematic',
  artworkId = 'bio-lab',
  customArtworkUrl = null,
  footerLabel = 'IEEE EMBS UMSA · Universidad Mayor de San Andrés · Gestión 2027',
  uid = 'slide-master',
}) {
  const theme = getThemeTokens(mode, false);
  const isDark = theme.isDark;
  const artSrc = resolveArtworkSrc(artworkId, customArtworkUrl, isDark);

  // STYLE 3: KINETIC SPLIT SECTION MASTER
  if (designStyle === 'kinetic') {
    return (
      <div
        style={{
          position: 'relative',
          width: 1920,
          height: 1080,
          overflow: 'hidden',
          backgroundColor: isDark ? '#051124' : '#FFFFFF',
          fontFamily: FONTS.sans,
          display: 'flex',
          boxSizing: 'border-box',
        }}
      >
        {/* Left 28% Architectural Brand Column */}
        <div
          style={{
            position: 'relative',
            width: 530,
            flexShrink: 0,
            background: 'linear-gradient(160deg, #071933 0%, #002855 55%, #7B2377 100%)',
            padding: '74px 56px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden',
            borderRight: `8px solid ${BRAND_COLORS.ieeeCyan}`,
          }}
        >
          {artSrc && (
            <img src={artSrc} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.42 }} />
          )}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,17,36,0.45) 0%, rgba(5,17,36,0.75) 100%)' }} />
          <img src={LOGOS.stackedWhite} alt="IEEE EMBS UMSA" style={{ position: 'relative', zIndex: 4, width: 320, height: 'auto', objectFit: 'contain' }} />
          <div style={{ position: 'relative', zIndex: 4, fontFamily: FONTS.mono, fontSize: 18, fontWeight: 600, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.82)' }}>
            {footerLabel}
          </div>
        </div>

        {/* Right 72% Clean Slide Canvas */}
        <div style={{ position: 'relative', flex: 1 }}>
          <BiomedicalLayers motif={motif} seed={seed} opacity={isDark ? 0.08 : 0.05} width={1390} height={1080} theme={theme} uid={`${uid}-k`} />
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 10, background: BRAND_GRADIENTS.accentBar }} />
          <div
            style={{
              position: 'absolute',
              right: 56,
              bottom: 34,
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 600,
              color: isDark ? 'rgba(180,200,224,0.75)' : '#4E6174',
            }}
          >
            @ieee.embs.umsa · umsa.ieee.org.bo
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'relative',
        width: 1920,
        height: 1080,
        overflow: 'hidden',
        background: isDark
          ? 'radial-gradient(circle at 88% 14%, rgba(123, 35, 119, 0.22) 0%, rgba(0, 98, 155, 0.18) 38%, rgba(5, 17, 36, 0) 70%), linear-gradient(155deg, #071933 0%, #051124 62%, #081329 100%)'
          : 'linear-gradient(160deg, #FFFFFF 0%, #F8FAFD 72%, #EFF5FB 100%)',
        fontFamily: FONTS.sans,
        boxSizing: 'border-box',
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 10, background: BRAND_GRADIENTS.accentBar, zIndex: 6 }} />
      <div style={{ position: 'absolute', top: 64, left: 0, width: 8, height: 140, backgroundColor: isDark ? BRAND_COLORS.ieeeCyan : BRAND_COLORS.embsPurple, borderRadius: '0 6px 6px 0', zIndex: 6 }} />

      {/* Style 1 (cinematic): Subtle 3D Biomedical Art Backdrop keeping left/center crystal clean */}
      {designStyle === 'cinematic' && (
        <VisualArtBackdrop
          artworkId={isDark ? artworkId : 'clinical-light'}
          customArtworkUrl={customArtworkUrl}
          theme={theme}
          intensity={isDark ? 0.52 : 0.65}
          scrimDirection="left"
          animate={false}
        />
      )}

      <BiomedicalLayers motif={motif} seed={seed} opacity={isDark ? 0.085 : 0.055} width={1920} height={1080} theme={theme} uid={`${uid}-${mode}`} />

      <div style={{ position: 'absolute', top: 40, right: 64, zIndex: 5 }}>
        <img src={isDark ? LOGOS.horizontalWhite : LOGOS.horizontalColor} alt="IEEE EMBS UMSA" style={{ height: isDark ? 56 : 70, width: 'auto', objectFit: 'contain', display: 'block' }} />
      </div>

      <div style={{ position: 'absolute', left: 64, right: 64, bottom: 34, zIndex: 5, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            height: 2,
            width: '100%',
            background: isDark
              ? 'linear-gradient(90deg, rgba(0,181,226,0.55) 0%, rgba(201,107,197,0.45) 55%, rgba(185,230,253,0.12) 100%)'
              : 'linear-gradient(90deg, #00629B 0%, #7B2377 52%, #D7E2EC 100%)',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: FONTS.mono, fontSize: 16, fontWeight: 600, letterSpacing: '0.07em', color: isDark ? 'rgba(180, 200, 224, 0.78)' : '#4E6174', textTransform: 'uppercase' }}>
          <span>{footerLabel}</span>
          <span>@ieee.embs.umsa · umsa.ieee.org.bo</span>
        </div>
      </div>
    </div>
  );
}
