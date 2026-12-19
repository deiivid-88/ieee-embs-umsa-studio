import React from 'react';
import { Globe, Instagram, Mail, MapPin } from 'lucide-react';
import BiomedicalLayers from '../../brand/BiomedicalLayers';
import { resolveArtworkSrc } from '../../brand/DynamicVisuals';
import { BRAND_COLORS, BRAND_GRADIENTS, FONTS, LOGOS } from '../../brand/theme';

export function LetterheadHeaderStrip({ data }) {
  return (
    <div style={{ width: 2400, padding: '44px 80px 32px', backgroundColor: 'transparent', fontFamily: FONTS.sans, boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 48, marginBottom: 24 }}>
        <img src={LOGOS.horizontalColor} alt="IEEE EMBS UMSA" style={{ height: 142, width: 'auto', objectFit: 'contain', display: 'block' }} />
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 600, letterSpacing: '0.1em', color: BRAND_COLORS.embsPurple, textTransform: 'uppercase' }}>
            {data.headerSection || 'IEEE SECCIÓN BOLIVIA · REGIÓN 9'}
          </span>
          <span style={{ fontSize: 24, fontWeight: 700, color: BRAND_COLORS.ieeeNavy }}>
            {data.headerUnit || 'Capítulo Estudiantil IEEE EMBS — UMSA'}
          </span>
          <span style={{ fontSize: 21, color: '#4E6174' }}>{data.headerCity || 'La Paz, Bolivia'}</span>
        </div>
      </div>
      <div style={{ height: 5, width: '100%', backgroundColor: BRAND_COLORS.ieeeBlue }} />
      <div style={{ height: 2, width: '100%', backgroundColor: BRAND_COLORS.embsPurple, marginTop: 3 }} />
    </div>
  );
}

export function LetterheadFooterStrip({ data }) {
  return (
    <div style={{ width: 2400, padding: '24px 80px 36px', backgroundColor: 'transparent', fontFamily: FONTS.sans, boxSizing: 'border-box' }}>
      <div style={{ height: 3, width: '100%', background: BRAND_GRADIENTS.accentBar, marginBottom: 20 }} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 22, fontWeight: 600, color: '#4E6174' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          <span>{data.email}</span>
          <span>·</span>
          <span>{data.web}</span>
          <span>·</span>
          <span>{data.instagram}</span>
        </div>
        <span style={{ fontFamily: FONTS.mono, fontSize: 20, color: BRAND_COLORS.ieeeNavy }}>
          {data.footerAddress || 'Campus UMSA · La Paz, Bolivia'}
        </span>
      </div>
    </div>
  );
}

/**
 * Official Letterhead (Carta / A4) with 3 completely distinct document styles:
 * - editorial: Clásico Institucional IEEE (doble filete superior + firma centrada)
 * - cinematic: Banda Lateral Ejecutiva (espina institucional vertical con textura 3D + firma alineada izq.)
 * - kinetic: Membrete Contemporáneo (cabecera con banda de color + ficha técnica en 2 columnas)
 */
export default function LetterheadTemplate({
  data,
  theme,
  width = 1020,
  height = 1320,
  motif,
  seed,
  opacity,
  media,
  designStyle = 'editorial',
  artworkId = 'dna-glass',
  uid = 'ltr',
}) {
  const isDark = theme.isDark;
  const pageBg = isDark ? '#07172E' : '#FFFFFF';
  const inkTitle = isDark ? '#FFFFFF' : BRAND_COLORS.ieeeNavy;
  const inkBody = isDark ? '#DCE6F2' : '#1E2D3D';
  const inkMuted = isDark ? '#9BB2CB' : '#4E6174';
  const ruleSoft = isDark ? 'rgba(185,230,253,0.22)' : '#D7E2EC';
  const artSrc = resolveArtworkSrc(artworkId, media?.customArtwork, true);

  const paragraphs = (data.body || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  // STYLE 1: CINEMATIC EXECUTIVE SIDE SPINE
  const isExecutiveSpine = designStyle === 'cinematic';
  // STYLE 3: KINETIC MODERN HEADER BANNER
  const isModernBanner = designStyle === 'kinetic';

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        backgroundColor: pageBg,
        color: inkBody,
        fontFamily: FONTS.sans,
        display: 'flex',
        flexDirection: 'row',
        boxSizing: 'border-box',
      }}
    >
      {/* Left Executive Spine (cinematic style) */}
      {isExecutiveSpine && (
        <div
          style={{
            position: 'relative',
            width: 58,
            flexShrink: 0,
            background: 'linear-gradient(180deg, #002855 0%, #00629B 55%, #7B2377 100%)',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            paddingBottom: 40,
          }}
        >
          {artSrc && (
            <img src={artSrc} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.25 }} />
          )}
          <span
            style={{
              position: 'relative',
              zIndex: 2,
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
              fontFamily: FONTS.mono,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.2em',
              color: 'rgba(255,255,255,0.85)',
              textTransform: 'uppercase',
            }}
          >
            IEEE EMBS UMSA · GESTIÓN 2027
          </span>
        </div>
      )}

      {/* Main Sheet Content */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: isModernBanner ? '0 0 48px' : isExecutiveSpine ? '58px 76px 50px 64px' : '64px 88px 56px',
          boxSizing: 'border-box',
        }}
      >
        <BiomedicalLayers
          motif={motif}
          seed={seed}
          opacity={Math.min(opacity, 0.045)}
          width={width}
          height={height}
          theme={theme}
          isDocument
          uid={uid}
        />

        {/* Header Variation */}
        {isModernBanner ? (
          <div
            style={{
              position: 'relative',
              zIndex: 5,
              background: 'linear-gradient(105deg, #002855 0%, #00629B 65%, #7B2377 100%)',
              padding: '38px 80px 30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#FFFFFF',
            }}
          >
            <img src={LOGOS.horizontalWhite} alt="IEEE EMBS UMSA" style={{ height: 60, width: 'auto', objectFit: 'contain' }} />
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: '#9BE9FF' }}>
                {data.headerSection}
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 3 }}>{data.headerUnit}</div>
              <div style={{ fontSize: 11.5, opacity: 0.85 }}>{data.headerCity}</div>
            </div>
          </div>
        ) : (
          <div style={{ position: 'relative', zIndex: 5 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, marginBottom: 16 }}>
              <img
                src={isDark ? LOGOS.horizontalWhite : LOGOS.horizontalColor}
                alt="IEEE EMBS UMSA"
                style={{ height: isDark ? 56 : 74, width: 'auto', objectFit: 'contain', display: 'block' }}
              />
              <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: 3 }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', color: isDark ? BRAND_COLORS.embsOrchidText : BRAND_COLORS.embsPurple, textTransform: 'uppercase' }}>
                  {data.headerSection}
                </span>
                <span style={{ fontSize: 13, fontWeight: 700, color: inkTitle }}>{data.headerUnit}</span>
                <span style={{ fontSize: 11.5, color: inkMuted }}>{data.headerCity}</span>
              </div>
            </div>
            <div style={{ height: 3, width: '100%', backgroundColor: BRAND_COLORS.ieeeBlue }} />
            <div style={{ height: 1.2, width: '100%', backgroundColor: BRAND_COLORS.embsPurple, marginTop: 2 }} />
          </div>
        )}

        {/* Body */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            padding: isModernBanner ? '32px 80px 20px' : '32px 0 24px',
          }}
        >
          {isModernBanner ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr',
                gap: 20,
                padding: '16px 20px',
                borderRadius: 12,
                backgroundColor: isDark ? 'rgba(11,31,61,0.75)' : '#F5F8FC',
                border: `1.5px solid ${ruleSoft}`,
                marginBottom: 24,
              }}
            >
              <div style={{ fontSize: 13.5, lineHeight: 1.45 }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 10.5, fontWeight: 700, color: BRAND_COLORS.embsPurple, marginBottom: 4 }}>DESTINATARIO</div>
                <div style={{ fontWeight: 700, color: inkTitle }}>{data.recipientName}</div>
                <div style={{ color: inkBody }}>{data.recipientTitle}</div>
                <div style={{ color: inkMuted }}>{data.recipientOrg}</div>
              </div>
              <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontSize: 13 }}>
                <div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 10.5, fontWeight: 700, color: BRAND_COLORS.ieeeBlue }}>REFERENCIA</div>
                  <div style={{ fontFamily: FONTS.mono, fontWeight: 700, color: inkTitle, marginTop: 3 }}>{data.citeCode}</div>
                </div>
                <div style={{ fontWeight: 600, color: inkMuted }}>{data.dateLine}</div>
              </div>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 26, fontSize: 14 }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 600, color: isDark ? BRAND_COLORS.ieeeCyan : BRAND_COLORS.ieeeBlue }}>
                  {data.citeCode}
                </span>
                <span style={{ fontWeight: 600, color: inkMuted }}>{data.dateLine}</span>
              </div>

              <div style={{ marginBottom: 24, fontSize: 14.5, lineHeight: 1.48 }}>
                <div style={{ fontWeight: 700, color: inkTitle }}>{data.recipientName}</div>
                <div style={{ fontWeight: 600, color: inkBody }}>{data.recipientTitle}</div>
                <div style={{ color: inkMuted }}>{data.recipientOrg}</div>
                <div style={{ marginTop: 4, fontStyle: 'italic', color: inkMuted }}>Presente.-</div>
              </div>
            </>
          )}

          {/* Subject */}
          <div
            style={{
              marginBottom: 22,
              padding: '12px 16px',
              borderLeft: `4px solid ${BRAND_COLORS.embsPurple}`,
              backgroundColor: isDark ? 'rgba(11,31,61,0.75)' : '#F5F8FC',
              borderRadius: '0 8px 8px 0',
            }}
          >
            <span style={{ fontFamily: FONTS.mono, fontSize: 11.5, fontWeight: 700, letterSpacing: '0.1em', color: isDark ? BRAND_COLORS.embsOrchidText : BRAND_COLORS.embsPurple, display: 'block', marginBottom: 4 }}>
              ASUNTO / REFERENCIA
            </span>
            <div style={{ fontSize: 15.5, fontWeight: 700, color: inkTitle, lineHeight: 1.3 }}>
              {data.subject}
            </div>
          </div>

          {/* Paragraphs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15, fontSize: 14.5, lineHeight: 1.62, color: inkBody, textAlign: 'justify' }}>
            {paragraphs.map((para, idx) => (
              <p key={idx} style={{ margin: 0 }}>{para}</p>
            ))}
          </div>

          {/* Signature Block */}
          <div
            style={{
              marginTop: 'auto',
              paddingTop: 38,
              display: 'flex',
              flexDirection: 'column',
              alignItems: isExecutiveSpine ? 'flex-start' : 'center',
              textAlign: isExecutiveSpine ? 'left' : 'center',
            }}
          >
            <div style={{ height: 70, display: 'flex', alignItems: 'flex-end', justifyContent: isExecutiveSpine ? 'flex-start' : 'center', marginBottom: 6 }}>
              {media?.signatures?.[0] && (
                <img src={media.signatures[0]} alt="Firma" style={{ maxHeight: 66, maxWidth: 220, objectFit: 'contain', display: 'block' }} />
              )}
            </div>
            <div style={{ width: 280, height: 1.5, backgroundColor: ruleSoft, marginBottom: 8 }} />
            <div style={{ fontSize: 15, fontWeight: 700, color: inkTitle }}>{data.signerName}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: isDark ? BRAND_COLORS.embsOrchidText : BRAND_COLORS.embsPurple }}>{data.signerRole}</div>
            <div style={{ fontSize: 12, color: inkMuted }}>{data.signerOrg}</div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ position: 'relative', zIndex: 5, padding: isModernBanner ? '0 80px' : 0 }}>
          <div style={{ height: 2, width: '100%', background: BRAND_GRADIENTS.accentBar, marginBottom: 12 }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11.5, fontWeight: 600, color: inkMuted }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Mail size={13} color={BRAND_COLORS.ieeeBlue} />{data.email}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Globe size={13} color={BRAND_COLORS.ieeeBlue} />{data.web}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Instagram size={13} color={BRAND_COLORS.embsPurple} />{data.instagram}</span>
            </div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><MapPin size={13} color={BRAND_COLORS.ieeeBlue} />{data.footerAddress}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
