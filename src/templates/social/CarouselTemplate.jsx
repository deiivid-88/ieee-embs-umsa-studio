import React from 'react';
import { ArrowRight, Bookmark, CalendarHeart, CheckCircle2, HeartPulse, Share2 } from 'lucide-react';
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

export default function CarouselTemplate({
  data,
  theme,
  width,
  height,
  motif,
  seed,
  opacity,
  media,
  slideIndexOverride = null,
  designStyle = 'cinematic',
  artworkId = 'cell-microscopy',
  artworkIntensity = 0.72,
  animate = true,
  uid = 'car',
}) {
  const slides = data.slides && data.slides.length > 0 ? data.slides : [];
  const activeIdx =
    slideIndexOverride !== null
      ? Math.min(Math.max(0, slideIndexOverride), slides.length - 1)
      : Math.min(Math.max(0, data.activeSlideIndex || 0), slides.length - 1);
  const slide = slides[activeIdx] || {
    type: 'portada',
    kicker: 'DIVULGACIÓN BIOMÉDICA',
    title: 'Ingeniería Biomédica en Acción',
    body: 'Innovación tecnológica al servicio de la salud.',
  };

  const isStory = height >= 1800;
  const isSquare = width === height;
  const padTop = isStory ? 260 : isSquare ? 50 : 62;
  const padBottom = isStory ? 328 : isSquare ? 46 : 56;
  const padX = 64;

  const total = slides.length || 1;
  const counterLabel = `${String(activeIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  const glass = getGlassCardStyle(theme);
  const artSrc = resolveArtworkSrc(artworkId, media?.customArtwork, theme.isDark);
  const emblemKind =
    slide.type === 'efemeride' ? 'heart' : slide.type === 'contenido' ? 'chip' : slide.type === 'cierre' ? 'award' : 'dna';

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
      {/* Top or Left Signature Ribbon depending on Design Style */}
      {designStyle === 'editorial' ? (
        <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 14, background: BRAND_GRADIENTS.accentBarVertical, zIndex: 6 }} />
      ) : (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 8, background: BRAND_GRADIENTS.accentBar, zIndex: 6 }} />
      )}

      {/* Full-bleed AI 3D Backdrop for Cinematic & Kinetic (Editorial uses framed artwork window!) */}
      {designStyle !== 'editorial' && (
        <VisualArtBackdrop
          artworkId={artworkId}
          customArtworkUrl={media?.customArtwork}
          theme={theme}
          intensity={artworkIntensity}
          scrimDirection={slide.type === 'cierre' ? 'radial' : 'left'}
          animate={animate}
        />
      )}

      {designStyle === 'kinetic' && (
        <div
          style={{
            position: 'absolute',
            top: '26%',
            left: '-12%',
            right: '-12%',
            height: 220,
            transform: 'rotate(-6deg)',
            background: theme.isDark
              ? 'linear-gradient(90deg, rgba(123,35,119,0.34) 0%, rgba(0,98,155,0.34) 100%)'
              : 'linear-gradient(90deg, rgba(123,35,119,0.12) 0%, rgba(0,98,155,0.12) 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      )}

      {/* Oversized Ghost Slide Index for Editorial & Kinetic */}
      {designStyle !== 'cinematic' && slide.type !== 'cierre' && (
        <div
          style={{
            position: 'absolute',
            right: 48,
            top: isStory ? 280 : 120,
            fontFamily: FONTS.mono,
            fontSize: 220,
            fontWeight: 700,
            lineHeight: 1,
            color: theme.isDark ? 'rgba(0, 181, 226, 0.08)' : 'rgba(0, 98, 155, 0.07)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          {String(activeIdx + 1).padStart(2, '0')}
        </div>
      )}

      <BiomedicalLayers
        motif={motif}
        seed={seed + activeIdx * 7}
        opacity={opacity * (designStyle === 'editorial' ? 1 : 0.7)}
        width={width}
        height={height}
        theme={theme}
        uid={`${uid}-${activeIdx}`}
      />

      <InstitutionalHeader
        theme={theme}
        logoHeight={isSquare ? 50 : 58}
        rightTag={total > 1 ? `SLIDE ${counterLabel}` : data.seriesTag || 'DIVULGACIÓN'}
        coLogos={media?.coLogos}
        compact={isSquare}
      />

      {/* Slide Main Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          display: 'flex',
          flexDirection: 'column',
          gap: isSquare ? 18 : isStory ? 32 : 24,
        }}
      >
        {/* Editorial Framed Visual Strip (gives Style 2 a totally different magazine look!) */}
        {designStyle === 'editorial' && artSrc && slide.type !== 'cierre' && (
          <div
            style={{
              position: 'relative',
              height: isSquare ? 210 : isStory ? 340 : 255,
              borderRadius: 22,
              overflow: 'hidden',
              border: `2px solid ${theme.borderStrong}`,
              boxShadow: '0 18px 42px rgba(0, 20, 50, 0.28)',
              backgroundColor: '#051124',
            }}
          >
            <img
              src={artSrc}
              alt=""
              className={animate ? 'embs-anim-float-slow' : ''}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(5,17,36,0.12) 0%, rgba(5,17,36,0.65) 100%)',
              }}
            />
            <div style={{ position: 'absolute', bottom: 18, left: 22, right: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: '#FFFFFF',
                  backgroundColor: 'rgba(123, 35, 119, 0.9)',
                  padding: '6px 16px',
                  borderRadius: 999,
                }}
              >
                {slide.kicker}
              </span>
              <BiomedicalEmblem3D kind={emblemKind} size={56} animate={animate} uid={`${uid}-ed-e`} />
            </div>
          </div>
        )}

        {/* PORTADA */}
        {slide.type === 'portada' && (
          <>
            {designStyle !== 'editorial' && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontFamily: FONTS.mono,
                    fontSize: 18 + theme.minFontDelta,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: theme.textPillPurple,
                    backgroundColor: theme.bgPillPurple,
                    border: `${theme.strokeWidth}px solid ${theme.borderPurple}`,
                    padding: '9px 20px',
                    borderRadius: 999,
                  }}
                >
                  <HeartPulse size={18} strokeWidth={2.2} />
                  {slide.kicker}
                </span>
                <BiomedicalEmblem3D kind="dna" size={72} animate={animate} uid={`${uid}-p`} />
              </div>
            )}

            <h1
              style={{
                margin: 0,
                fontSize: designStyle === 'editorial' ? (isSquare ? 50 : 58) : isSquare ? 60 : 70,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: '-0.028em',
                color: theme.textPrimary,
                textShadow: theme.isDark ? '0 8px 30px rgba(0,0,0,0.48)' : 'none',
              }}
            >
              {slide.title}
            </h1>

            <LiveEcgAccentBar height={34} animate={animate} />

            {slide.body && (
              <div style={designStyle === 'kinetic' ? { ...glass, borderRadius: 18, padding: '22px 26px' } : undefined}>
                <p
                  style={{
                    margin: 0,
                    fontSize: (isSquare ? 24 : 28) + theme.minFontDelta,
                    fontWeight: theme.bodyWeight,
                    lineHeight: 1.42,
                    color: theme.textBody,
                  }}
                >
                  {slide.body}
                </p>
              </div>
            )}

            {total > 1 && (
              <div
                style={{
                  display: 'inline-flex',
                  alignSelf: 'flex-start',
                  alignItems: 'center',
                  gap: 10,
                  fontFamily: FONTS.mono,
                  fontSize: 18 + theme.minFontDelta,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: '#FFFFFF',
                  background: BRAND_GRADIENTS.accentBar,
                  padding: '11px 24px',
                  borderRadius: 999,
                  boxShadow: '0 10px 26px rgba(0, 98, 155, 0.35)',
                }}
              >
                <span>DESLIZA PARA LEER</span>
                <ArrowRight size={20} strokeWidth={2.4} />
              </div>
            )}
          </>
        )}

        {/* EFEMÉRIDE DE SALUD / BIOMÉDICA */}
        {slide.type === 'efemeride' && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
              <div
                style={{
                  background: 'linear-gradient(155deg, #9A2A95 0%, #7B2377 60%, #4E124B 100%)',
                  color: '#FFFFFF',
                  borderRadius: 22,
                  padding: '18px 26px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  minWidth: 148,
                  border: '1.5px solid rgba(255,255,255,0.28)',
                  boxShadow: '0 16px 36px rgba(123, 35, 119, 0.45)',
                }}
              >
                <span style={{ fontFamily: FONTS.mono, fontSize: 50, fontWeight: 700, lineHeight: 1 }}>
                  {slide.dateDay || '07'}
                </span>
                <span style={{ fontFamily: FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: 4 }}>
                  {slide.dateMonth || 'ABRIL'}
                </span>
              </div>

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {designStyle !== 'editorial' && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: FONTS.mono, fontSize: 17 + theme.minFontDelta, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: theme.accentPrimary }}>
                    <CalendarHeart size={19} strokeWidth={2.2} />
                    {slide.kicker || 'EFEMÉRIDE BIOMÉDICA'}
                  </span>
                )}
                <h1 style={{ margin: 0, fontSize: isSquare ? 42 : 50, fontWeight: 800, lineHeight: 1.07, letterSpacing: '-0.022em', color: theme.textPrimary }}>
                  {slide.title}
                </h1>
              </div>

              {designStyle !== 'editorial' && (
                <BiomedicalEmblem3D kind="heart" size={66} animate={animate} uid={`${uid}-ef`} />
              )}
            </div>

            <div
              style={{
                ...getGlassCardStyle(theme, BRAND_COLORS.ieeeCyan),
                borderRadius: 22,
                padding: isSquare ? '24px 26px' : '30px 34px',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <p style={{ margin: 0, fontSize: (isSquare ? 23 : 26) + theme.minFontDelta, fontWeight: theme.bodyWeight, lineHeight: 1.46, color: theme.textBody }}>
                {slide.body}
              </p>

              {slide.highlightStat && (
                <div
                  style={{
                    paddingTop: 16,
                    borderTop: `1.5px solid ${theme.borderSubtle}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 40,
                      fontWeight: 700,
                      color: '#FFFFFF',
                      background: BRAND_GRADIENTS.accentBar,
                      padding: '6px 18px',
                      borderRadius: 12,
                    }}
                  >
                    {slide.highlightStat}
                  </span>
                  <span style={{ fontSize: 20 + theme.minFontDelta, fontWeight: 700, color: theme.textPrimary }}>
                    {slide.highlightLabel}
                  </span>
                </div>
              )}
            </div>
          </>
        )}

        {/* CONTENIDO 1..N */}
        {slide.type === 'contenido' && (
          <>
            {designStyle !== 'editorial' && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 24,
                      fontWeight: 700,
                      color: '#FFFFFF',
                      background: BRAND_GRADIENTS.accentBar,
                      padding: '6px 16px',
                      borderRadius: 10,
                    }}
                  >
                    {String(activeIdx + 1).padStart(2, '0')}
                  </span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 17 + theme.minFontDelta, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: theme.accentEmbsText }}>
                    {slide.kicker}
                  </span>
                </div>
                <BiomedicalEmblem3D kind="chip" size={62} animate={animate} uid={`${uid}-cnt`} />
              </div>
            )}

            <h2 style={{ margin: 0, fontSize: isSquare ? 42 : 48, fontWeight: 800, lineHeight: 1.09, letterSpacing: '-0.02em', color: theme.textPrimary }}>
              {slide.title}
            </h2>

            {slide.body && (
              <p style={{ margin: 0, fontSize: (isSquare ? 22 : 25) + theme.minFontDelta, fontWeight: theme.bodyWeight, lineHeight: 1.44, color: theme.textBody }}>
                {slide.body}
              </p>
            )}

            {slide.bullets && slide.bullets.length > 0 && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: designStyle === 'kinetic' && slide.bullets.length >= 2 ? '1fr 1fr' : '1fr',
                  gap: 14,
                }}
              >
                {slide.bullets.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      ...getGlassCardStyle(theme, idx % 2 === 0 ? theme.accentPrimary : BRAND_COLORS.embsPurple),
                      borderRadius: 16,
                      padding: isSquare ? '14px 18px' : '18px 22px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                    }}
                  >
                    <CheckCircle2 size={23} strokeWidth={2.2} color={idx % 2 === 0 ? theme.accentPrimary : theme.accentEmbsText} style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontSize: (isSquare ? 20 : 22) + theme.minFontDelta, fontWeight: 600, lineHeight: 1.32, color: theme.textPrimary }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {slide.highlightStat && (
              <div
                style={{
                  background: 'linear-gradient(90deg, rgba(123,35,119,0.48) 0%, rgba(0,98,155,0.48) 100%)',
                  border: `1.5px solid ${theme.borderPurple}`,
                  borderRadius: 16,
                  padding: '16px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  color: '#FFFFFF',
                }}
              >
                <span style={{ fontFamily: FONTS.mono, fontSize: 34, fontWeight: 700, color: '#8EE8FF' }}>
                  {slide.highlightStat}
                </span>
                <span style={{ fontSize: 20 + theme.minFontDelta, fontWeight: 600 }}>
                  {slide.highlightLabel}
                </span>
              </div>
            )}
          </>
        )}

        {/* CIERRE / CTA */}
        {slide.type === 'cierre' && (
          <div
            style={{
              ...glass,
              borderRadius: 28,
              padding: isSquare ? '30px 32px' : '40px 44px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: isSquare ? 18 : 24,
            }}
          >
            <img
              src={theme.logoStacked}
              alt="IEEE EMBS UMSA"
              style={{ height: isSquare ? 145 : 175, width: 'auto', objectFit: 'contain' }}
            />

            <h2 style={{ margin: 0, fontSize: isSquare ? 42 : 48, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em', color: theme.textPrimary }}>
              {slide.title}
            </h2>

            {slide.body && (
              <p style={{ margin: 0, fontSize: (isSquare ? 22 : 24) + theme.minFontDelta, fontWeight: theme.bodyWeight, lineHeight: 1.4, color: theme.textBody, maxWidth: '90%' }}>
                {slide.body}
              </p>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', justifyContent: 'center' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '13px 22px',
                  borderRadius: 999,
                  backgroundColor: BRAND_COLORS.ieeeBlue,
                  color: '#FFFFFF',
                  fontSize: 20 + theme.minFontDelta,
                  fontWeight: 700,
                }}
              >
                <Bookmark size={20} />
                <span>Guarda este post</span>
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '13px 22px',
                  borderRadius: 999,
                  backgroundColor: BRAND_COLORS.embsPurple,
                  color: '#FFFFFF',
                  fontSize: 20 + theme.minFontDelta,
                  fontWeight: 700,
                }}
              >
                <Share2 size={20} />
                <span>Compártelo</span>
              </div>
            </div>

            {data.showQrOnClosing && (
              <QrBadge value={data.qrUrl} size={132} fgColor="#002855" bgColor="#FFFFFF" padding={10} borderRadius={12} borderColor={theme.borderSubtle} label="CONOCE MÁS" />
            )}
          </div>
        )}
      </div>

      {/* Progress bar + Footer */}
      <div style={{ position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {total > 1 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {slides.map((_, idx) => (
              <div
                key={idx}
                style={{
                  height: 7,
                  flex: idx === activeIdx ? 2.6 : 1,
                  borderRadius: 99,
                  background:
                    idx === activeIdx
                      ? BRAND_GRADIENTS.accentBar
                      : idx < activeIdx
                        ? BRAND_COLORS.embsPurple
                        : theme.borderSubtle,
                }}
              />
            ))}
          </div>
        )}

        <InstitutionalFooter
          theme={theme}
          instagram={data.instagram}
          web={data.web}
          email={data.email}
          compact={isSquare}
        />
      </div>
    </div>
  );
}
