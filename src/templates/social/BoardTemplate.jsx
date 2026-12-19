import React from 'react';
import { Award, CheckCircle2, Calendar, GraduationCap, ShieldCheck, User, Users } from 'lucide-react';
import BiomedicalLayers from '../../brand/BiomedicalLayers';
import {
  BiomedicalEmblem3D,
  LiveEcgAccentBar,
  VisualArtBackdrop,
  getGlassCardStyle,
} from '../../brand/DynamicVisuals';
import { InstitutionalHeader, InstitutionalFooter } from '../../brand/HeaderFooterBars';
import QrBadge from '../../brand/QrBadge';
import { BOARD_2027, BRAND_COLORS, BRAND_GRADIENTS, FONTS } from '../../brand/theme';

/**
 * Mesa Directiva / Directiva Completa / Mentor del Capítulo / Convocatoria
 * - ZERO quotes by default (clean modern executive styling)
 * - 4 distinct modes: 'directiva' (Individual) | 'grupal' (Toda la Directiva 2027) | 'mentor' (Mentor del Capítulo) | 'convocatoria'
 * - 3 completely distinct visual architectures per mode: 'cinematic' | 'editorial' | 'kinetic'
 */
export default function BoardTemplate({
  data,
  theme,
  width,
  height,
  motif,
  seed,
  opacity,
  media,
  designStyle = 'cinematic',
  artworkId = 'dna-glass',
  artworkIntensity = 0.78,
  animate = true,
  uid = 'brd',
}) {
  const isStory = height >= 1800;
  const isSquare = width === height;
  const variant = data.variant || 'directiva';

  const padTop = isStory ? 256 : isSquare ? 48 : 58;
  const padBottom = isStory ? 324 : isSquare ? 44 : 54;
  const padX = 62;

  const boardPhotos = media?.boardPhotos || {};
  const photoZoom = media?.photoZoom ?? 1;
  const photoX = media?.photoX ?? 0;
  const photoY = media?.photoY ?? 0;
  const glass = getGlassCardStyle(theme);

  // Resolve active individual photo (officer-specific slot takes priority, falls back to shared media.photo)
  const activeOfficerPhoto =
    variant === 'mentor'
      ? boardPhotos.mentor || media?.photo
      : boardPhotos[data.selectedOfficerId] || media?.photo;

  const getShapeRadius = (shape, size) => {
    if (shape === 'editorial') return 28;
    if (shape === 'tech') return Math.round(size * 0.22);
    return '50%';
  };

  const renderAvatar = (imgSrc, initials, size, accentColor = BRAND_COLORS.embsPurple, shape = 'circle', usePanZoom = false) => {
    const radius = getShapeRadius(shape, size);
    const innerRadius = typeof radius === 'number' ? Math.max(8, radius - 6) : radius;
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          padding: size >= 200 ? 8 : 5,
          background:
            accentColor === BRAND_COLORS.ieeeAmberPrint
              ? 'linear-gradient(155deg, #FFA300 0%, #C47600 55%, #00629B 100%)'
              : BRAND_GRADIENTS.accentBarVertical,
          boxShadow: theme.isDark
            ? `0 18px 46px rgba(0, 0, 0, 0.54), 0 0 32px ${accentColor}44`
            : '0 14px 32px rgba(0, 40, 85, 0.16)',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: innerRadius,
            overflow: 'hidden',
            background: theme.isDark
              ? 'linear-gradient(155deg, #0E274E 0%, #051226 100%)'
              : 'linear-gradient(155deg, #EDF4FA 0%, #DCE8F4 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={initials}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: usePanZoom ? `translate(${photoX}px, ${photoY}px) scale(${photoZoom})` : 'none',
                display: 'block',
              }}
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: Math.round(size * 0.3),
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: theme.isDark ? '#8EE8FF' : BRAND_COLORS.ieeeNavy,
                  lineHeight: 1,
                }}
              >
                {initials}
              </span>
              {size >= 200 && (
                <span style={{ fontFamily: FONTS.mono, fontSize: 13, letterSpacing: '0.1em', color: theme.textMuted, textTransform: 'uppercase' }}>
                  FOTO
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  // =========================================================================
  // VARIANT A: DIRECTIVA COMPLETA (ALL 5 OFFICERS — OR 5 + MENTOR — IN 1 IMAGE!)
  // =========================================================================
  if (variant === 'grupal') {
    const members = [...BOARD_2027];
    if (data.includeMentorInGroup) {
      members.push({
        id: 'mentor',
        ribbon: data.mentorRoleTitle || 'MENTOR DEL CAPÍTULO',
        roleLabel: 'Mentor',
        fullName: data.mentorName || 'Por definir',
        initials: 'MC',
        major: data.mentorDegree || 'Consejero Académico · UMSA',
        accentColor: BRAND_COLORS.ieeeAmberPrint,
      });
    }

    const totalMembers = members.length; // 5 or 6
    const avatarSm = isSquare ? 112 : isStory ? 148 : totalMembers === 6 ? 124 : 134;
    const avatarLg = isSquare ? 130 : isStory ? 166 : 154;

    const renderGroupCard = (m, isHero = false) => {
      const pic = boardPhotos[m.id];
      const avSize = isHero ? avatarLg : avatarSm;
      const roleBg = m.accentColor || BRAND_COLORS.embsPurple;

      if (designStyle === 'kinetic') {
        return (
          <div
            key={m.id}
            style={{
              ...glass,
              borderRadius: 20,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: '100%',
                backgroundColor: roleBg,
                color: '#FFFFFF',
                fontFamily: FONTS.mono,
                fontSize: (isSquare ? 13 : 14.5) + theme.minFontDelta,
                fontWeight: 700,
                letterSpacing: '0.13em',
                padding: '7px 10px',
                textTransform: 'uppercase',
              }}
            >
              {m.ribbon}
            </div>
            <div style={{ padding: isSquare ? '14px 12px 16px' : '18px 14px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              {renderAvatar(pic, m.initials, avSize, roleBg, 'tech')}
              <div style={{ fontSize: (isSquare ? 18 : 20) + theme.minFontDelta, fontWeight: 800, lineHeight: 1.15, color: theme.textPrimary }}>
                {m.fullName}
              </div>
            </div>
          </div>
        );
      }

      if (designStyle === 'editorial' && isHero) {
        return (
          <div
            key={m.id}
            style={{
              ...getGlassCardStyle(theme, roleBg),
              borderRadius: 22,
              padding: isSquare ? '18px 26px' : '22px 30px',
              display: 'flex',
              alignItems: 'center',
              gap: 26,
            }}
          >
            {renderAvatar(pic, m.initials, isSquare ? 138 : 162, roleBg, 'editorial')}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span
                style={{
                  alignSelf: 'flex-start',
                  backgroundColor: roleBg,
                  color: '#FFFFFF',
                  fontFamily: FONTS.mono,
                  fontSize: 15 + theme.minFontDelta,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  padding: '6px 16px',
                  borderRadius: 8,
                }}
              >
                {m.ribbon}
              </span>
              <div style={{ fontSize: (isSquare ? 30 : 34) + theme.minFontDelta, fontWeight: 800, lineHeight: 1.08, color: theme.textPrimary }}>
                {m.fullName}
              </div>
              <div style={{ fontSize: 17 + theme.minFontDelta, fontWeight: 600, color: theme.accentPrimary }}>
                Capítulo Estudiantil IEEE EMBS — UMSA · Gestión {data.term || '2027'}
              </div>
            </div>
            <BiomedicalEmblem3D kind="award" size={62} animate={animate} uid={`${uid}-gh`} />
          </div>
        );
      }

      return (
        <div
          key={m.id}
          style={{
            ...glass,
            borderTop: `4px solid ${roleBg}`,
            borderRadius: 20,
            padding: isSquare ? '16px 14px' : '20px 16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: isSquare ? 10 : 12,
          }}
        >
          {renderAvatar(pic, m.initials, avSize, roleBg, designStyle === 'editorial' ? 'editorial' : 'circle')}
          <span
            style={{
              backgroundColor: roleBg,
              color: '#FFFFFF',
              fontFamily: FONTS.mono,
              fontSize: (isSquare ? 12.5 : 13.5) + theme.minFontDelta,
              fontWeight: 700,
              letterSpacing: '0.12em',
              padding: '5px 14px',
              borderRadius: 999,
              textTransform: 'uppercase',
            }}
          >
            {m.ribbon}
          </span>
          <div style={{ fontSize: (isHero ? 23 : isSquare ? 18 : 20) + theme.minFontDelta, fontWeight: 800, lineHeight: 1.15, color: theme.textPrimary }}>
            {m.fullName}
          </div>
        </div>
      );
    };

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

        <VisualArtBackdrop
          artworkId={artworkId}
          customArtworkUrl={media?.customArtwork}
          theme={theme}
          intensity={artworkIntensity}
          scrimDirection="radial"
          animate={animate}
        />

        {designStyle === 'kinetic' && (
          <div
            style={{
              position: 'absolute',
              top: '28%',
              left: '-12%',
              right: '-12%',
              height: 220,
              transform: 'rotate(-5deg)',
              background: 'linear-gradient(90deg, rgba(123,35,119,0.34) 0%, rgba(0,98,155,0.34) 100%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        )}

        <BiomedicalLayers motif={motif} seed={seed} opacity={opacity * 0.7} width={width} height={height} theme={theme} uid={uid} />

        <InstitutionalHeader
          theme={theme}
          logoHeight={isSquare ? 46 : 54}
          rightTag={`GESTIÓN ${data.term || '2027'}`}
          coLogos={media?.coLogos}
          compact={isSquare}
        />

        {/* Group Hero Title */}
        <div style={{ position: 'relative', zIndex: 5, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, marginTop: isSquare ? 8 : 12 }}>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: (isSquare ? 15 : 17) + theme.minFontDelta,
              fontWeight: 700,
              letterSpacing: '0.16em',
              color: theme.accentPrimary,
              textTransform: 'uppercase',
            }}
          >
            {data.groupKicker || 'CONOCE A NUESTRA DIRECTIVA ELECTA'}
          </span>
          <h1
            style={{
              margin: 0,
              fontSize: isSquare ? 44 : 52,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: '-0.024em',
              color: theme.textPrimary,
              textShadow: theme.isDark ? '0 8px 26px rgba(0,0,0,0.45)' : 'none',
            }}
          >
            {data.groupTitle || `Mesa Directiva ${data.term || '2027'}`}
          </h1>
        </div>

        {/* All 5 (or 6 with Mentor) Officer Cards */}
        <div style={{ position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', gap: isSquare ? 14 : 18, margin: '10px 0' }}>
          {designStyle === 'editorial' && totalMembers === 5 ? (
            <>
              {renderGroupCard(members[0], true)}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: isSquare ? 14 : 16 }}>
                {members.slice(1).map((m) => renderGroupCard(m, false))}
              </div>
            </>
          ) : totalMembers === 6 ? (
            <div style={{ display: 'grid', gridTemplateColumns: isStory ? '1fr 1fr' : '1fr 1fr 1fr', gap: isSquare ? 12 : 16 }}>
              {members.map((m) => renderGroupCard(m, false))}
            </div>
          ) : (
            /* Symmetric 2-over-3 Leadership Pyramid */
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: isSquare ? 14 : 18, padding: isSquare ? '0 24px' : '0 40px' }}>
                {members.slice(0, 2).map((m) => renderGroupCard(m, true))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: isSquare ? 12 : 16 }}>
                {members.slice(2, 5).map((m) => renderGroupCard(m, false))}
              </div>
            </>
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
  // VARIANT B: INDIVIDUAL OFFICER OR MENTOR DEL CAPÍTULO (NO QUOTES BY DEFAULT!)
  // =========================================================================
  if (variant === 'directiva' || variant === 'mentor') {
    const isMentor = variant === 'mentor';
    const personRole = isMentor ? data.mentorRoleTitle || 'MENTOR DEL CAPÍTULO' : data.roleTitle;
    const personName = isMentor ? data.mentorName || 'Por definir' : data.memberName;
    const personSub = isMentor ? data.mentorDegree || 'Mentor y Consejero Académico' : data.memberMajor;
    const personOrg = isMentor
      ? data.mentorOrg || 'Universidad Mayor de San Andrés · La Paz, Bolivia'
      : data.memberTagline || 'Capítulo Estudiantil IEEE EMBS · Rama Estudiantil UMSA';

    const initials = (personName || 'EM')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join('') || 'MC';

    const primaryBadgeBg = isMentor ? BRAND_COLORS.ieeeAmberPrint : BRAND_COLORS.embsPurple;
    const emblemKind = isMentor ? 'award' : 'dna';
    const photoShape = data.photoShape || (designStyle === 'editorial' ? 'editorial' : designStyle === 'kinetic' ? 'tech' : 'circle');

    // STYLE 2: EDITORIAL SPLIT (Asymmetric Magazine Spotlight — Clean, Zero Quote)
    if (designStyle === 'editorial') {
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
          <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 14, background: BRAND_GRADIENTS.accentBarVertical, zIndex: 6 }} />
          <VisualArtBackdrop artworkId={artworkId} customArtworkUrl={media?.customArtwork} theme={theme} intensity={artworkIntensity * 0.72} scrimDirection="left" animate={animate} />
          <BiomedicalLayers motif={motif} seed={seed} opacity={opacity} width={width} height={height} theme={theme} uid={uid} />

          <InstitutionalHeader theme={theme} logoHeight={isSquare ? 50 : 58} rightTag={`GESTIÓN ${data.term || '2027'}`} coLogos={media?.coLogos} compact={isSquare} />

          <div
            style={{
              position: 'relative',
              zIndex: 5,
              display: 'grid',
              gridTemplateColumns: isStory ? '1fr' : '370px 1fr',
              gap: isStory ? 28 : 38,
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              {renderAvatar(activeOfficerPhoto, initials, isStory ? 350 : 360, primaryBadgeBg, photoShape, true)}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 16 + theme.minFontDelta, fontWeight: 700, letterSpacing: '0.14em', color: theme.accentPrimary, textTransform: 'uppercase' }}>
                  {isMentor ? data.mentorStatusBadge || 'CONSEJERO FACULTATIVO' : `DIRECTIVA ELECTA · ${data.term || '2027'}`}
                </span>
                <BiomedicalEmblem3D kind={emblemKind} size={62} animate={animate} uid={`${uid}-ed`} />
              </div>

              <div
                style={{
                  alignSelf: 'flex-start',
                  background: isMentor
                    ? 'linear-gradient(90deg, #C47600 0%, #FFA300 100%)'
                    : 'linear-gradient(90deg, #7B2377 0%, #00629B 100%)',
                  color: '#FFFFFF',
                  fontFamily: FONTS.mono,
                  fontSize: 22 + theme.minFontDelta,
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  padding: '10px 24px',
                  borderRadius: 10,
                  boxShadow: '0 12px 28px rgba(0,0,0,0.3)',
                }}
              >
                {personRole}
              </div>

              <h1 style={{ margin: 0, fontSize: isSquare ? 48 : 56, fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.025em', color: theme.textPrimary }}>
                {personName}
              </h1>

              <LiveEcgAccentBar height={32} animate={animate} />

              <div style={{ ...getGlassCardStyle(theme, primaryBadgeBg), borderRadius: 18, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 21 + theme.minFontDelta, fontWeight: 700, color: theme.textPrimary }}>
                  <GraduationCap size={24} color={theme.accentPrimary} style={{ flexShrink: 0 }} />
                  <span>{personSub}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 18 + theme.minFontDelta, fontWeight: 600, color: theme.textMuted }}>
                  <ShieldCheck size={20} color={theme.accentEmbsText} style={{ flexShrink: 0 }} />
                  <span>{personOrg}</span>
                </div>
                {data.showQuote && data.memberQuote && (
                  <p style={{ margin: '8px 0 0', paddingTop: 10, borderTop: `1px solid ${theme.borderSubtle}`, fontSize: 19, fontStyle: 'italic', color: theme.textBody }}>
                    “{data.memberQuote}”
                  </p>
                )}
              </div>
            </div>
          </div>

          <InstitutionalFooter theme={theme} instagram={data.instagram} web={data.web} email={data.email} sponsorLogos={media?.sponsorLogos} compact={isSquare} />
        </div>
      );
    }

    // STYLE 3: KINETIC TECH (Diagonal Beam + Modular Bento Executive Cards)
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
          <VisualArtBackdrop artworkId={artworkId} customArtworkUrl={media?.customArtwork} theme={theme} intensity={artworkIntensity} scrimDirection="bottom" animate={animate} />

          <div
            style={{
              position: 'absolute',
              top: '24%',
              left: '-12%',
              right: '-12%',
              height: 240,
              transform: 'rotate(-6deg)',
              background: isMentor
                ? 'linear-gradient(90deg, rgba(196,118,0,0.42) 0%, rgba(0,98,155,0.42) 100%)'
                : 'linear-gradient(90deg, rgba(123,35,119,0.45) 0%, rgba(0,98,155,0.45) 100%)',
              borderTop: '2px solid rgba(0,181,226,0.55)',
              borderBottom: '2px solid rgba(201,107,197,0.55)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />

          <BiomedicalLayers motif={motif} seed={seed} opacity={opacity * 0.7} width={width} height={height} theme={theme} uid={uid} />
          <InstitutionalHeader theme={theme} logoHeight={isSquare ? 48 : 56} rightTag={`GESTIÓN ${data.term || '2027'}`} coLogos={media?.coLogos} compact={isSquare} />

          <div style={{ position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', gap: isSquare ? 18 : 24 }}>
            {/* Top Bento Hero */}
            <div style={{ ...glass, borderRadius: 26, padding: isSquare ? '24px 28px' : '30px 34px', display: 'flex', alignItems: 'center', gap: 30, borderTop: `5px solid ${primaryBadgeBg}` }}>
              {renderAvatar(activeOfficerPhoto, initials, isSquare ? 225 : 270, primaryBadgeBg, photoShape, true)}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ backgroundColor: primaryBadgeBg, color: '#FFFFFF', fontFamily: FONTS.mono, fontSize: 19 + theme.minFontDelta, fontWeight: 700, letterSpacing: '0.14em', padding: '8px 20px', borderRadius: 10 }}>
                    {personRole}
                  </span>
                  <BiomedicalEmblem3D kind={emblemKind} size={60} animate={animate} uid={`${uid}-kin`} />
                </div>

                <h1 style={{ margin: 0, fontSize: isSquare ? 44 : 52, fontWeight: 800, lineHeight: 1.05, color: theme.textPrimary }}>
                  {personName}
                </h1>

                <div style={{ fontSize: 21 + theme.minFontDelta, fontWeight: 600, color: theme.accentPrimary }}>
                  {personSub}
                </div>
              </div>
            </div>

            <LiveEcgAccentBar height={34} animate={animate} />

            {/* Bottom 3-Column Bento Badges (Clean Institutional Info — No Cheesy Quotes!) */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
              <div style={{ borderRadius: 16, padding: '18px 20px', background: 'linear-gradient(145deg, #00629B 0%, #002855 100%)', color: '#FFFFFF' }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: '#9BE9FF', fontWeight: 700 }}>CAPÍTULO</div>
                <div style={{ fontSize: 21, fontWeight: 800, marginTop: 4 }}>IEEE EMBS UMSA</div>
              </div>
              <div style={{ borderRadius: 16, padding: '18px 20px', background: isMentor ? 'linear-gradient(145deg, #C47600 0%, #7C4700 100%)' : 'linear-gradient(145deg, #7B2377 0%, #4A1448 100%)', color: '#FFFFFF' }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: '#F5D8F4', fontWeight: 700 }}>
                  {isMentor ? 'ESTADO' : 'GESTIÓN'}
                </div>
                <div style={{ fontSize: 21, fontWeight: 800, marginTop: 4 }}>
                  {isMentor ? (personName.toLowerCase().includes('definir') ? 'PRÓXIMAMENTE' : `ACTIVO ${data.term || '2027'}`) : `ELECTA ${data.term || '2027'}`}
                </div>
              </div>
              <div style={{ ...glass, borderRadius: 16, padding: '18px 20px' }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: theme.textMuted, fontWeight: 700 }}>SECCIÓN</div>
                <div style={{ fontSize: 21, fontWeight: 800, color: theme.textPrimary, marginTop: 4 }}>Bolivia · R9</div>
              </div>
            </div>

            {data.showQuote && data.memberQuote && (
              <div style={{ ...glass, borderRadius: 18, padding: '18px 24px', textAlign: 'center', fontStyle: 'italic', fontSize: 21, color: theme.textBody }}>
                “{data.memberQuote}”
              </div>
            )}
          </div>

          <InstitutionalFooter theme={theme} instagram={data.instagram} web={data.web} email={data.email} sponsorLogos={media?.sponsorLogos} compact={isSquare} />
        </div>
      );
    }

    // STYLE 1 (DEFAULT): CINEMATIC POSTER 3D — Clean Centered Executive Portrait (NO QUOTE!)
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
        <VisualArtBackdrop artworkId={artworkId} customArtworkUrl={media?.customArtwork} theme={theme} intensity={artworkIntensity} scrimDirection="radial" animate={animate} />
        <BiomedicalLayers motif={motif} seed={seed} opacity={opacity * 0.7} width={width} height={height} theme={theme} uid={uid} />
        <InstitutionalHeader theme={theme} logoHeight={isSquare ? 50 : 58} rightTag={`GESTIÓN ${data.term || '2027'}`} coLogos={media?.coLogos} compact={isSquare} />

        <div
          style={{
            position: 'relative',
            zIndex: 5,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: isSquare ? 18 : isStory ? 34 : 26,
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              fontFamily: FONTS.mono,
              fontSize: 18 + theme.minFontDelta,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: theme.textPillBlue,
              backgroundColor: theme.bgPillBlue,
              border: `${theme.strokeWidth}px solid ${theme.borderStrong}`,
              padding: '8px 22px',
              borderRadius: 999,
            }}
          >
            <Award size={18} strokeWidth={2.2} />
            {isMentor ? data.mentorStatusBadge || 'MENTORÍA ACADÉMICA · IEEE EMBS UMSA' : 'MESA DIRECTIVA · IEEE EMBS UMSA'}
          </span>

          {/* Large Centered Portrait with Sculptural Role Pill */}
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {renderAvatar(activeOfficerPhoto, initials, isSquare ? 290 : isStory ? 410 : 365, primaryBadgeBg, photoShape, true)}

            <div
              style={{
                marginTop: -28,
                position: 'relative',
                zIndex: 6,
                background: isMentor
                  ? 'linear-gradient(90deg, #C47600 0%, #FFA300 100%)'
                  : 'linear-gradient(90deg, #7B2377 0%, #00629B 100%)',
                color: '#FFFFFF',
                fontFamily: FONTS.mono,
                fontSize: (isSquare ? 21 : 24) + theme.minFontDelta,
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                padding: '11px 34px',
                borderRadius: 999,
                border: `3px solid ${theme.bgCanvas}`,
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.42)',
              }}
            >
              {personRole}
            </div>
          </div>

          {/* Bold Name & Clean Executive Glass Bar */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, width: '100%' }}>
            <h1
              style={{
                margin: 0,
                fontSize: isSquare ? 50 : 58,
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: '-0.024em',
                color: theme.textPrimary,
                textShadow: theme.isDark ? '0 10px 30px rgba(0,0,0,0.5)' : 'none',
              }}
            >
              {personName}
            </h1>

            <div style={{ width: '78%' }}>
              <LiveEcgAccentBar height={32} animate={animate} />
            </div>

            <div
              style={{
                ...glass,
                borderRadius: 18,
                padding: isSquare ? '16px 26px' : '20px 34px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 20,
                width: '100%',
              }}
            >
              <BiomedicalEmblem3D kind={emblemKind} size={58} animate={animate} uid={`${uid}-cin`} />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: (isSquare ? 21 : 23) + theme.minFontDelta, fontWeight: 700, color: theme.textPrimary }}>
                  {personSub}
                </div>
                <div style={{ fontSize: (isSquare ? 17 : 19) + theme.minFontDelta, fontWeight: 600, color: theme.accentPrimary, marginTop: 2 }}>
                  {personOrg}
                </div>
              </div>
            </div>

            {data.showQuote && data.memberQuote && (
              <div style={{ ...glass, borderRadius: 16, padding: '16px 28px', width: '100%', fontStyle: 'italic', fontSize: 21, color: theme.textBody }}>
                “{data.memberQuote}”
              </div>
            )}
          </div>
        </div>

        <InstitutionalFooter theme={theme} instagram={data.instagram} web={data.web} email={data.email} sponsorLogos={media?.sponsorLogos} compact={isSquare} />
      </div>
    );
  }

  // =========================================================================
  // VARIANT C: CONVOCATORIA DE VOLUNTARIOS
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
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 8, background: BRAND_GRADIENTS.accentBar, zIndex: 6 }} />
      <VisualArtBackdrop artworkId={artworkId} customArtworkUrl={media?.customArtwork} theme={theme} intensity={artworkIntensity} scrimDirection="left" animate={animate} />
      <BiomedicalLayers motif={motif} seed={seed} opacity={opacity * 0.7} width={width} height={height} theme={theme} uid={uid} />
      <InstitutionalHeader theme={theme} logoHeight={isSquare ? 50 : 58} rightTag={`GESTIÓN ${data.term || '2027'}`} coLogos={media?.coLogos} compact={isSquare} />

      <div style={{ position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', gap: isSquare ? 20 : isStory ? 32 : 26 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: FONTS.mono, fontSize: 18 + theme.minFontDelta, fontWeight: 700, letterSpacing: '0.12em', color: '#FFFFFF', background: BRAND_GRADIENTS.accentBar, padding: '9px 20px', borderRadius: 999 }}>
            <Users size={18} strokeWidth={2.2} />
            {data.callKicker}
          </span>
          <BiomedicalEmblem3D kind="dna" size={64} animate={animate} uid={`${uid}-rec`} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h1 style={{ margin: 0, fontSize: isSquare ? 50 : 60, fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.025em', color: theme.textPrimary }}>
            {data.callTitle}
          </h1>
          <p style={{ margin: 0, fontSize: (isSquare ? 22 : 25) + theme.minFontDelta, fontWeight: theme.bodyWeight, lineHeight: 1.38, color: theme.textBody }}>
            {data.callSubtitle}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 22, alignItems: 'stretch' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {(data.callBullets || []).map((b, idx) => (
              <div key={idx} style={{ ...getGlassCardStyle(theme, idx % 2 === 0 ? theme.accentPrimary : BRAND_COLORS.embsPurple), borderRadius: 16, padding: isSquare ? '15px 18px' : '18px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
                <CheckCircle2 size={25} strokeWidth={2.2} color={idx % 2 === 0 ? theme.accentPrimary : theme.accentEmbsText} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: (isSquare ? 21 : 23) + theme.minFontDelta, fontWeight: 600, lineHeight: 1.3, color: theme.textPrimary }}>{b}</span>
              </div>
            ))}
          </div>

          {data.showQr && (
            <div style={{ width: 215, ...glass, border: `2px solid ${theme.borderStrong}`, borderRadius: 18, padding: '20px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, flexShrink: 0 }}>
              <QrBadge value={data.qrUrl} size={150} fgColor="#002855" bgColor="#FFFFFF" padding={10} borderRadius={12} borderColor={theme.borderSubtle} />
              <span style={{ fontFamily: FONTS.mono, fontSize: 15 + theme.minFontDelta, fontWeight: 700, letterSpacing: '0.08em', color: theme.accentPrimary, textAlign: 'center' }}>POSTULA AQUÍ</span>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 22px', borderRadius: 14, background: 'linear-gradient(90deg, rgba(0,98,155,0.45) 0%, rgba(123,35,119,0.45) 100%)', border: `1.5px solid ${theme.borderStrong}`, color: '#FFFFFF' }}>
          <Calendar size={24} strokeWidth={2.2} color="#00B5E2" />
          <span style={{ fontSize: (isSquare ? 21 : 23) + theme.minFontDelta, fontWeight: 700 }}>{data.callDeadline}</span>
        </div>
      </div>

      <InstitutionalFooter theme={theme} instagram={data.instagram} web={data.web} email={data.email} sponsorLogos={media?.sponsorLogos} compact={isSquare} />
    </div>
  );
}
