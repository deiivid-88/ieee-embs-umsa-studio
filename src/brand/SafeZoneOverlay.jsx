import React from 'react';

/**
 * Safe zone visual guides strictly per BRAND_SYSTEM.md Section 6.
 * Rendered ONLY in the live preview canvas, NEVER in export clone or print output.
 */
export default function SafeZoneOverlay({ templateId, formatId, width, height, badgeSize }) {
  const guideStroke = 'rgba(0, 181, 226, 0.85)';
  const dangerBg = 'rgba(186, 12, 47, 0.22)';
  const dangerStroke = 'rgba(255, 110, 130, 0.9)';
  const labelStyle = {
    position: 'absolute',
    fontFamily: '"IBM Plex Mono", monospace',
    fontSize: Math.max(12, Math.round(width * 0.013)),
    fontWeight: 600,
    letterSpacing: '0.06em',
    color: '#FFFFFF',
    backgroundColor: 'rgba(186, 12, 47, 0.88)',
    padding: '3px 8px',
    borderRadius: 4,
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
  };

  const safeLabelStyle = {
    ...labelStyle,
    backgroundColor: 'rgba(0, 98, 155, 0.88)',
  };

  // Credentials / Badges: 15 mm lanyard perforation zone + 6 mm safe inner margin
  if (templateId === 'event-badge') {
    const lanyardH = badgeSize?.lanyardPx || 177;
    const marginPx = Math.round((6 / (badgeSize?.mmWidth || 90)) * width);
    const slotW = Math.round((15 / (badgeSize?.mmWidth || 90)) * width);
    const slotH = Math.round((4 / (badgeSize?.mmHeight || 125)) * height);
    const slotTop = Math.round((8 / (badgeSize?.mmHeight || 125)) * height);

    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 40 }}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: lanyardH,
            backgroundColor: dangerBg,
            borderBottom: `2px dashed ${dangerStroke}`,
          }}
        >
          {/* Physical lanyard punch hole preview */}
          <div
            style={{
              position: 'absolute',
              top: slotTop,
              left: '50%',
              transform: 'translateX(-50%)',
              width: slotW,
              height: slotH,
              borderRadius: 99,
              border: `2px solid ${dangerStroke}`,
              backgroundColor: 'rgba(0,0,0,0.45)',
            }}
          />
          <span style={{ ...labelStyle, bottom: 8, left: 16 }}>
            Zona perforación lanyard (15 mm — sin texto ni logo)
          </span>
        </div>

        <div
          style={{
            position: 'absolute',
            top: lanyardH,
            left: marginPx,
            right: marginPx,
            bottom: marginPx,
            border: `2px dashed ${guideStroke}`,
          }}
        >
          <span style={{ ...safeLabelStyle, bottom: 8, right: 8 }}>Área segura (6 mm)</span>
        </div>
      </div>
    );
  }

  // Documents (Letterhead & Certificate): 15 mm print margin
  if (templateId === 'doc-letterhead' || templateId === 'doc-certificate') {
    const isLandscape = width > height;
    const mmW = isLandscape ? 279.4 : 215.9;
    const marginPx = Math.round((15 / mmW) * width);
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 40 }}>
        <div
          style={{
            position: 'absolute',
            top: marginPx,
            left: marginPx,
            right: marginPx,
            bottom: marginPx,
            border: `2px dashed ${guideStroke}`,
          }}
        >
          <span style={{ ...safeLabelStyle, top: 8, right: 8 }}>Margen mínimo impresión (15 mm)</span>
        </div>
      </div>
    );
  }

  // Facebook Cover (1640 x 624): Mobile safe center 1120x624 + desktop bottom-left avatar zone
  if (templateId === 'social-fb-cover') {
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 40 }}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            width: 260,
            backgroundColor: dangerBg,
            borderRight: `2px dashed ${dangerStroke}`,
          }}
        >
          <span style={{ ...labelStyle, top: 16, left: 14 }}>Recorte móvil</span>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: 0,
            width: 260,
            backgroundColor: dangerBg,
            borderLeft: `2px dashed ${dangerStroke}`,
          }}
        >
          <span style={{ ...labelStyle, top: 16, right: 14 }}>Recorte móvil</span>
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 48,
            width: 280,
            height: 140,
            backgroundColor: 'rgba(255, 163, 0, 0.25)',
            border: '2px dashed rgba(255, 163, 0, 0.9)',
          }}
        >
          <span style={{ ...labelStyle, backgroundColor: 'rgba(180, 105, 0, 0.92)', top: 8, left: 8 }}>
            Avatar escritorio FB
          </span>
        </div>
        <span style={{ ...safeLabelStyle, top: 14, left: '50%', transform: 'translateX(-50%)' }}>
          Área segura móvil (1120 × 624 px)
        </span>
      </div>
    );
  }

  // YouTube Thumbnail (1920 x 1080): 80px margin + bottom-right duration pill
  if (templateId === 'video-youtube') {
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 40 }}>
        <div
          style={{
            position: 'absolute',
            top: 80,
            left: 80,
            right: 80,
            bottom: 80,
            border: `2px dashed ${guideStroke}`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 28,
            bottom: 28,
            width: 240,
            height: 96,
            backgroundColor: dangerBg,
            border: `2px dashed ${dangerStroke}`,
            borderRadius: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ ...labelStyle, position: 'static' }}>Duración YT (libre)</span>
        </div>
      </div>
    );
  }

  // Video Broadcast Action Safe 5% & Title Safe 10% (1920 x 1080)
  if (
    templateId === 'video-lower-third' ||
    templateId === 'video-screen' ||
    (templateId === 'video-overlay' && formatId === '16:9')
  ) {
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 40 }}>
        <div
          style={{
            position: 'absolute',
            top: 54,
            left: 96,
            right: 96,
            bottom: 54,
            border: '2px dashed rgba(255, 163, 0, 0.75)',
          }}
        >
          <span style={{ ...safeLabelStyle, backgroundColor: 'rgba(180, 105, 0, 0.9)', top: 8, left: 8 }}>
            Action Safe 5%
          </span>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 108,
            left: 192,
            right: 192,
            bottom: 108,
            border: `2px dashed ${guideStroke}`,
          }}
        >
          <span style={{ ...safeLabelStyle, top: 8, right: 8 }}>Title Safe 10%</span>
        </div>
      </div>
    );
  }

  // 9:16 Stories / Reels / WhatsApp Status (1080 x 1920)
  if (formatId === '9:16' || (width === 1080 && height === 1920)) {
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 40 }}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 250,
            backgroundColor: dangerBg,
            borderBottom: `2px dashed ${dangerStroke}`,
          }}
        >
          <span style={{ ...labelStyle, bottom: 12, left: 24 }}>UI Usuario / Estado (250 px)</span>
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 320,
            backgroundColor: dangerBg,
            borderTop: `2px dashed ${dangerStroke}`,
          }}
        >
          <span style={{ ...labelStyle, top: 12, left: 24 }}>Caption / Respuesta WA & Reels (320 px)</span>
        </div>
        <div
          style={{
            position: 'absolute',
            right: 0,
            bottom: 320,
            width: 140,
            height: 540,
            backgroundColor: 'rgba(255, 163, 0, 0.22)',
            borderLeft: '2px dashed rgba(255, 163, 0, 0.85)',
            borderTop: '2px dashed rgba(255, 163, 0, 0.85)',
          }}
        >
          <span style={{ ...labelStyle, backgroundColor: 'rgba(180, 105, 0, 0.9)', top: 12, right: 10 }}>
            Iconos Reels
          </span>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 250,
            left: 64,
            right: 64,
            bottom: 320,
            border: `2px dashed ${guideStroke}`,
          }}
        />
      </div>
    );
  }

  // Instagram 4:5 (1080 x 1350): 64px outer safe + 1:1 grid crop lines (135px top/bottom)
  if (width === 1080 && height === 1350) {
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 40 }}>
        <div
          style={{
            position: 'absolute',
            top: 64,
            left: 64,
            right: 64,
            bottom: 64,
            border: `2px dashed ${guideStroke}`,
          }}
        >
          <span style={{ ...safeLabelStyle, top: 8, right: 8 }}>Margen seguro 64 px</span>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 135,
            left: 0,
            right: 0,
            bottom: 135,
            borderTop: '2px dotted rgba(255, 163, 0, 0.85)',
            borderBottom: '2px dotted rgba(255, 163, 0, 0.85)',
          }}
        >
          <span style={{ ...labelStyle, backgroundColor: 'rgba(180, 105, 0, 0.88)', top: 8, left: 20 }}>
            Recorte cuadrícula IG 1:1
          </span>
        </div>
      </div>
    );
  }

  // Generic safe margin (1:1, 16:9 schedule, email banner)
  const margin = Math.round(Math.min(width, height) * 0.055);
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 40 }}>
      <div
        style={{
          position: 'absolute',
          top: margin,
          left: margin,
          right: margin,
          bottom: margin,
          border: `2px dashed ${guideStroke}`,
        }}
      >
        <span style={{ ...safeLabelStyle, top: 8, right: 8 }}>Margen seguro</span>
      </div>
    </div>
  );
}
