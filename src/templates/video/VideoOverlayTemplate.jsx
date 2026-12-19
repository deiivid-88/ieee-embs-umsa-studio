import React from 'react';
import { Globe, Instagram, Youtube } from 'lucide-react';
import { BiomedicalEmblem3D, LiveEcgAccentBar } from '../../brand/DynamicVisuals';
import { BRAND_COLORS, BRAND_GRADIENTS, FONTS } from '../../brand/theme';

/**
 * Transparent Video Frame + Header/Footer Overlay (Reels/TikTok 1080x1920 & 1920x1080)
 * 3 distinct styles: cinematic (frosted glass + 3D emblem), editorial (viewfinder brackets), kinetic (gradient ribbon + ECG)
 */
export default function VideoOverlayTemplate({
  data,
  theme,
  width = 1080,
  height = 1920,
  designStyle = 'cinematic',
  animate = true,
  uid = 'ovl',
}) {
  const isVertical = height > width;
  const barBg = theme.isDark ? 'rgba(5, 17, 36, 0.90)' : 'rgba(255, 255, 255, 0.95)';
  const borderCol = theme.isDark ? 'rgba(0, 181, 226, 0.48)' : 'rgba(0, 98, 155, 0.32)';

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        backgroundColor: 'transparent',
        fontFamily: FONTS.sans,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      {/* Editorial Viewfinder Corner Brackets */}
      {designStyle === 'editorial' && (
        <>
          {[
            { top: 28, left: 28, borderTop: `5px solid ${BRAND_COLORS.ieeeCyan}`, borderLeft: `5px solid ${BRAND_COLORS.ieeeCyan}` },
            { top: 28, right: 28, borderTop: `5px solid ${BRAND_COLORS.embsPurple}`, borderRight: `5px solid ${BRAND_COLORS.embsPurple}` },
            { bottom: 28, left: 28, borderBottom: `5px solid ${BRAND_COLORS.embsPurple}`, borderLeft: `5px solid ${BRAND_COLORS.embsPurple}` },
            { bottom: 28, right: 28, borderBottom: `5px solid ${BRAND_COLORS.ieeeCyan}`, borderRight: `5px solid ${BRAND_COLORS.ieeeCyan}` },
          ].map((pos, idx) => (
            <div key={idx} style={{ position: 'absolute', width: 54, height: 54, pointerEvents: 'none', ...pos }} />
          ))}
        </>
      )}

      {data.showFrameBorder && designStyle !== 'editorial' && (
        <div
          style={{
            position: 'absolute',
            inset: isVertical ? '16px' : '20px',
            border: `2px solid ${theme.isDark ? 'rgba(185, 230, 253, 0.28)' : 'rgba(0, 98, 155, 0.26)'}`,
            borderRadius: designStyle === 'kinetic' ? 28 : 18,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Top Overlay Header */}
      <div style={{ padding: isVertical ? '110px 44px 0' : '36px 64px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          style={{
            background:
              designStyle === 'kinetic'
                ? 'linear-gradient(95deg, rgba(5,17,36,0.95) 0%, rgba(0,40,85,0.92) 60%, rgba(123,35,119,0.88) 100%)'
                : barBg,
            border: `2px solid ${borderCol}`,
            borderRadius: designStyle === 'kinetic' ? 999 : 16,
            padding: isVertical ? '16px 24px' : '15px 30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 18,
            boxShadow: '0 14px 34px rgba(0, 0, 0, 0.34)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {designStyle === 'cinematic' && (
              <BiomedicalEmblem3D kind="dna" size={isVertical ? 46 : 52} animate={animate} uid={`${uid}-t`} />
            )}
            <img
              src={designStyle === 'kinetic' ? '/assets/logo-embs-umsa-horizontal-blanco.png' : theme.logoHorizontal}
              alt="IEEE EMBS UMSA"
              style={{ height: isVertical ? 44 : 52, width: 'auto', objectFit: 'contain', display: 'block' }}
            />
          </div>

          {data.topTag && (
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: isVertical ? 18 : 20,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#FFFFFF',
                background: designStyle === 'kinetic' ? 'rgba(255,255,255,0.18)' : BRAND_GRADIENTS.accentBar,
                padding: isVertical ? '8px 16px' : '9px 20px',
                borderRadius: 999,
                whiteSpace: 'nowrap',
              }}
            >
              {data.topTag}
            </span>
          )}
        </div>

        {data.topicBanner && (
          <div
            style={{
              alignSelf: 'flex-start',
              background: 'linear-gradient(90deg, rgba(0, 98, 155, 0.94) 0%, rgba(123, 35, 119, 0.92) 100%)',
              color: '#FFFFFF',
              fontSize: isVertical ? 23 : 25,
              fontWeight: 700,
              padding: '10px 24px',
              borderRadius: designStyle === 'kinetic' ? 999 : 12,
              boxShadow: '0 10px 24px rgba(0, 0, 0, 0.3)',
            }}
          >
            {data.topicBanner}
          </div>
        )}
      </div>

      {/* Center stays 100% OPEN & TRANSPARENT */}

      {/* Bottom Institutional Bar */}
      <div style={{ padding: isVertical ? '0 44px 290px' : '0 64px 44px' }}>
        {designStyle === 'kinetic' && <LiveEcgAccentBar height={26} animate={animate} />}
        <div
          style={{
            backgroundColor: barBg,
            border: `2px solid ${borderCol}`,
            borderRadius: designStyle === 'kinetic' ? 999 : 16,
            overflow: 'hidden',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.36)',
          }}
        >
          {designStyle !== 'kinetic' && (
            <div style={{ height: 5, width: '100%', background: BRAND_GRADIENTS.accentBar }} />
          )}
          <div
            style={{
              padding: isVertical ? '16px 24px' : '16px 32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 18,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: isVertical ? 18 : 30, fontSize: isVertical ? 21 : 23, fontWeight: 700, color: theme.textPrimary }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Instagram size={22} color={theme.accentEmbsText} />
                <span>{data.instagram}</span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Globe size={22} color={theme.accentPrimary} />
                <span>{data.web}</span>
              </span>
              {!isVertical && data.youtube && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Youtube size={22} color={BRAND_COLORS.ieeeRed} />
                  <span>{data.youtube}</span>
                </span>
              )}
            </div>

            <span style={{ fontFamily: FONTS.mono, fontSize: isVertical ? 17 : 19, fontWeight: 700, letterSpacing: '0.08em', color: theme.textMuted, textTransform: 'uppercase' }}>
              {data.footerNote}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
