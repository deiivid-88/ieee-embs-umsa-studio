import React from 'react';
import { Globe, Instagram, Mail } from 'lucide-react';
import { BRAND_GRADIENTS, FONTS } from './theme';

/**
 * Institutional top header with official IEEE EMBS UMSA logo, optional co-organizer logos,
 * and right-aligned technical tag/badge. Strictly enforces clear-space & aspect ratio.
 */
export function InstitutionalHeader({
  theme,
  logoHeight = 62,
  rightTag = '',
  coLogos = [],
  compact = false,
}) {
  // Choose horizontal white on dark, horizontal color on light
  // (Notice horizontal color has aspect ratio 4.34:1 and tagline -> minimum 320px width!)
  const logoSrc = theme.logoHorizontal;
  const minWidthPx = theme.isDark ? 240 : 330;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: compact ? 18 : 28,
        width: '100%',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: compact ? 16 : 24, minWidth: 0 }}>
        <img
          src={logoSrc}
          alt="IEEE EMBS UMSA"
          style={{
            height: logoHeight,
            minWidth: Math.min(minWidthPx, logoHeight * (theme.isDark ? 5.27 : 4.34)),
            width: 'auto',
            objectFit: 'contain',
            display: 'block',
            flexShrink: 0,
          }}
        />

        {coLogos && coLogos.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 1.5,
                height: Math.round(logoHeight * 0.72),
                backgroundColor: theme.divider,
                flexShrink: 0,
              }}
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {coLogos.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  style={{
                    height: Math.round(logoHeight * 0.78),
                    padding: '4px 10px',
                    borderRadius: 8,
                    backgroundColor: theme.isDark ? 'rgba(255,255,255,0.92)' : '#FFFFFF',
                    border: `1px solid ${theme.borderSubtle}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={item.dataUrl}
                    alt={item.name || 'Co-organizador'}
                    style={{
                      height: '100%',
                      maxWidth: 120,
                      width: 'auto',
                      objectFit: 'contain',
                      display: 'block',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {rightTag && (
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: compact ? 17 : 20,
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: theme.isDark ? theme.textPillPurple : theme.textPillPurple,
            backgroundColor: theme.bgPillPurple,
            border: `${theme.strokeWidth}px solid ${theme.borderPurple}`,
            padding: compact ? '7px 14px' : '9px 18px',
            borderRadius: 999,
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          {rightTag}
        </div>
      )}
    </div>
  );
}

/**
 * Institutional footer bar with official IEEE/EMBS gradient rule, social handles, and optional sponsor strip
 */
export function InstitutionalFooter({
  theme,
  instagram = '@ieee.embs.umsa',
  web = 'umsa.ieee.org.bo',
  email = 'embs.umsa@ieee.org',
  note = '',
  sponsorLogos = [],
  compact = false,
}) {
  const fontSize = (compact ? 19 : 21) + theme.minFontDelta;

  return (
    <div style={{ width: '100%', position: 'relative', zIndex: 5 }}>
      {sponsorLogos && sponsorLogos.length > 0 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            marginBottom: compact ? 14 : 18,
            padding: compact ? '10px 16px' : '12px 20px',
            borderRadius: 12,
            backgroundColor: theme.bgSurface,
            border: `${theme.strokeWidth}px solid ${theme.borderSubtle}`,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16 + theme.minFontDelta,
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: theme.textMuted,
              whiteSpace: 'nowrap',
            }}
          >
            Con el apoyo de
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {sponsorLogos.slice(0, 5).map((sp) => (
              <div
                key={sp.id}
                style={{
                  height: compact ? 38 : 44,
                  padding: '4px 12px',
                  borderRadius: 8,
                  backgroundColor: '#FFFFFF',
                  border: `1px solid ${theme.borderSubtle}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={sp.dataUrl}
                  alt={sp.name || 'Auspiciador'}
                  style={{ height: '100%', maxWidth: 120, objectFit: 'contain', display: 'block' }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div
        style={{
          height: theme.crispMode ? 3 : 2,
          width: '100%',
          background: BRAND_GRADIENTS.accentBar,
          borderRadius: 99,
          marginBottom: compact ? 14 : 18,
        }}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 20,
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: compact ? 18 : 26,
            fontFamily: FONTS.sans,
            fontSize,
            fontWeight: theme.smallWeight,
            color: theme.textBody,
          }}
        >
          {instagram && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Instagram size={compact ? 18 : 20} strokeWidth={2} color={theme.accentEmbsText} />
              <span>{instagram}</span>
            </span>
          )}
          {web && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Globe size={compact ? 18 : 20} strokeWidth={2} color={theme.accentPrimary} />
              <span>{web}</span>
            </span>
          )}
          {email && !note && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Mail size={compact ? 18 : 20} strokeWidth={2} color={theme.accentPrimary} />
              <span>{email}</span>
            </span>
          )}
        </div>

        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: (compact ? 17 : 18) + theme.minFontDelta,
            fontWeight: 600,
            letterSpacing: '0.06em',
            color: theme.textMuted,
            textTransform: 'uppercase',
          }}
        >
          {note || 'IEEE EMBS UMSA · LA PAZ, BOLIVIA'}
        </div>
      </div>
    </div>
  );
}
