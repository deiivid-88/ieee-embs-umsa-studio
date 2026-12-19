import React from 'react';
import {
  Award,
  CheckCircle2,
  Globe,
  Handshake,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import BiomedicalLayers from '../../brand/BiomedicalLayers';
import { resolveArtworkSrc } from '../../brand/DynamicVisuals';
import QrBadge from '../../brand/QrBadge';
import { BRAND_COLORS, BRAND_GRADIENTS, FONTS, LOGOS } from '../../brand/theme';

const TIER_PALETTES = [
  {
    id: 'oro',
    accent: BRAND_COLORS.ieeeAmberPrint, // #C47600
    bright: BRAND_COLORS.ieeeAmber, // #FFA300
    softBg: '#FFF8EB',
    darkSoftBg: 'rgba(255, 163, 0, 0.14)',
    badgeLabel: 'MÁXIMA VISIBILIDAD',
  },
  {
    id: 'plata',
    accent: BRAND_COLORS.ieeeBlue, // #00629B
    bright: BRAND_COLORS.ieeeCyan, // #00B5E2
    softBg: '#EDF5FC',
    darkSoftBg: 'rgba(0, 181, 226, 0.14)',
    badgeLabel: 'ALIANZA ESTRATÉGICA',
  },
  {
    id: 'bronce',
    accent: BRAND_COLORS.embsPurple, // #7B2377
    bright: BRAND_COLORS.embsOrchidText, // #D482D0
    softBg: '#F8EFF8',
    darkSoftBg: 'rgba(123, 35, 119, 0.20)',
    badgeLabel: 'IMPULSO COMUNITARIO',
  },
];

/**
 * Executive 1-Page Sponsorship Proposal Dossier (Carta / A4 Portrait)
 * Tailored for Tesorería 2027 (Aaron David Alvarez Chura) — IEEE EMBS UMSA
 * Supports 3 completely distinct layouts:
 * - 'cinematic': Hero 3D Navy Header + Clean Structured Tier Matrix + Treasury QR Dock
 * - 'editorial': Ink-saving Corporate Institutional Sheet (Classic IEEE double rule)
 * - 'kinetic': Modern Pitch-Deck Bento Layout with Solid Colored Tier Headers
 */
export default function SponsorDossierTemplate({
  data,
  theme,
  width = 1020,
  height = 1320,
  motif = 'dna-helix-lattice',
  seed = 42,
  opacity = 0.04,
  media,
  designStyle = 'cinematic',
  artworkId = 'dna-glass',
  uid = 'spon',
}) {
  const isDark = theme.isDark;
  const pageBg = isDark ? '#06142A' : '#FFFFFF';
  const surfaceBg = isDark ? 'rgba(11, 31, 61, 0.88)' : '#F7FAFE';
  const cardBg = isDark ? 'rgba(10, 27, 54, 0.92)' : '#FFFFFF';
  const inkTitle = isDark ? '#FFFFFF' : BRAND_COLORS.ieeeNavy;
  const inkBody = isDark ? '#DCE7F4' : '#1E2D3D';
  const inkMuted = isDark ? '#A5BAD0' : '#4E6174';
  const borderSoft = isDark ? 'rgba(185, 230, 253, 0.22)' : '#D7E2EC';

  const artSrc = resolveArtworkSrc(artworkId, media?.customArtwork, true);
  const metrics = (data.metrics || []).slice(0, 3);
  const tiers = (data.tiers || []).slice(0, 3);

  const isEditorial = designStyle === 'editorial';
  const isKinetic = designStyle === 'kinetic';
  const isCinematic = !isEditorial && !isKinetic;

  const padX = isEditorial ? 64 : 56;
  const isTallA4 = height >= 1380;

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
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      {/* Subtle Background Biomedical Watermark (Document-capped opacity) */}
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

      {/* ==================== TOP HEADER SECTION ==================== */}
      {isCinematic && (
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            background: 'linear-gradient(125deg, #041022 0%, #002855 52%, #004E80 82%, #591856 100%)',
            padding: `${isTallA4 ? 42 : 36}px ${padX}px ${isTallA4 ? 36 : 30}px`,
            color: '#FFFFFF',
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          {artSrc && (
            <img
              src={artSrc}
              alt=""
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.34,
                display: 'block',
              }}
            />
          )}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(95deg, rgba(4,16,34,0.92) 0%, rgba(0,40,85,0.74) 58%, rgba(89,24,86,0.48) 100%)',
            }}
          />

          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, marginBottom: 20 }}>
              <img
                src={LOGOS.horizontalWhite}
                alt="IEEE EMBS UMSA"
                style={{ height: 54, width: 'auto', objectFit: 'contain', display: 'block' }}
              />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: '7px 14px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(0, 181, 226, 0.22)',
                  border: '1.5px solid rgba(0, 181, 226, 0.6)',
                  color: '#D8F5FE',
                  whiteSpace: 'nowrap',
                }}
              >
                {data.eyebrow || 'PROPUESTA DE AUSPICIO · 2027'}
              </span>
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: 33,
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                maxWidth: 780,
              }}
            >
              {data.title}
            </h1>
            <div style={{ marginTop: 8, fontSize: 15, fontWeight: 600, color: '#9BE9FF' }}>
              {data.eventSubtitle}
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 5,
              background: BRAND_GRADIENTS.accentBar,
            }}
          />
        </div>
      )}

      {isEditorial && (
        <div style={{ position: 'relative', zIndex: 5, padding: `${isTallA4 ? 46 : 38}px ${padX}px 0`, flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, marginBottom: 16 }}>
            <img
              src={isDark ? LOGOS.horizontalWhite : LOGOS.horizontalColor}
              alt="IEEE EMBS UMSA"
              style={{ height: isDark ? 52 : 64, width: 'auto', objectFit: 'contain', display: 'block' }}
            />
            <div style={{ textAlign: 'right' }}>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: isDark ? BRAND_COLORS.embsOrchidText : BRAND_COLORS.embsPurple,
                  textTransform: 'uppercase',
                }}
              >
                {data.eyebrow || 'DOSSIER DE AUSPICIO · GESTIÓN 2027'}
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: inkTitle, marginTop: 3 }}>
                Tesorería y Alianzas Estratégicas · UMSA
              </div>
              <div style={{ fontSize: 11.5, color: inkMuted }}>La Paz, Bolivia</div>
            </div>
          </div>

          <div style={{ height: 3, width: '100%', backgroundColor: BRAND_COLORS.ieeeBlue }} />
          <div style={{ height: 1.5, width: '100%', backgroundColor: BRAND_COLORS.embsPurple, marginTop: 2.5 }} />

          <div style={{ marginTop: 22 }}>
            <h1
              style={{
                margin: 0,
                fontFamily: FONTS.serif,
                fontSize: 31,
                fontWeight: 700,
                lineHeight: 1.15,
                color: inkTitle,
              }}
            >
              {data.title}
            </h1>
            <div
              style={{
                marginTop: 7,
                fontSize: 14.5,
                fontWeight: 700,
                color: isDark ? BRAND_COLORS.ieeeCyan : BRAND_COLORS.ieeeBlue,
              }}
            >
              {data.eventSubtitle}
            </div>
          </div>
        </div>
      )}

      {isKinetic && (
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            background: 'linear-gradient(108deg, #002855 0%, #00629B 56%, #7B2377 100%)',
            padding: `${isTallA4 ? 38 : 32}px ${padX}px ${isTallA4 ? 32 : 26}px`,
            color: '#FFFFFF',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <img
              src={LOGOS.horizontalWhite}
              alt="IEEE EMBS UMSA"
              style={{ height: 50, width: 'auto', objectFit: 'contain', display: 'block' }}
            />
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                backgroundColor: '#FFFFFF',
                color: BRAND_COLORS.ieeeNavy,
                fontFamily: FONTS.mono,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: '0.1em',
                padding: '6px 14px',
                borderRadius: 8,
                textTransform: 'uppercase',
              }}
            >
              <Handshake size={14} color={BRAND_COLORS.embsPurple} />
              <span>{data.eyebrow || 'SPONSOR DECK · 2027'}</span>
            </div>
          </div>

          <h1 style={{ margin: 0, fontSize: 32, fontWeight: 800, lineHeight: 1.12, letterSpacing: '-0.02em' }}>
            {data.title}
          </h1>
          <div style={{ marginTop: 6, fontSize: 14.5, fontWeight: 600, color: '#D8F5FE' }}>
            {data.eventSubtitle}
          </div>
        </div>
      )}

      {/* ==================== MAIN CONTENT BODY ==================== */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: `${isEditorial ? 18 : 22}px ${padX}px ${isTallA4 ? 26 : 20}px`,
          gap: isTallA4 ? 20 : 16,
          boxSizing: 'border-box',
        }}
      >
        {/* Executive Value Proposition + KPI Metrics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: isTallA4 ? 16 : 13 }}>
          <p
            style={{
              margin: 0,
              fontSize: 13.5,
              lineHeight: 1.56,
              color: inkBody,
              textAlign: 'justify',
            }}
          >
            {data.intro}
          </p>

          {/* 3 Impact Metrics Strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            {metrics.map((m, idx) => {
              const accents = [BRAND_COLORS.ieeeBlue, BRAND_COLORS.embsPurple, BRAND_COLORS.ieeeTeal];
              const col = accents[idx % accents.length];

              if (isKinetic) {
                return (
                  <div
                    key={idx}
                    style={{
                      borderRadius: 12,
                      padding: '13px 16px',
                      backgroundColor: col,
                      color: '#FFFFFF',
                      boxShadow: '0 8px 20px rgba(0, 24, 56, 0.16)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.05 }}>{m.value}</span>
                      <TrendingUp size={17} color="rgba(255,255,255,0.75)" />
                    </div>
                    <div style={{ fontSize: 11.5, fontWeight: 600, opacity: 0.92, marginTop: 4, lineHeight: 1.25 }}>
                      {m.label}
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={idx}
                  style={{
                    borderRadius: isEditorial ? 8 : 12,
                    padding: '12px 15px',
                    backgroundColor: isEditorial ? (isDark ? 'rgba(11,31,61,0.5)' : '#FFFFFF') : surfaceBg,
                    borderTop: `1.5px solid ${borderSoft}`,
                    borderRight: `1.5px solid ${borderSoft}`,
                    borderBottom: `1.5px solid ${borderSoft}`,
                    borderLeft: `4.5px solid ${col}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 23,
                      fontWeight: 800,
                      color: isDark ? '#FFFFFF' : col,
                      lineHeight: 1.05,
                    }}
                  >
                    {m.value}
                  </div>
                  <div style={{ fontSize: 11.5, fontWeight: 600, color: inkMuted, marginTop: 4, lineHeight: 1.28 }}>
                    {m.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ==================== 3 SPONSORSHIP TIERS MATRIX ==================== */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Award size={17} color={BRAND_COLORS.embsPurple} />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: inkTitle,
                }}
              >
                PAQUETES DE PATROCINIO Y BENEFICIOS · GESTIÓN 2027
              </span>
            </div>
            <span style={{ fontSize: 11.5, fontWeight: 600, color: inkMuted }}>
              Aporte económico o en especie (equipos / insumos / premios)
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 15,
              alignItems: 'stretch',
            }}
          >
            {tiers.map((tier, idx) => {
              const pal = TIER_PALETTES[idx % TIER_PALETTES.length];
              const isGold = idx === 0;
              const benefits = tier.benefits || [];

              return (
                <div
                  key={tier.id || idx}
                  style={{
                    borderRadius: isEditorial ? 10 : 16,
                    backgroundColor: cardBg,
                    borderTop: isEditorial
                      ? `5px solid ${pal.accent}`
                      : isGold
                        ? `2px solid ${pal.accent}`
                        : `1.5px solid ${borderSoft}`,
                    borderRight: isGold && !isEditorial ? `2px solid ${pal.accent}` : `1.5px solid ${borderSoft}`,
                    borderBottom: isGold && !isEditorial ? `2px solid ${pal.accent}` : `1.5px solid ${borderSoft}`,
                    borderLeft: isGold && !isEditorial ? `2px solid ${pal.accent}` : `1.5px solid ${borderSoft}`,
                    boxShadow: isEditorial
                      ? 'none'
                      : isGold
                        ? '0 12px 28px rgba(196, 118, 0, 0.14)'
                        : '0 6px 18px rgba(0, 40, 85, 0.06)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  {/* Tier Header */}
                  <div
                    style={{
                      padding: isEditorial ? '14px 16px 12px' : '15px 16px 14px',
                      background: isKinetic
                        ? `linear-gradient(135deg, ${pal.accent} 0%, ${idx === 0 ? '#9B5900' : idx === 1 ? '#003F68' : '#531350'} 100%)`
                        : isEditorial
                          ? 'transparent'
                          : isDark
                            ? pal.darkSoftBg
                            : pal.softBg,
                      borderBottom: `1px solid ${isKinetic ? 'transparent' : borderSoft}`,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 10,
                          fontWeight: 800,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: isKinetic ? 'rgba(255,255,255,0.9)' : isDark ? pal.bright : pal.accent,
                        }}
                      >
                        {tier.badge || pal.badgeLabel}
                      </span>
                      {isGold && (
                        <Sparkles size={14} color={isKinetic ? '#FFD580' : pal.accent} />
                      )}
                    </div>

                    <div
                      style={{
                        fontSize: 20,
                        fontWeight: 800,
                        color: isKinetic ? '#FFFFFF' : inkTitle,
                        marginTop: 4,
                        lineHeight: 1.1,
                      }}
                    >
                      {tier.name}
                    </div>

                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 17,
                        fontWeight: 800,
                        color: isKinetic ? '#FFFFFF' : isDark ? pal.bright : pal.accent,
                        marginTop: 6,
                      }}
                    >
                      {tier.price}
                    </div>

                    {tier.tagline && (
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 500,
                          color: isKinetic ? 'rgba(255,255,255,0.86)' : inkMuted,
                          marginTop: 3,
                          lineHeight: 1.3,
                        }}
                      >
                        {tier.tagline}
                      </div>
                    )}
                  </div>

                  {/* Tier Benefits List */}
                  <div
                    style={{
                      padding: '13px 15px 15px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: isTallA4 ? 9.5 : 8,
                      flex: 1,
                    }}
                  >
                    {benefits.map((b, bIdx) => (
                      <div
                        key={bIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 8,
                          fontSize: 12,
                          lineHeight: 1.36,
                          color: inkBody,
                          fontWeight: 500,
                        }}
                      >
                        <CheckCircle2
                          size={14}
                          color={isDark ? pal.bright : pal.accent}
                          strokeWidth={2.4}
                          style={{ marginTop: 2, flexShrink: 0 }}
                        />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Optional Current / Past Sponsor Logos Strip if uploaded */}
        {media?.sponsorLogos && media.sponsorLogos.length > 0 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
              padding: '9px 14px',
              borderRadius: 10,
              backgroundColor: surfaceBg,
              border: `1px solid ${borderSoft}`,
            }}
          >
            <span style={{ fontFamily: FONTS.mono, fontSize: 10.5, fontWeight: 700, color: inkMuted, letterSpacing: '0.08em' }}>
              INSTITUCIONES Y ALIADOS
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {media.sponsorLogos.slice(0, 6).map((sp) => (
                <div
                  key={sp.id}
                  style={{
                    height: 30,
                    padding: '3px 8px',
                    borderRadius: 6,
                    backgroundColor: '#FFFFFF',
                    border: `1px solid ${borderSoft}`,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <img src={sp.dataUrl} alt={sp.name} style={{ height: '100%', maxWidth: 88, objectFit: 'contain' }} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TREASURY CONTACT & QR ACTION DOCK ==================== */}
        <div
          style={{
            borderRadius: isEditorial ? 10 : 16,
            padding: '16px 20px',
            background: isKinetic
              ? 'linear-gradient(125deg, #041022 0%, #002855 68%, #004E80 100%)'
              : isEditorial
                ? isDark
                  ? 'rgba(11,31,61,0.75)'
                  : '#F7FAFE'
                : isDark
                  ? 'rgba(11, 31, 61, 0.92)'
                  : '#F3F7FC',
            borderTop: isEditorial ? `2px solid ${BRAND_COLORS.ieeeBlue}` : `1.5px solid ${isKinetic ? 'rgba(0,181,226,0.45)' : borderSoft}`,
            borderRight: `1.5px solid ${isKinetic ? 'rgba(0,181,226,0.45)' : borderSoft}`,
            borderBottom: `1.5px solid ${isKinetic ? 'rgba(0,181,226,0.45)' : borderSoft}`,
            borderLeft: `5px solid ${BRAND_COLORS.embsPurple}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            color: isKinetic ? '#FFFFFF' : inkBody,
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 10.5,
                fontWeight: 800,
                letterSpacing: '0.12em',
                color: isKinetic ? '#9BE9FF' : isDark ? BRAND_COLORS.embsOrchidText : BRAND_COLORS.embsPurple,
                textTransform: 'uppercase',
              }}
            >
              CONTACTO OFICIAL DE TESORERÍA Y ALIANZAS
            </div>
            <div
              style={{
                fontSize: 19,
                fontWeight: 800,
                color: isKinetic ? '#FFFFFF' : inkTitle,
                marginTop: 3,
              }}
            >
              {data.contactName || 'Aaron David Alvarez Chura'}
            </div>
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 600,
                color: isKinetic ? '#D8F5FE' : isDark ? BRAND_COLORS.ieeeCyan : BRAND_COLORS.ieeeBlue,
                marginTop: 2,
              }}
            >
              {data.contactRole || 'Tesorero · Gestión 2027 — Capítulo Estudiantil IEEE EMBS UMSA'}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px 18px',
                marginTop: 10,
                fontSize: 12,
                fontWeight: 600,
                color: isKinetic ? 'rgba(255,255,255,0.9)' : inkBody,
              }}
            >
              {data.contactPhone && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Phone size={13} color={isKinetic ? '#00B5E2' : BRAND_COLORS.ieeeBlue} />
                  {data.contactPhone}
                </span>
              )}
              {data.contactEmail && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Mail size={13} color={isKinetic ? '#00B5E2' : BRAND_COLORS.ieeeBlue} />
                  {data.contactEmail}
                </span>
              )}
              {data.instagram && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Instagram size={13} color={isKinetic ? '#D482D0' : BRAND_COLORS.embsPurple} />
                  {data.instagram}
                </span>
              )}
              {data.contactWeb && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Globe size={13} color={isKinetic ? '#00B5E2' : BRAND_COLORS.ieeeBlue} />
                  {data.contactWeb}
                </span>
              )}
            </div>
          </div>

          {data.showQr && (
            <div style={{ flexShrink: 0 }}>
              <QrBadge
                value={data.qrUrl || 'https://umsa.ieee.org.bo/embs-auspicios'}
                size={94}
                fgColor="#002855"
                bgColor="#FFFFFF"
                padding={7}
                borderRadius={10}
                borderColor={isKinetic ? '#00B5E2' : '#C4D4E4'}
                label={data.qrLabel || 'DOSSIER / CONTACTO'}
                labelColor="#002855"
              />
            </div>
          )}
        </div>
      </div>

      {/* ==================== INSTITUTIONAL BOTTOM FOOTER ==================== */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          padding: `0 ${padX}px 22px`,
          flexShrink: 0,
        }}
      >
        <div style={{ height: 2.5, width: '100%', background: BRAND_GRADIENTS.accentBar, marginBottom: 10 }} />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 11,
            fontWeight: 600,
            color: inkMuted,
          }}
        >
          <span>{data.footerNote || 'Organización estudiantil sin fines de lucro · IEEE Sección Bolivia — Región 9'}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <MapPin size={12} color={BRAND_COLORS.ieeeBlue} />
            {data.location || 'Facultad de Ingeniería UMSA · La Paz, Bolivia'}
          </span>
        </div>
      </div>
    </div>
  );
}
