import React, { useMemo } from 'react';
import QRCode from 'qrcode';

/**
 * Pure synchronous SVG QR Code generator (zero async flicker, zero CORS issues in html-to-image)
 */
export default function QrBadge({
  value = 'https://umsa.ieee.org.bo',
  size = 112,
  fgColor = '#002855',
  bgColor = '#FFFFFF',
  label = '',
  labelColor = '#4E6174',
  padding = 8,
  borderRadius = 10,
  borderColor = '#D7E2EC',
}) {
  const qrData = useMemo(() => {
    const clean = (value || 'https://umsa.ieee.org.bo').trim();
    try {
      const qr = QRCode.create(clean, { errorCorrectionLevel: 'M' });
      const count = qr.modules.size;
      const cells = [];
      for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
          if (qr.modules.get(r, c)) {
            cells.push(`M${c},${r}h1v1h-1z`);
          }
        }
      }
      return { count, path: cells.join('') };
    } catch {
      return null;
    }
  }, [value]);

  if (!qrData) return null;

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        padding,
        borderRadius,
        backgroundColor: bgColor,
        border: borderColor ? `1.5px solid ${borderColor}` : 'none',
        flexShrink: 0,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${qrData.count} ${qrData.count}`}
        shapeRendering="crispEdges"
        style={{ display: 'block' }}
      >
        <rect width={qrData.count} height={qrData.count} fill={bgColor} />
        <path d={qrData.path} fill={fgColor} />
      </svg>
      {label && (
        <span
          style={{
            fontFamily: '"IBM Plex Mono", monospace',
            fontSize: Math.max(11, Math.round(size * 0.115)),
            fontWeight: 600,
            letterSpacing: '0.06em',
            color: labelColor,
            textTransform: 'uppercase',
            lineHeight: 1.1,
            textAlign: 'center',
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
