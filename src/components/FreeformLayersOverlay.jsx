import React, { useRef, useState } from 'react';
import { FONTS } from '../brand/theme';

const FONT_MAP = {
  sans: FONTS.sans,
  serif: FONTS.serif,
  mono: FONTS.mono,
};

/**
 * Interactive Canva-style Freeform Layer Engine (Photos, Texts, Shapes)
 * - In preview (`interactive = true`): drag to move, drag corner handle to resize, snap-to-center guides.
 * - In export/print (`interactive = false`): pure pixel-accurate layers with zero UI chrome.
 */
export default function FreeformLayersOverlay({
  layers = [],
  selectedLayerId = null,
  onSelectLayer,
  onUpdateLayer,
  onDeleteLayer,
  displayScale = 1,
  canvasWidth = 1080,
  canvasHeight = 1350,
  interactive = false,
}) {
  const dragRef = useRef(null);
  const [snapGuide, setSnapGuide] = useState({ v: false, h: false });

  if (!layers || layers.length === 0) return null;

  const invScale = Math.max(0.08, displayScale || 1);
  // Keep UI handles readable on screen regardless of zoom level
  const uiScale = interactive ? Math.min(3.2, Math.max(1, 1 / invScale)) : 1;

  const startDrag = (e, layer, mode) => {
    if (!interactive) return;
    e.stopPropagation();
    e.preventDefault();
    if (onSelectLayer) onSelectLayer(layer.id);

    const target = e.currentTarget;
    if (target.setPointerCapture) {
      try {
        target.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }

    dragRef.current = {
      id: layer.id,
      mode, // 'move' | 'resize'
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: layer.x,
      origY: layer.y,
      origW: layer.width,
      origH: layer.height,
      aspect: layer.width / Math.max(1, layer.height),
    };
  };

  const handlePointerMove = (e) => {
    const d = dragRef.current;
    if (!d || !interactive || !onUpdateLayer) return;
    e.stopPropagation();

    const dx = (e.clientX - d.startClientX) / invScale;
    const dy = (e.clientY - d.startClientY) / invScale;

    if (d.mode === 'move') {
      let nextX = Math.round(d.origX + dx);
      let nextY = Math.round(d.origY + dy);

      // Gentle magnetic center snap (within 10px logical)
      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;
      const layerCenterX = nextX + d.origW / 2;
      const layerCenterY = nextY + d.origH / 2;
      let snapV = false;
      let snapH = false;

      if (Math.abs(layerCenterX - centerX) <= 12) {
        nextX = Math.round(centerX - d.origW / 2);
        snapV = true;
      }
      if (Math.abs(layerCenterY - centerY) <= 12) {
        nextY = Math.round(centerY - d.origH / 2);
        snapH = true;
      }

      setSnapGuide({ v: snapV, h: snapH });
      onUpdateLayer(d.id, { x: nextX, y: nextY });
    } else if (d.mode === 'resize') {
      let nextW = Math.max(44, Math.round(d.origW + dx));
      let nextH = Math.max(24, Math.round(d.origH + dy));
      if (e.shiftKey && d.aspect > 0) {
        nextH = Math.max(24, Math.round(nextW / d.aspect));
      }
      onUpdateLayer(d.id, { width: nextW, height: nextH });
    }
  };

  const endDrag = (e) => {
    if (!dragRef.current) return;
    e.stopPropagation();
    dragRef.current = null;
    setSnapGuide({ v: false, h: false });
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 25,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Magnetic center snap guides (preview only) */}
      {interactive && snapGuide.v && (
        <div
          style={{
            position: 'absolute',
            left: Math.round(canvasWidth / 2),
            top: 0,
            bottom: 0,
            width: Math.max(2, Math.round(1.5 * uiScale)),
            backgroundColor: '#00E5FF',
            opacity: 0.85,
            pointerEvents: 'none',
            zIndex: 99,
          }}
        />
      )}
      {interactive && snapGuide.h && (
        <div
          style={{
            position: 'absolute',
            top: Math.round(canvasHeight / 2),
            left: 0,
            right: 0,
            height: Math.max(2, Math.round(1.5 * uiScale)),
            backgroundColor: '#00E5FF',
            opacity: 0.85,
            pointerEvents: 'none',
            zIndex: 99,
          }}
        />
      )}

      {layers.map((layer) => {
        if (layer.hidden) return null;
        const isSel = interactive && selectedLayerId === layer.id;
        const rot = Number(layer.rotation) || 0;
        const op = layer.opacity ?? 1;

        return (
          <div
            key={layer.id}
            onPointerDown={(e) => startDrag(e, layer, 'move')}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            style={{
              position: 'absolute',
              left: layer.x,
              top: layer.y,
              width: layer.width,
              height: layer.height,
              transform: rot ? `rotate(${rot}deg)` : undefined,
              transformOrigin: 'center center',
              opacity: op,
              pointerEvents: interactive ? 'auto' : 'none',
              cursor: interactive ? 'move' : 'default',
              userSelect: 'none',
              touchAction: 'none',
              boxSizing: 'border-box',
              outline: isSel
                ? `${Math.round(2.5 * uiScale)}px dashed #00E5FF`
                : interactive
                  ? 'none'
                  : 'none',
              outlineOffset: Math.round(3 * uiScale),
            }}
          >
            {/* LAYER TYPE 1: FREEFORM UPLOADED PHOTO / IMAGE */}
            {layer.type === 'image' && (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  overflow: 'hidden',
                  borderRadius:
                    layer.shape === 'circle'
                      ? '50%'
                      : layer.shape === 'rounded'
                        ? layer.borderRadius ?? 28
                        : 0,
                  border:
                    (layer.borderWidth || 0) > 0
                      ? `${layer.borderWidth}px solid ${layer.borderColor || '#00B5E2'}`
                      : 'none',
                  boxShadow: layer.shadow
                    ? '0 20px 46px rgba(0, 10, 28, 0.48)'
                    : 'none',
                  backgroundColor: layer.bgColor || 'transparent',
                  boxSizing: 'border-box',
                }}
              >
                <img
                  src={layer.src}
                  alt={layer.label || 'Imagen personalizada'}
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: layer.objectFit || 'cover',
                    display: 'block',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            )}

            {/* LAYER TYPE 2: FREEFORM CUSTOM TEXT / BADGE */}
            {layer.type === 'text' && (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent:
                    layer.textAlign === 'left'
                      ? 'flex-start'
                      : layer.textAlign === 'right'
                        ? 'flex-end'
                        : 'center',
                  textAlign: layer.textAlign || 'center',
                  padding: `${layer.paddingY ?? 12}px ${layer.paddingX ?? 20}px`,
                  borderRadius: layer.borderRadius ?? 16,
                  backgroundColor: layer.bgColor || 'transparent',
                  border:
                    (layer.borderWidth || 0) > 0
                      ? `${layer.borderWidth}px solid ${layer.borderColor || '#00B5E2'}`
                      : 'none',
                  boxShadow:
                    layer.shadow && layer.bgColor && layer.bgColor !== 'transparent'
                      ? '0 14px 32px rgba(0, 12, 32, 0.36)'
                      : 'none',
                  color: layer.color || '#FFFFFF',
                  fontFamily: FONT_MAP[layer.fontFamily] || FONTS.sans,
                  fontSize: layer.fontSize || 38,
                  fontWeight: layer.fontWeight || 800,
                  lineHeight: 1.15,
                  letterSpacing: layer.fontFamily === 'mono' ? '0.08em' : '-0.015em',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  boxSizing: 'border-box',
                  textShadow:
                    layer.shadow && (!layer.bgColor || layer.bgColor === 'transparent')
                      ? '0 4px 18px rgba(0, 0, 0, 0.65)'
                      : 'none',
                }}
              >
                {layer.text || 'Texto personalizado'}
              </div>
            )}

            {/* LAYER TYPE 3: FREEFORM SHAPE / PANEL / LINE */}
            {layer.type === 'shape' && (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius:
                    layer.shape === 'circle'
                      ? '50%'
                      : layer.shape === 'pill'
                        ? 9999
                        : layer.borderRadius ?? 20,
                  backgroundColor: layer.fillColor || '#00629B',
                  border:
                    (layer.borderWidth || 0) > 0
                      ? `${layer.borderWidth}px solid ${layer.borderColor || '#00B5E2'}`
                      : 'none',
                  boxShadow: layer.shadow ? '0 16px 36px rgba(0, 10, 28, 0.35)' : 'none',
                  boxSizing: 'border-box',
                }}
              />
            )}

            {/* Interactive Controls (ONLY rendered in live preview when selected) */}
            {isSel && (
              <>
                {/* Top floating info badge + quick delete */}
                <div
                  style={{
                    position: 'absolute',
                    top: -Math.round(32 * uiScale),
                    left: 0,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: Math.round(6 * uiScale),
                    padding: `${Math.round(3 * uiScale)}px ${Math.round(9 * uiScale)}px`,
                    borderRadius: Math.round(7 * uiScale),
                    backgroundColor: '#051124',
                    border: `${Math.max(1, Math.round(1.2 * uiScale))}px solid #00E5FF`,
                    color: '#FFFFFF',
                    fontFamily: FONTS.mono,
                    fontSize: Math.round(11 * uiScale),
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    pointerEvents: 'auto',
                    zIndex: 50,
                  }}
                >
                  <span>
                    {layer.label || (layer.type === 'image' ? 'Foto' : layer.type === 'text' ? 'Texto' : 'Forma')} ·{' '}
                    {layer.x},{layer.y}
                  </span>
                  {onDeleteLayer && (
                    <button
                      type="button"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        onDeleteLayer(layer.id);
                      }}
                      style={{
                        background: '#BA0C2F',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: Math.round(4 * uiScale),
                        padding: `0 ${Math.round(5 * uiScale)}px`,
                        fontSize: Math.round(11 * uiScale),
                        fontWeight: 800,
                        cursor: 'pointer',
                        lineHeight: 1.3,
                      }}
                      title="Eliminar elemento"
                    >
                      ×
                    </button>
                  )}
                </div>

                {/* Bottom-right resize handle */}
                <div
                  onPointerDown={(e) => startDrag(e, layer, 'resize')}
                  onPointerMove={handlePointerMove}
                  onPointerUp={endDrag}
                  onPointerCancel={endDrag}
                  style={{
                    position: 'absolute',
                    right: -Math.round(10 * uiScale),
                    bottom: -Math.round(10 * uiScale),
                    width: Math.round(20 * uiScale),
                    height: Math.round(20 * uiScale),
                    borderRadius: Math.round(5 * uiScale),
                    backgroundColor: '#00E5FF',
                    border: `${Math.round(2.5 * uiScale)}px solid #051124`,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
                    cursor: 'se-resize',
                    pointerEvents: 'auto',
                    zIndex: 51,
                  }}
                  title="Arrastra para cambiar el tamaño (Shift mantiene proporción)"
                />
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
