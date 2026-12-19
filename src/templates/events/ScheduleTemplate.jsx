import React from 'react';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import BiomedicalLayers from '../../brand/BiomedicalLayers';
import {
  BiomedicalEmblem3D,
  VisualArtBackdrop,
  getGlassCardStyle,
} from '../../brand/DynamicVisuals';
import { InstitutionalHeader, InstitutionalFooter } from '../../brand/HeaderFooterBars';
import { BRAND_GRADIENTS, FONTS, SCHEDULE_BLOCK_TYPES } from '../../brand/theme';

/**
 * Congress / Conference Schedule Template with 3 completely distinct layouts:
 * - cinematic: Tarjetas Glass sobre Arte 3D Biomédico
 * - editorial: Línea de Tiempo Vertical Conectada con Nodos Luminosos
 * - kinetic: Bento Modular con Cabecera de Alto Impacto y Píldoras de Hora Sólidas
 */
export default function ScheduleTemplate({
  data,
  theme,
  width = 1080,
  height = 1350,
  motif,
  seed,
  opacity,
  media,
  designStyle = 'cinematic',
  artworkId = 'cardiac-ecg',
  artworkIntensity = 0.58,
  animate = true,
  uid = 'sch',
}) {
  const isWide = width > height;
  const isStory = height >= 1800;

  const padTop = isStory ? 255 : isWide ? 44 : 50;
  const padBottom = isStory ? 325 : isWide ? 38 : 44;
  const padX = isWide ? 68 : 58;

  const items = data.items || [];
  const useTwoColumns = isWide && items.length >= 4;
  const dense = !isWide && !isStory && items.length >= 6;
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
        padding: `${padTop}px ${padX}px ${padBottom}px`,
        boxSizing: 'border-box',
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 8, background: BRAND_GRADIENTS.accentBar, zIndex: 6 }} />

      {designStyle !== 'editorial' && (
        <VisualArtBackdrop
          artworkId={artworkId}
          customArtworkUrl={media?.customArtwork}
          theme={theme}
          intensity={artworkIntensity}
          scrimDirection="radial"
          animate={animate}
        />
      )}

      <BiomedicalLayers motif={motif} seed={seed} opacity={Math.min(opacity, theme.isDark ? 0.09 : 0.065)} width={width} height={height} theme={theme} uid={uid} />

      {/* Header */}
      <div style={{ position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', gap: dense ? 12 : 18 }}>
        <InstitutionalHeader
          theme={theme}
          logoHeight={isWide ? 54 : dense ? 46 : 52}
          rightTag={data.eventTag || 'CRONOGRAMA'}
          coLogos={media?.coLogos}
          compact={dense}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            ...(designStyle === 'kinetic'
              ? {
                  background: 'linear-gradient(95deg, #00629B 0%, #002855 55%, #7B2377 100%)',
                  padding: dense ? '16px 22px' : '20px 26px',
                  borderRadius: 18,
                  color: '#FFFFFF',
                  boxShadow: '0 14px 32px rgba(0, 20, 52, 0.42)',
                }
              : {}),
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                alignSelf: 'flex-start',
                fontFamily: FONTS.mono,
                fontSize: (dense ? 16 : 18) + theme.minFontDelta,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: designStyle === 'kinetic' ? '#FFFFFF' : theme.textPillBlue,
                backgroundColor: designStyle === 'kinetic' ? 'rgba(255,255,255,0.16)' : theme.bgPillBlue,
                border: `${theme.strokeWidth}px solid ${designStyle === 'kinetic' ? 'rgba(255,255,255,0.28)' : theme.borderStrong}`,
                padding: '5px 15px',
                borderRadius: 999,
              }}
            >
              <CalendarDays size={17} strokeWidth={2.2} />
              <span>{data.dayHeader}</span>
            </div>

            <h1 style={{ margin: 0, fontSize: isWide ? 46 : dense ? 38 : 44, fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.022em', color: designStyle === 'kinetic' ? '#FFFFFF' : theme.textPrimary }}>
              {data.eventTitle}
            </h1>

            {data.venueNote && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: (dense ? 17 : 19) + theme.minFontDelta, fontWeight: 600, color: designStyle === 'kinetic' ? '#D4F3FC' : theme.textMuted }}>
                <MapPin size={18} color={designStyle === 'kinetic' ? '#9BE9FF' : theme.accentEmbsText} />
                <span>{data.venueNote}</span>
              </div>
            )}
          </div>

          {!dense && (
            <BiomedicalEmblem3D kind="heart" size={isWide ? 70 : 62} animate={animate} uid={`${uid}-em`} />
          )}
        </div>
      </div>

      {/* Schedule Rows (3 Distinct Layouts!) */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          flex: 1,
          display: 'grid',
          gridTemplateColumns: useTwoColumns ? '1fr 1fr' : '1fr',
          gap: isWide ? 16 : dense ? 12 : 16,
          alignContent: 'center',
          margin: dense ? '12px 0' : '18px 0',
        }}
      >
        {items.map((item, idx) => {
          const typeMeta = SCHEDULE_BLOCK_TYPES[item.type] || SCHEDULE_BLOCK_TYPES.Ponencia;
          const accent = theme.isDark ? typeMeta.darkColor : typeMeta.color;
          const solidAccent = typeMeta.color;
          const badgeBg = theme.isDark ? typeMeta.darkBg : typeMeta.lightBg;

          // STYLE 2: EDITORIAL CONNECTED VERTICAL TIMELINE
          if (designStyle === 'editorial' && !useTwoColumns) {
            return (
              <div key={item.id} style={{ display: 'flex', alignItems: 'stretch', gap: 18 }}>
                <div style={{ width: 205, flexShrink: 0, textAlign: 'right', paddingTop: 14 }}>
                  <div style={{ fontFamily: FONTS.mono, fontVariantNumeric: 'tabular-nums', fontSize: (dense ? 18 : 20) + theme.minFontDelta, fontWeight: 700, color: theme.textPrimary }}>
                    {item.time}
                  </div>
                  <span style={{ display: 'inline-block', marginTop: 5, fontFamily: FONTS.mono, fontSize: 12.5, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, backgroundColor: badgeBg, padding: '3px 9px', borderRadius: 6 }}>
                    {item.type}
                  </span>
                </div>

                {/* Vertical Timeline Spine + Glowing Node */}
                <div style={{ width: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: accent, boxShadow: `0 0 14px ${accent}`, marginTop: 18, border: `3px solid ${theme.bgCanvas}` }} />
                  {idx < items.length - 1 && (
                    <div style={{ width: 2.5, flex: 1, backgroundColor: theme.borderSubtle, marginTop: 4 }} />
                  )}
                </div>

                <div style={{ flex: 1, ...glass, borderRadius: 14, padding: dense ? '12px 18px' : '15px 22px', minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ fontSize: (dense ? 20 : 22) + theme.minFontDelta, fontWeight: 700, lineHeight: 1.2, color: theme.textPrimary }}>
                      {item.title}
                    </div>
                    {item.room && (
                      <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 600, color: theme.textMuted, backgroundColor: theme.bgElevated, border: `1px solid ${theme.borderSubtle}`, padding: '3px 9px', borderRadius: 6, whiteSpace: 'nowrap' }}>
                        {item.room}
                      </span>
                    )}
                  </div>
                  {item.speaker && (
                    <div style={{ fontSize: (dense ? 17 : 19) + theme.minFontDelta, color: theme.textMuted, marginTop: 4 }}>{item.speaker}</div>
                  )}
                </div>
              </div>
            );
          }

          // STYLE 3: KINETIC SOLID TIME PILL CARDS
          if (designStyle === 'kinetic') {
            return (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'stretch',
                  ...glass,
                  borderRadius: 16,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: isWide ? 236 : 228,
                    padding: dense ? '13px 16px' : '16px 20px',
                    backgroundColor: solidAccent,
                    color: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 6,
                    flexShrink: 0,
                    boxSizing: 'border-box',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: FONTS.mono, fontVariantNumeric: 'tabular-nums', fontSize: (dense ? 17 : 19) + theme.minFontDelta, fontWeight: 700, whiteSpace: 'nowrap' }}>
                    <Clock size={15} style={{ flexShrink: 0 }} />
                    <span>{item.time}</span>
                  </div>
                  <span style={{ alignSelf: 'flex-start', fontFamily: FONTS.mono, fontSize: 12.5, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', backgroundColor: 'rgba(255,255,255,0.2)', padding: '3px 9px', borderRadius: 999 }}>
                    {item.type}
                  </span>
                </div>
                <div style={{ flex: 1, padding: dense ? '12px 18px' : '16px 22px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ fontSize: (dense ? 20 : isWide ? 23 : 22) + theme.minFontDelta, fontWeight: 700, lineHeight: 1.2, color: theme.textPrimary }}>{item.title}</div>
                    {item.room && (
                      <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 600, color: theme.textMuted, backgroundColor: theme.bgElevated, border: `1px solid ${theme.borderSubtle}`, padding: '3px 9px', borderRadius: 6, whiteSpace: 'nowrap' }}>
                        {item.room}
                      </span>
                    )}
                  </div>
                  {item.speaker && <div style={{ fontSize: (dense ? 17 : 19) + theme.minFontDelta, color: theme.textMuted }}>{item.speaker}</div>}
                </div>
              </div>
            );
          }

          // STYLE 1 (DEFAULT): CINEMATIC FROSTED GLASS ROWS
          return (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'stretch',
                ...getGlassCardStyle(theme, accent),
                borderRadius: 16,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: isWide ? 236 : dense ? 226 : 238,
                  padding: dense ? '14px 16px' : '16px 20px',
                  backgroundColor: theme.isDark ? 'rgba(0, 40, 85, 0.48)' : 'rgba(237, 244, 250, 0.85)',
                  borderRight: `1px solid ${theme.borderSubtle}`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 7,
                  flexShrink: 0,
                  boxSizing: 'border-box',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: FONTS.mono, fontVariantNumeric: 'tabular-nums', fontSize: (dense ? 17 : 19) + theme.minFontDelta, fontWeight: 600, color: theme.textPrimary, whiteSpace: 'nowrap' }}>
                  <Clock size={15} color={accent} style={{ flexShrink: 0 }} />
                  <span>{item.time}</span>
                </div>
                <span style={{ alignSelf: 'flex-start', fontFamily: FONTS.mono, fontSize: dense ? 12.5 : 13.5, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, backgroundColor: badgeBg, padding: '3px 9px', borderRadius: 6 }}>
                  {item.type}
                </span>
              </div>

              <div style={{ flex: 1, padding: dense ? '12px 18px' : '16px 22px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                  <div style={{ fontSize: (dense ? 21 : isWide ? 24 : 23) + theme.minFontDelta, fontWeight: 700, lineHeight: 1.2, color: theme.textPrimary }}>
                    {item.title}
                  </div>
                  {item.room && (
                    <span style={{ fontFamily: FONTS.mono, fontSize: dense ? 13 : 14, fontWeight: 600, color: theme.textMuted, backgroundColor: theme.bgElevated, border: `1px solid ${theme.borderSubtle}`, padding: '3px 10px', borderRadius: 6, whiteSpace: 'nowrap', flexShrink: 0 }}>
                      {item.room}
                    </span>
                  )}
                </div>
                {item.speaker && (
                  <div style={{ fontSize: (dense ? 18 : 20) + theme.minFontDelta, fontWeight: theme.bodyWeight, color: theme.textMuted, lineHeight: 1.3 }}>
                    {item.speaker}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <InstitutionalFooter theme={theme} instagram={data.instagram} web={data.web} email={data.email} note={data.footerNote} compact={dense || isWide} />
    </div>
  );
}
