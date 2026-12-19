import React from 'react';
import { Calendar, Clock, GraduationCap, Mic, Monitor, User } from 'lucide-react';
import BiomedicalLayers from '../../brand/BiomedicalLayers';
import {
  BiomedicalEmblem3D,
  LiveEcgAccentBar,
  VisualArtBackdrop,
  getGlassCardStyle,
} from '../../brand/DynamicVisuals';
import { InstitutionalHeader, InstitutionalFooter } from '../../brand/HeaderFooterBars';
import { BRAND_COLORS, BRAND_GRADIENTS, FONTS } from '../../brand/theme';

export default function SpeakerTemplate({
  data,
  theme,
  width,
  height,
  motif,
  seed,
  opacity,
  media,
  designStyle = 'cinematic',
  artworkId = 'bionic-neuro',
  artworkIntensity = 0.65,
  animate = true,
  uid = 'spk',
}) {
  const isStory = height >= 1800;
  const isSquare = width === height;

  const padTop = isStory ? 260 : isSquare ? 50 : 62;
  const padBottom = isStory ? 328 : isSquare ? 46 : 56;
  const padX = 64;

  const photo = media?.photo;
  const photoZoom = media?.photoZoom ?? 1;
  const photoX = media?.photoX ?? 0;
  const photoY = media?.photoY ?? 0;
  const isCircle = data.photoShape !== 'editorial';
  const glass = getGlassCardStyle(theme);

  const renderPortrait = (w, h, radius) => (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: radius,
        padding: 7,
        background: BRAND_GRADIENTS.accentBarVertical,
        flexShrink: 0,
        boxShadow: theme.isDark
          ? '0 22px 54px rgba(0, 0, 0, 0.55), 0 0 36px rgba(0, 181, 226, 0.25)'
          : '0 18px 40px rgba(0, 40, 85, 0.18)',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: typeof radius === 'number' ? Math.max(8, radius - 6) : radius,
          overflow: 'hidden',
          background: theme.isDark
            ? 'linear-gradient(155deg, #0D254A 0%, #06142B 100%)'
            : 'linear-gradient(155deg, #EDF4FA 0%, #DCE8F4 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {photo ? (
          <img
            src={photo}
            alt={data.speakerName}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `translate(${photoX}px, ${photoY}px) scale(${photoZoom})`,
              transformOrigin: 'center center',
              display: 'block',
            }}
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, color: theme.textMuted }}>
            <User size={84} strokeWidth={1.4} color={theme.accentPrimary} />
            <span style={{ fontFamily: FONTS.mono, fontSize: 15, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Foto Ponente
            </span>
          </div>
        )}
      </div>
    </div>
  );

  // =========================================================================
  // STYLE 2: EDITORIAL SPLIT (Asymmetric Magazine Interview Layout)
  // =========================================================================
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
        <VisualArtBackdrop
          artworkId={artworkId}
          customArtworkUrl={media?.customArtwork}
          theme={theme}
          intensity={artworkIntensity * 0.55}
          scrimDirection="left"
          animate={animate}
        />
        <BiomedicalLayers motif={motif} seed={seed} opacity={opacity} width={width} height={height} theme={theme} uid={uid} />

        <InstitutionalHeader
          theme={theme}
          logoHeight={isSquare ? 50 : 58}
          rightTag={data.eventSeries}
          coLogos={media?.coLogos}
          compact={isSquare}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 5,
            display: 'grid',
            gridTemplateColumns: isStory ? '1fr' : '350px 1fr',
            gap: isStory ? 28 : 36,
            alignItems: 'center',
          }}
        >
          {/* Left Portrait Column */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            {renderPortrait(isStory ? 340 : 340, isStory ? 340 : isSquare ? 390 : 450, 28)}
            <div
              style={{
                width: '100%',
                ...glass,
                borderRadius: 14,
                padding: '14px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: FONTS.mono, fontSize: 15, color: theme.accentPrimary, fontWeight: 700 }}>
                <Calendar size={16} /> {data.date} · {data.time}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 18, fontWeight: 600, color: theme.textBody }}>
                <Monitor size={16} color={theme.accentEmbsText} /> {data.modality}
              </div>
            </div>
          </div>

          {/* Right Editorial Profile & Quote */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontFamily: FONTS.mono,
                  fontSize: 17 + theme.minFontDelta,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: '#FFFFFF',
                  backgroundColor: BRAND_COLORS.embsPurple,
                  padding: '8px 18px',
                  borderRadius: 8,
                }}
              >
                <Mic size={16} /> {data.kicker}
              </span>
              <BiomedicalEmblem3D kind="neuro" size={58} animate={animate} uid={`${uid}-ed`} />
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: isSquare ? 44 : 52,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: '-0.025em',
                color: theme.textPrimary,
              }}
            >
              {data.speakerName}
            </h1>

            <div style={{ fontSize: 22 + theme.minFontDelta, fontWeight: 700, color: theme.accentPrimary, display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              <GraduationCap size={24} style={{ marginTop: 3, flexShrink: 0 }} />
              <span>{data.degree}</span>
            </div>

            <div style={{ fontSize: 19 + theme.minFontDelta, color: theme.textMuted, lineHeight: 1.35 }}>
              {data.affiliation}
            </div>

            <LiveEcgAccentBar height={30} animate={animate} />

            <div
              style={{
                ...getGlassCardStyle(theme, BRAND_COLORS.ieeeCyan),
                borderRadius: 18,
                padding: '22px 26px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em', color: theme.accentEmbsText }}>
                PONENCIA MAGISTRAL
              </span>
              <div style={{ fontSize: isSquare ? 27 : 31, fontWeight: 800, lineHeight: 1.18, color: theme.textPrimary }}>
                “{data.talkTopic}”
              </div>
              {data.talkSummary && (
                <p style={{ margin: 0, fontSize: 19 + theme.minFontDelta, color: theme.textMuted, lineHeight: 1.38 }}>
                  {data.talkSummary}
                </p>
              )}
            </div>
          </div>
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
  // STYLE 3: KINETIC TECH (Centered Floating Spotlight + Bento Metadata)
  // =========================================================================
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
        <VisualArtBackdrop
          artworkId={artworkId}
          customArtworkUrl={media?.customArtwork}
          theme={theme}
          intensity={artworkIntensity}
          scrimDirection="bottom"
          animate={animate}
        />

        {/* Dynamic Diagonal Spotlight Header */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: isSquare ? 350 : 430,
            background: 'linear-gradient(135deg, rgba(0,98,155,0.42) 0%, rgba(123,35,119,0.38) 100%)',
            clipPath: 'polygon(0 0, 100% 0, 100% 76%, 0 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        <BiomedicalLayers motif={motif} seed={seed} opacity={opacity * 0.7} width={width} height={height} theme={theme} uid={uid} />

        <InstitutionalHeader
          theme={theme}
          logoHeight={isSquare ? 48 : 56}
          rightTag={data.eventSeries}
          coLogos={media?.coLogos}
          compact={isSquare}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 5,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: isSquare ? 16 : 22,
          }}
        >
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {renderPortrait(isSquare ? 240 : 290, isSquare ? 240 : 290, '50%')}
            <div
              style={{
                marginTop: -24,
                background: BRAND_GRADIENTS.accentBar,
                color: '#FFFFFF',
                fontFamily: FONTS.mono,
                fontSize: 17 + theme.minFontDelta,
                fontWeight: 700,
                letterSpacing: '0.14em',
                padding: '8px 24px',
                borderRadius: 999,
                border: `3px solid ${theme.bgCanvas}`,
                boxShadow: '0 10px 24px rgba(0,0,0,0.35)',
              }}
            >
              {data.kicker}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <h1 style={{ margin: 0, fontSize: isSquare ? 44 : 50, fontWeight: 800, lineHeight: 1.06, color: theme.textPrimary }}>
              {data.speakerName}
            </h1>
            <div style={{ fontSize: 21 + theme.minFontDelta, fontWeight: 700, color: theme.accentPrimary }}>
              {data.degree}
            </div>
            <div style={{ fontSize: 19 + theme.minFontDelta, color: theme.textMuted }}>{data.affiliation}</div>
          </div>

          <div
            style={{
              width: '100%',
              ...glass,
              borderTop: `4px solid ${BRAND_COLORS.embsPurple}`,
              borderRadius: 20,
              padding: isSquare ? '20px 24px' : '24px 30px',
              textAlign: 'left',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <BiomedicalEmblem3D kind="heart" size={66} animate={animate} uid={`${uid}-kin`} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em', color: theme.accentEmbsText, marginBottom: 6 }}>
                TEMA DE LA CHARLA
              </div>
              <div style={{ fontSize: isSquare ? 26 : 31, fontWeight: 800, lineHeight: 1.18, color: theme.textPrimary }}>
                “{data.talkTopic}”
              </div>
            </div>
          </div>

          <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
            {[
              { icon: Calendar, label: 'FECHA', value: data.date, bg: '#00629B' },
              { icon: Clock, label: 'HORA', value: data.time, bg: '#7B2377' },
              { icon: Monitor, label: 'MODALIDAD', value: data.modality, bg: '#007377' },
            ].map((meta) => {
              const Icon = meta.icon;
              return (
                <div
                  key={meta.label}
                  style={{
                    borderRadius: 14,
                    padding: '14px 16px',
                    backgroundColor: meta.bg,
                    color: '#FFFFFF',
                    textAlign: 'left',
                    boxShadow: '0 10px 24px rgba(0,0,0,0.28)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: FONTS.mono, fontSize: 13, opacity: 0.88 }}>
                    <Icon size={15} /> {meta.label}
                  </div>
                  <div style={{ fontSize: 20 + theme.minFontDelta, fontWeight: 800, marginTop: 4 }}>{meta.value}</div>
                </div>
              );
            })}
          </div>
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
  // STYLE 1 (DEFAULT): CINEMATIC POSTER 3D
  // =========================================================================
  const frameSize = isSquare ? 275 : isStory ? 370 : 320;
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
        scrimDirection="left"
        animate={animate}
      />

      <BiomedicalLayers motif={motif} seed={seed} opacity={opacity * 0.7} width={width} height={height} theme={theme} uid={uid} />

      <InstitutionalHeader
        theme={theme}
        logoHeight={isSquare ? 50 : 58}
        rightTag={data.eventSeries}
        coLogos={media?.coLogos}
        compact={isSquare}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 5,
          display: 'flex',
          flexDirection: 'column',
          gap: isSquare ? 20 : isStory ? 34 : 26,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: isStory ? 'column' : 'row',
            alignItems: 'center',
            gap: isStory ? 26 : 36,
            textAlign: isStory ? 'center' : 'left',
          }}
        >
          {renderPortrait(frameSize, frameSize, isCircle ? '50%' : 28)}

          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: isStory ? 'center' : 'flex-start',
              gap: 12,
            }}
          >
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
                padding: '7px 16px',
                borderRadius: 999,
              }}
            >
              <Mic size={17} strokeWidth={2.2} />
              {data.kicker}
            </span>

            <h1
              style={{
                margin: 0,
                fontSize: isSquare ? 44 : 50,
                fontWeight: 800,
                lineHeight: 1.07,
                letterSpacing: '-0.022em',
                color: theme.textPrimary,
                textShadow: theme.isDark ? '0 8px 28px rgba(0,0,0,0.45)' : 'none',
              }}
            >
              {data.speakerName}
            </h1>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'flex-start',
                gap: 10,
                fontSize: (isSquare ? 21 : 23) + theme.minFontDelta,
                fontWeight: 700,
                lineHeight: 1.3,
                color: theme.accentPrimary,
              }}
            >
              <GraduationCap size={24} strokeWidth={2} style={{ marginTop: 3, flexShrink: 0 }} />
              <span>{data.degree}</span>
            </div>

            <div style={{ fontSize: (isSquare ? 19 : 21) + theme.minFontDelta, fontWeight: theme.bodyWeight, lineHeight: 1.35, color: theme.textBody }}>
              {data.affiliation}
            </div>
          </div>
        </div>

        {/* Frosted Glass Talk Topic Card */}
        <div
          style={{
            ...getGlassCardStyle(theme, BRAND_COLORS.embsPurple),
            borderRadius: 20,
            padding: isSquare ? '22px 26px' : '28px 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 15 + theme.minFontDelta, fontWeight: 700, letterSpacing: '0.12em', color: theme.accentEmbsText }}>
              TEMA DE LA PONENCIA
            </span>
            <BiomedicalEmblem3D kind="neuro" size={50} animate={animate} uid={`${uid}-cin`} />
          </div>
          <div style={{ fontSize: isSquare ? 30 : 36, fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.016em', color: theme.textPrimary }}>
            “{data.talkTopic}”
          </div>
          {data.talkSummary && (
            <p style={{ margin: 0, fontSize: (isSquare ? 20 : 22) + theme.minFontDelta, fontWeight: theme.bodyWeight, lineHeight: 1.4, color: theme.textMuted }}>
              {data.talkSummary}
            </p>
          )}
        </div>

        {/* Glass Schedule Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          {[
            { icon: Calendar, label: 'FECHA', value: data.date },
            { icon: Clock, label: 'HORA', value: data.time },
            { icon: Monitor, label: 'MODALIDAD', value: data.modality },
          ].map((meta) => {
            const Icon = meta.icon;
            return (
              <div
                key={meta.label}
                style={{
                  ...glass,
                  borderRadius: 14,
                  padding: '15px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: FONTS.mono, fontSize: 14 + theme.minFontDelta, fontWeight: 700, color: theme.textMuted }}>
                  <Icon size={17} strokeWidth={2.2} color={theme.accentPrimary} />
                  <span>{meta.label}</span>
                </div>
                <div style={{ fontSize: (isSquare ? 20 : 22) + theme.minFontDelta, fontWeight: 700, color: theme.textPrimary }}>
                  {meta.value}
                </div>
              </div>
            );
          })}
        </div>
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
