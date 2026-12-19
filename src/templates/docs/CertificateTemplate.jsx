import React from 'react';
import { Award } from 'lucide-react';
import BiomedicalLayers from '../../brand/BiomedicalLayers';
import { BiomedicalEmblem3D, resolveArtworkSrc } from '../../brand/DynamicVisuals';
import QrBadge from '../../brand/QrBadge';
import { BRAND_COLORS, BRAND_GRADIENTS, FONTS, LOGOS } from '../../brand/theme';

/**
 * Official Academic Certificate (Horizontal Carta / A4) with 3 completely distinct designs:
 * - editorial: Clásico Ceremonial IEEE (doble marco simétrico)
 * - cinematic: Gala Científica con Columna de Arte 3D Lateral (banda izquierda profunda + lienzo limpio derecho)
 * - kinetic: Diploma Moderno con Cintas Diagonales y Sello Biomédico 3D
 */
export default function CertificateTemplate({
  data,
  theme,
  width = 1320,
  height = 1020,
  motif,
  seed,
  opacity,
  media,
  designStyle = 'cinematic',
  artworkId = 'dna-glass',
  animate = true,
  uid = 'cert',
}) {
  const isDark = theme.isDark;
  const pageBg = isDark ? '#051124' : '#FFFFFF';
  const inkTitle = isDark ? '#FFFFFF' : BRAND_COLORS.ieeeNavy;
  const inkBody = isDark ? '#DCE6F2' : '#1E2D3D';
  const inkMuted = isDark ? '#9BB2CB' : '#4E6174';
  const frameOuter = isDark ? 'rgba(0, 181, 226, 0.55)' : BRAND_COLORS.ieeeNavy;
  const frameInner = isDark ? 'rgba(201, 107, 197, 0.50)' : BRAND_COLORS.embsPurple;
  const artSrc = resolveArtworkSrc(artworkId, media?.customArtwork, true);

  const sigCount = Number(data.signatureCount) === 3 ? 3 : 2;
  const signers = (data.signers || []).slice(0, sigCount);

  const renderSignaturesAndQr = (compactCols = false) => (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, marginTop: 10 }}>
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: `repeat(${sigCount}, 1fr)`, gap: compactCols ? 18 : 26, alignItems: 'end' }}>
        {signers.map((sig, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ height: 62, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', marginBottom: 6 }}>
              {media?.signatures?.[idx] && (
                <img src={media.signatures[idx]} alt={`Firma ${idx + 1}`} style={{ maxHeight: 58, maxWidth: 180, objectFit: 'contain', display: 'block' }} />
              )}
            </div>
            <div style={{ width: '90%', height: 1.5, backgroundColor: isDark ? 'rgba(185,230,253,0.35)' : '#8E9093', marginBottom: 7 }} />
            <div style={{ fontSize: 14, fontWeight: 700, color: inkTitle, lineHeight: 1.2 }}>{sig.name}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: isDark ? BRAND_COLORS.embsOrchidText : BRAND_COLORS.embsPurple, marginTop: 2 }}>{sig.role}</div>
            <div style={{ fontSize: 11, color: inkMuted }}>{sig.org}</div>
          </div>
        ))}
      </div>

      {data.showQr && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 5,
            padding: '10px 12px',
            borderRadius: 12,
            backgroundColor: isDark ? 'rgba(11, 31, 61, 0.85)' : '#F5F8FC',
            border: `1.2px solid ${isDark ? 'rgba(0,181,226,0.35)' : '#D7E2EC'}`,
            flexShrink: 0,
          }}
        >
          <QrBadge value={data.verifyUrl || `https://umsa.ieee.org.bo/verificar/${data.verifyCode}`} size={86} fgColor="#002855" bgColor="#FFFFFF" padding={6} borderRadius={8} borderColor="#D7E2EC" />
          <div style={{ fontFamily: FONTS.mono, fontSize: 10, fontWeight: 700, color: inkTitle }}>{data.verifyCode}</div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 9, letterSpacing: '0.08em', color: inkMuted }}>VERIFICACIÓN</div>
        </div>
      )}
    </div>
  );

  // =========================================================================
  // STYLE 1: CINEMATIC GALA (Left 3D Art Architectural Column + Clean Right Stage)
  // =========================================================================
  if (designStyle === 'cinematic') {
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
          boxSizing: 'border-box',
        }}
      >
        {/* Left Deep Navy + 3D Art Column */}
        <div
          style={{
            position: 'relative',
            width: 320,
            flexShrink: 0,
            background: 'linear-gradient(160deg, #071933 0%, #002855 55%, #4A1448 100%)',
            padding: '54px 34px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
            color: '#FFFFFF',
            overflow: 'hidden',
            borderRight: `6px solid ${BRAND_COLORS.ieeeCyan}`,
          }}
        >
          {artSrc && (
            <img src={artSrc} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.42 }} />
          )}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,17,36,0.58) 0%, rgba(5,17,36,0.42) 50%, rgba(5,17,36,0.82) 100%)' }} />

          <img src={LOGOS.stackedWhite} alt="IEEE EMBS UMSA" style={{ position: 'relative', zIndex: 4, width: 225, height: 'auto', objectFit: 'contain' }} />

          <div style={{ position: 'relative', zIndex: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <BiomedicalEmblem3D kind="award" size={96} animate={animate} uid={`${uid}-cin`} />
            <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: '#9BE9FF', textTransform: 'uppercase' }}>
              DISTINCIÓN ACADÉMICA OFICIAL
            </div>
            <div style={{ width: 70, height: 3, background: BRAND_GRADIENTS.accentBar, borderRadius: 99 }} />
            <div style={{ fontSize: 13, lineHeight: 1.5, color: 'rgba(255,255,255,0.82)' }}>
              IEEE Engineering in Medicine & Biology Society · UMSA Student Branch Chapter
            </div>
          </div>

          <div style={{ position: 'relative', zIndex: 4, fontFamily: FONTS.mono, fontSize: 12, fontWeight: 600, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.75)' }}>
            SECCIÓN BOLIVIA · REGIÓN 9
          </div>
        </div>

        {/* Right Clean Certificate Stage */}
        <div
          style={{
            position: 'relative',
            flex: 1,
            padding: '54px 62px 46px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <BiomedicalLayers motif={motif} seed={seed} opacity={Math.min(opacity, 0.045)} width={1000} height={height} theme={theme} isDocument uid={uid} />

          <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#FFFFFF',
                backgroundColor: BRAND_COLORS.embsPurple,
                padding: '8px 20px',
                borderRadius: 999,
              }}
            >
              <Award size={16} /> CERTIFICADO DE {data.roleBadge}
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 600, color: inkMuted }}>
              {data.issuePlaceDate}
            </span>
          </div>

          <div style={{ position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: inkMuted }}>
              Se otorga el presente reconocimiento oficial a:
            </div>

            <div>
              <div style={{ fontFamily: FONTS.serif, fontSize: 52, fontWeight: 700, lineHeight: 1.1, color: isDark ? '#FFFFFF' : BRAND_COLORS.ieeeBlue }}>
                {data.recipientName}
              </div>
              <div style={{ width: 340, height: 4, marginTop: 12, background: BRAND_GRADIENTS.accentBar, borderRadius: 99 }} />
            </div>

            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.56, color: inkBody, maxWidth: 820 }}>
              Por su destacada participación en calidad de <strong style={{ color: inkTitle }}>{data.roleText}</strong> en{' '}
              <strong style={{ color: inkTitle }}>“{data.eventName}”</strong>
              {data.hoursText ? (
                <>
                  , acreditando una carga horaria de{' '}
                  <strong style={{ color: isDark ? BRAND_COLORS.ieeeCyan : BRAND_COLORS.embsPurple }}>{data.hoursText}</strong>
                </>
              ) : null}
              .
            </p>
          </div>

          <div style={{ position: 'relative', zIndex: 5 }}>{renderSignaturesAndQr(true)}</div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // STYLE 3: KINETIC MODERN DIPLOMA (Diagonal Corner Ribbons + 3D Seal)
  // =========================================================================
  if (designStyle === 'kinetic') {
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
          padding: '54px 74px 48px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        {/* Geometric Diagonal Corner Ribbons */}
        <div style={{ position: 'absolute', top: 0, right: 0, width: 360, height: 220, background: 'linear-gradient(135deg, #00629B 0%, #7B2377 100%)', clipPath: 'polygon(28% 0, 100% 0, 100% 100%)', zIndex: 2 }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: 300, height: 170, background: 'linear-gradient(135deg, #002855 0%, #00B5E2 100%)', clipPath: 'polygon(0 0, 0 100%, 100% 100%)', opacity: 0.9, zIndex: 2 }} />

        <BiomedicalLayers motif={motif} seed={seed} opacity={Math.min(opacity, 0.05)} width={width} height={height} theme={theme} isDocument uid={uid} />

        {/* Top Bar */}
        <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <img src={isDark ? LOGOS.horizontalWhite : LOGOS.horizontalColor} alt="IEEE EMBS UMSA" style={{ height: isDark ? 60 : 78, width: 'auto', objectFit: 'contain' }} />
          <div style={{ paddingRight: 16 }}>
            <BiomedicalEmblem3D kind="award" size={84} animate={animate} uid={`${uid}-kin`} />
          </div>
        </div>

        {/* Center Modern Typography */}
        <div style={{ position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14 }}>
          <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: '0.18em', color: BRAND_COLORS.embsPurple, textTransform: 'uppercase' }}>
            CERTIFICADO OFICIAL · {data.roleBadge}
          </span>
          <div style={{ fontSize: 16, color: inkMuted }}>Otorgado con distinción académica a:</div>
          <div style={{ fontFamily: FONTS.serif, fontSize: 56, fontWeight: 700, lineHeight: 1.08, color: isDark ? '#FFFFFF' : BRAND_COLORS.ieeeNavy }}>
            {data.recipientName}
          </div>
          <div style={{ width: 420, height: 4, background: BRAND_GRADIENTS.accentBar, borderRadius: 99 }} />
          <p style={{ margin: 0, fontSize: 19, lineHeight: 1.52, color: inkBody, maxWidth: 940 }}>
            En reconocimiento a su labor como <strong style={{ color: inkTitle }}>{data.roleText}</strong> en{' '}
            <strong style={{ color: inkTitle }}>“{data.eventName}”</strong>
            {data.hoursText ? <> · <strong style={{ color: BRAND_COLORS.embsPurple }}>{data.hoursText}</strong></> : null}.
          </p>
          <div style={{ fontFamily: FONTS.mono, fontSize: 13.5, fontWeight: 600, color: inkMuted }}>{data.issuePlaceDate}</div>
        </div>

        <div style={{ position: 'relative', zIndex: 5, paddingLeft: 44 }}>{renderSignaturesAndQr(false)}</div>
      </div>
    );
  }

  // =========================================================================
  // STYLE 2: EDITORIAL CLASSIC IEEE DOUBLE FRAME
  // =========================================================================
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
        padding: 46,
        boxSizing: 'border-box',
        display: 'flex',
      }}
    >
      <BiomedicalLayers motif={motif} seed={seed} opacity={Math.min(opacity, 0.05)} width={width} height={height} theme={theme} isDocument uid={uid} />

      <div style={{ position: 'relative', zIndex: 5, flex: 1, border: `3px solid ${frameOuter}`, padding: 10, display: 'flex', boxSizing: 'border-box' }}>
        <div style={{ position: 'absolute', top: -3, left: -3, width: 56, height: 10, backgroundColor: BRAND_COLORS.embsPurple }} />
        <div style={{ position: 'absolute', bottom: -3, right: -3, width: 56, height: 10, backgroundColor: BRAND_COLORS.ieeeBlue }} />

        <div style={{ flex: 1, border: `1.2px solid ${frameInner}`, padding: '38px 58px 34px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
            <img src={isDark ? LOGOS.horizontalWhite : LOGOS.horizontalColor} alt="IEEE EMBS UMSA" style={{ height: isDark ? 60 : 78, width: 'auto', objectFit: 'contain', display: 'block' }} />
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', color: isDark ? BRAND_COLORS.ieeeCyan : BRAND_COLORS.ieeeBlue, textTransform: 'uppercase' }}>
                IEEE SECCIÓN BOLIVIA · REGIÓN 9
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: inkMuted, marginTop: 2 }}>
                Rama Estudiantil IEEE — UMSA
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14, marginTop: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 38, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: inkTitle, lineHeight: 1.05 }}>
                CERTIFICADO
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: FONTS.mono, fontSize: 16, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#FFFFFF', backgroundColor: BRAND_COLORS.embsPurple, padding: '8px 18px', borderRadius: 999 }}>
                <Award size={17} strokeWidth={2.2} /> {data.roleBadge}
              </span>
            </div>

            <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: inkMuted, marginTop: 4 }}>
              El Capítulo Estudiantil IEEE EMBS UMSA otorga el presente reconocimiento a:
            </div>

            <div style={{ marginTop: 6, marginBottom: 4 }}>
              <div style={{ fontFamily: FONTS.serif, fontSize: 52, fontWeight: 700, lineHeight: 1.12, color: isDark ? '#FFFFFF' : BRAND_COLORS.ieeeBlue, padding: '0 24px' }}>
                {data.recipientName}
              </div>
              <div style={{ width: 440, height: 3, margin: '10px auto 0', background: BRAND_GRADIENTS.accentBar, borderRadius: 99 }} />
            </div>

            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.52, color: inkBody, maxWidth: 960 }}>
              Por su destacada participación en calidad de <strong style={{ color: inkTitle }}>{data.roleText}</strong> en el evento académico{' '}
              <strong style={{ color: inkTitle }}>“{data.eventName}”</strong>
              {data.hoursText ? (
                <>
                  , con una carga horaria certificada de{' '}
                  <strong style={{ color: isDark ? BRAND_COLORS.ieeeCyan : BRAND_COLORS.embsPurple }}>{data.hoursText}</strong>
                </>
              ) : null}
              .
            </p>

            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 600, letterSpacing: '0.06em', color: inkMuted, marginTop: 2 }}>
              {data.issuePlaceDate}
            </div>
          </div>

          {renderSignaturesAndQr(false)}
        </div>
      </div>
    </div>
  );
}
