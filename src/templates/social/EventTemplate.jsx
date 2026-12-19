import React from 'react';
import { Calendar, Clock, MapPin, Monitor, Sparkles, ArrowUpRight } from 'lucide-react';
import BiomedicalLayers from '../../brand/BiomedicalLayers';
import {
  BiomedicalEmblem3D,
  LiveEcgAccentBar,
  VisualArtBackdrop,
  getGlassCardStyle,
  resolveArtworkSrc,
} from '../../brand/DynamicVisuals';
import { InstitutionalHeader, InstitutionalFooter } from '../../brand/HeaderFooterBars';
import QrBadge from '../../brand/QrBadge';
import { BRAND_COLORS, BRAND_GRADIENTS, FONTS } from '../../brand/theme';

export default function EventTemplate({
  data,
  theme,
  width,
  height,
  motif,
  seed,
  opacity,
  media,
  designStyle = 'cinematic',
  artworkId = 'cardiac-ecg',
  artworkIntensity = 0.72,
  animate = true,
  uid = 'ev',
}) {
  const isStory = height >= 1800;
  const isSquare = width === height;

  const padTop = isStory ? 260 : isSquare ? 50 : 60;
  const padBottom = isStory ? 326 : isSquare ? 46 : 56;
  const padX = 64;

  const titleSize = isSquare ? 50 : isStory ? 62 : 56;
  const subtitleSize = (isSquare ? 22 : 25) + theme.minFontDelta;
  const metaValueSize = (isSquare ? 21 : 23) + theme.minFontDelta;
  const metaLabelSize = (isSquare ? 14 : 15) + theme.minFontDelta;
  const glass = getGlassCardStyle(theme);
  const artSrc = resolveArtworkSrc(artworkId, media?.customArtwork, theme.isDark);

  const infoItems = [
    { icon: Calendar, label: 'FECHA', value: data.date, accent: theme.accentPrimary },
    { icon: Clock, label: 'HORARIO', value: data.time, accent: theme.accentEmbsText },
    { icon: Monitor, label: 'MODALIDAD', value: data.modality, accent: theme.accentSignal },
    { icon: MapPin, label: 'LUGAR / ENLACE', value: data.location, accent: theme.accentPrimary },
  ];

  // =========================================================================
  // STYLE 2: EDITORIAL SPLIT (Magazine / Framed 3D Hero Window + Split Grid)
  // =========================================================================
  if (designStyle === 'editorial') {
    const heroH = isSquare ? 310 : isStory ? 460 : 370;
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
          padding: `${padTop}px ${padX}px ${padBottom}px`,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            width: 14,
            background: BRAND_GRADIENTS.accentBarVertical,
            zIndex: 6,
          }}
        />
        <BiomedicalLayers
          motif={motif}
          seed={seed}
          opacity={opacity}
          width={width}
          height={height}
          theme={theme}
          uid={uid}
        />

        <InstitutionalHeader
          theme={theme}
          logoHeight={isSquare ? 48 : 56}
          rightTag={data.badgeText}
          coLogos={media?.coLogos}
          compact={isSquare}
        />

        {/* Editorial Hero Artwork Window + Floating Badge */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            display: 'flex',
            flexDirection: 'column',
            gap: isSquare ? 18 : 24,
            flex: 1,
            justifyContent: 'center',
            margin: '16px 0',
          }}
        >
          <div
            style={{
              position: 'relative',
              height: heroH,
              borderRadius: 24,
              overflow: 'hidden',
              border: `2px solid ${theme.borderStrong}`,
              boxShadow: theme.isDark
                ? '0 24px 54px rgba(0,0,0,0.55)'
                : '0 20px 44px rgba(0,40,85,0.16)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: isSquare ? '24px 28px' : '30px 34px',
              backgroundColor: '#051124',
            }}
          >
            {artSrc && (
              <img
                src={artSrc}
                alt=""
                className={animate ? 'embs-anim-float-slow' : ''}
                style={{
                  position: 'absolute',
                  inset: '-3%',
                  width: '106%',
                  height: '106%',
                  objectFit: 'cover',
                  opacity: 0.92,
                }}
              />
            )}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(5,17,36,0.18) 0%, rgba(5,17,36,0.58) 45%, rgba(4,14,31,0.95) 100%)',
              }}
            />

            {/* Top-left floating kicker + top-right 3D emblem */}
            <div
              style={{
                position: 'absolute',
                top: 22,
                left: 26,
                right: 26,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                zIndex: 4,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 17 + theme.minFontDelta,
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#FFFFFF',
                  backgroundColor: 'rgba(123, 35, 119, 0.88)',
                  border: '1px solid rgba(255,255,255,0.28)',
                  padding: '8px 18px',
                  borderRadius: 999,
                }}
              >
                {data.kicker}
              </span>
              <BiomedicalEmblem3D kind="heart" size={62} animate={animate} uid={`${uid}-ed`} />
            </div>

            <div style={{ position: 'relative', zIndex: 4 }}>
              <h1
                style={{
                  margin: 0,
                  fontSize: isSquare ? 42 : 48,
                  fontWeight: 800,
                  lineHeight: 1.07,
                  letterSpacing: '-0.024em',
                  color: '#FFFFFF',
                  textShadow: '0 6px 24px rgba(0,0,0,0.5)',
                }}
              >
                {data.title}
              </h1>
            </div>
          </div>

          {/* Lower Editorial Split: Left Details, Right QR & CTA */}
          <div style={{ display: 'flex', gap: 22, alignItems: 'stretch' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {data.subtitle && (
                <p
                  style={{
                    margin: 0,
                    fontSize: (isSquare ? 20 : 22) + theme.minFontDelta,
                    fontWeight: theme.bodyWeight,
                    lineHeight: 1.38,
                    color: theme.textBody,
                  }}
                >
                  {data.subtitle}
                </p>
              )}

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                }}
              >
                {infoItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      style={{
                        ...glass,
                        borderLeft: `4px solid ${item.accent}`,
                        borderRadius: 14,
                        padding: '14px 16px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          fontFamily: FONTS.mono,
                          fontSize: 13 + theme.minFontDelta,
                          fontWeight: 600,
                          color: theme.textMuted,
                          marginBottom: 4,
                        }}
                      >
                        <Icon size={15} color={item.accent} />
                        <span>{item.label}</span>
                      </div>
                      <div
                        style={{
                          fontSize: (isSquare ? 19 : 21) + theme.minFontDelta,
                          fontWeight: 700,
                          color: theme.textPrimary,
                          lineHeight: 1.22,
                        }}
                      >
                        {item.value}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {data.showQr && (
              <div
                style={{
                  width: 222,
                  ...glass,
                  borderTop: `5px solid ${BRAND_COLORS.embsPurple}`,
                  borderRadius: 18,
                  padding: '20px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  flexShrink: 0,
                }}
              >
                {data.certificateNote && (
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      fontWeight: 700,
                      color: '#FFFFFF',
                      backgroundColor: BRAND_COLORS.ieeeGreen,
                      padding: '4px 12px',
                      borderRadius: 999,
                    }}
                  >
                    {data.certificateNote}
                  </span>
                )}
                <QrBadge
                  value={data.qrUrl}
                  size={142}
                  fgColor="#002855"
                  bgColor="#FFFFFF"
                  padding={8}
                  borderRadius={12}
                  borderColor={theme.borderSubtle}
                />
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 14 + theme.minFontDelta,
                    fontWeight: 700,
                    color: theme.accentPrimary,
                    textAlign: 'center',
                  }}
                >
                  {data.qrLabel || 'REGÍSTRATE'}
                </div>
              </div>
            )}
          </div>
        </div>

        <InstitutionalFooter
          theme={theme}
          instagram={data.instagram}
          web={data.web}
          email={data.email}
          sponsorLogos={media?.sponsorLogos}
          compact={isSquare}
        />
      </div>
    );
  }

  // =========================================================================
  // STYLE 3: KINETIC TECH (Diagonal Light Planes + Modular Bento Cards)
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
          padding: `${padTop}px ${padX}px ${padBottom}px`,
          boxSizing: 'border-box',
        }}
      >
        <VisualArtBackdrop
          artworkId={artworkId}
          customArtworkUrl={media?.customArtwork}
          theme={theme}
          intensity={artworkIntensity * 0.85}
          scrimDirection="radial"
          animate={animate}
        />

        {/* Kinetic diagonal energy ribbon behind bento grid */}
        <div
          style={{
            position: 'absolute',
            top: '20%',
            left: '-12%',
            right: '-12%',
            height: 210,
            transform: 'rotate(-6deg)',
            background: theme.isDark
              ? 'linear-gradient(90deg, rgba(0,98,155,0.28) 0%, rgba(123,35,119,0.34) 55%, rgba(0,181,226,0.24) 100%)'
              : 'linear-gradient(90deg, rgba(0,98,155,0.12) 0%, rgba(123,35,119,0.14) 55%, rgba(0,181,226,0.12) 100%)',
            borderTop: `2px solid ${theme.borderStrong}`,
            borderBottom: `2px solid ${theme.borderPurple}`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        <BiomedicalLayers
          motif={motif}
          seed={seed}
          opacity={opacity * 0.8}
          width={width}
          height={height}
          theme={theme}
          uid={uid}
        />

        <InstitutionalHeader
          theme={theme}
          logoHeight={isSquare ? 50 : 58}
          rightTag={data.badgeText}
          coLogos={media?.coLogos}
          compact={isSquare}
        />

        {/* Bento Modular Layout */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            display: 'flex',
            flexDirection: 'column',
            gap: isSquare ? 16 : 22,
          }}
        >
          {/* Bento Row 1: Hero Title Glass Card + Floating 3D Emblem */}
          <div
            style={{
              ...glass,
              borderRadius: 24,
              padding: isSquare ? '24px 28px' : '32px 34px',
              borderTop: `4px solid ${BRAND_COLORS.ieeeCyan}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 17 + theme.minFontDelta,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    color: '#FFFFFF',
                    background: BRAND_GRADIENTS.accentBar,
                    padding: '7px 16px',
                    borderRadius: 999,
                  }}
                >
                  {data.kicker}
                </span>
                {data.certificateNote && (
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 15 + theme.minFontDelta,
                      fontWeight: 700,
                      color: '#FFFFFF',
                      backgroundColor: BRAND_COLORS.ieeeGreen,
                      padding: '7px 14px',
                      borderRadius: 999,
                    }}
                  >
                    {data.certificateNote}
                  </span>
                )}
              </div>
              <BiomedicalEmblem3D kind="chip" size={64} animate={animate} uid={`${uid}-kin`} />
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: isSquare ? 46 : 54,
                fontWeight: 800,
                lineHeight: 1.07,
                letterSpacing: '-0.025em',
                color: theme.textPrimary,
              }}
            >
              {data.title}
            </h1>

            <LiveEcgAccentBar height={34} animate={animate} />

            {data.subtitle && (
              <p
                style={{
                  margin: 0,
                  fontSize: (isSquare ? 21 : 23) + theme.minFontDelta,
                  fontWeight: theme.bodyWeight,
                  lineHeight: 1.38,
                  color: theme.textBody,
                }}
              >
                {data.subtitle}
              </p>
            )}
          </div>

          {/* Bento Row 2: Highlighted Date/Time Solid Block + Location/Modality + QR */}
          <div style={{ display: 'grid', gridTemplateColumns: data.showQr ? '1.15fr 1.15fr 0.85fr' : '1fr 1fr', gap: 16 }}>
            <div
              style={{
                borderRadius: 20,
                padding: '22px 24px',
                background: 'linear-gradient(145deg, #00629B 0%, #002855 100%)',
                border: '1.5px solid rgba(0, 181, 226, 0.5)',
                boxShadow: '0 16px 36px rgba(0, 40, 85, 0.45)',
                color: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: FONTS.mono, fontSize: 15, color: '#9BE9FF', fontWeight: 600 }}>
                  <Calendar size={16} /> FECHA
                </div>
                <div style={{ fontSize: 25 + theme.minFontDelta, fontWeight: 800, marginTop: 4, lineHeight: 1.15 }}>
                  {data.date}
                </div>
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: FONTS.mono, fontSize: 15, color: '#F5D8F4', fontWeight: 600 }}>
                  <Clock size={16} /> HORARIO
                </div>
                <div style={{ fontSize: 23 + theme.minFontDelta, fontWeight: 700, marginTop: 4 }}>
                  {data.time}
                </div>
              </div>
            </div>

            <div
              style={{
                ...glass,
                borderRadius: 20,
                padding: '22px 24px',
                borderTop: `4px solid ${BRAND_COLORS.embsPurple}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: FONTS.mono, fontSize: 15, color: theme.accentEmbsText, fontWeight: 600 }}>
                  <Monitor size={16} /> MODALIDAD
                </div>
                <div style={{ fontSize: 23 + theme.minFontDelta, fontWeight: 700, color: theme.textPrimary, marginTop: 4 }}>
                  {data.modality}
                </div>
              </div>
              <div style={{ borderTop: `1px solid ${theme.borderSubtle}`, paddingTop: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: FONTS.mono, fontSize: 15, color: theme.accentPrimary, fontWeight: 600 }}>
                  <MapPin size={16} /> SEDE / ENLACE
                </div>
                <div style={{ fontSize: 20 + theme.minFontDelta, fontWeight: 700, color: theme.textPrimary, marginTop: 4, lineHeight: 1.25 }}>
                  {data.location}
                </div>
              </div>
            </div>

            {data.showQr && (
              <div
                style={{
                  ...glass,
                  borderRadius: 20,
                  padding: '16px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                <QrBadge
                  value={data.qrUrl}
                  size={136}
                  fgColor="#002855"
                  bgColor="#FFFFFF"
                  padding={8}
                  borderRadius={12}
                  borderColor={theme.borderSubtle}
                />
                <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, color: theme.accentPrimary, textAlign: 'center' }}>
                  {data.qrLabel || 'INSCRÍBETE'}
                </span>
              </div>
            )}
          </div>

          {data.ctaText && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '15px 24px',
                borderRadius: 14,
                background: 'linear-gradient(90deg, #7B2377 0%, #00629B 100%)',
                color: '#FFFFFF',
                boxShadow: '0 12px 28px rgba(123, 35, 119, 0.35)',
              }}
            >
              <span style={{ fontSize: 21 + theme.minFontDelta, fontWeight: 700 }}>{data.ctaText}</span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, backgroundColor: 'rgba(255,255,255,0.18)', padding: '5px 14px', borderRadius: 999 }}>
                {data.ctaHighlight}
              </span>
            </div>
          )}
        </div>

        <InstitutionalFooter
          theme={theme}
          instagram={data.instagram}
          web={data.web}
          email={data.email}
          sponsorLogos={media?.sponsorLogos}
          compact={isSquare}
        />
      </div>
    );
  }

  // =========================================================================
  // STYLE 1 (DEFAULT): CINEMATIC POSTER 3D (Full-Bleed AI Art + Frosted Glass)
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
        padding: `${padTop}px ${padX}px ${padBottom}px`,
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          background: BRAND_GRADIENTS.accentBar,
          zIndex: 6,
        }}
      />

      {/* Full-bleed AI 3D biomedical artwork + volumetric orbs + protective scrim */}
      <VisualArtBackdrop
        artworkId={artworkId}
        customArtworkUrl={media?.customArtwork}
        theme={theme}
        intensity={artworkIntensity}
        scrimDirection="left"
        animate={animate}
      />

      <BiomedicalLayers
        motif={motif}
        seed={seed}
        opacity={opacity * 0.7}
        width={width}
        height={height}
        theme={theme}
        uid={uid}
      />

      <InstitutionalHeader
        theme={theme}
        logoHeight={isSquare ? 52 : 60}
        rightTag={data.badgeText}
        coLogos={media?.coLogos}
        compact={isSquare}
      />

      {/* Main Content with 3D Emblem & Glassmorphism Depth */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          display: 'flex',
          flexDirection: 'column',
          gap: isSquare ? 20 : isStory ? 34 : 26,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: FONTS.mono,
                fontSize: (isSquare ? 17 : 19) + theme.minFontDelta,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: theme.textPillBlue,
                backgroundColor: theme.bgPillBlue,
                border: `${theme.strokeWidth}px solid ${theme.borderStrong}`,
                padding: '8px 18px',
                borderRadius: 999,
                boxShadow: '0 8px 22px rgba(0, 98, 155, 0.25)',
              }}
            >
              <Sparkles size={17} strokeWidth={2.2} />
              {data.kicker}
            </span>

            {data.certificateNote && (
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: (isSquare ? 15 : 17) + theme.minFontDelta,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#FFFFFF',
                  backgroundColor: BRAND_COLORS.ieeeGreen,
                  padding: '8px 16px',
                  borderRadius: 999,
                  boxShadow: '0 8px 20px rgba(0, 132, 61, 0.35)',
                }}
              >
                {data.certificateNote}
              </span>
            )}
          </div>

          <BiomedicalEmblem3D kind="dna" size={isSquare ? 64 : 74} animate={animate} uid={`${uid}-cin`} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: isSquare ? 12 : 16 }}>
          <h1
            style={{
              margin: 0,
              fontSize: titleSize,
              fontWeight: 800,
              lineHeight: 1.07,
              letterSpacing: '-0.025em',
              color: theme.textPrimary,
              textShadow: theme.isDark ? '0 8px 32px rgba(0,0,0,0.5)' : 'none',
            }}
          >
            {data.title}
          </h1>

          <LiveEcgAccentBar height={34} animate={animate} />

          {data.subtitle && (
            <p
              style={{
                margin: 0,
                fontSize: subtitleSize,
                fontWeight: theme.bodyWeight,
                lineHeight: 1.38,
                color: theme.textBody,
                maxWidth: '94%',
              }}
            >
              {data.subtitle}
            </p>
          )}
        </div>

        {/* Frosted Glass Metadata Grid + QR */}
        <div style={{ display: 'flex', alignItems: 'stretch', gap: 20 }}>
          <div
            style={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: isSquare ? 14 : 16,
            }}
          >
            {infoItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  style={{
                    ...getGlassCardStyle(theme, item.accent),
                    borderRadius: 16,
                    padding: isSquare ? '16px 18px' : '18px 22px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      fontFamily: FONTS.mono,
                      fontSize: metaLabelSize,
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      color: theme.textMuted,
                    }}
                  >
                    <Icon size={17} strokeWidth={2.2} color={item.accent} />
                    <span>{item.label}</span>
                  </div>
                  <div
                    style={{
                      fontSize: metaValueSize,
                      fontWeight: 700,
                      lineHeight: 1.24,
                      color: theme.textPrimary,
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              );
            })}
          </div>

          {data.showQr && (
            <div
              style={{
                width: isSquare ? 196 : 216,
                ...glass,
                border: `2px solid ${theme.borderStrong}`,
                borderRadius: 18,
                padding: '18px 14px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                flexShrink: 0,
              }}
            >
              <QrBadge
                value={data.qrUrl}
                size={isSquare ? 136 : 150}
                fgColor="#002855"
                bgColor="#FFFFFF"
                padding={10}
                borderRadius={12}
                borderColor={theme.borderSubtle}
              />
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  fontFamily: FONTS.mono,
                  fontSize: 15 + theme.minFontDelta,
                  fontWeight: 700,
                  letterSpacing: '0.07em',
                  color: theme.accentPrimary,
                  textTransform: 'uppercase',
                  textAlign: 'center',
                }}
              >
                <span>{data.qrLabel || 'REGÍSTRATE'}</span>
                <ArrowUpRight size={15} strokeWidth={2.4} />
              </div>
            </div>
          )}
        </div>

        {data.ctaText && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: isSquare ? '14px 20px' : '16px 24px',
              borderRadius: 14,
              background: theme.isDark
                ? 'linear-gradient(90deg, rgba(123, 35, 119, 0.52) 0%, rgba(0, 98, 155, 0.45) 100%)'
                : 'linear-gradient(90deg, #F7EFF7 0%, #EDF4FA 100%)',
              border: `1.5px solid ${theme.borderPurple}`,
              boxShadow: '0 12px 26px rgba(0, 12, 32, 0.22)',
            }}
          >
            <span
              style={{
                fontSize: (isSquare ? 20 : 22) + theme.minFontDelta,
                fontWeight: 700,
                color: theme.isDark ? '#FFFFFF' : BRAND_COLORS.embsPurple,
              }}
            >
              {data.ctaText}
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 17 + theme.minFontDelta,
                fontWeight: 700,
                color: theme.isDark ? '#F5D8F4' : BRAND_COLORS.ieeeBlue,
              }}
            >
              {data.ctaHighlight}
            </span>
          </div>
        )}
      </div>

      <InstitutionalFooter
        theme={theme}
        instagram={data.instagram}
        web={data.web}
        email={data.email}
        sponsorLogos={media?.sponsorLogos}
        compact={isSquare}
      />
    </div>
  );
}
