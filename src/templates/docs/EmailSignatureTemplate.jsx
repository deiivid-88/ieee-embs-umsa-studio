import React from 'react';
import { Globe, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { BiomedicalEmblem3D } from '../../brand/DynamicVisuals';
import { BRAND_COLORS, BRAND_GRADIENTS, FONTS, LOGOS } from '../../brand/theme';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Generates Gmail / Outlook / Apple Mail compatible pure-table inline HTML signature
 * supporting all 3 distinct design styles (editorial, cinematic, kinetic)!
 */
export function buildEmailSignatureHtml(data, logoPublicUrl = '', designStyle = 'editorial') {
  const logoSrc =
    logoPublicUrl ||
    (typeof window !== 'undefined'
      ? `${window.location.origin}${designStyle === 'cinematic' ? LOGOS.horizontalWhite : LOGOS.stackedColor}`
      : 'https://umsa.ieee.org.bo/assets/logo-embs-umsa-stacked-color.png');

  const safeName = escapeHtml(data.fullName);
  const safeRole = escapeHtml(data.roleTitle);
  const safeUnit = escapeHtml(data.chapterLine);
  const safePhone = escapeHtml(data.phone);
  const safeEmail = escapeHtml(data.email);
  const safeWeb = escapeHtml(data.web);
  const safeIg = escapeHtml(data.instagram);
  const safeLinkedin = escapeHtml(data.linkedin);
  const webHref = data.web?.startsWith('http') ? data.web : `https://${data.web || 'umsa.ieee.org.bo'}`;

  if (designStyle === 'cinematic') {
    return `<table cellpadding="0" cellspacing="0" border="0" width="580" style="border-collapse:collapse;font-family:'Open Sans',Arial,Verdana,Helvetica,sans-serif;max-width:580px;border:1px solid #D7E2EC;background-color:#FFFFFF;">
  <tr>
    <td style="background-color:#002855;padding:14px 20px;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
        <tr>
          <td valign="middle">
            <div style="font-size:17px;font-weight:700;color:#FFFFFF;line-height:1.2;">${safeName}</div>
            <div style="font-size:12px;font-weight:700;color:#9BE9FF;margin-top:3px;">${safeRole}</div>
          </td>
          <td valign="middle" align="right" style="width:190px;">
            <img src="${escapeHtml(logoSrc)}" alt="IEEE EMBS UMSA" width="175" style="display:block;border:0;width:175px;height:auto;" />
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td style="height:4px;background-color:#7B2377;font-size:0;line-height:0;">&nbsp;</td>
  </tr>
  <tr>
    <td style="padding:12px 20px;font-size:12px;line-height:1.65;color:#1E2D3D;">
      <div style="font-weight:700;color:#00629B;margin-bottom:6px;">${safeUnit}</div>
      <div><strong style="color:#002855;">Correo:</strong> <a href="mailto:${safeEmail}" style="color:#00629B;text-decoration:none;">${safeEmail}</a>&nbsp;&nbsp;|&nbsp;&nbsp;<strong style="color:#002855;">Tel:</strong> ${safePhone}</div>
      <div><strong style="color:#002855;">Web:</strong> <a href="${escapeHtml(webHref)}" style="color:#00629B;text-decoration:none;">${safeWeb}</a>&nbsp;&nbsp;|&nbsp;&nbsp;<strong style="color:#7B2377;">IG:</strong> ${safeIg}</div>
    </td>
  </tr>
</table>`;
  }

  if (designStyle === 'kinetic') {
    return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;font-family:'Open Sans',Arial,Verdana,Helvetica,sans-serif;max-width:600px;background-color:#F5F8FC;border-left:5px solid #00629B;">
  <tr>
    <td valign="middle" style="padding:14px 16px;width:136px;background-color:#FFFFFF;">
      <img src="${escapeHtml(logoSrc)}" alt="IEEE EMBS UMSA" width="124" style="display:block;border:0;width:124px;height:auto;" />
    </td>
    <td valign="middle" style="padding:12px 18px;">
      <div style="font-size:16px;font-weight:800;color:#002855;">${safeName}</div>
      <div style="display:inline-block;background-color:#7B2377;color:#FFFFFF;font-size:11px;font-weight:700;padding:2px 8px;margin:4px 0 6px;">${safeRole}</div>
      <div style="font-size:11.5px;color:#4E6174;line-height:1.55;">
        <a href="mailto:${safeEmail}" style="color:#00629B;text-decoration:none;font-weight:600;">${safeEmail}</a> &middot; ${safePhone}<br/>
        <a href="${escapeHtml(webHref)}" style="color:#00629B;text-decoration:none;">${safeWeb}</a> &middot; ${safeIg} &middot; ${safeLinkedin}
      </div>
    </td>
  </tr>
</table>`;
  }

  // Default: Editorial classic table
  return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;font-family:'Open Sans',Arial,Verdana,Helvetica,sans-serif;max-width:600px;color:#1E2D3D;background-color:#FFFFFF;">
  <tr>
    <td valign="middle" style="padding:12px 18px 12px 8px;width:148px;">
      <img src="${escapeHtml(logoSrc)}" alt="IEEE EMBS UMSA" width="136" style="display:block;border:0;outline:none;text-decoration:none;width:136px;height:auto;" />
    </td>
    <td valign="top" style="width:3px;background-color:#7B2377;padding:0;font-size:0;line-height:0;">&nbsp;</td>
    <td valign="middle" style="padding:10px 12px 10px 18px;">
      <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr><td style="font-size:17px;font-weight:700;color:#002855;line-height:1.25;padding-bottom:2px;">${safeName}</td></tr>
        <tr><td style="font-size:13px;font-weight:700;color:#7B2377;line-height:1.3;padding-bottom:2px;">${safeRole}</td></tr>
        <tr><td style="font-size:12px;font-weight:600;color:#00629B;line-height:1.35;padding-bottom:10px;">${safeUnit}</td></tr>
        <tr>
          <td style="border-top:1px solid #D7E2EC;padding-top:8px;font-size:12px;line-height:1.65;color:#4E6174;">
            ${safeEmail ? `<div><strong style="color:#002855;">Correo:</strong> <a href="mailto:${safeEmail}" style="color:#00629B;text-decoration:none;">${safeEmail}</a></div>` : ''}
            ${safePhone ? `<div><strong style="color:#002855;">WhatsApp / Tel:</strong> <span style="color:#1E2D3D;">${safePhone}</span></div>` : ''}
            ${safeWeb ? `<div><strong style="color:#002855;">Web:</strong> <a href="${escapeHtml(webHref)}" style="color:#00629B;text-decoration:none;">${safeWeb}</a></div>` : ''}
          </td>
        </tr>
        ${
          safeIg || safeLinkedin
            ? `<tr><td style="padding-top:8px;font-size:11px;font-weight:600;color:#4E6174;">${safeIg ? `<span style="color:#7B2377;">Instagram:</span> ${safeIg}` : ''}${safeIg && safeLinkedin ? '&nbsp;&nbsp;|&nbsp;&nbsp;' : ''}${safeLinkedin ? `<span style="color:#00629B;">LinkedIn:</span> ${safeLinkedin}` : ''}</td></tr>`
            : ''
        }
      </table>
    </td>
  </tr>
  <tr>
    <td colspan="3" style="padding-top:6px;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
        <tr>
          <td style="height:3px;width:62%;background-color:#00629B;font-size:0;line-height:0;">&nbsp;</td>
          <td style="height:3px;width:38%;background-color:#7B2377;font-size:0;line-height:0;">&nbsp;</td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
}

/**
 * Graphical Banner PNG version (1200 x 300 px) with 3 completely distinct visual styles
 */
export default function EmailSignatureTemplate({
  data,
  theme,
  width = 1200,
  height = 300,
  designStyle = 'cinematic',
  animate = true,
  uid = 'sig',
}) {
  const isTransparent = Boolean(data.transparentBg);
  const isDark = theme.isDark;

  const bg = isTransparent ? 'transparent' : isDark ? '#051124' : '#FFFFFF';
  const nameColor = isDark ? '#FFFFFF' : BRAND_COLORS.ieeeNavy;
  const roleColor = isDark ? BRAND_COLORS.embsOrchidText : BRAND_COLORS.embsPurple;
  const unitColor = isDark ? BRAND_COLORS.ieeeCyan : BRAND_COLORS.ieeeBlue;
  const metaColor = isDark ? '#DCE6F2' : '#1E2D3D';
  const mutedColor = isDark ? '#9BB2CB' : '#4E6174';
  const borderCol = isDark ? 'rgba(185,230,253,0.24)' : '#D7E2EC';

  // STYLE 1: CINEMATIC EXECUTIVE TOP BAND
  if (designStyle === 'cinematic') {
    return (
      <div
        style={{
          position: 'relative',
          width,
          height,
          overflow: 'hidden',
          backgroundColor: bg,
          border: isTransparent ? 'none' : `2px solid ${borderCol}`,
          borderRadius: isTransparent ? 0 : 20,
          fontFamily: FONTS.sans,
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            height: 152,
            background: 'linear-gradient(100deg, #051124 0%, #002855 56%, #7B2377 100%)',
            padding: '22px 44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: '#FFFFFF',
          }}
        >
          <div>
            <div style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.1 }}>{data.fullName}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#9BE9FF', marginTop: 6 }}>{data.roleTitle}</div>
          </div>
          <img src={LOGOS.horizontalWhite} alt="IEEE EMBS UMSA" style={{ height: 64, width: 'auto', objectFit: 'contain' }} />
        </div>
        <div style={{ height: 5, background: BRAND_GRADIENTS.accentBar }} />
        <div
          style={{
            flex: 1,
            padding: '18px 44px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <div style={{ fontSize: 18, fontWeight: 700, color: unitColor }}>{data.chapterLine}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28, fontSize: 17, fontWeight: 600, color: metaColor, flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><Mail size={17} color={unitColor} />{data.email}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><Phone size={17} color={roleColor} />{data.phone}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><Globe size={17} color={unitColor} />{data.web}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><Instagram size={17} color={roleColor} />{data.instagram}</span>
          </div>
        </div>
      </div>
    );
  }

  // STYLE 3: KINETIC DUAL BLOCK WITH 3D EMBLEM
  if (designStyle === 'kinetic') {
    return (
      <div
        style={{
          position: 'relative',
          width,
          height,
          overflow: 'hidden',
          backgroundColor: bg,
          border: isTransparent ? 'none' : `2px solid ${borderCol}`,
          borderRadius: isTransparent ? 0 : 20,
          fontFamily: FONTS.sans,
          display: 'flex',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            width: 310,
            background: 'linear-gradient(155deg, #00629B 0%, #002855 60%, #7B2377 100%)',
            padding: '24px 30px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            flexShrink: 0,
          }}
        >
          <img src={LOGOS.stackedWhite} alt="IEEE EMBS UMSA" style={{ height: 178, width: 'auto', objectFit: 'contain' }} />
        </div>
        <div style={{ flex: 1, padding: '26px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 34, fontWeight: 800, color: nameColor, lineHeight: 1.1 }}>{data.fullName}</div>
              <div style={{ display: 'inline-block', marginTop: 8, backgroundColor: BRAND_COLORS.embsPurple, color: '#FFFFFF', fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: '0.08em', padding: '5px 14px', borderRadius: 999 }}>
                {data.roleTitle}
              </div>
            </div>
            <BiomedicalEmblem3D kind="dna" size={62} animate={animate} uid={`${uid}-k`} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 24px', fontSize: 17, fontWeight: 600, color: metaColor }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Mail size={17} color={unitColor} />{data.email}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Phone size={17} color={roleColor} />{data.phone}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Globe size={17} color={unitColor} />{data.web}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Instagram size={17} color={roleColor} />{data.instagram}</span>
          </div>
        </div>
      </div>
    );
  }

  // STYLE 2: EDITORIAL CLASSIC
  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        backgroundColor: bg,
        border: isTransparent ? 'none' : `2px solid ${borderCol}`,
        borderRadius: isTransparent ? 0 : 18,
        fontFamily: FONTS.sans,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 36, padding: '28px 44px 20px' }}>
        <div style={{ width: 240, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <img src={isDark ? LOGOS.stackedWhite : LOGOS.stackedColor} alt="IEEE EMBS UMSA" style={{ height: 185, width: 'auto', objectFit: 'contain', display: 'block' }} />
        </div>
        <div style={{ width: 5, height: 204, borderRadius: 99, background: BRAND_GRADIENTS.accentBarVertical, flexShrink: 0 }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8, minWidth: 0 }}>
          <div>
            <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.12, letterSpacing: '-0.02em', color: nameColor }}>{data.fullName}</div>
            <div style={{ fontSize: 21, fontWeight: 700, color: roleColor, marginTop: 3 }}>{data.roleTitle}</div>
            <div style={{ fontSize: 18, fontWeight: 600, color: unitColor, marginTop: 2 }}>{data.chapterLine}</div>
          </div>
          <div style={{ height: 1.5, backgroundColor: borderCol, margin: '4px 0' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 24px', fontSize: 17, fontWeight: 600, color: metaColor }}>
            {data.email && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Mail size={17} color={unitColor} /><span>{data.email}</span></span>}
            {data.phone && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Phone size={17} color={roleColor} /><span>{data.phone}</span></span>}
            {data.web && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Globe size={17} color={unitColor} /><span>{data.web}</span></span>}
            {data.instagram && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: mutedColor }}>
                <Instagram size={17} color={roleColor} />
                <span>{data.instagram}</span>
                {data.linkedin && (<><span style={{ opacity: 0.5 }}>·</span><Linkedin size={16} color={unitColor} /><span>{data.linkedin}</span></>)}
              </span>
            )}
          </div>
        </div>
      </div>
      <div style={{ height: 8, width: '100%', background: BRAND_GRADIENTS.accentBar }} />
    </div>
  );
}
