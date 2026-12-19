import React from 'react';
import { User } from 'lucide-react';
import BiomedicalLayers from '../../brand/BiomedicalLayers';
import { resolveArtworkSrc } from '../../brand/DynamicVisuals';
import QrBadge from '../../brand/QrBadge';
import { BADGE_ROLES, BRAND_GRADIENTS, FONTS, LOGOS } from '../../brand/theme';

/**
 * Single Credential / Event Badge Card (90x125 mm or 85x120 mm @ 300 DPI)
 * Strictly reserves top 15 mm (177 px) for lanyard perforation across ALL 3 distinct styles:
 * - cinematic: Ejecutiva con Arte 3D en cabecera + marco flotante
 * - editorial: Institucional Limpia (óptima para ahorro de tinta)
 * - kinetic: Geométrica Diagonal de Congreso con banda lateral de rol
 */
export function BadgeCard({
  data,
  theme,
  width = 1063,
  height = 1476,
  lanyardPx = 177,
  motif,
  seed,
  opacity,
  media,
  designStyle = 'cinematic',
  artworkId = 'dna-glass',
  uid = 'bdg',
}) {
  const roleMeta = BADGE_ROLES[data.role] || BADGE_ROLES.STAFF;
  const isDark = theme.isDark;
  const cardBg = isDark ? '#051124' : '#FFFFFF';
  const inkPrimary = isDark ? '#FFFFFF' : '#002855';
  const inkSecondary = isDark ? '#DCE6F2' : '#1E2D3D';
  const inkMuted = isDark ? '#9BB2CB' : '#4E6174';
  const artSrc = resolveArtworkSrc(artworkId, media?.customArtwork, true);

  const photo = media?.photo;
  const photoZoom = media?.photoZoom ?? 1;
  const photoX = media?.photoX ?? 0;
  const photoY = media?.photoY ?? 0;

  // =========================================================================
  // STYLE 3: KINETIC DIAGONAL CONGRESS BADGE (Vertical Role Spine + Angled Cut)
  // =========================================================================
  if (designStyle === 'kinetic') {
    return (
      <div
        style={{
          position: 'relative',
          width,
          height,
          overflow: 'hidden',
          backgroundColor: cardBg,
          color: inkPrimary,
          fontFamily: FONTS.sans,
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
        }}
      >
        {/* Top 15 mm Lanyard Safe Header with Angled Geometric Cut */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            height: lanyardPx + 42,
            width: '100%',
            background: `linear-gradient(115deg, #002855 0%, ${roleMeta.bg} 100%)`,
            clipPath: 'polygon(0 0, 100% 0, 100% 78%, 0 100%)',
            flexShrink: 0,
            overflow: 'hidden',
          }}
        >
          {artSrc && (
            <img src={artSrc} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3 }} />
          )}
        </div>

        {/* Left Vertical Role Spine */}
        <div
          style={{
            position: 'absolute',
            top: lanyardPx,
            bottom: 0,
            left: 0,
            width: 84,
            backgroundColor: roleMeta.bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 6,
          }}
        >
          <span
            style={{
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
              color: roleMeta.text,
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
            }}
          >
            {roleMeta.label}
          </span>
        </div>

        <BiomedicalLayers motif={motif} seed={seed} opacity={Math.min(opacity, isDark ? 0.1 : 0.06)} width={width} height={height} theme={theme} uid={uid} />

        {/* Right Content Stage */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            flex: 1,
            padding: '24px 60px 54px 128px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <img src={isDark ? LOGOS.horizontalWhite : LOGOS.horizontalColor} alt="IEEE EMBS UMSA" style={{ height: isDark ? 102 : 126, width: 'auto', alignSelf: 'flex-start', objectFit: 'contain' }} />
            <div style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: '0.1em', color: roleMeta.bg, textTransform: 'uppercase' }}>
              {data.eventName}
            </div>
          </div>

          {data.showPhoto && (
            <div style={{ width: 228, height: 228, borderRadius: 32, padding: 8, backgroundColor: roleMeta.bg, boxShadow: '0 14px 32px rgba(0,0,0,0.18)' }}>
              <div style={{ width: '100%', height: '100%', borderRadius: 25, overflow: 'hidden', backgroundColor: isDark ? '#0B1F3D' : '#EEF3F8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {photo ? (
                  <img src={photo} alt={data.firstName} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `translate(${photoX}px, ${photoY}px) scale(${photoZoom})` }} />
                ) : (
                  <User size={86} strokeWidth={1.4} color={roleMeta.bg} />
                )}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: data.showPhoto ? 78 : 94, fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.025em', color: inkPrimary }}>
              {data.firstName}
            </div>
            <div style={{ fontSize: 46, fontWeight: 700, color: inkSecondary, lineHeight: 1.1 }}>{data.lastName}</div>
            <div style={{ width: 120, height: 5, background: BRAND_GRADIENTS.accentBar, borderRadius: 99, margin: '8px 0' }} />
            <div style={{ fontSize: 29, fontWeight: 600, color: inkMuted }}>{data.affiliation}</div>
          </div>

          {data.showQr && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTop: `2px solid ${isDark ? 'rgba(185,230,253,0.2)' : '#D7E2EC'}` }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: roleMeta.bg }}>{data.qrLabel || 'ASISTENCIA'}</span>
                <span style={{ fontFamily: FONTS.mono, fontSize: 24, fontWeight: 700, color: inkPrimary }}>{data.badgeCode}</span>
                <span style={{ fontSize: 18, color: inkMuted }}>{data.editionYear}</span>
              </div>
              <QrBadge value={data.qrUrl} size={142} fgColor="#002855" bgColor="#FFFFFF" padding={8} borderRadius={12} borderColor="#D7E2EC" />
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // STYLE 1 (CINEMATIC WITH 3D ART HEADER) & STYLE 2 (EDITORIAL CLEAN PRINT)
  // =========================================================================
  const isCinematic = designStyle === 'cinematic';

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        backgroundColor: cardBg,
        color: inkPrimary,
        fontFamily: FONTS.sans,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <BiomedicalLayers motif={motif} seed={seed} opacity={Math.min(opacity, isDark ? 0.1 : 0.06)} width={width} height={height} theme={theme} uid={uid} />

      {/* Top 15 mm Lanyard Safe Header Band (zero text or logo above 15mm!) */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          height: lanyardPx,
          width: '100%',
          backgroundColor: roleMeta.bg,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          flexShrink: 0,
          overflow: 'hidden',
        }}
      >
        {isCinematic && artSrc && (
          <img src={artSrc} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }} />
        )}
        <div style={{ position: 'relative', zIndex: 2, height: 10, width: '100%', background: BRAND_GRADIENTS.accentBar }} />
      </div>

      {/* Main Safe Content Area (below 15 mm lanyard zone) */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          flex: 1,
          padding: '42px 72px 34px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          textAlign: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, width: '100%' }}>
          <img
            src={isDark ? LOGOS.stackedWhite : LOGOS.stackedColor}
            alt="IEEE EMBS UMSA"
            style={{ height: data.showPhoto ? 176 : 215, width: 'auto', objectFit: 'contain', display: 'block' }}
          />
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: isDark ? roleMeta.darkSoftText : roleMeta.softText,
              backgroundColor: isDark ? roleMeta.darkSoftBg : roleMeta.softBg,
              padding: '9px 24px',
              borderRadius: 999,
              maxWidth: '100%',
            }}
          >
            {data.eventName}
          </div>
        </div>

        {data.showPhoto && (
          <div
            style={{
              width: 248,
              height: 248,
              borderRadius: '50%',
              padding: 8,
              background: isCinematic ? BRAND_GRADIENTS.accentBarVertical : roleMeta.bg,
              boxShadow: isCinematic ? '0 16px 36px rgba(0, 40, 85, 0.25)' : '0 8px 20px rgba(0, 0, 0, 0.14)',
            }}
          >
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', backgroundColor: isDark ? '#0B1F3D' : '#EEF3F8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {photo ? (
                <img src={photo} alt={data.firstName} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `translate(${photoX}px, ${photoY}px) scale(${photoZoom})`, display: 'block' }} />
              ) : (
                <User size={92} strokeWidth={1.4} color={roleMeta.bg} />
              )}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, width: '100%' }}>
          <div style={{ fontSize: data.showPhoto ? 82 : 96, fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.025em', color: inkPrimary, wordBreak: 'break-word' }}>
            {data.firstName}
          </div>
          <div style={{ fontSize: data.showPhoto ? 48 : 54, fontWeight: 700, lineHeight: 1.12, color: inkSecondary }}>
            {data.lastName}
          </div>
          <div style={{ width: 140, height: 4, borderRadius: 99, backgroundColor: roleMeta.bg, margin: '6px 0' }} />
          <div style={{ fontSize: 31, fontWeight: 600, lineHeight: 1.28, color: inkMuted, maxWidth: '94%' }}>
            {data.affiliation}
          </div>
        </div>

        {data.showQr && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <QrBadge value={data.qrUrl} size={146} fgColor="#002855" bgColor="#FFFFFF" padding={10} borderRadius={12} borderColor={isDark ? 'rgba(185,230,253,0.35)' : '#D7E2EC'} />
            <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: '0.08em', color: roleMeta.bg, textTransform: 'uppercase' }}>
                {data.qrLabel || 'PERFIL / ASISTENCIA'}
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 700, color: inkPrimary }}>{data.badgeCode}</span>
              <span style={{ fontSize: 18, color: inkMuted }}>{data.editionYear}</span>
            </div>
          </div>
        )}
      </div>

      {/* Prominent Bottom Role Band */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          background: isCinematic ? `linear-gradient(90deg, ${roleMeta.bg} 0%, #002855 100%)` : roleMeta.bg,
          color: roleMeta.text,
          padding: '34px 32px',
          textAlign: 'center',
          fontSize: 52,
          fontWeight: 800,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          lineHeight: 1,
          flexShrink: 0,
        }}
      >
        {roleMeta.label}
      </div>
    </div>
  );
}

/**
 * 2x2 Print Imposition Sheet (4 credentials per Carta/A4 sheet with precision 4mm crop marks)
 */
export function BadgeSheetImposition({
  data,
  items = null,
  pageNumber = 1,
  totalPages = 1,
  theme,
  badgeSpec,
  paperSpec,
  motif,
  seed,
  opacity,
  media,
  designStyle = 'cinematic',
  artworkId = 'dna-glass',
  forPrint = false,
  uid = 'sheet',
}) {
  const pxPerMm = paperSpec.width / paperSpec.mmWidth;
  const badgeWpx = Math.round(badgeSpec.mmWidth * pxPerMm);
  const badgeHpx = Math.round(badgeSpec.mmHeight * pxPerMm);
  const gapPx = Math.round(8 * pxPerMm);
  const markLenPx = Math.round(4 * pxPerMm);
  const markGapPx = Math.round(1.5 * pxPerMm);
  const innerScale = badgeWpx / badgeSpec.width;

  const slotEntries =
    Array.isArray(items) && items.length > 0
      ? [items[0] || null, items[1] || null, items[2] || null, items[3] || null]
      : [data, data, data, data];

  const renderCropMarks = () => {
    const stroke = '#2D3748';
    const w = forPrint ? `${badgeSpec.mmWidth}mm` : `${badgeWpx}px`;
    const h = forPrint ? `${badgeSpec.mmHeight}mm` : `${badgeHpx}px`;
    const len = forPrint ? '4mm' : `${markLenPx}px`;
    const off = forPrint ? '1.5mm' : `${markGapPx}px`;
    const common = { position: 'absolute', backgroundColor: stroke, pointerEvents: 'none' };
    return (
      <>
        <div style={{ ...common, top: 0, left: `calc(-${len} - ${off})`, width: len, height: 1 }} />
        <div style={{ ...common, left: 0, top: `calc(-${len} - ${off})`, width: 1, height: len }} />
        <div style={{ ...common, top: 0, right: `calc(-${len} - ${off})`, width: len, height: 1 }} />
        <div style={{ ...common, right: 0, top: `calc(-${len} - ${off})`, width: 1, height: len }} />
        <div style={{ ...common, bottom: 0, left: `calc(-${len} - ${off})`, width: len, height: 1 }} />
        <div style={{ ...common, left: 0, bottom: `calc(-${len} - ${off})`, width: 1, height: len }} />
        <div style={{ ...common, bottom: 0, right: `calc(-${len} - ${off})`, width: len, height: 1 }} />
        <div style={{ ...common, right: 0, bottom: `calc(-${len} - ${off})`, width: 1, height: len }} />
        <div style={{ position: 'absolute', inset: 0, width: w, height: h, border: '0.5px dashed rgba(142, 144, 147, 0.5)', pointerEvents: 'none', boxSizing: 'border-box' }} />
      </>
    );
  };

  return (
    <div
      style={{
        position: 'relative',
        width: forPrint ? `${paperSpec.mmWidth}mm` : paperSpec.width,
        height: forPrint ? `${paperSpec.mmHeight}mm` : paperSpec.height,
        backgroundColor: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: forPrint ? `${badgeSpec.mmWidth}mm ${badgeSpec.mmWidth}mm` : `${badgeWpx}px ${badgeWpx}px`,
          gridTemplateRows: forPrint ? `${badgeSpec.mmHeight}mm ${badgeSpec.mmHeight}mm` : `${badgeHpx}px ${badgeHpx}px`,
          gap: forPrint ? '8mm' : `${gapPx}px`,
        }}
      >
        {slotEntries.map((entryData, slotIdx) => {
          const printScale = (badgeSpec.mmWidth * 3.7795275591) / badgeSpec.width;
          if (!entryData) {
            return <div key={slotIdx} style={{ width: forPrint ? `${badgeSpec.mmWidth}mm` : badgeWpx, height: forPrint ? `${badgeSpec.mmHeight}mm` : badgeHpx }} />;
          }
          return (
            <div key={slotIdx} style={{ position: 'relative', width: forPrint ? `${badgeSpec.mmWidth}mm` : badgeWpx, height: forPrint ? `${badgeSpec.mmHeight}mm` : badgeHpx }}>
              <div style={{ width: forPrint ? `${badgeSpec.mmWidth}mm` : badgeWpx, height: forPrint ? `${badgeSpec.mmHeight}mm` : badgeHpx, overflow: 'hidden' }}>
                <div style={{ width: badgeSpec.width, height: badgeSpec.height, transform: `scale(${forPrint ? printScale : innerScale})`, transformOrigin: 'top left' }}>
                  <BadgeCard
                    data={entryData}
                    theme={theme}
                    width={badgeSpec.width}
                    height={badgeSpec.height}
                    lanyardPx={badgeSpec.lanyardPx}
                    motif={motif}
                    seed={seed + slotIdx * 3}
                    opacity={opacity}
                    media={media}
                    designStyle={designStyle}
                    artworkId={artworkId}
                    uid={`${uid}-${slotIdx}`}
                  />
                </div>
              </div>
              {renderCropMarks()}
            </div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', bottom: forPrint ? '3.5mm' : 12, left: 0, right: 0, textAlign: 'center', fontFamily: FONTS.mono, fontSize: forPrint ? '7.5pt' : 11, color: '#64748B', letterSpacing: '0.05em' }}>
        IEEE EMBS UMSA · Pliego {paperSpec.id.toUpperCase()} ({pageNumber}/{totalPages}) · {badgeSpec.mmWidth}×{badgeSpec.mmHeight} mm · IMPRIMIR A ESCALA 100% (SIN AJUSTAR A PÁGINA)
      </div>
    </div>
  );
}

export default BadgeCard;
