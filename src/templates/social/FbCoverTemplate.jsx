import React from 'react';
import { Globe, Instagram, MapPin } from 'lucide-react';
import BiomedicalLayers from '../../brand/BiomedicalLayers';
import {
  BiomedicalEmblem3D,
  LiveEcgAccentBar,
  VisualArtBackdrop,
  getGlassCardStyle,
} from '../../brand/DynamicVisuals';
import { BRAND_COLORS, BRAND_GRADIENTS, FONTS } from '../../brand/theme';

/**
 * Facebook Cover / Banner (1640 x 624 px) with 3 completely distinct visual styles
 * All critical content strictly inside the 1120x624 mobile-safe center.
 */
export default function FbCoverTemplate({
  data,
  theme,
  width = 1640,
  height = 624,
  motif,
  seed,
  opacity,
  media,
  designStyle = 'cinematic',
  artworkId = 'bio-lab',
  artworkIntensity = 0.78,
  animate = true,
  uid = 'fbc',
}) {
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
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 8, background: BRAND_GRADIENTS.accentBar, zIndex: 6 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 6, background: BRAND_GRADIENTS.accentBar, zIndex: 6 }} />

      <VisualArtBackdrop
        artworkId={artworkId}
        customArtworkUrl={media?.customArtwork}
        theme={theme}
        intensity={artworkIntensity}
        scrimDirection={designStyle === 'editorial' ? 'left' : 'radial'}
        animate={animate}
      />

      {designStyle === 'kinetic' && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            width: '44%',
            background: 'linear-gradient(135deg, rgba(0,98,155,0.45) 0%, rgba(123,35,119,0.42) 100%)',
            clipPath: 'polygon(0 0, 100% 0, 82% 100%, 0 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      )}

      <BiomedicalLayers motif={motif} seed={seed} opacity={opacity * 0.7} width={width} height={height} theme={theme} uid={uid} />

      {/* Mobile-safe central stage (1060px inside 1120px safe zone) */}
      {designStyle === 'editorial' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            width: 1060,
            display: 'grid',
            gridTemplateColumns: '320px 1fr',
            borderRadius: 24,
            overflow: 'hidden',
            boxShadow: '0 24px 60px rgba(0, 10, 28, 0.45)',
            border: `2px solid ${theme.borderStrong}`,
          }}
        >
          <div
            style={{
              background: theme.isDark
                ? 'linear-gradient(155deg, #002855 0%, #051124 100%)'
                : '#FFFFFF',
              padding: '36px 28px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
              borderRight: `4px solid ${BRAND_COLORS.embsPurple}`,
            }}
          >
            <img src={theme.logoStacked} alt="IEEE EMBS UMSA" style={{ height: 220, width: 'auto', objectFit: 'contain' }} />
          </div>
          <div
            style={{
              ...glass,
              border: 'none',
              padding: '34px 40px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 14,
            }}
          >
            <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: '0.14em', color: theme.accentEmbsText }}>
              {data.kicker}
            </span>
            <h1 style={{ margin: 0, fontSize: 44, fontWeight: 800, lineHeight: 1.08, color: theme.textPrimary }}>
              {data.headline}
            </h1>
            <LiveEcgAccentBar height={26} animate={animate} />
            <p style={{ margin: 0, fontSize: 21, color: theme.textBody, lineHeight: 1.36 }}>{data.tagline}</p>
            <div style={{ display: 'flex', gap: 22, fontSize: 18, fontWeight: 600, color: theme.textMuted, marginTop: 4 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><Instagram size={18} color={theme.accentEmbsText} />{data.instagram}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><Globe size={18} color={theme.accentPrimary} />{data.web}</span>
            </div>
          </div>
        </div>
      ) : designStyle === 'kinetic' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            width: 1050,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 44,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, flexShrink: 0 }}>
            <BiomedicalEmblem3D kind="chip" size={82} animate={animate} uid={`${uid}-kin`} />
            <img src={theme.logoStacked} alt="IEEE EMBS UMSA" style={{ height: 215, width: 'auto', objectFit: 'contain' }} />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <span
              style={{
                alignSelf: 'flex-start',
                fontFamily: FONTS.mono,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#FFFFFF',
                background: BRAND_GRADIENTS.accentBar,
                padding: '7px 18px',
                borderRadius: 999,
              }}
            >
              {data.kicker}
            </span>
            <h1 style={{ margin: 0, fontSize: 52, fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.025em', color: theme.textPrimary }}>
              {data.headline}
            </h1>
            <p style={{ margin: 0, fontSize: 22, color: theme.textBody, lineHeight: 1.38 }}>{data.tagline}</p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 6 }}>
              {[
                { icon: Instagram, text: data.instagram },
                { icon: Globe, text: data.web },
                { icon: MapPin, text: data.location },
              ].map((chip, i) => {
                const Icon = chip.icon;
                return (
                  <span
                    key={i}
                    style={{
                      ...glass,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      padding: '8px 16px',
                      borderRadius: 999,
                      fontSize: 17,
                      fontWeight: 700,
                      color: theme.textPrimary,
                    }}
                  >
                    <Icon size={17} color={i === 0 ? theme.accentEmbsText : theme.accentPrimary} />
                    {chip.text}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* STYLE 1 (DEFAULT): CINEMATIC FROSTED GLASS HERO */
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            width: 1050,
            ...glass,
            borderRadius: 28,
            padding: '38px 46px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 44,
          }}
        >
          <img
            src={theme.logoStacked}
            alt="IEEE EMBS UMSA"
            style={{ height: 245, width: 'auto', objectFit: 'contain', display: 'block', flexShrink: 0 }}
          />

          <div style={{ width: 4, height: 270, borderRadius: 99, background: BRAND_GRADIENTS.accentBarVertical, flexShrink: 0 }} />

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 15 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: theme.textPillPurple,
                  backgroundColor: theme.bgPillPurple,
                  border: `1.5px solid ${theme.borderPurple}`,
                  padding: '6px 16px',
                  borderRadius: 999,
                }}
              >
                {data.kicker}
              </span>
              <BiomedicalEmblem3D kind="dna" size={54} animate={animate} uid={`${uid}-cin`} />
            </div>

            <h1 style={{ margin: 0, fontSize: 46, fontWeight: 800, lineHeight: 1.07, letterSpacing: '-0.022em', color: theme.textPrimary }}>
              {data.headline}
            </h1>

            <p style={{ margin: 0, fontSize: 21 + theme.minFontDelta, fontWeight: theme.bodyWeight, lineHeight: 1.38, color: theme.textBody }}>
              {data.tagline}
            </p>

            <div style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap', fontSize: 18 + theme.minFontDelta, fontWeight: 600, color: theme.textMuted }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <Instagram size={18} color={theme.accentEmbsText} /> {data.instagram}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <Globe size={18} color={theme.accentPrimary} /> {data.web}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <MapPin size={18} color={theme.accentPrimary} /> {data.location}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
