import React from 'react';
import { Radio } from 'lucide-react';
import { BiomedicalEmblem3D, LiveEcgAccentBar } from '../../brand/DynamicVisuals';
import { BRAND_COLORS, BRAND_GRADIENTS, FONTS } from '../../brand/theme';

/**
 * Broadcast Lower-Third / Zócalo (1920 x 1080 px, 100% TRANSPARENT PNG)
 * 3 distinct broadcast architectures:
 * - cinematic: Frosted Glass card + 3D biomedical emblem + luminous accent edge
 * - editorial: Sleek two-tier minimal news-broadcast bar
 * - kinetic: Chamfered futuristic angled broadcast ribbon + live ECG trace
 */
export default function LowerThirdTemplate({
  data,
  theme,
  width = 1920,
  height = 1080,
  designStyle = 'cinematic',
  animate = true,
  uid = 'lt',
}) {
  const isRight = data.align === 'right';
  const cardBg = theme.isDark ? 'rgba(5, 17, 36, 0.92)' : 'rgba(255, 255, 255, 0.96)';
  const subBarBg = theme.isDark ? 'rgba(11, 31, 61, 0.95)' : 'rgba(237, 244, 250, 0.98)';
  const borderCol = theme.isDark ? 'rgba(0, 181, 226, 0.52)' : 'rgba(0, 98, 155, 0.35)';

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        backgroundColor: 'transparent',
        fontFamily: FONTS.sans,
        boxSizing: 'border-box',
      }}
    >
      {/* Top Broadcast Bug */}
      {data.showTopBug && (
        <div
          style={{
            position: 'absolute',
            top: 72,
            right: 112,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: cardBg,
            border: `2px solid ${borderCol}`,
            borderRadius: designStyle === 'kinetic' ? 999 : 14,
            padding: '14px 26px',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.36)',
          }}
        >
          {data.liveLabel && (
            <span
              className={animate ? 'embs-anim-pulse-glow' : ''}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: '0.1em',
                color: '#FFFFFF',
                backgroundColor: BRAND_COLORS.ieeeRed,
                padding: '6px 14px',
                borderRadius: 999,
              }}
            >
              <Radio size={18} strokeWidth={2.5} />
              {data.liveLabel}
            </span>
          )}
          <img src={theme.logoHorizontal} alt="IEEE EMBS UMSA" style={{ height: 44, width: 'auto', objectFit: 'contain', display: 'block' }} />
        </div>
      )}

      {/* Main Lower-Third Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 108,
          left: isRight ? 'auto' : 120,
          right: isRight ? 120 : 'auto',
          maxWidth: 1380,
          minWidth: 860,
          display: 'flex',
          flexDirection: 'column',
          alignItems: isRight ? 'flex-end' : 'flex-start',
        }}
      >
        {/* STYLE 2: EDITORIAL NEWS RIBBON */}
        {designStyle === 'editorial' && (
          <div style={{ width: '100%', boxShadow: '0 18px 46px rgba(0,0,0,0.42)' }}>
            <div style={{ height: 6, width: '100%', background: BRAND_GRADIENTS.accentBar }} />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: cardBg,
                padding: '22px 34px',
                gap: 32,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {data.kicker && (
                  <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: '0.16em', color: theme.accentEmbsText, textTransform: 'uppercase' }}>
                    {data.kicker}
                  </span>
                )}
                <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.06, color: theme.textPrimary }}>
                  {data.speakerName}
                </div>
              </div>
              <img src={theme.logoHorizontal} alt="IEEE EMBS UMSA" style={{ height: 52, width: 'auto', objectFit: 'contain', flexShrink: 0 }} />
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: BRAND_COLORS.ieeeBlue,
                color: '#FFFFFF',
                padding: '12px 34px',
                fontSize: 24,
                fontWeight: 600,
              }}
            >
              <span>{data.speakerRole}</span>
              {data.subStrip && <span style={{ fontFamily: FONTS.mono, fontSize: 18, opacity: 0.9 }}>{data.subStrip}</span>}
            </div>
          </div>
        )}

        {/* STYLE 3: KINETIC FUTURISTIC BROADCAST */}
        {designStyle === 'kinetic' && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: isRight ? 'flex-end' : 'flex-start' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                background: theme.isDark
                  ? 'linear-gradient(110deg, rgba(5,17,36,0.96) 0%, rgba(0,40,85,0.94) 68%, rgba(123,35,119,0.90) 100%)'
                  : 'linear-gradient(110deg, rgba(255,255,255,0.98) 0%, rgba(237,244,250,0.96) 75%, rgba(247,239,247,0.96) 100%)',
                border: `2px solid ${borderCol}`,
                borderRadius: '26px 8px 26px 8px',
                padding: '22px 36px',
                boxShadow: '0 20px 54px rgba(0, 0, 0, 0.45)',
                width: '100%',
              }}
            >
              <BiomedicalEmblem3D kind="heart" size={78} animate={animate} uid={`${uid}-kin`} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
                {data.kicker && (
                  <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: '0.16em', color: theme.accentPrimary }}>
                    {data.kicker}
                  </span>
                )}
                <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.05, color: theme.textPrimary }}>
                  {data.speakerName}
                </div>
                <div style={{ fontSize: 25, fontWeight: 600, color: theme.isDark ? '#E2EBF6' : BRAND_COLORS.embsPurple }}>
                  {data.speakerRole}
                </div>
              </div>
              <div style={{ borderLeft: `2px solid ${borderCol}`, paddingLeft: 28, flexShrink: 0 }}>
                <img src={theme.logoHorizontal} alt="IEEE EMBS UMSA" style={{ height: 52, width: 'auto', objectFit: 'contain' }} />
              </div>
            </div>
            <div style={{ width: '92%', marginTop: 4 }}>
              <LiveEcgAccentBar height={26} animate={animate} />
            </div>
          </div>
        )}

        {/* STYLE 1 (DEFAULT): CINEMATIC GLASS + 3D EMBLEM */}
        {designStyle === 'cinematic' && (
          <>
            {data.kicker && (
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#FFFFFF',
                  background: 'linear-gradient(90deg, #7B2377 0%, #00629B 100%)',
                  padding: '8px 24px',
                  borderRadius: '12px 12px 0 0',
                  marginLeft: isRight ? 0 : 14,
                  marginRight: isRight ? 14 : 0,
                }}
              >
                {data.kicker}
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'stretch',
                backgroundColor: cardBg,
                border: `2px solid ${borderCol}`,
                borderRadius: 18,
                overflow: 'hidden',
                boxShadow: '0 22px 54px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255,255,255,0.2)',
                width: '100%',
              }}
            >
              <div style={{ width: 14, background: BRAND_GRADIENTS.accentBarVertical, flexShrink: 0 }} />

              <div style={{ display: 'flex', alignItems: 'center', paddingLeft: 24 }}>
                <BiomedicalEmblem3D kind="dna" size={68} animate={animate} uid={`${uid}-cin`} />
              </div>

              <div style={{ flex: 1, padding: '22px 30px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6 }}>
                <div style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.02em', color: theme.textPrimary }}>
                  {data.speakerName}
                </div>
                <div style={{ fontSize: 26, fontWeight: 600, lineHeight: 1.25, color: theme.accentPrimary }}>
                  {data.speakerRole}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: subBarBg,
                  borderLeft: `2px solid ${borderCol}`,
                  padding: '20px 30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <img src={theme.logoHorizontal} alt="IEEE EMBS UMSA" style={{ height: 54, width: 'auto', objectFit: 'contain', display: 'block' }} />
              </div>
            </div>

            {data.subStrip && (
              <div
                style={{
                  marginTop: 8,
                  backgroundColor: theme.isDark ? 'rgba(0, 98, 155, 0.94)' : 'rgba(0, 40, 85, 0.94)',
                  color: '#FFFFFF',
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  padding: '8px 22px',
                  borderRadius: 10,
                }}
              >
                {data.subStrip}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
