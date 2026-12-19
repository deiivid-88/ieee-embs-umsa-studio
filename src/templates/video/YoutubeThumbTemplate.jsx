import React from 'react';
import { Play, Radio, User } from 'lucide-react';
import BiomedicalLayers from '../../brand/BiomedicalLayers';
import {
  BiomedicalEmblem3D,
  LiveEcgAccentBar,
  VisualArtBackdrop,
  getGlassCardStyle,
  resolveArtworkSrc,
} from '../../brand/DynamicVisuals';
import { BRAND_COLORS, BRAND_GRADIENTS, FONTS } from '../../brand/theme';

/**
 * YouTube Thumbnail (1920 x 1080 px) with 3 completely distinct visual styles
 */
export default function YoutubeThumbTemplate({
  data,
  theme,
  width = 1920,
  height = 1080,
  motif,
  seed,
  opacity,
  media,
  designStyle = 'cinematic',
  artworkId = 'bio-lab',
  artworkIntensity = 0.78,
  animate = true,
  uid = 'yt',
}) {
  const photo = media?.photo;
  const photoZoom = media?.photoZoom ?? 1;
  const photoX = media?.photoX ?? 0;
  const photoY = media?.photoY ?? 0;
  const artSrc = resolveArtworkSrc(artworkId, media?.customArtwork, theme.isDark);
  const glass = getGlassCardStyle(theme);

  // =========================================================================
  // STYLE 2: EDITORIAL SPLIT (58% Bold Left Stage + 42% Full-Height Right Visual)
  // =========================================================================
  if (designStyle === 'editorial') {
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
          display: 'grid',
          gridTemplateColumns: '1.35fr 1fr',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 12, background: BRAND_GRADIENTS.accentBar, zIndex: 10 }} />

        {/* Left Editorial Typography Stage */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            padding: '74px 72px 84px 92px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <BiomedicalLayers motif={motif} seed={seed} opacity={opacity} width={1150} height={height} theme={theme} uid={uid} />

          <img src={theme.logoHorizontal} alt="IEEE EMBS UMSA" style={{ height: 76, width: 'auto', alignSelf: 'flex-start', objectFit: 'contain', position: 'relative', zIndex: 5 }} />

          <div style={{ position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', gap: 26 }}>
            {data.kicker && (
              <span
                style={{
                  alignSelf: 'flex-start',
                  fontFamily: FONTS.mono,
                  fontSize: 26,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: '#FFFFFF',
                  backgroundColor: BRAND_COLORS.embsPurple,
                  padding: '10px 24px',
                  borderRadius: 10,
                }}
              >
                {data.kicker}
              </span>
            )}
            <h1 style={{ margin: 0, fontSize: 94, fontWeight: 800, lineHeight: 1.03, letterSpacing: '-0.03em', color: theme.textPrimary }}>
              {data.headline}
            </h1>
            <LiveEcgAccentBar height={40} animate={animate} />
            {data.highlightLine && (
              <div style={{ fontSize: 36, fontWeight: 800, color: theme.accentPrimary }}>{data.highlightLine}</div>
            )}
          </div>

          <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', gap: 18 }}>
            <BiomedicalEmblem3D kind="chip" size={62} animate={animate} uid={`${uid}-ed`} />
            <span style={{ fontSize: 30, fontWeight: 700, color: theme.textBody }}>{data.speakerOrMeta}</span>
          </div>
        </div>

        {/* Right Full-Height Visual / Speaker Stage */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#040F21',
            borderLeft: `6px solid ${BRAND_COLORS.ieeeCyan}`,
          }}
        >
          {(photo || artSrc) && (
            <img
              src={photo || artSrc}
              alt=""
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: photo ? `translate(${photoX}px, ${photoY}px) scale(${photoZoom})` : 'scale(1.03)',
                display: 'block',
              }}
            />
          )}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,17,36,0.28) 0%, rgba(5,17,36,0.12) 55%, rgba(5,17,36,0.68) 100%)' }} />

          {data.seriesBadge && (
            <div
              style={{
                position: 'absolute',
                top: 66,
                right: 66,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                fontFamily: FONTS.mono,
                fontSize: 26,
                fontWeight: 700,
                color: '#FFFFFF',
                backgroundColor: data.isLive ? BRAND_COLORS.ieeeRed : BRAND_COLORS.embsPurple,
                padding: '14px 26px',
                borderRadius: 12,
                boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
              }}
            >
              {data.isLive ? <Radio size={24} /> : <Play size={22} fill="#FFFFFF" />}
              <span>{data.seriesBadge}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // STYLE 3: KINETIC TECH (High-Energy Angled Slash + Floating Portrait)
  // =========================================================================
  if (designStyle === 'kinetic') {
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
          padding: '70px 88px 80px',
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

        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '-5%',
            width: '68%',
            background: 'linear-gradient(135deg, rgba(0,40,85,0.88) 0%, rgba(123,35,119,0.52) 100%)',
            clipPath: 'polygon(0 0, 100% 0, 84% 100%, 0 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <img src={theme.logoHorizontal} alt="IEEE EMBS UMSA" style={{ height: 80, width: 'auto', objectFit: 'contain' }} />
          {data.seriesBadge && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                fontFamily: FONTS.mono,
                fontSize: 28,
                fontWeight: 700,
                color: '#FFFFFF',
                backgroundColor: data.isLive ? BRAND_COLORS.ieeeRed : '#00629B',
                border: '2px solid #00B5E2',
                padding: '12px 28px',
                borderRadius: 999,
              }}
            >
              {data.isLive ? <Radio size={24} /> : <Play size={22} fill="#FFFFFF" />}
              <span>{data.seriesBadge}</span>
            </div>
          )}
        </div>

        <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 56 }}>
          <div style={{ flex: 1, maxWidth: 1120, display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <BiomedicalEmblem3D kind="heart" size={78} animate={animate} uid={`${uid}-kin`} />
              <span style={{ fontFamily: FONTS.mono, fontSize: 28, fontWeight: 700, letterSpacing: '0.12em', color: '#8EE8FF' }}>
                {data.kicker}
              </span>
            </div>

            <h1 style={{ margin: 0, fontSize: 102, fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.03em', color: '#FFFFFF', textShadow: '0 10px 34px rgba(0,0,0,0.5)' }}>
              {data.headline}
            </h1>

            {data.highlightLine && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  transform: 'skewX(-8deg)',
                  background: BRAND_GRADIENTS.accentBar,
                  color: '#FFFFFF',
                  fontSize: 38,
                  fontWeight: 800,
                  padding: '14px 34px',
                  borderRadius: 12,
                  boxShadow: '0 14px 32px rgba(0,0,0,0.4)',
                }}
              >
                <span style={{ display: 'inline-block', transform: 'skewX(8deg)' }}>{data.highlightLine}</span>
              </div>
            )}
          </div>

          {data.showPhoto && (
            <div
              style={{
                width: 490,
                height: 490,
                borderRadius: '50%',
                padding: 12,
                background: BRAND_GRADIENTS.accentBarVertical,
                boxShadow: '0 26px 64px rgba(0,0,0,0.6), 0 0 44px rgba(0,181,226,0.35)',
                flexShrink: 0,
                marginBottom: 46,
              }}
            >
              <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', backgroundColor: '#0B1F3D', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {photo ? (
                  <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `translate(${photoX}px, ${photoY}px) scale(${photoZoom})` }} />
                ) : (
                  <User size={120} strokeWidth={1.3} color="#00B5E2" />
                )}
              </div>
            </div>
          )}
        </div>

        <div style={{ position: 'relative', zIndex: 5, paddingRight: 280 }}>
          <div style={{ ...glass, display: 'inline-flex', alignItems: 'center', gap: 16, padding: '14px 28px', borderRadius: 999 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#00B5E2' }} />
            <span style={{ fontSize: 30, fontWeight: 700, color: theme.textPrimary }}>{data.speakerOrMeta}</span>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // STYLE 1 (DEFAULT): CINEMATIC POSTER 3D
  // =========================================================================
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
        padding: '74px 92px 86px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 12, background: BRAND_GRADIENTS.accentBar, zIndex: 6 }} />

      <VisualArtBackdrop
        artworkId={artworkId}
        customArtworkUrl={media?.customArtwork}
        theme={theme}
        intensity={artworkIntensity}
        scrimDirection="left"
        animate={animate}
      />

      <BiomedicalLayers motif={motif} seed={seed} opacity={opacity * 0.7} width={width} height={height} theme={theme} uid={uid} />

      <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <img src={theme.logoHorizontal} alt="IEEE EMBS UMSA" style={{ height: 82, width: 'auto', objectFit: 'contain', display: 'block' }} />

        {data.seriesBadge && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              fontFamily: FONTS.mono,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#FFFFFF',
              backgroundColor: data.isLive ? BRAND_COLORS.ieeeRed : BRAND_COLORS.embsPurple,
              padding: '14px 28px',
              borderRadius: 12,
              boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
            }}
          >
            {data.isLive ? <Radio size={26} strokeWidth={2.5} /> : <Play size={24} fill="#FFFFFF" />}
            <span>{data.seriesBadge}</span>
          </div>
        )}
      </div>

      <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 64, flex: 1, marginTop: 28, marginBottom: 24 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24, maxWidth: data.showPhoto ? 1080 : 1560 }}>
          {data.kicker && (
            <span
              style={{
                alignSelf: 'flex-start',
                fontFamily: FONTS.mono,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: theme.accentPrimary,
                backgroundColor: theme.bgPillBlue,
                border: `2px solid ${theme.borderStrong}`,
                padding: '10px 24px',
                borderRadius: 10,
              }}
            >
              {data.kicker}
            </span>
          )}

          <h1
            style={{
              margin: 0,
              fontSize: data.showPhoto ? 96 : 112,
              fontWeight: 800,
              lineHeight: 1.03,
              letterSpacing: '-0.03em',
              color: theme.textPrimary,
              textShadow: theme.isDark ? '0 10px 34px rgba(0,0,0,0.55)' : 'none',
            }}
          >
            {data.headline}
          </h1>

          {data.highlightLine && (
            <div
              style={{
                display: 'inline-block',
                alignSelf: 'flex-start',
                background: 'linear-gradient(90deg, #00629B 0%, #7B2377 100%)',
                color: '#FFFFFF',
                fontSize: 38,
                fontWeight: 800,
                padding: '14px 30px',
                borderRadius: 12,
                boxShadow: '0 14px 32px rgba(0, 40, 85, 0.45)',
              }}
            >
              {data.highlightLine}
            </div>
          )}
        </div>

        {data.showPhoto && (
          <div
            style={{
              width: 530,
              height: 530,
              borderRadius: 36,
              padding: 10,
              background: BRAND_GRADIENTS.accentBarVertical,
              boxShadow: '0 26px 64px rgba(0, 0, 0, 0.52), 0 0 42px rgba(123, 35, 119, 0.32)',
              flexShrink: 0,
              marginBottom: 42,
            }}
          >
            <div style={{ width: '100%', height: '100%', borderRadius: 28, overflow: 'hidden', backgroundColor: theme.isDark ? '#0B1F3D' : '#EBF2F8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {photo ? (
                <img src={photo} alt="Miniatura" style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `translate(${photoX}px, ${photoY}px) scale(${photoZoom})`, display: 'block' }} />
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
                  <BiomedicalEmblem3D kind="dna" size={140} animate={animate} uid={`${uid}-ph`} />
                  <span style={{ fontFamily: FONTS.mono, fontSize: 22, color: theme.textMuted, textTransform: 'uppercase' }}>
                    Sube foto o usa arte 3D
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', gap: 24, paddingRight: 280 }}>
        <div style={{ width: 8, height: 44, borderRadius: 99, background: BRAND_GRADIENTS.accentBarVertical }} />
        <span style={{ fontSize: 32, fontWeight: 700, color: theme.textBody }}>{data.speakerOrMeta}</span>
      </div>
    </div>
  );
}
