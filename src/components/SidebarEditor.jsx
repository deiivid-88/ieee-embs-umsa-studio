import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  BookMarked,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileCode2,
  FileSpreadsheet,
  FolderArchive,
  Grid2x2,
  ImagePlus,
  Layers,
  Move,
  Palette,
  Plus,
  Printer,
  QrCode,
  RotateCcw,
  Save,
  ShieldCheck,
  Shuffle,
  Sliders,
  Sparkles,
  Square,
  Trash2,
  Type,
  Upload,
  Users,
} from 'lucide-react';
import {
  BADGE_ROLES,
  BADGE_SIZES,
  BIOMEDICAL_MOTIFS,
  BOARD_2027,
  COLOR_PRESET_PALETTES,
  LOGO_KIT_ZIP_URL,
  PAPER_FORMATS_LANDSCAPE,
  PAPER_FORMATS_PORTRAIT,
  SCHEDULE_BLOCK_TYPES,
  SCHEDULE_FORMATS,
  SOCIAL_FORMATS,
  VIDEO_OVERLAY_FORMATS,
} from '../brand/theme';
import { SAMPLE_BADGES_CSV, SAMPLE_CERTIFICATES_CSV } from '../brand/defaultData';
import {
  downloadCsvSample,
  mapBadgeCsvRow,
  mapCertificateCsvRow,
  parseCsvRecords,
} from '../brand/csvUtils';
import { DESIGN_STYLES, VISUAL_ARTWORKS } from '../brand/DynamicVisuals';
import { buildEmailSignatureHtml } from '../templates/docs/EmailSignatureTemplate';
import {
  HIGHLIGHT_ICON_OPTIONS,
  IG_HIGHLIGHTS_PRESETS,
} from '../templates/social/HighlightsVcardTemplate';

const inputCls =
  'w-full rounded-lg bg-[#0d1b33] border border-slate-700/70 px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00B5E2] transition-colors';
const labelCls =
  'block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5';
const sectionCls =
  'p-3.5 rounded-xl bg-[#0c182d] border border-slate-800/90 space-y-3';

function Field({ label, children }) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsText(file, 'UTF-8');
  });
}

export default function SidebarEditor({
  activeTemplate,
  data,
  onChangeData,
  media,
  onChangeMedia,
  styleConfig,
  onChangeStyle,
  presets,
  onSavePreset,
  onLoadPreset,
  onDeletePreset,
  onResetTemplate,
  onResetSection,
  onPrint,
  onPrintBatch,
  onExportLetterheadStrip,
  onExportOfficeKit,
  onExportAllCarouselSlides,
  onExportBoard2027Pack,
  onExportAllHighlights,
  onExportAllVcards,
  onExportBatchPngs,
  cloudUser,
  onUploadCloudMedia,
  onDeleteCloudMedia,
  onSaveTemplateDefaultsToCloud,
  canvasDims,
  selectedLayerId,
  onSelectLayer,
  onAddFreeformPhoto,
  onOpenLogoKit,
  isExporting,
  theme,
}) {
  const supportsBatchCsv =
    activeTemplate.id === 'doc-certificate' || activeTemplate.id === 'event-badge';

  const [tab, setTab] = useState('content');
  const [presetName, setPresetName] = useState('');
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [showRawHtml, setShowRawHtml] = useState(false);
  const [confirmResetAll, setConfirmResetAll] = useState(false);

  // Reset from Lote CSV tab when switching to a template that doesn't support CSV batch
  useEffect(() => {
    if (tab === 'batch' && !supportsBatchCsv) {
      setTab('content');
    }
  }, [tab, supportsBatchCsv]);

  const patch = (updates) => onChangeData({ ...data, ...updates });

  const parsedBatchRows = useMemo(() => {
    if (!supportsBatchCsv) return [];
    return parseCsvRecords(data.batchCsvText || '');
  }, [supportsBatchCsv, data.batchCsvText]);

  const mappedBatchItems = useMemo(() => {
    if (!supportsBatchCsv) return [];
    if (activeTemplate.id === 'doc-certificate') {
      return parsedBatchRows.map((row, idx) => mapCertificateCsvRow(row, data, idx));
    }
    if (activeTemplate.id === 'event-badge') {
      return parsedBatchRows.map((row, idx) => mapBadgeCsvRow(row, data, idx));
    }
    return [];
  }, [supportsBatchCsv, activeTemplate.id, parsedBatchRows, data]);

  const activeBatchIdx = Math.min(
    Math.max(0, data.batchActiveRow || 0),
    Math.max(0, mappedBatchItems.length - 1)
  );
  const badgeSheetPages = Math.max(1, Math.ceil(mappedBatchItems.length / 4));

  const handleSingleImageUpload = async (e, fieldKey) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (cloudUser && onUploadCloudMedia) {
      await onUploadCloudMedia(file, fieldKey, fieldKey === 'customArtwork' ? 'customArtwork' : 'photo', file.name);
      e.target.value = '';
      return;
    }
    const dataUrl = await readFileAsDataUrl(file);
    onChangeMedia({ ...media, [fieldKey]: dataUrl });
    e.target.value = '';
  };

  const handleMultiLogoUpload = async (e, listKey) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    if (cloudUser && onUploadCloudMedia) {
      const prefix = listKey === 'coLogos' ? 'co' : 'sponsor';
      const kind = listKey === 'coLogos' ? 'coLogo' : 'sponsorLogo';
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        await onUploadCloudMedia(f, `${prefix}:${Date.now()}-${i}`, kind, f.name.replace(/\.[^.]+$/, ''));
      }
      e.target.value = '';
      return;
    }
    const added = await Promise.all(
      files.map(async (f, i) => ({
        id: `${Date.now()}-${i}`,
        name: f.name.replace(/\.[^.]+$/, ''),
        dataUrl: await readFileAsDataUrl(f),
      }))
    );
    onChangeMedia({ ...media, [listKey]: [...(media[listKey] || []), ...added] });
    e.target.value = '';
  };

  const handleSignatureUpload = async (e, index) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (cloudUser && onUploadCloudMedia) {
      await onUploadCloudMedia(file, `sig:${index}`, 'signature', `Firma #${index + 1}`);
      e.target.value = '';
      return;
    }
    const dataUrl = await readFileAsDataUrl(file);
    const next = [...(media.signatures || [null, null, null])];
    next[index] = dataUrl;
    onChangeMedia({ ...media, signatures: next });
    e.target.value = '';
  };

  const handleBoardPhotoUpload = async (e, memberId) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (cloudUser && onUploadCloudMedia) {
      await onUploadCloudMedia(file, `board:${memberId}`, 'board', memberId);
      e.target.value = '';
      return;
    }
    const dataUrl = await readFileAsDataUrl(file);
    onChangeMedia({
      ...media,
      boardPhotos: { ...(media.boardPhotos || {}), [memberId]: dataUrl },
    });
    e.target.value = '';
  };

  const handleCsvFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await readFileAsText(file);
    patch({
      batchCsvText: text,
      batchEnabled: true,
      batchActiveRow: 0,
    });
    e.target.value = '';
  };

  const handleCopyEmailHtml = async () => {
    const html = buildEmailSignatureHtml(data, data.logoPublicUrl, styleConfig.designStyle || 'cinematic');
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        const htmlBlob = new Blob([html], { type: 'text/html' });
        const textBlob = new Blob([html], { type: 'text/plain' });
        await navigator.clipboard.write([
          new window.ClipboardItem({
            'text/html': htmlBlob,
            'text/plain': textBlob,
          }),
        ]);
      } else {
        await navigator.clipboard.writeText(html);
      }
      setCopiedHtml(true);
      setTimeout(() => setCopiedHtml(false), 2600);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = html;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedHtml(true);
      setTimeout(() => setCopiedHtml(false), 2600);
    }
  };

  const maxMotifOpacity =
    activeTemplate.id === 'doc-letterhead' ||
    activeTemplate.id === 'doc-certificate' ||
    activeTemplate.id === 'doc-sponsor-dossier'
      ? 0.055
      : styleConfig.motif === 'christmas-snowflakes'
        ? theme.isDark
          ? 0.24
          : 0.16
        : theme.isDark
          ? 0.14
          : 0.1;

  const formatOptions = (() => {
    if (['social-event', 'social-speaker', 'social-board', 'social-carousel'].includes(activeTemplate.id)) {
      return Object.values(SOCIAL_FORMATS);
    }
    if (activeTemplate.id === 'social-highlights-vcard' && data.mode === 'vcard') {
      return Object.values(SOCIAL_FORMATS);
    }
    if (activeTemplate.id === 'event-schedule') {
      return Object.values(SCHEDULE_FORMATS);
    }
    if (activeTemplate.id === 'video-overlay') {
      return Object.values(VIDEO_OVERLAY_FORMATS);
    }
    if (activeTemplate.id === 'doc-letterhead' || activeTemplate.id === 'doc-sponsor-dossier') {
      return Object.values(PAPER_FORMATS_PORTRAIT);
    }
    if (activeTemplate.id === 'doc-certificate') {
      return Object.values(PAPER_FORMATS_LANDSCAPE);
    }
    return null;
  })();

  const templatePresets = presets.filter((p) => p.templateId === activeTemplate.id);

  // Carousel slide helpers
  const slides = data.slides || [];
  const activeSlideIdx = Math.min(Math.max(0, data.activeSlideIndex || 0), Math.max(0, slides.length - 1));
  const activeSlide = slides[activeSlideIdx];

  const updateActiveSlide = (updates) => {
    const next = slides.map((s, idx) => (idx === activeSlideIdx ? { ...s, ...updates } : s));
    patch({ slides: next });
  };

  const addCarouselSlide = (type = 'contenido') => {
    const newSlide = {
      id: `slide-${Date.now()}`,
      type,
      kicker: type === 'efemeride' ? 'EFEMÉRIDE DE SALUD' : 'PUNTO CLAVE',
      title: type === 'efemeride' ? 'Día Internacional de la Ingeniería Biomédica' : 'Nuevo bloque de contenido',
      body: 'Describe aquí la idea técnica o hallazgo científico con claridad institucional.',
      bullets: type === 'contenido' ? ['Idea principal verificada', 'Aplicación en salud / biomédica'] : [],
      highlightStat: '',
      highlightLabel: '',
      dateDay: '15',
      dateMonth: 'OCT',
    };
    const next = [...slides, newSlide];
    patch({ slides: next, activeSlideIndex: next.length - 1 });
  };

  const duplicateActiveSlide = () => {
    if (!activeSlide) return;
    const clone = { ...activeSlide, id: `slide-${Date.now()}` };
    const next = [...slides.slice(0, activeSlideIdx + 1), clone, ...slides.slice(activeSlideIdx + 1)];
    patch({ slides: next, activeSlideIndex: activeSlideIdx + 1 });
  };

  const moveCarouselSlide = (delta) => {
    const target = activeSlideIdx + delta;
    if (target < 0 || target >= slides.length) return;
    const next = [...slides];
    const [moved] = next.splice(activeSlideIdx, 1);
    next.splice(target, 0, moved);
    patch({ slides: next, activeSlideIndex: target });
  };

  const deleteActiveSlide = () => {
    if (slides.length <= 1) return;
    const next = slides.filter((_, idx) => idx !== activeSlideIdx);
    patch({ slides: next, activeSlideIndex: Math.max(0, activeSlideIdx - 1) });
  };

  // Schedule item helpers
  const scheduleItems = data.items || [];
  const updateScheduleItem = (idx, updates) => {
    const next = scheduleItems.map((it, i) => (i === idx ? { ...it, ...updates } : it));
    patch({ items: next });
  };
  const addScheduleItem = () => {
    patch({
      items: [
        ...scheduleItems,
        {
          id: `s-${Date.now()}`,
          time: '17:30 – 18:30',
          type: 'Ponencia',
          title: 'Nueva actividad académica',
          speaker: 'Ponente / Institución',
          room: 'Auditorio A',
        },
      ],
    });
  };
  const moveScheduleItem = (idx, delta) => {
    const target = idx + delta;
    if (target < 0 || target >= scheduleItems.length) return;
    const next = [...scheduleItems];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    patch({ items: next });
  };
  const deleteScheduleItem = (idx) => {
    if (scheduleItems.length <= 1) return;
    patch({ items: scheduleItems.filter((_, i) => i !== idx) });
  };

  const customLayers = styleConfig.layers || [];
  const selectedLayer = customLayers.find((l) => l.id === selectedLayerId) || null;
  const colorOverrides = styleConfig.colorOverrides || {};
  const layoutShift = styleConfig.layoutShift || { x: 0, y: 0, scale: 1 };

  const updateLayers = (nextLayers) => onChangeStyle({ ...styleConfig, layers: nextLayers });

  const updateLayerById = (id, updates) => {
    updateLayers(customLayers.map((l) => (l.id === id ? { ...l, ...updates } : l)));
  };

  const handleAddTextLayer = () => {
    const cw = canvasDims?.width || 1080;
    const ch = canvasDims?.height || 1350;
    const w = Math.min(540, Math.round(cw * 0.56));
    const h = 110;
    const newLayer = {
      id: `layer-txt-${Date.now()}`,
      type: 'text',
      label: 'Texto libre',
      x: Math.round((cw - w) / 2),
      y: Math.round((ch - h) / 2),
      width: w,
      height: h,
      rotation: 0,
      opacity: 1,
      text: 'NUEVO TEXTO',
      fontSize: 44,
      fontWeight: 800,
      fontFamily: 'sans',
      color: '#FFFFFF',
      bgColor: '#7B2377',
      borderColor: '#00B5E2',
      borderWidth: 2,
      borderRadius: 18,
      textAlign: 'center',
      paddingX: 24,
      paddingY: 14,
      shadow: true,
    };
    updateLayers([...customLayers, newLayer]);
    if (onSelectLayer) onSelectLayer(newLayer.id);
  };

  const handleAddShapeLayer = (shapeKind = 'rect') => {
    const cw = canvasDims?.width || 1080;
    const ch = canvasDims?.height || 1350;
    const w = shapeKind === 'circle' ? 240 : 380;
    const h = shapeKind === 'circle' ? 240 : shapeKind === 'pill' ? 84 : 200;
    const newLayer = {
      id: `layer-shp-${Date.now()}`,
      type: 'shape',
      label: shapeKind === 'circle' ? 'Círculo' : shapeKind === 'pill' ? 'Píldora' : 'Panel',
      shape: shapeKind,
      x: Math.round((cw - w) / 2),
      y: Math.round((ch - h) / 2),
      width: w,
      height: h,
      rotation: 0,
      opacity: 0.9,
      fillColor: '#00629B',
      borderColor: '#00B5E2',
      borderWidth: 2,
      borderRadius: 24,
      shadow: true,
    };
    updateLayers([...customLayers, newLayer]);
    if (onSelectLayer) onSelectLayer(newLayer.id);
  };

  const handleFreeformPhotoFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (onAddFreeformPhoto) {
      await onAddFreeformPhoto(file);
    } else {
      const dataUrl = await readFileAsDataUrl(file);
      const cw = canvasDims?.width || 1080;
      const ch = canvasDims?.height || 1350;
      const size = Math.min(380, Math.round(cw * 0.36));
      const newLayer = {
        id: `layer-img-${Date.now()}`,
        type: 'image',
        label: file.name.replace(/\.[^.]+$/, '').slice(0, 20) || 'Foto',
        src: dataUrl,
        shape: 'rounded',
        objectFit: 'cover',
        x: Math.round((cw - size) / 2),
        y: Math.round((ch - size) / 2),
        width: size,
        height: size,
        rotation: 0,
        opacity: 1,
        borderColor: '#00B5E2',
        borderWidth: 4,
        borderRadius: 28,
        shadow: true,
      };
      updateLayers([...customLayers, newLayer]);
      if (onSelectLayer) onSelectLayer(newLayer.id);
    }
    e.target.value = '';
  };

  const moveLayerOrder = (idx, delta) => {
    const target = idx + delta;
    if (target < 0 || target >= customLayers.length) return;
    const next = [...customLayers];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    updateLayers(next);
  };

  const duplicateLayer = (layer) => {
    const clone = {
      ...layer,
      id: `layer-dup-${Date.now()}`,
      x: (layer.x || 0) + 32,
      y: (layer.y || 0) + 32,
    };
    updateLayers([...customLayers, clone]);
    if (onSelectLayer) onSelectLayer(clone.id);
  };

  const deleteLayerById = (id) => {
    updateLayers(customLayers.filter((l) => l.id !== id));
    if (selectedLayerId === id && onSelectLayer) onSelectLayer(null);
  };

  const updateColorOverride = (key, value) => {
    const next = { ...colorOverrides };
    if (!value) delete next[key];
    else next[key] = value;
    onChangeStyle({ ...styleConfig, colorOverrides: next });
  };

  const tabItems = supportsBatchCsv
    ? [
        { id: 'content', label: 'Texto', icon: Layers },
        { id: 'customize', label: 'Libre', icon: Palette },
        { id: 'batch', label: 'CSV', icon: FileSpreadsheet },
        { id: 'media', label: 'Medios', icon: ImagePlus },
        { id: 'style', label: 'Estilo', icon: Sliders },
      ]
    : [
        { id: 'content', label: 'Contenido', icon: Layers },
        { id: 'customize', label: 'Libre', icon: Palette },
        { id: 'media', label: 'Medios', icon: ImagePlus },
        { id: 'style', label: 'Estilo', icon: Sliders },
      ];

  return (
    <aside className="w-[368px] shrink-0 bg-[#071122] border-r border-slate-800/90 flex flex-col h-full overflow-hidden">
      {/* Sidebar Tabs */}
      <div
        className={`grid ${
          supportsBatchCsv ? 'grid-cols-5' : 'grid-cols-4'
        } border-b border-slate-800/90 bg-[#09162b] p-1.5 gap-1`}
      >
        {tabItems.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          const isBatchTab = t.id === 'batch';
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`flex items-center justify-center gap-1 py-2 px-1.5 rounded-lg text-[11px] font-semibold transition-all whitespace-nowrap ${
                active
                  ? isBatchTab
                    ? 'bg-[#7B2377] text-white shadow-sm'
                    : 'bg-[#00629B] text-white shadow-sm'
                  : isBatchTab && data.batchEnabled
                    ? 'bg-[#7B2377]/25 text-[#F5D8F4] border border-[#C96BC5]/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Icon size={13} className="shrink-0" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Scrollable Editor Body */}
      <div className="flex-1 overflow-y-auto studio-scroll p-3.5 space-y-3.5">
        {/* ================= TAB: PERSONALIZAR LIBRE (FOTOS, TEXTOS, FORMAS, COLORES, POSICIÓN) ================= */}
        {tab === 'customize' && (
          <>
            {/* Add Freeform Draggable Elements */}
            <div className={sectionCls}>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                  <Move size={13} /> Elementos Arrastrables en Lienzo
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400">
                    {customLayers.length} {customLayers.length === 1 ? 'capa' : 'capas'}
                  </span>
                  {customLayers.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        updateLayers([]);
                        if (onSelectLayer) onSelectLayer(null);
                      }}
                      className="text-[10px] text-red-400 hover:text-red-300 underline"
                    >
                      Limpiar
                    </button>
                  )}
                </div>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Agrega fotos extra, textos o formas y <strong>arrástralos directamente sobre el diseño</strong> (usa la esquina azul para cambiar tamaño).
              </p>

              <div className="grid grid-cols-3 gap-1.5">
                <label className="flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl bg-gradient-to-br from-[#00629B] to-[#004A78] hover:brightness-110 text-[11px] font-bold text-white cursor-pointer shadow text-center">
                  <ImagePlus size={15} />
                  <span>+ Foto</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFreeformPhotoFile}
                  />
                </label>
                <button
                  type="button"
                  onClick={handleAddTextLayer}
                  className="flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl bg-gradient-to-br from-[#7B2377] to-[#591856] hover:brightness-110 text-[11px] font-bold text-white shadow"
                >
                  <Type size={15} />
                  <span>+ Texto</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAddShapeLayer('rect')}
                  className="flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl bg-[#0d1d38] hover:bg-slate-800 border border-slate-700 text-[11px] font-bold text-slate-100"
                >
                  <Square size={15} className="text-[#00B5E2]" />
                  <span>+ Forma</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onOpenLogoKit && onOpenLogoKit()}
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-[#091529] hover:bg-slate-800 border border-[#00629B]/60 text-[11px] font-bold text-[#9BE9FF] transition-colors"
                  title="Explorar e insertar cualquiera de los 13 logos oficiales"
                >
                  <Plus size={12} />
                  <span>Logo oficial (13)</span>
                </button>
                <a
                  href={LOGO_KIT_ZIP_URL}
                  download="ieee-embs-umsa-logos-oficiales.zip"
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-[#091529] hover:bg-slate-800 border border-slate-700 text-[11px] font-bold text-slate-200 transition-colors"
                  title="Descargar los 13 logos oficiales IEEE EMBS UMSA en un archivo .ZIP"
                >
                  <FolderArchive size={12} className="text-[#C96BC5]" />
                  <span>Logos (.ZIP)</span>
                </a>
              </div>

              {customLayers.length > 0 && (
                <div className="space-y-1.5 pt-1 max-h-44 overflow-y-auto studio-scroll pr-1">
                  {customLayers.map((layer, idx) => {
                    const isSel = selectedLayerId === layer.id;
                    return (
                      <div
                        key={layer.id}
                        onClick={() => onSelectLayer && onSelectLayer(layer.id)}
                        className={`flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg border cursor-pointer text-[11px] ${
                          isSel
                            ? 'bg-[#00629B]/35 border-[#00B5E2] text-white'
                            : 'bg-[#091529] border-slate-800 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        <span className="truncate font-semibold flex-1">
                          {layer.type === 'image' ? 'IMG' : layer.type === 'text' ? 'TXT' : 'SHP'} ·{' '}
                          {layer.type === 'text' ? (layer.text || 'Texto').slice(0, 18) : layer.label}
                        </span>
                        <div className="flex items-center gap-0.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            onClick={() => updateLayerById(layer.id, { hidden: !layer.hidden })}
                            className="p-1 rounded hover:bg-slate-700 text-slate-400 hover:text-white"
                            title={layer.hidden ? 'Mostrar' : 'Ocultar'}
                          >
                            {layer.hidden ? <EyeOff size={12} /> : <Eye size={12} />}
                          </button>
                          <button
                            type="button"
                            onClick={() => moveLayerOrder(idx, -1)}
                            disabled={idx === 0}
                            className="p-1 rounded hover:bg-slate-700 text-slate-400 disabled:opacity-30"
                            title="Enviar atrás"
                          >
                            <ArrowDown size={11} />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveLayerOrder(idx, 1)}
                            disabled={idx === customLayers.length - 1}
                            className="p-1 rounded hover:bg-slate-700 text-slate-400 disabled:opacity-30"
                            title="Traer adelante"
                          >
                            <ArrowUp size={11} />
                          </button>
                          <button
                            type="button"
                            onClick={() => duplicateLayer(layer)}
                            className="p-1 rounded hover:bg-slate-700 text-slate-400 hover:text-white"
                            title="Duplicar"
                          >
                            <Copy size={11} />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteLayerById(layer.id)}
                            className="p-1 rounded hover:bg-red-900/60 text-red-400"
                            title="Eliminar"
                          >
                            <Trash2 size={11} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Selected Layer Inspector */}
            {selectedLayer && (
              <div className={`${sectionCls} border-[#00B5E2]/60`}>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                    Editando: {selectedLayer.label || selectedLayer.type}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const cw = canvasDims?.width || 1080;
                      const ch = canvasDims?.height || 1350;
                      updateLayerById(selectedLayer.id, {
                        x: Math.round((cw - selectedLayer.width) / 2),
                        y: Math.round((ch - selectedLayer.height) / 2),
                      });
                    }}
                    className="text-[10.5px] font-semibold text-[#9BE9FF] hover:underline"
                  >
                    Centrar
                  </button>
                </div>

                {selectedLayer.type === 'text' && (
                  <>
                    <Field label="Contenido del texto">
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={selectedLayer.text || ''}
                        onChange={(e) => updateLayerById(selectedLayer.id, { text: e.target.value })}
                      />
                    </Field>
                    <div className="grid grid-cols-2 gap-2">
                      <Field label="Tipografía">
                        <select
                          className={inputCls}
                          value={selectedLayer.fontFamily || 'sans'}
                          onChange={(e) => updateLayerById(selectedLayer.id, { fontFamily: e.target.value })}
                        >
                          <option value="sans">Open Sans (Moderna)</option>
                          <option value="serif">Libre Caslon (Gala)</option>
                          <option value="mono">IBM Plex Mono (Tech)</option>
                        </select>
                      </Field>
                      <Field label={`Tamaño (${selectedLayer.fontSize || 44}px)`}>
                        <input
                          type="number"
                          min="14"
                          max="160"
                          className={inputCls}
                          value={selectedLayer.fontSize || 44}
                          onChange={(e) =>
                            updateLayerById(selectedLayer.id, { fontSize: Math.max(12, Number(e.target.value) || 32) })
                          }
                        />
                      </Field>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Field label="Color texto">
                        <div className="flex items-center gap-1.5">
                          <input
                            type="color"
                            value={selectedLayer.color || '#FFFFFF'}
                            onChange={(e) => updateLayerById(selectedLayer.id, { color: e.target.value })}
                            className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
                          />
                          <input
                            className={`${inputCls} font-mono`}
                            value={selectedLayer.color || '#FFFFFF'}
                            onChange={(e) => updateLayerById(selectedLayer.id, { color: e.target.value })}
                          />
                        </div>
                      </Field>
                      <Field label="Fondo etiqueta">
                        <div className="flex items-center gap-1.5">
                          <input
                            type="color"
                            value={
                              selectedLayer.bgColor && selectedLayer.bgColor !== 'transparent'
                                ? selectedLayer.bgColor
                                : '#7B2377'
                            }
                            onChange={(e) => updateLayerById(selectedLayer.id, { bgColor: e.target.value })}
                            className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateLayerById(selectedLayer.id, {
                                bgColor: selectedLayer.bgColor === 'transparent' ? '#7B2377' : 'transparent',
                              })
                            }
                            className="flex-1 py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10.5px] font-semibold text-slate-200"
                          >
                            {selectedLayer.bgColor === 'transparent' ? 'Sin fondo' : 'Quitar fondo'}
                          </button>
                        </div>
                      </Field>
                    </div>
                  </>
                )}

                {selectedLayer.type === 'image' && (
                  <>
                    <Field label="Recorte de foto">
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { id: 'rect', label: 'Recto' },
                          { id: 'rounded', label: 'Redondeado' },
                          { id: 'circle', label: 'Circular' },
                        ].map((sh) => (
                          <button
                            key={sh.id}
                            type="button"
                            onClick={() => updateLayerById(selectedLayer.id, { shape: sh.id })}
                            className={`py-1.5 rounded-lg text-[11px] font-semibold border ${
                              (selectedLayer.shape || 'rounded') === sh.id
                                ? 'bg-[#00629B] border-[#00B5E2] text-white'
                                : 'bg-[#0d1b33] border-slate-700 text-slate-300'
                            }`}
                          >
                            {sh.label}
                          </button>
                        ))}
                      </div>
                    </Field>
                    <div className="grid grid-cols-2 gap-2">
                      <Field label="Ajuste imagen">
                        <select
                          className={inputCls}
                          value={selectedLayer.objectFit || 'cover'}
                          onChange={(e) => updateLayerById(selectedLayer.id, { objectFit: e.target.value })}
                        >
                          <option value="cover">Llenar (Cover)</option>
                          <option value="contain">Completa (Sin corte)</option>
                        </select>
                      </Field>
                      <Field label="Borde (px / color)">
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            min="0"
                            max="20"
                            className="w-14 rounded-lg bg-[#0d1b33] border border-slate-700 px-2 py-1.5 text-xs text-white"
                            value={selectedLayer.borderWidth ?? 0}
                            onChange={(e) =>
                              updateLayerById(selectedLayer.id, { borderWidth: Math.max(0, Number(e.target.value) || 0) })
                            }
                          />
                          <input
                            type="color"
                            value={selectedLayer.borderColor || '#00B5E2'}
                            onChange={(e) => updateLayerById(selectedLayer.id, { borderColor: e.target.value })}
                            className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
                          />
                        </div>
                      </Field>
                    </div>
                  </>
                )}

                {selectedLayer.type === 'shape' && (
                  <>
                    <Field label="Tipo de forma">
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { id: 'rect', label: 'Rectángulo' },
                          { id: 'circle', label: 'Círculo' },
                          { id: 'pill', label: 'Píldora' },
                        ].map((sh) => (
                          <button
                            key={sh.id}
                            type="button"
                            onClick={() => updateLayerById(selectedLayer.id, { shape: sh.id })}
                            className={`py-1.5 rounded-lg text-[11px] font-semibold border ${
                              (selectedLayer.shape || 'rect') === sh.id
                                ? 'bg-[#00629B] border-[#00B5E2] text-white'
                                : 'bg-[#0d1b33] border-slate-700 text-slate-300'
                            }`}
                          >
                            {sh.label}
                          </button>
                        ))}
                      </div>
                    </Field>
                    <div className="grid grid-cols-2 gap-2">
                      <Field label="Color relleno">
                        <div className="flex items-center gap-1.5">
                          <input
                            type="color"
                            value={selectedLayer.fillColor || '#00629B'}
                            onChange={(e) => updateLayerById(selectedLayer.id, { fillColor: e.target.value })}
                            className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
                          />
                          <input
                            className={`${inputCls} font-mono`}
                            value={selectedLayer.fillColor || '#00629B'}
                            onChange={(e) => updateLayerById(selectedLayer.id, { fillColor: e.target.value })}
                          />
                        </div>
                      </Field>
                      <Field label="Borde (px / color)">
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            min="0"
                            max="20"
                            className="w-14 rounded-lg bg-[#0d1b33] border border-slate-700 px-2 py-1.5 text-xs text-white"
                            value={selectedLayer.borderWidth ?? 2}
                            onChange={(e) =>
                              updateLayerById(selectedLayer.id, { borderWidth: Math.max(0, Number(e.target.value) || 0) })
                            }
                          />
                          <input
                            type="color"
                            value={selectedLayer.borderColor || '#00B5E2'}
                            onChange={(e) => updateLayerById(selectedLayer.id, { borderColor: e.target.value })}
                            className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
                          />
                        </div>
                      </Field>
                    </div>
                  </>
                )}

                {/* Shared Geometry Controls (X, Y, W, H, Rotation, Opacity) */}
                <div className="grid grid-cols-4 gap-1.5">
                  <Field label="X">
                    <input
                      type="number"
                      className={`${inputCls} px-2`}
                      value={selectedLayer.x}
                      onChange={(e) => updateLayerById(selectedLayer.id, { x: Number(e.target.value) || 0 })}
                    />
                  </Field>
                  <Field label="Y">
                    <input
                      type="number"
                      className={`${inputCls} px-2`}
                      value={selectedLayer.y}
                      onChange={(e) => updateLayerById(selectedLayer.id, { y: Number(e.target.value) || 0 })}
                    />
                  </Field>
                  <Field label="Ancho">
                    <input
                      type="number"
                      className={`${inputCls} px-2`}
                      value={selectedLayer.width}
                      onChange={(e) => updateLayerById(selectedLayer.id, { width: Math.max(30, Number(e.target.value) || 100) })}
                    />
                  </Field>
                  <Field label="Alto">
                    <input
                      type="number"
                      className={`${inputCls} px-2`}
                      value={selectedLayer.height}
                      onChange={(e) => updateLayerById(selectedLayer.id, { height: Math.max(20, Number(e.target.value) || 80) })}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Field label={`Rotación (${selectedLayer.rotation || 0}°)`}>
                    <input
                      type="range"
                      min="-180"
                      max="180"
                      step="1"
                      value={selectedLayer.rotation || 0}
                      onChange={(e) => updateLayerById(selectedLayer.id, { rotation: Number(e.target.value) })}
                      className="w-full accent-[#00B5E2]"
                    />
                  </Field>
                  <Field label={`Opacidad (${Math.round((selectedLayer.opacity ?? 1) * 100)}%)`}>
                    <input
                      type="range"
                      min="0.1"
                      max="1"
                      step="0.05"
                      value={selectedLayer.opacity ?? 1}
                      onChange={(e) => updateLayerById(selectedLayer.id, { opacity: Number(e.target.value) })}
                      className="w-full accent-[#7B2377]"
                    />
                  </Field>
                </div>

                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(selectedLayer.shadow)}
                    onChange={(e) => updateLayerById(selectedLayer.id, { shadow: e.target.checked })}
                    className="accent-[#00B5E2]"
                  />
                  Sombra con profundidad
                </label>
              </div>
            )}

            {/* Manual Color Customizer */}
            <div className={sectionCls}>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C96BC5]">
                  <Palette size={13} /> Colores Manuales
                </span>
                {Object.keys(colorOverrides).length > 0 && (
                  <button
                    type="button"
                    onClick={() => onChangeStyle({ ...styleConfig, colorOverrides: {} })}
                    className="text-[10.5px] text-slate-400 hover:text-white underline"
                  >
                    Restablecer IEEE
                  </button>
                )}
              </div>

              {/* 6 Curated Quick Palettes */}
              <div className="grid grid-cols-2 gap-1.5">
                {COLOR_PRESET_PALETTES.map((pal) => (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => onChangeStyle({ ...styleConfig, colorOverrides: { ...pal.overrides } })}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#091529] hover:bg-slate-800 border border-slate-800 hover:border-slate-600 text-[11px] font-semibold text-slate-200"
                  >
                    <span className="truncate">{pal.label}</span>
                    <span className="flex items-center gap-0.5 shrink-0">
                      {pal.swatches.slice(0, 3).map((hex, i) => (
                        <span
                          key={i}
                          className="w-2.5 h-2.5 rounded-full border border-white/25"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>
                  </button>
                ))}
              </div>

              {/* Individual Free Color Pickers */}
              <div className="space-y-2 pt-1">
                {[
                  { key: 'bgCanvas', label: 'Fondo principal', fallback: theme.bgCanvas },
                  { key: 'accentPrimary', label: 'Acento primario', fallback: theme.accentPrimary },
                  { key: 'accentSecondary', label: 'Acento secundario', fallback: theme.accentEmbs },
                  { key: 'textPrimary', label: 'Color titulares', fallback: theme.textPrimary },
                  { key: 'surfaceTint', label: 'Color tarjetas', fallback: theme.isDark ? '#0B1F3D' : '#FFFFFF' },
                ].map((item) => {
                  const val = colorOverrides[item.key] || '';
                  return (
                    <div key={item.key} className="flex items-center justify-between gap-2 bg-[#091529] px-2.5 py-1.5 rounded-lg border border-slate-800">
                      <span className="text-[11px] font-medium text-slate-300">{item.label}</span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={val || (item.fallback?.startsWith('#') ? item.fallback : '#00629B')}
                          onChange={(e) => updateColorOverride(item.key, e.target.value)}
                          className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer"
                        />
                        <span className="font-mono text-[10.5px] text-slate-400 w-16">
                          {val || 'Auto'}
                        </span>
                        {val && (
                          <button
                            type="button"
                            onClick={() => updateColorOverride(item.key, '')}
                            className="text-slate-500 hover:text-red-400 text-xs px-1"
                            title="Volver a automático"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Move / Scale Base Template Content */}
            <div className={sectionCls}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Posición del Diseño Base
                </span>
                {(layoutShift.x !== 0 || layoutShift.y !== 0 || (layoutShift.scale ?? 1) !== 1) && (
                  <button
                    type="button"
                    onClick={() => onChangeStyle({ ...styleConfig, layoutShift: { x: 0, y: 0, scale: 1 } })}
                    className="text-[10.5px] text-[#00B5E2] hover:underline"
                  >
                    Centrar
                  </button>
                )}
              </div>
              <Field label={`Desplazar horizontal (${layoutShift.x || 0} px)`}>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  step="2"
                  value={layoutShift.x || 0}
                  onChange={(e) =>
                    onChangeStyle({
                      ...styleConfig,
                      layoutShift: { ...layoutShift, x: Number(e.target.value) },
                    })
                  }
                  className="w-full accent-[#00B5E2]"
                />
              </Field>
              <Field label={`Desplazar vertical (${layoutShift.y || 0} px)`}>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  step="2"
                  value={layoutShift.y || 0}
                  onChange={(e) =>
                    onChangeStyle({
                      ...styleConfig,
                      layoutShift: { ...layoutShift, y: Number(e.target.value) },
                    })
                  }
                  className="w-full accent-[#00B5E2]"
                />
              </Field>
              <Field label={`Escala del contenido (${Math.round((layoutShift.scale ?? 1) * 100)}%)`}>
                <input
                  type="range"
                  min="0.75"
                  max="1.2"
                  step="0.01"
                  value={layoutShift.scale ?? 1}
                  onChange={(e) =>
                    onChangeStyle({
                      ...styleConfig,
                      layoutShift: { ...layoutShift, scale: Number(e.target.value) },
                    })
                  }
                  className="w-full accent-[#7B2377]"
                />
              </Field>
            </div>
          </>
        )}

        {/* ================= TAB: LOTE CSV (CERTIFICADOS Y CREDENCIALES) ================= */}
        {tab === 'batch' && supportsBatchCsv && (
          <>
            <div className={sectionCls}>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C96BC5]">
                  <FileSpreadsheet size={14} /> Lote CSV ·{' '}
                  {activeTemplate.id === 'doc-certificate' ? 'Certificados' : 'Credenciales'}
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(data.batchEnabled)}
                    onChange={(e) => patch({ batchEnabled: e.target.checked })}
                    className="accent-[#7B2377]"
                  />
                  <span>{data.batchEnabled ? 'Lote ON' : 'Lote OFF'}</span>
                </label>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                {activeTemplate.id === 'doc-certificate' ? (
                  <>
                    Columnas aceptadas:{' '}
                    <code className="text-[#00B5E2]">nombre,rol,horas,codigo_verificacion</code>{' '}
                    (admite coma o punto y coma desde Excel).
                  </>
                ) : (
                  <>
                    Columnas aceptadas:{' '}
                    <code className="text-[#00B5E2]">nombre,apellido,rol,afiliacion,qr_url</code>{' '}
                    (pre-cargado con la <strong>Directiva Electa 2027</strong>).
                  </>
                )}
              </p>

              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-[#00629B] hover:bg-[#0076ba] text-[11px] font-semibold text-white cursor-pointer">
                  <Upload size={13} /> Subir .CSV
                  <input
                    type="file"
                    accept=".csv,.txt,text/csv"
                    className="hidden"
                    onChange={handleCsvFileUpload}
                  />
                </label>
                <button
                  type="button"
                  onClick={() =>
                    downloadCsvSample(
                      activeTemplate.id === 'doc-certificate'
                        ? 'plantilla-certificados-ieee-embs-umsa-2027.csv'
                        : 'plantilla-credenciales-directiva-2027.csv',
                      activeTemplate.id === 'doc-certificate'
                        ? SAMPLE_CERTIFICATES_CSV
                        : SAMPLE_BADGES_CSV
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200"
                >
                  <Download size={13} /> Ejemplo .CSV
                </button>
              </div>

              <Field label="Datos CSV (pega desde Excel / Google Sheets o edita aquí)">
                <textarea
                  rows={6}
                  className={`${inputCls} font-mono text-[10.5px] leading-relaxed`}
                  value={data.batchCsvText || ''}
                  onChange={(e) =>
                    patch({
                      batchCsvText: e.target.value,
                      batchEnabled: true,
                      batchActiveRow: 0,
                    })
                  }
                />
              </Field>
            </div>

            {/* Live Parsed Row Previewer */}
            <div className={sectionCls}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                  Registros detectados: {mappedBatchItems.length}
                </span>
                {activeTemplate.id === 'event-badge' && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#7B2377]/35 text-[#F5D8F4]">
                    {badgeSheetPages} {badgeSheetPages === 1 ? 'pliego' : 'pliegos'} (4×)
                  </span>
                )}
              </div>

              {mappedBatchItems.length > 0 ? (
                <>
                  {/* Row Navigator */}
                  <div className="flex items-center justify-between gap-2 bg-[#091529] p-2 rounded-lg border border-slate-800">
                    <button
                      type="button"
                      onClick={() =>
                        patch({
                          batchEnabled: true,
                          batchActiveRow: Math.max(0, activeBatchIdx - 1),
                        })
                      }
                      disabled={activeBatchIdx <= 0}
                      className="p-1.5 rounded bg-slate-800 text-slate-200 disabled:opacity-35 hover:bg-slate-700"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <div className="text-center min-w-0">
                      <div className="text-[11px] font-bold text-white truncate">
                        Fila {activeBatchIdx + 1} de {mappedBatchItems.length}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        {activeTemplate.id === 'doc-certificate'
                          ? mappedBatchItems[activeBatchIdx].recipientName
                          : `${mappedBatchItems[activeBatchIdx].firstName} ${mappedBatchItems[activeBatchIdx].lastName}`}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        patch({
                          batchEnabled: true,
                          batchActiveRow: Math.min(mappedBatchItems.length - 1, activeBatchIdx + 1),
                        })
                      }
                      disabled={activeBatchIdx >= mappedBatchItems.length - 1}
                      className="p-1.5 rounded bg-slate-800 text-slate-200 disabled:opacity-35 hover:bg-slate-700"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>

                  {/* Clickable Row List */}
                  <div className="space-y-1 max-h-44 overflow-y-auto studio-scroll pr-1">
                    {mappedBatchItems.map((item, idx) => {
                      const isSel = data.batchEnabled && idx === activeBatchIdx;
                      const roleMeta = BADGE_ROLES[item.role];
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => patch({ batchEnabled: true, batchActiveRow: idx })}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-left text-[11px] transition-all ${
                            isSel
                              ? 'bg-[#00629B]/35 border-[#00B5E2] text-white'
                              : 'bg-[#091529] border-slate-800/80 text-slate-300 hover:border-slate-600'
                          }`}
                        >
                          <span className="truncate font-medium">
                            {String(idx + 1).padStart(2, '0')} ·{' '}
                            {activeTemplate.id === 'doc-certificate'
                              ? item.recipientName
                              : `${item.firstName} ${item.lastName}`}
                          </span>
                          <span
                            className="font-mono text-[9.5px] font-bold px-1.5 py-0.5 rounded shrink-0 text-white"
                            style={{
                              backgroundColor:
                                activeTemplate.id === 'event-badge' && roleMeta
                                  ? roleMeta.bg
                                  : '#7B2377',
                            }}
                          >
                            {activeTemplate.id === 'doc-certificate' ? item.roleText : item.role}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Batch Export Actions */}
                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onPrintBatch(mappedBatchItems)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#7B2377] hover:bg-[#932c8e] text-xs font-bold text-white shadow"
                    >
                      <Printer size={14} />
                      {activeTemplate.id === 'doc-certificate'
                        ? `PDF Multipágina (${mappedBatchItems.length} certificados)`
                        : `PDF Pliegos Imprenta (${mappedBatchItems.length} en ${badgeSheetPages} hojas)`}
                    </button>

                    <button
                      type="button"
                      onClick={() => onExportBatchPngs(mappedBatchItems)}
                      disabled={isExporting}
                      className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#00629B] hover:bg-[#0076ba] text-xs font-semibold text-white disabled:opacity-50"
                    >
                      <Download size={14} />
                      {isExporting
                        ? 'Exportando lote PNG...'
                        : `Exportar todos en PNG 2× (${mappedBatchItems.length})`}
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-xs text-amber-300 bg-amber-950/40 border border-amber-700/40 rounded-lg p-2.5">
                  Agrega al menos una fila de datos debajo del encabezado CSV.
                </div>
              )}
            </div>
          </>
        )}

        {/* ================= TAB 1: CONTENIDO ================= */}
        {tab === 'content' && (
          <>
            {/* EVENT / TALLER / WEBINAR */}
            {activeTemplate.id === 'social-event' && (
              <div className={sectionCls}>
                <Field label="Etiqueta superior (Kicker)">
                  <input className={inputCls} value={data.kicker} onChange={(e) => patch({ kicker: e.target.value })} />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Badge esquina">
                    <input className={inputCls} value={data.badgeText} onChange={(e) => patch({ badgeText: e.target.value })} />
                  </Field>
                  <Field label="Sello verde">
                    <input className={inputCls} value={data.certificateNote} onChange={(e) => patch({ certificateNote: e.target.value })} />
                  </Field>
                </div>
                <Field label="Título principal">
                  <textarea rows={2} className={inputCls} value={data.title} onChange={(e) => patch({ title: e.target.value })} />
                </Field>
                <Field label="Subtítulo / Descripción">
                  <textarea rows={3} className={inputCls} value={data.subtitle} onChange={(e) => patch({ subtitle: e.target.value })} />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Fecha">
                    <input className={inputCls} value={data.date} onChange={(e) => patch({ date: e.target.value })} />
                  </Field>
                  <Field label="Horario">
                    <input className={inputCls} value={data.time} onChange={(e) => patch({ time: e.target.value })} />
                  </Field>
                  <Field label="Modalidad">
                    <input className={inputCls} value={data.modality} onChange={(e) => patch({ modality: e.target.value })} />
                  </Field>
                  <Field label="Lugar / Enlace">
                    <input className={inputCls} value={data.location} onChange={(e) => patch({ location: e.target.value })} />
                  </Field>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Franja CTA">
                    <input className={inputCls} value={data.ctaText} onChange={(e) => patch({ ctaText: e.target.value })} />
                  </Field>
                  <Field label="Destacado CTA">
                    <input className={inputCls} value={data.ctaHighlight} onChange={(e) => patch({ ctaHighlight: e.target.value })} />
                  </Field>
                </div>
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer pt-1">
                  <input type="checkbox" checked={Boolean(data.showQr)} onChange={(e) => patch({ showQr: e.target.checked })} className="accent-[#00B5E2]" />
                  Mostrar código QR de inscripción
                </label>
                {data.showQr && (
                  <div className="grid grid-cols-2 gap-2">
                    <Field label="URL QR">
                      <input className={inputCls} value={data.qrUrl} onChange={(e) => patch({ qrUrl: e.target.value })} />
                    </Field>
                    <Field label="Texto bajo QR">
                      <input className={inputCls} value={data.qrLabel} onChange={(e) => patch({ qrLabel: e.target.value })} />
                    </Field>
                  </div>
                )}
              </div>
            )}

            {/* SPEAKER / PONENTE */}
            {activeTemplate.id === 'social-speaker' && (
              <div className={sectionCls}>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Kicker">
                    <input className={inputCls} value={data.kicker} onChange={(e) => patch({ kicker: e.target.value })} />
                  </Field>
                  <Field label="Serie / Evento">
                    <input className={inputCls} value={data.eventSeries} onChange={(e) => patch({ eventSeries: e.target.value })} />
                  </Field>
                </div>
                <Field label="Nombre del ponente">
                  <input className={inputCls} value={data.speakerName} onChange={(e) => patch({ speakerName: e.target.value })} />
                </Field>
                <Field label="Grado / Título profesional">
                  <input className={inputCls} value={data.degree} onChange={(e) => patch({ degree: e.target.value })} />
                </Field>
                <Field label="Afiliación / Institución">
                  <textarea rows={2} className={inputCls} value={data.affiliation} onChange={(e) => patch({ affiliation: e.target.value })} />
                </Field>
                <Field label="Tema de la ponencia">
                  <textarea rows={2} className={inputCls} value={data.talkTopic} onChange={(e) => patch({ talkTopic: e.target.value })} />
                </Field>
                <Field label="Resumen breve">
                  <textarea rows={2} className={inputCls} value={data.talkSummary} onChange={(e) => patch({ talkSummary: e.target.value })} />
                </Field>
                <div className="grid grid-cols-3 gap-2">
                  <Field label="Fecha">
                    <input className={inputCls} value={data.date} onChange={(e) => patch({ date: e.target.value })} />
                  </Field>
                  <Field label="Hora">
                    <input className={inputCls} value={data.time} onChange={(e) => patch({ time: e.target.value })} />
                  </Field>
                  <Field label="Modalidad">
                    <input className={inputCls} value={data.modality} onChange={(e) => patch({ modality: e.target.value })} />
                  </Field>
                </div>
                <Field label="Recorte de foto">
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'circle', label: 'Circular' },
                      { id: 'editorial', label: 'Editorial redondeado' },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => patch({ photoShape: s.id })}
                        className={`py-1.5 px-2 rounded-lg text-xs font-semibold border ${
                          data.photoShape === s.id
                            ? 'bg-[#00629B] border-[#00B5E2] text-white'
                            : 'bg-[#0d1b33] border-slate-700 text-slate-300'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </Field>
              </div>
            )}

            {/* BOARD / GRUPAL / MENTOR / CONVOCATORIA */}
            {activeTemplate.id === 'social-board' && (
              <>
                <div className={sectionCls}>
                  <Field label="Modo de presentación (4 opciones)">
                    <div className="grid grid-cols-2 gap-1.5">
                      {[
                        { id: 'directiva', label: 'Cargo Individual' },
                        { id: 'grupal', label: 'Directiva Completa' },
                        { id: 'mentor', label: 'Mentor Capítulo' },
                        { id: 'convocatoria', label: 'Convocatoria' },
                      ].map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => patch({ variant: v.id })}
                          className={`py-2 px-2 rounded-lg text-[11px] font-bold border transition-all ${
                            (data.variant || 'directiva') === v.id
                              ? 'bg-gradient-to-r from-[#00629B] to-[#7B2377] border-[#00B5E2] text-white shadow'
                              : 'bg-[#0d1b33] border-slate-700 text-slate-300 hover:border-slate-500'
                          }`}
                        >
                          {v.label}
                        </button>
                      ))}
                    </div>
                  </Field>

                  {/* INDIVIDUAL OFFICER SELECTOR */}
                  {(data.variant || 'directiva') === 'directiva' && (
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                        <Users size={13} /> Directiva Electa 2027 (1 clic)
                      </div>
                      <div className="space-y-1">
                        {BOARD_2027.map((off) => {
                          const active = data.memberName === off.fullName;
                          return (
                            <button
                              key={off.id}
                              type="button"
                              onClick={() =>
                                patch({
                                  variant: 'directiva',
                                  term: '2027',
                                  selectedOfficerId: off.id,
                                  roleTitle: off.ribbon,
                                  memberName: off.fullName,
                                  memberMajor: off.major,
                                })
                              }
                              className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-left text-[11px] transition-all ${
                                active
                                  ? 'bg-[#7B2377]/35 border-[#C96BC5] text-white'
                                  : 'bg-[#091529] border-slate-800 text-slate-300 hover:border-slate-600'
                              }`}
                            >
                              <span className="truncate font-semibold">{off.fullName}</span>
                              <span className="font-mono text-[9.5px] uppercase text-[#00B5E2] shrink-0">
                                {off.roleLabel}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <button
                        type="button"
                        onClick={onExportBoard2027Pack}
                        disabled={isExporting}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#00629B] hover:bg-[#0076ba] text-xs font-semibold text-white disabled:opacity-50"
                      >
                        <Download size={13} />
                        {isExporting ? 'Exportando directiva...' : 'Exportar 5 tarjetas Directiva 2027 (PNG)'}
                      </button>
                    </div>
                  )}

                  {/* GROUP PHOTO SLOTS (ALL 5 OFFICERS + OPTIONAL MENTOR) */}
                  {data.variant === 'grupal' && (
                    <div className="space-y-2 pt-1">
                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-200 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(data.includeMentorInGroup)}
                          onChange={(e) => patch({ includeMentorInGroup: e.target.checked })}
                          className="accent-[#FFA300]"
                        />
                        Incluir al Mentor del Capítulo (6 tarjetas)
                      </label>
                      <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#00B5E2]">
                        Fotos individuales del póster grupal
                      </div>
                      <div className="space-y-1.5">
                        {[
                          ...BOARD_2027,
                          ...(data.includeMentorInGroup
                            ? [{ id: 'mentor', fullName: data.mentorName || 'Por definir', roleLabel: 'Mentor' }]
                            : []),
                        ].map((m) => {
                          const hasPic = Boolean(media?.boardPhotos?.[m.id]);
                          return (
                            <div
                              key={m.id}
                              className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg bg-[#091529] border border-slate-800"
                            >
                              <div className="min-w-0">
                                <div className="text-[11px] font-semibold text-slate-200 truncate">{m.fullName}</div>
                                <div className="text-[9.5px] font-mono text-[#00B5E2] uppercase">{m.roleLabel}</div>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {hasPic && (
                                  <img
                                    src={media.boardPhotos[m.id]}
                                    alt={m.fullName}
                                    className="w-6 h-6 rounded-full object-cover border border-white/25"
                                  />
                                )}
                                <label className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[10px] font-semibold text-slate-200 cursor-pointer">
                                  {hasPic ? 'Cambiar' : 'Subir foto'}
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => handleBoardPhotoUpload(e, m.id)}
                                  />
                                </label>
                                {hasPic && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const next = { ...(media.boardPhotos || {}) };
                                      delete next[m.id];
                                      onChangeMedia({ ...media, boardPhotos: next });
                                    }}
                                    className="text-red-400 hover:text-red-300"
                                  >
                                    <Trash2 size={11} />
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* VARIANT-SPECIFIC TEXT CONTROLS */}
                <div className={sectionCls}>
                  {(data.variant || 'directiva') === 'directiva' && (
                    <>
                      <div className="grid grid-cols-2 gap-2">
                        <Field label="Cargo (Cinta EMBS)">
                          <input className={inputCls} value={data.roleTitle} onChange={(e) => patch({ roleTitle: e.target.value })} />
                        </Field>
                        <Field label="Gestión">
                          <input className={inputCls} value={data.term} onChange={(e) => patch({ term: e.target.value })} />
                        </Field>
                      </div>
                      <Field label="Nombre completo">
                        <input className={inputCls} value={data.memberName} onChange={(e) => patch({ memberName: e.target.value })} />
                      </Field>
                      <Field label="Universidad / Carrera">
                        <input className={inputCls} value={data.memberMajor} onChange={(e) => patch({ memberMajor: e.target.value })} />
                      </Field>
                      <Field label="Línea institucional inferior">
                        <input className={inputCls} value={data.memberTagline || ''} onChange={(e) => patch({ memberTagline: e.target.value })} />
                      </Field>
                      <Field label="Marco de foto">
                        <div className="grid grid-cols-3 gap-1.5">
                          {[
                            { id: 'circle', label: 'Circular' },
                            { id: 'editorial', label: 'Editorial' },
                            { id: 'tech', label: 'Tech' },
                          ].map((sh) => (
                            <button
                              key={sh.id}
                              type="button"
                              onClick={() => patch({ photoShape: sh.id })}
                              className={`py-1.5 rounded-lg text-[11px] font-semibold border ${
                                (data.photoShape || 'circle') === sh.id
                                  ? 'bg-[#00629B] border-[#00B5E2] text-white'
                                  : 'bg-[#0d1b33] border-slate-700 text-slate-300'
                              }`}
                            >
                              {sh.label}
                            </button>
                          ))}
                        </div>
                      </Field>
                      <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer pt-1">
                        <input
                          type="checkbox"
                          checked={Boolean(data.showQuote)}
                          onChange={(e) => patch({ showQuote: e.target.checked })}
                          className="accent-[#7B2377]"
                        />
                        Agregar nota / cita opcional (desactivado por defecto)
                      </label>
                      {data.showQuote && (
                        <Field label="Nota opcional">
                          <textarea rows={2} className={inputCls} value={data.memberQuote || ''} onChange={(e) => patch({ memberQuote: e.target.value })} />
                        </Field>
                      )}
                    </>
                  )}

                  {data.variant === 'grupal' && (
                    <>
                      <Field label="Etiqueta superior">
                        <input className={inputCls} value={data.groupKicker || ''} onChange={(e) => patch({ groupKicker: e.target.value })} />
                      </Field>
                      <div className="grid grid-cols-3 gap-2">
                        <div className="col-span-2">
                          <Field label="Título grupal">
                            <input className={inputCls} value={data.groupTitle || ''} onChange={(e) => patch({ groupTitle: e.target.value })} />
                          </Field>
                        </div>
                        <Field label="Gestión">
                          <input className={inputCls} value={data.term} onChange={(e) => patch({ term: e.target.value })} />
                        </Field>
                      </div>
                    </>
                  )}

                  {data.variant === 'mentor' && (
                    <>
                      <div className="text-[11px] text-amber-200 bg-amber-950/40 border border-amber-700/50 rounded-lg px-2.5 py-2">
                        Plantilla lista para el <strong>Mentor / Consejero del Capítulo</strong>. Edita el nombre cuando se defina oficialmente.
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Field label="Etiqueta de rol">
                          <input className={inputCls} value={data.mentorRoleTitle || ''} onChange={(e) => patch({ mentorRoleTitle: e.target.value })} />
                        </Field>
                        <Field label="Gestión">
                          <input className={inputCls} value={data.term} onChange={(e) => patch({ term: e.target.value })} />
                        </Field>
                      </div>
                      <Field label="Nombre del Mentor (aún por definir)">
                        <input className={inputCls} value={data.mentorName || ''} onChange={(e) => patch({ mentorName: e.target.value })} />
                      </Field>
                      <Field label="Grado / Título académico">
                        <input className={inputCls} value={data.mentorDegree || ''} onChange={(e) => patch({ mentorDegree: e.target.value })} />
                      </Field>
                      <Field label="Facultad / Institución">
                        <input className={inputCls} value={data.mentorOrg || ''} onChange={(e) => patch({ mentorOrg: e.target.value })} />
                      </Field>
                      <Field label="Badge de estado superior">
                        <input className={inputCls} value={data.mentorStatusBadge || ''} onChange={(e) => patch({ mentorStatusBadge: e.target.value })} />
                      </Field>
                      <label className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-dashed border-amber-500/60 hover:border-amber-400 bg-[#091529] cursor-pointer text-xs font-semibold text-amber-200">
                        <Upload size={13} />
                        <span>{media?.boardPhotos?.mentor ? 'Cambiar foto del Mentor' : 'Subir foto del Mentor'}</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleBoardPhotoUpload(e, 'mentor')} />
                      </label>
                    </>
                  )}

                  {data.variant === 'convocatoria' && (
                    <>
                      <Field label="Kicker">
                        <input className={inputCls} value={data.callKicker} onChange={(e) => patch({ callKicker: e.target.value })} />
                      </Field>
                      <Field label="Titular convocatoria">
                        <textarea rows={2} className={inputCls} value={data.callTitle} onChange={(e) => patch({ callTitle: e.target.value })} />
                      </Field>
                      <Field label="Bajada">
                        <textarea rows={2} className={inputCls} value={data.callSubtitle} onChange={(e) => patch({ callSubtitle: e.target.value })} />
                      </Field>
                      <Field label="Beneficios / Requisitos (1 por línea)">
                        <textarea
                          rows={4}
                          className={inputCls}
                          value={(data.callBullets || []).join('\n')}
                          onChange={(e) => patch({ callBullets: e.target.value.split('\n').filter(Boolean) })}
                        />
                      </Field>
                      <Field label="Fecha límite">
                        <input className={inputCls} value={data.callDeadline} onChange={(e) => patch({ callDeadline: e.target.value })} />
                      </Field>
                      <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                        <input type="checkbox" checked={Boolean(data.showQr)} onChange={(e) => patch({ showQr: e.target.checked })} className="accent-[#00B5E2]" />
                        Incluir QR de postulación
                      </label>
                      {data.showQr && (
                        <Field label="URL QR">
                          <input className={inputCls} value={data.qrUrl} onChange={(e) => patch({ qrUrl: e.target.value })} />
                        </Field>
                      )}
                    </>
                  )}
                </div>
              </>
            )}

            {/* CAROUSEL / EFEMERIDE */}
            {activeTemplate.id === 'social-carousel' && (
              <>
                <div className={sectionCls}>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                      Láminas ({slides.length})
                    </span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => addCarouselSlide('contenido')}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#00629B] hover:bg-[#0073b8] text-[11px] font-semibold text-white"
                      >
                        <Plus size={12} /> Lámina
                      </button>
                      <button
                        type="button"
                        onClick={() => addCarouselSlide('efemeride')}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#7B2377] hover:bg-[#912a8c] text-[11px] font-semibold text-white"
                      >
                        <Plus size={12} /> Efeméride
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5 max-h-40 overflow-y-auto studio-scroll pr-1">
                    {slides.map((s, idx) => (
                      <div
                        key={s.id}
                        onClick={() => patch({ activeSlideIndex: idx })}
                        className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg cursor-pointer border text-xs transition-all ${
                          idx === activeSlideIdx
                            ? 'bg-[#00629B]/30 border-[#00B5E2] text-white'
                            : 'bg-[#0d1b33] border-slate-800 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        <span className="truncate font-medium">
                          {String(idx + 1).padStart(2, '0')} · {s.type.toUpperCase()} — {s.title}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() => moveCarouselSlide(-1)}
                      disabled={activeSlideIdx === 0}
                      className="p-1.5 rounded-md bg-slate-800 text-slate-300 disabled:opacity-35 hover:bg-slate-700"
                      title="Subir lámina"
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveCarouselSlide(1)}
                      disabled={activeSlideIdx === slides.length - 1}
                      className="p-1.5 rounded-md bg-slate-800 text-slate-300 disabled:opacity-35 hover:bg-slate-700"
                      title="Bajar lámina"
                    >
                      <ArrowDown size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={duplicateActiveSlide}
                      className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-md bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200"
                    >
                      <Copy size={12} /> Duplicar
                    </button>
                    <button
                      type="button"
                      onClick={deleteActiveSlide}
                      disabled={slides.length <= 1}
                      className="p-1.5 rounded-md bg-red-950/60 text-red-300 disabled:opacity-35 hover:bg-red-900/60"
                      title="Eliminar lámina"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={onExportAllCarouselSlides}
                    disabled={isExporting}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#7B2377] hover:bg-[#932b8e] text-xs font-semibold text-white disabled:opacity-60"
                  >
                    <Download size={14} />
                    {isExporting
                      ? 'Exportando láminas...'
                      : `Exportar todas las láminas (${slides.length} PNG 2×)`}
                  </button>
                </div>

                {activeSlide && (
                  <div className={sectionCls}>
                    <Field label="Tipo de lámina activa">
                      <select
                        className={inputCls}
                        value={activeSlide.type}
                        onChange={(e) => updateActiveSlide({ type: e.target.value })}
                      >
                        <option value="portada">Portada</option>
                        <option value="contenido">Contenido / Lista</option>
                        <option value="efemeride">Efeméride Biomédica</option>
                        <option value="cierre">Cierre / CTA</option>
                      </select>
                    </Field>
                    {activeSlide.type === 'efemeride' && (
                      <div className="grid grid-cols-2 gap-2">
                        <Field label="Día (ej. 07)">
                          <input
                            className={inputCls}
                            value={activeSlide.dateDay || ''}
                            onChange={(e) => updateActiveSlide({ dateDay: e.target.value })}
                          />
                        </Field>
                        <Field label="Mes (ej. ABRIL)">
                          <input
                            className={inputCls}
                            value={activeSlide.dateMonth || ''}
                            onChange={(e) => updateActiveSlide({ dateMonth: e.target.value })}
                          />
                        </Field>
                      </div>
                    )}
                    <Field label="Kicker">
                      <input
                        className={inputCls}
                        value={activeSlide.kicker || ''}
                        onChange={(e) => updateActiveSlide({ kicker: e.target.value })}
                      />
                    </Field>
                    <Field label="Título de la lámina">
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={activeSlide.title || ''}
                        onChange={(e) => updateActiveSlide({ title: e.target.value })}
                      />
                    </Field>
                    <Field label="Texto / Cuerpo">
                      <textarea
                        rows={3}
                        className={inputCls}
                        value={activeSlide.body || ''}
                        onChange={(e) => updateActiveSlide({ body: e.target.value })}
                      />
                    </Field>
                    {activeSlide.type === 'contenido' && (
                      <Field label="Viñetas (1 por línea)">
                        <textarea
                          rows={3}
                          className={inputCls}
                          value={(activeSlide.bullets || []).join('\n')}
                          onChange={(e) =>
                            updateActiveSlide({
                              bullets: e.target.value.split('\n').filter(Boolean),
                            })
                          }
                        />
                      </Field>
                    )}
                    {(activeSlide.type === 'contenido' || activeSlide.type === 'efemeride') && (
                      <div className="grid grid-cols-3 gap-2">
                        <Field label="Dato clave">
                          <input
                            className={inputCls}
                            value={activeSlide.highlightStat || ''}
                            onChange={(e) => updateActiveSlide({ highlightStat: e.target.value })}
                          />
                        </Field>
                        <div className="col-span-2">
                          <Field label="Etiqueta dato">
                            <input
                              className={inputCls}
                              value={activeSlide.highlightLabel || ''}
                              onChange={(e) => updateActiveSlide({ highlightLabel: e.target.value })}
                            />
                          </Field>
                        </div>
                      </div>
                    )}
                    {activeSlide.type === 'cierre' && (
                      <>
                        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(data.showQrOnClosing)}
                            onChange={(e) => patch({ showQrOnClosing: e.target.checked })}
                            className="accent-[#00B5E2]"
                          />
                          Mostrar QR en cierre
                        </label>
                        {data.showQrOnClosing && (
                          <Field label="URL QR cierre">
                            <input className={inputCls} value={data.qrUrl} onChange={(e) => patch({ qrUrl: e.target.value })} />
                          </Field>
                        )}
                      </>
                    )}
                  </div>
                )}
              </>
            )}

            {/* FACEBOOK COVER */}
            {activeTemplate.id === 'social-fb-cover' && (
              <div className={sectionCls}>
                <Field label="Kicker superior">
                  <input className={inputCls} value={data.kicker} onChange={(e) => patch({ kicker: e.target.value })} />
                </Field>
                <Field label="Titular de portada">
                  <textarea rows={2} className={inputCls} value={data.headline} onChange={(e) => patch({ headline: e.target.value })} />
                </Field>
                <Field label="Lema / Descripción">
                  <textarea rows={3} className={inputCls} value={data.tagline} onChange={(e) => patch({ tagline: e.target.value })} />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Instagram">
                    <input className={inputCls} value={data.instagram} onChange={(e) => patch({ instagram: e.target.value })} />
                  </Field>
                  <Field label="Web">
                    <input className={inputCls} value={data.web} onChange={(e) => patch({ web: e.target.value })} />
                  </Field>
                </div>
                <Field label="Ciudad / Sede">
                  <input className={inputCls} value={data.location} onChange={(e) => patch({ location: e.target.value })} />
                </Field>
              </div>
            )}

            {/* INSTAGRAM HIGHLIGHTS (8) & DIGITAL VCARD QR */}
            {activeTemplate.id === 'social-highlights-vcard' && (() => {
              const mode = data.mode || 'highlights';
              const hlList =
                data.highlights && data.highlights.length ? data.highlights : IG_HIGHLIGHTS_PRESETS;
              const activeHlIdx = Math.min(
                Math.max(0, data.activeHighlightIndex || 0),
                hlList.length - 1
              );
              const activeHl = hlList[activeHlIdx] || IG_HIGHLIGHTS_PRESETS[0];

              const updateHighlight = (updates) => {
                const next = hlList.map((h, i) => (i === activeHlIdx ? { ...h, ...updates } : h));
                patch({ highlights: next });
              };

              return (
                <>
                  <div className={sectionCls}>
                    <Field label="Modo de herramienta">
                      <div className="grid grid-cols-2 gap-1.5">
                        {[
                          { id: 'highlights', label: 'Destacadas IG (8)' },
                          { id: 'vcard', label: 'Tarjeta vCard QR' },
                        ].map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => patch({ mode: m.id })}
                            className={`py-2 px-2 rounded-lg text-[11px] font-bold border transition-all ${
                              mode === m.id
                                ? 'bg-gradient-to-r from-[#00629B] to-[#7B2377] border-[#00B5E2] text-white shadow'
                                : 'bg-[#0d1b33] border-slate-700 text-slate-300 hover:border-slate-500'
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>
                    </Field>

                    {mode === 'highlights' ? (
                      <>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                            8 Portadas Circulares IG
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">1080×1080 Seguro</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {hlList.map((hl, idx) => (
                            <button
                              key={hl.id || idx}
                              type="button"
                              onClick={() => patch({ activeHighlightIndex: idx })}
                              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-left text-[11px] font-semibold transition-all ${
                                idx === activeHlIdx
                                  ? 'bg-[#00629B]/35 border-[#00B5E2] text-white'
                                  : 'bg-[#091529] border-slate-800 text-slate-300 hover:border-slate-600'
                              }`}
                            >
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: hl.accentBright || hl.accent || '#00B5E2' }}
                              />
                              <span className="truncate">
                                {String(idx + 1).padStart(2, '0')} · {hl.label}
                              </span>
                            </button>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={onExportAllHighlights}
                          disabled={isExporting}
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#7B2377] hover:bg-[#932c8e] text-xs font-bold text-white shadow disabled:opacity-50"
                        >
                          <Download size={14} />
                          {isExporting
                            ? 'Exportando 8 portadas IG...'
                            : 'Exportar Pack 8 Destacadas IG (PNG)'}
                        </button>
                      </>
                    ) : (
                      <>
                        <Field label="Cargar Directivo Electo 2027 (1 clic)">
                          <select
                            className={inputCls}
                            value={data.selectedOfficerId || ''}
                            onChange={(e) => {
                              const off = BOARD_2027.find((o) => o.id === e.target.value);
                              if (!off) return;
                              patch({
                                selectedOfficerId: off.id,
                                initials: off.initials,
                                ribbon: off.ribbon,
                                fullName: off.fullName,
                                roleTitle: off.roleFull,
                                email: off.email,
                                badgeCode: off.badgeCode,
                              });
                            }}
                          >
                            <option value="">— Personalizado —</option>
                            {BOARD_2027.map((o) => (
                              <option key={o.id} value={o.id}>
                                {o.roleLabel}: {o.fullName}
                              </option>
                            ))}
                          </select>
                        </Field>

                        <button
                          type="button"
                          onClick={onExportAllVcards}
                          disabled={isExporting}
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#7B2377] hover:bg-[#932c8e] text-xs font-bold text-white shadow disabled:opacity-50"
                        >
                          <QrCode size={14} />
                          {isExporting
                            ? 'Exportando 5 vCards...'
                            : 'Exportar 5 vCards Directiva 2027 (PNG)'}
                        </button>
                      </>
                    )}
                  </div>

                  {mode === 'highlights' ? (
                    <div className={sectionCls}>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                        Editar portada #{activeHlIdx + 1}: {activeHl.label}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Field label="Nombre burbuja">
                          <input
                            className={inputCls}
                            value={activeHl.label || ''}
                            onChange={(e) => updateHighlight({ label: e.target.value })}
                          />
                        </Field>
                        <Field label="Subtítulo corto">
                          <input
                            className={inputCls}
                            value={activeHl.subtitle || ''}
                            onChange={(e) => updateHighlight({ subtitle: e.target.value })}
                          />
                        </Field>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Field label="Icono principal">
                          <select
                            className={inputCls}
                            value={activeHl.iconKey || 'dna'}
                            onChange={(e) => updateHighlight({ iconKey: e.target.value })}
                          >
                            {HIGHLIGHT_ICON_OPTIONS.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Emblema 3D (Poster 3D)">
                          <select
                            className={inputCls}
                            value={activeHl.emblemKind || 'dna'}
                            onChange={(e) => updateHighlight({ emblemKind: e.target.value })}
                          >
                            <option value="dna">Hélice ADN 3D</option>
                            <option value="heart">Corazón ECG 3D</option>
                            <option value="neuro">Red Neuronal 3D</option>
                            <option value="chip">Biochip 3D</option>
                            <option value="award">Medalla IEEE 3D</option>
                          </select>
                        </Field>
                      </div>
                      <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer pt-1">
                        <input
                          type="checkbox"
                          checked={data.showHighlightLabel ?? true}
                          onChange={(e) => patch({ showHighlightLabel: e.target.checked })}
                          className="accent-[#00B5E2]"
                        />
                        Mostrar texto dentro del círculo
                      </label>
                      <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={data.usePerHighlightArt ?? true}
                          onChange={(e) => patch({ usePerHighlightArt: e.target.checked })}
                          className="accent-[#7B2377]"
                        />
                        Arte 3D único por cada destacada
                      </label>
                    </div>
                  ) : (
                    <div className={sectionCls}>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                        Datos del QR vCard 3.0 (Escaneable)
                      </div>
                      <Field label="Nombre completo">
                        <input
                          className={inputCls}
                          value={data.fullName || ''}
                          onChange={(e) => patch({ fullName: e.target.value, initials: '' })}
                        />
                      </Field>
                      <div className="grid grid-cols-2 gap-2">
                        <Field label="Etiqueta cargo">
                          <input
                            className={inputCls}
                            value={data.ribbon || ''}
                            onChange={(e) => patch({ ribbon: e.target.value })}
                          />
                        </Field>
                        <Field label="Código">
                          <input
                            className={inputCls}
                            value={data.badgeCode || ''}
                            onChange={(e) => patch({ badgeCode: e.target.value })}
                          />
                        </Field>
                      </div>
                      <Field label="Cargo / Gestión">
                        <input
                          className={inputCls}
                          value={data.roleTitle || ''}
                          onChange={(e) => patch({ roleTitle: e.target.value })}
                        />
                      </Field>
                      <Field label="Organización / Capítulo">
                        <input
                          className={inputCls}
                          value={data.organization || ''}
                          onChange={(e) => patch({ organization: e.target.value })}
                        />
                      </Field>
                      <div className="grid grid-cols-2 gap-2">
                        <Field label="Teléfono / WhatsApp">
                          <input
                            className={inputCls}
                            value={data.phone || ''}
                            onChange={(e) => patch({ phone: e.target.value })}
                          />
                        </Field>
                        <Field label="Correo">
                          <input
                            className={inputCls}
                            value={data.email || ''}
                            onChange={(e) => patch({ email: e.target.value })}
                          />
                        </Field>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Field label="Instagram">
                          <input
                            className={inputCls}
                            value={data.instagram || ''}
                            onChange={(e) => patch({ instagram: e.target.value })}
                          />
                        </Field>
                        <Field label="Web">
                          <input
                            className={inputCls}
                            value={data.web || ''}
                            onChange={(e) => patch({ web: e.target.value })}
                          />
                        </Field>
                      </div>
                      <Field label="Ciudad / Sede">
                        <input
                          className={inputCls}
                          value={data.location || ''}
                          onChange={(e) => patch({ location: e.target.value })}
                        />
                      </Field>
                    </div>
                  )}
                </>
              );
            })()}

            {/* YOUTUBE THUMBNAIL */}
            {activeTemplate.id === 'video-youtube' && (
              <div className={sectionCls}>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Kicker">
                    <input className={inputCls} value={data.kicker} onChange={(e) => patch({ kicker: e.target.value })} />
                  </Field>
                  <Field label="Badge superior">
                    <input className={inputCls} value={data.seriesBadge} onChange={(e) => patch({ seriesBadge: e.target.value })} />
                  </Field>
                </div>
                <Field label="Título de alto impacto (4–6 palabras)">
                  <textarea rows={2} className={inputCls} value={data.headline} onChange={(e) => patch({ headline: e.target.value })} />
                </Field>
                <Field label="Sub-cinta destacada">
                  <input className={inputCls} value={data.highlightLine} onChange={(e) => patch({ highlightLine: e.target.value })} />
                </Field>
                <Field label="Ponente / Serie inferior">
                  <input className={inputCls} value={data.speakerOrMeta} onChange={(e) => patch({ speakerOrMeta: e.target.value })} />
                </Field>
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input type="checkbox" checked={Boolean(data.showPhoto)} onChange={(e) => patch({ showPhoto: e.target.checked })} className="accent-[#00B5E2]" />
                    Mostrar recuadro de foto
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input type="checkbox" checked={Boolean(data.isLive)} onChange={(e) => patch({ isLive: e.target.checked })} className="accent-[#BA0C2F]" />
                    Estilo EN VIVO
                  </label>
                </div>
              </div>
            )}

            {/* VIDEO LOWER-THIRD */}
            {activeTemplate.id === 'video-lower-third' && (
              <div className={sectionCls}>
                <div className="text-[11px] text-[#00B5E2] bg-[#00629B]/20 border border-[#00B5E2]/30 rounded-lg px-2.5 py-2">
                  PNG con canal alfa 100% transparente listo para OBS, CapCut o Premiere.
                </div>
                <Field label="Etiqueta superior">
                  <input className={inputCls} value={data.kicker} onChange={(e) => patch({ kicker: e.target.value })} />
                </Field>
                <Field label="Nombre del ponente">
                  <input className={inputCls} value={data.speakerName} onChange={(e) => patch({ speakerName: e.target.value })} />
                </Field>
                <Field label="Cargo / Institución">
                  <input className={inputCls} value={data.speakerRole} onChange={(e) => patch({ speakerRole: e.target.value })} />
                </Field>
                <Field label="Cintillo inferior opcional">
                  <input className={inputCls} value={data.subStrip} onChange={(e) => patch({ subStrip: e.target.value })} />
                </Field>
                <Field label="Alineación del zócalo">
                  <div className="grid grid-cols-2 gap-2">
                    {['left', 'right'].map((al) => (
                      <button
                        key={al}
                        type="button"
                        onClick={() => patch({ align: al })}
                        className={`py-1.5 rounded-lg text-xs font-semibold border ${
                          data.align === al
                            ? 'bg-[#00629B] border-[#00B5E2] text-white'
                            : 'bg-[#0d1b33] border-slate-700 text-slate-300'
                        }`}
                      >
                        {al === 'left' ? 'Izquierda' : 'Derecha'}
                      </button>
                    ))}
                  </div>
                </Field>
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input type="checkbox" checked={Boolean(data.showTopBug)} onChange={(e) => patch({ showTopBug: e.target.checked })} className="accent-[#00B5E2]" />
                  Mostrar mosca superior (Logo + EN VIVO)
                </label>
                {data.showTopBug && (
                  <Field label="Texto badge EN VIVO (vacío para ocultar)">
                    <input className={inputCls} value={data.liveLabel} onChange={(e) => patch({ liveLabel: e.target.value })} />
                  </Field>
                )}
              </div>
            )}

            {/* VIDEO OVERLAY FRAME */}
            {activeTemplate.id === 'video-overlay' && (
              <div className={sectionCls}>
                <div className="text-[11px] text-[#00B5E2] bg-[#00629B]/20 border border-[#00B5E2]/30 rounded-lg px-2.5 py-2">
                  El centro se exporta 100% transparente para superponer sobre cualquier video.
                </div>
                <Field label="Etiqueta superior derecha">
                  <input className={inputCls} value={data.topTag} onChange={(e) => patch({ topTag: e.target.value })} />
                </Field>
                <Field label="Tema / Título flotante (opcional)">
                  <input className={inputCls} value={data.topicBanner} onChange={(e) => patch({ topicBanner: e.target.value })} />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Instagram">
                    <input className={inputCls} value={data.instagram} onChange={(e) => patch({ instagram: e.target.value })} />
                  </Field>
                  <Field label="Web">
                    <input className={inputCls} value={data.web} onChange={(e) => patch({ web: e.target.value })} />
                  </Field>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="YouTube (16:9)">
                    <input className={inputCls} value={data.youtube} onChange={(e) => patch({ youtube: e.target.value })} />
                  </Field>
                  <Field label="Nota pie">
                    <input className={inputCls} value={data.footerNote} onChange={(e) => patch({ footerNote: e.target.value })} />
                  </Field>
                </div>
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input type="checkbox" checked={Boolean(data.showFrameBorder)} onChange={(e) => patch({ showFrameBorder: e.target.checked })} className="accent-[#00B5E2]" />
                  Mostrar borde perimetral fino
                </label>
              </div>
            )}

            {/* STREAM SCREEN */}
            {activeTemplate.id === 'video-screen' && (
              <div className={sectionCls}>
                <Field label="Tipo de pantalla">
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'inicio', label: 'Inicio' },
                      { id: 'espera', label: 'Espera' },
                      { id: 'cierre', label: 'Cierre' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() =>
                          patch({
                            screenMode: m.id,
                            statusLabel:
                              m.id === 'inicio'
                                ? 'TRANSMISIÓN INICIANDO PRONTO'
                                : m.id === 'espera'
                                  ? 'PAUSA BREVE · VOLVEMOS ENSEGUIDA'
                                  : 'GRACIAS POR PARTICIPAR',
                          })
                        }
                        className={`py-1.5 rounded-lg text-xs font-semibold border ${
                          data.screenMode === m.id
                            ? 'bg-[#7B2377] border-[#C96BC5] text-white'
                            : 'bg-[#0d1b33] border-slate-700 text-slate-300'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </Field>
                <Field label="Texto de estado">
                  <input className={inputCls} value={data.statusLabel} onChange={(e) => patch({ statusLabel: e.target.value })} />
                </Field>
                <Field label="Etiqueta de sesión">
                  <input className={inputCls} value={data.sessionTag} onChange={(e) => patch({ sessionTag: e.target.value })} />
                </Field>
                <Field label="Título del evento">
                  <textarea rows={2} className={inputCls} value={data.eventTitle} onChange={(e) => patch({ eventTitle: e.target.value })} />
                </Field>
                <Field label="Mensaje / Indicaciones">
                  <textarea rows={2} className={inputCls} value={data.subtitle} onChange={(e) => patch({ subtitle: e.target.value })} />
                </Field>
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input type="checkbox" checked={Boolean(data.showQr)} onChange={(e) => patch({ showQr: e.target.checked })} className="accent-[#00B5E2]" />
                  Mostrar QR de asistencia / encuesta
                </label>
                {data.showQr && (
                  <div className="grid grid-cols-2 gap-2">
                    <Field label="URL QR">
                      <input className={inputCls} value={data.qrUrl} onChange={(e) => patch({ qrUrl: e.target.value })} />
                    </Field>
                    <Field label="Texto QR">
                      <input className={inputCls} value={data.qrLabel} onChange={(e) => patch({ qrLabel: e.target.value })} />
                    </Field>
                  </div>
                )}
              </div>
            )}

            {/* LETTERHEAD + KIT DE OFICINA */}
            {activeTemplate.id === 'doc-letterhead' && (
              <>
                <div className={sectionCls}>
                  <button
                    type="button"
                    onClick={onPrint}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#00629B] hover:bg-[#0076ba] text-xs font-semibold text-white"
                  >
                    <Printer size={14} /> Imprimir / Guardar PDF vectorial
                  </button>
                  <button
                    type="button"
                    onClick={onExportOfficeKit}
                    disabled={isExporting}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#7B2377] hover:bg-[#932c8e] text-xs font-bold text-white disabled:opacity-50"
                  >
                    <Briefcase size={14} />
                    {isExporting ? 'Exportando Kit de Oficina...' : 'Exportar Kit de Oficina (4 PNG)'}
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onExportLetterheadStrip('header')}
                      disabled={isExporting}
                      className="inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200"
                    >
                      <Download size={12} /> Encabezado
                    </button>
                    <button
                      type="button"
                      onClick={() => onExportLetterheadStrip('footer')}
                      disabled={isExporting}
                      className="inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200"
                    >
                      <Download size={12} /> Pie (Word)
                    </button>
                  </div>
                </div>

                <div className={sectionCls}>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label="Cite / Código">
                      <input className={inputCls} value={data.citeCode} onChange={(e) => patch({ citeCode: e.target.value })} />
                    </Field>
                    <Field label="Ciudad y Fecha">
                      <input className={inputCls} value={data.dateLine} onChange={(e) => patch({ dateLine: e.target.value })} />
                    </Field>
                  </div>
                  <Field label="Destinatario">
                    <input className={inputCls} value={data.recipientName} onChange={(e) => patch({ recipientName: e.target.value })} />
                  </Field>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label="Cargo destinatario">
                      <input className={inputCls} value={data.recipientTitle} onChange={(e) => patch({ recipientTitle: e.target.value })} />
                    </Field>
                    <Field label="Institución">
                      <input className={inputCls} value={data.recipientOrg} onChange={(e) => patch({ recipientOrg: e.target.value })} />
                    </Field>
                  </div>
                  <Field label="Asunto">
                    <textarea rows={2} className={inputCls} value={data.subject} onChange={(e) => patch({ subject: e.target.value })} />
                  </Field>
                  <Field label="Cuerpo de la carta (párrafos con línea en blanco)">
                    <textarea rows={6} className={inputCls} value={data.body} onChange={(e) => patch({ body: e.target.value })} />
                  </Field>
                  <Field label="Cargar firmante de Directiva Electa 2027">
                    <select
                      className={inputCls}
                      value={BOARD_2027.find((o) => o.fullName === data.signerName)?.id || ''}
                      onChange={(e) => {
                        const off = BOARD_2027.find((o) => o.id === e.target.value);
                        if (!off) return;
                        patch({
                          signerName: off.fullName,
                          signerRole: `${off.roleLabel} — Capítulo Estudiantil IEEE EMBS UMSA (Gestión 2027)`,
                        });
                      }}
                    >
                      <option value="">— Seleccionar directivo 2027 —</option>
                      {BOARD_2027.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.roleLabel}: {o.fullName}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Firmante">
                    <input className={inputCls} value={data.signerName} onChange={(e) => patch({ signerName: e.target.value })} />
                  </Field>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label="Cargo firmante">
                      <input className={inputCls} value={data.signerRole} onChange={(e) => patch({ signerRole: e.target.value })} />
                    </Field>
                    <Field label="Entidad firmante">
                      <input className={inputCls} value={data.signerOrg} onChange={(e) => patch({ signerOrg: e.target.value })} />
                    </Field>
                  </div>
                </div>
              </>
            )}

            {/* OFFICE KIT (WORD / POWERPOINT / GOOGLE SLIDES) */}
            {activeTemplate.id === 'doc-office-kit' && (
              <div className={sectionCls}>
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                  <Briefcase size={14} /> Kit Completo Word / Docs / Slides
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Descarga los 4 activos oficiales listos para usar como encabezado/pie en Word o Google Docs y como patrón 16:9 en PowerPoint o Google Slides.
                </p>

                <Field label="Pie institucional en diapositivas 16:9">
                  <input
                    className={inputCls}
                    value={data.footerLabel}
                    onChange={(e) => patch({ footerLabel: e.target.value })}
                  />
                </Field>

                <button
                  type="button"
                  onClick={onExportOfficeKit}
                  disabled={isExporting}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#7B2377] hover:bg-[#932c8e] text-xs font-bold text-white shadow disabled:opacity-50"
                >
                  <Download size={14} />
                  {isExporting ? 'Generando 4 archivos...' : 'Exportar Kit de Oficina (4 PNG)'}
                </button>

                <div className="space-y-1.5 pt-1 text-[11px]">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Descarga individual:
                  </div>
                  <button
                    type="button"
                    onClick={() => onExportLetterheadStrip('header')}
                    disabled={isExporting}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#091529] hover:bg-slate-800 border border-slate-800 text-slate-200"
                  >
                    <span className="truncate">1. encabezado-ieee-embs-umsa.png</span>
                    <span className="font-mono text-[10px] text-[#00B5E2] shrink-0">2400px Alfa</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onExportLetterheadStrip('footer')}
                    disabled={isExporting}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#091529] hover:bg-slate-800 border border-slate-800 text-slate-200"
                  >
                    <span className="truncate">2. pie-de-pagina-ieee-embs-umsa.png</span>
                    <span className="font-mono text-[10px] text-[#00B5E2] shrink-0">2400px Alfa</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onExportLetterheadStrip('slide-light')}
                    disabled={isExporting}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#091529] hover:bg-slate-800 border border-slate-800 text-slate-200"
                  >
                    <span className="truncate">3. fondo-slide-16x9-claro.png</span>
                    <span className="font-mono text-[10px] text-[#00B5E2] shrink-0">1920×1080</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onExportLetterheadStrip('slide-dark')}
                    disabled={isExporting}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#091529] hover:bg-slate-800 border border-slate-800 text-slate-200"
                  >
                    <span className="truncate">4. fondo-slide-16x9-oscuro.png</span>
                    <span className="font-mono text-[10px] text-[#00B5E2] shrink-0">1920×1080</span>
                  </button>
                </div>
              </div>
            )}

            {/* SPONSORSHIP PROPOSAL DOSSIER (TESORERÍA 2027) */}
            {activeTemplate.id === 'doc-sponsor-dossier' && (() => {
              const metrics = data.metrics || [];
              const tiers = data.tiers || [];

              const updateMetric = (idx, updates) => {
                const next = metrics.map((m, i) => (i === idx ? { ...m, ...updates } : m));
                patch({ metrics: next });
              };
              const updateTier = (idx, updates) => {
                const next = tiers.map((t, i) => (i === idx ? { ...t, ...updates } : t));
                patch({ tiers: next });
              };

              return (
                <>
                  <div className={sectionCls}>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FFA300]">
                      <Award size={14} /> Dossier de Auspicio · Tesorería 2027
                    </div>
                    <button
                      type="button"
                      onClick={onPrint}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#7B2377] hover:bg-[#932c8e] text-xs font-bold text-white shadow"
                    >
                      <Printer size={14} /> Imprimir / Guardar Dossier PDF (Vectorial)
                    </button>

                    <Field label="Etiqueta superior">
                      <input
                        className={inputCls}
                        value={data.eyebrow || ''}
                        onChange={(e) => patch({ eyebrow: e.target.value })}
                      />
                    </Field>
                    <Field label="Título del dossier">
                      <input
                        className={inputCls}
                        value={data.title || ''}
                        onChange={(e) => patch({ title: e.target.value })}
                      />
                    </Field>
                    <Field label="Subtítulo / Programa de eventos">
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={data.eventSubtitle || ''}
                        onChange={(e) => patch({ eventSubtitle: e.target.value })}
                      />
                    </Field>
                    <Field label="Presentación ejecutiva">
                      <textarea
                        rows={4}
                        className={inputCls}
                        value={data.intro || ''}
                        onChange={(e) => patch({ intro: e.target.value })}
                      />
                    </Field>
                  </div>

                  {/* KPI Metrics */}
                  <div className={sectionCls}>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                      3 Métricas de Alcance e Impacto
                    </div>
                    {metrics.map((m, idx) => (
                      <div key={idx} className="grid grid-cols-3 gap-1.5">
                        <input
                          className={`${inputCls} font-bold`}
                          value={m.value || ''}
                          placeholder="300+"
                          onChange={(e) => updateMetric(idx, { value: e.target.value })}
                        />
                        <input
                          className={`${inputCls} col-span-2`}
                          value={m.label || ''}
                          placeholder="Descripción impacto"
                          onChange={(e) => updateMetric(idx, { label: e.target.value })}
                        />
                      </div>
                    ))}
                  </div>

                  {/* 3 Sponsorship Tiers */}
                  <div className={sectionCls}>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#C96BC5]">
                      Paquetes Oro / Plata / Bronce
                    </div>
                    {tiers.map((tier, idx) => (
                      <div
                        key={tier.id || idx}
                        className="p-2.5 rounded-lg bg-[#091529] border border-slate-800 space-y-2"
                      >
                        <div className="grid grid-cols-2 gap-1.5">
                          <input
                            className={`${inputCls} font-bold`}
                            value={tier.name || ''}
                            placeholder="Nombre nivel"
                            onChange={(e) => updateTier(idx, { name: e.target.value })}
                          />
                          <input
                            className={`${inputCls} font-mono`}
                            value={tier.price || ''}
                            placeholder="Bs 3.500 / $500"
                            onChange={(e) => updateTier(idx, { price: e.target.value })}
                          />
                        </div>
                        <input
                          className={inputCls}
                          value={tier.tagline || ''}
                          placeholder="Lema corto del paquete"
                          onChange={(e) => updateTier(idx, { tagline: e.target.value })}
                        />
                        <Field label="Beneficios (1 por línea)">
                          <textarea
                            rows={4}
                            className={inputCls}
                            value={(tier.benefits || []).join('\n')}
                            onChange={(e) =>
                              updateTier(idx, {
                                benefits: e.target.value.split('\n').filter(Boolean),
                              })
                            }
                          />
                        </Field>
                      </div>
                    ))}
                  </div>

                  {/* Treasury Contact & QR */}
                  <div className={sectionCls}>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                      Contacto de Tesorería & QR
                    </div>
                    <Field label="Cargar contacto Directiva 2027">
                      <select
                        className={inputCls}
                        value={BOARD_2027.find((o) => o.fullName === data.contactName)?.id || ''}
                        onChange={(e) => {
                          const off = BOARD_2027.find((o) => o.id === e.target.value);
                          if (!off) return;
                          patch({
                            contactName: off.fullName,
                            contactRole: `${off.roleLabel} · Gestión 2027 — Capítulo Estudiantil IEEE EMBS UMSA`,
                            contactEmail: off.email,
                          });
                        }}
                      >
                        <option value="">— Seleccionar directivo 2027 —</option>
                        {BOARD_2027.map((o) => (
                          <option key={o.id} value={o.id}>
                            {o.roleLabel}: {o.fullName}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Nombre responsable">
                      <input
                        className={inputCls}
                        value={data.contactName || ''}
                        onChange={(e) => patch({ contactName: e.target.value })}
                      />
                    </Field>
                    <Field label="Cargo institucional">
                      <input
                        className={inputCls}
                        value={data.contactRole || ''}
                        onChange={(e) => patch({ contactRole: e.target.value })}
                      />
                    </Field>
                    <div className="grid grid-cols-2 gap-2">
                      <Field label="Teléfono / WhatsApp">
                        <input
                          className={inputCls}
                          value={data.contactPhone || ''}
                          onChange={(e) => patch({ contactPhone: e.target.value })}
                        />
                      </Field>
                      <Field label="Correo">
                        <input
                          className={inputCls}
                          value={data.contactEmail || ''}
                          onChange={(e) => patch({ contactEmail: e.target.value })}
                        />
                      </Field>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Field label="Instagram">
                        <input
                          className={inputCls}
                          value={data.instagram || ''}
                          onChange={(e) => patch({ instagram: e.target.value })}
                        />
                      </Field>
                      <Field label="Web">
                        <input
                          className={inputCls}
                          value={data.contactWeb || ''}
                          onChange={(e) => patch({ contactWeb: e.target.value })}
                        />
                      </Field>
                    </div>
                    <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={Boolean(data.showQr)}
                        onChange={(e) => patch({ showQr: e.target.checked })}
                        className="accent-[#00B5E2]"
                      />
                      Mostrar QR de contacto / dossier digital
                    </label>
                    {data.showQr && (
                      <div className="grid grid-cols-2 gap-2">
                        <Field label="Enlace QR (WhatsApp / Web)">
                          <input
                            className={inputCls}
                            value={data.qrUrl || ''}
                            onChange={(e) => patch({ qrUrl: e.target.value })}
                          />
                        </Field>
                        <Field label="Etiqueta QR">
                          <input
                            className={inputCls}
                            value={data.qrLabel || ''}
                            onChange={(e) => patch({ qrLabel: e.target.value })}
                          />
                        </Field>
                      </div>
                    )}
                    <Field label="Nota pie institucional">
                      <input
                        className={inputCls}
                        value={data.footerNote || ''}
                        onChange={(e) => patch({ footerNote: e.target.value })}
                      />
                    </Field>
                  </div>
                </>
              );
            })()}
            {activeTemplate.id === 'doc-certificate' && (
              <>
                <div className={sectionCls}>
                  <button
                    type="button"
                    onClick={onPrint}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#00629B] hover:bg-[#0076ba] text-xs font-semibold text-white"
                  >
                    <Printer size={14} /> Imprimir / Guardar Certificado PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('batch')}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#7B2377]/35 hover:bg-[#7B2377]/55 border border-[#C96BC5]/60 text-xs font-semibold text-white"
                  >
                    <FileSpreadsheet size={14} /> Abrir Lote CSV ({mappedBatchItems.length} filas)
                  </button>
                </div>

                <div className={sectionCls}>
                  <Field label="Rol certificado">
                    <select
                      className={inputCls}
                      value={data.roleBadge}
                      onChange={(e) => {
                        const map = {
                          PARTICIPACIÓN: 'PARTICIPANTE',
                          PONENCIA: 'PONENTE',
                          ORGANIZACIÓN: 'ORGANIZADOR',
                          TALLERISTA: 'TALLERISTA',
                        };
                        patch({ roleBadge: e.target.value, roleText: map[e.target.value] || e.target.value });
                      }}
                    >
                      <option value="PARTICIPACIÓN">Participación (Participante)</option>
                      <option value="PONENCIA">Ponencia (Ponente)</option>
                      <option value="ORGANIZACIÓN">Organización (Organizador)</option>
                      <option value="TALLERISTA">Tallerista</option>
                    </select>
                  </Field>
                  <Field label="Nombre del beneficiario (Serif Caslon)">
                    <input className={inputCls} value={data.recipientName} onChange={(e) => patch({ recipientName: e.target.value })} />
                  </Field>
                  <Field label="Nombre del evento">
                    <textarea rows={2} className={inputCls} value={data.eventName} onChange={(e) => patch({ eventName: e.target.value })} />
                  </Field>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label="Carga horaria">
                      <input className={inputCls} value={data.hoursText} onChange={(e) => patch({ hoursText: e.target.value })} />
                    </Field>
                    <Field label="Código verificación">
                      <input className={inputCls} value={data.verifyCode} onChange={(e) => patch({ verifyCode: e.target.value })} />
                    </Field>
                  </div>
                  <Field label="Lugar y fecha de emisión">
                    <input className={inputCls} value={data.issuePlaceDate} onChange={(e) => patch({ issuePlaceDate: e.target.value })} />
                  </Field>
                  <Field label="Cantidad de firmas">
                    <div className="grid grid-cols-2 gap-2">
                      {[2, 3].map((cnt) => (
                        <button
                          key={cnt}
                          type="button"
                          onClick={() => patch({ signatureCount: cnt })}
                          className={`py-1.5 rounded-lg text-xs font-semibold border ${
                            Number(data.signatureCount) === cnt
                              ? 'bg-[#00629B] border-[#00B5E2] text-white'
                              : 'bg-[#0d1b33] border-slate-700 text-slate-300'
                          }`}
                        >
                          {cnt} Firmas
                        </button>
                      ))}
                    </div>
                  </Field>
                  {(data.signers || []).slice(0, Number(data.signatureCount) === 3 ? 3 : 2).map((sig, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-[#091529] border border-slate-800 space-y-2">
                      <div className="text-[10px] font-bold uppercase text-[#00B5E2]">Firma #{idx + 1}</div>
                      <input
                        className={inputCls}
                        placeholder="Nombre"
                        value={sig.name}
                        onChange={(e) => {
                          const next = [...data.signers];
                          next[idx] = { ...sig, name: e.target.value };
                          patch({ signers: next });
                        }}
                      />
                      <div className="grid grid-cols-2 gap-1.5">
                        <input
                          className={inputCls}
                          placeholder="Cargo"
                          value={sig.role}
                          onChange={(e) => {
                            const next = [...data.signers];
                            next[idx] = { ...sig, role: e.target.value };
                            patch({ signers: next });
                          }}
                        />
                        <input
                          className={inputCls}
                          placeholder="Entidad"
                          value={sig.org}
                          onChange={(e) => {
                            const next = [...data.signers];
                            next[idx] = { ...sig, org: e.target.value };
                            patch({ signers: next });
                          }}
                        />
                      </div>
                    </div>
                  ))}
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input type="checkbox" checked={Boolean(data.showQr)} onChange={(e) => patch({ showQr: e.target.checked })} className="accent-[#00B5E2]" />
                    Incluir QR de verificación
                  </label>
                </div>
              </>
            )}

            {/* EMAIL SIGNATURE + DIRECTIVA ELECTA 2027 */}
            {activeTemplate.id === 'doc-email-signature' && (
              <>
                <div className={sectionCls}>
                  <button
                    type="button"
                    onClick={handleCopyEmailHtml}
                    className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-bold text-white transition-all ${
                      copiedHtml ? 'bg-[#00843D]' : 'bg-[#7B2377] hover:bg-[#932c8e]'
                    }`}
                  >
                    {copiedHtml ? <Check size={15} /> : <Copy size={15} />}
                    {copiedHtml ? 'Firma HTML copiada (pega en Gmail/Outlook)' : 'Copiar Firma HTML (Gmail / Outlook)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowRawHtml((s) => !s)}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-[11px] font-semibold text-slate-300"
                  >
                    <FileCode2 size={13} />
                    {showRawHtml ? 'Ocultar código HTML inline' : 'Ver código HTML inline'}
                  </button>
                  {showRawHtml && (
                    <textarea
                      readOnly
                      rows={6}
                      className={`${inputCls} font-mono text-[10px]`}
                      value={buildEmailSignatureHtml(data, data.logoPublicUrl, styleConfig.designStyle || 'cinematic')}
                    />
                  )}
                </div>

                {/* 1-click Directiva 2027 selector */}
                <div className={sectionCls}>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                    <Users size={13} /> Cargar Directivo 2027
                  </div>
                  <div className="space-y-1">
                    {BOARD_2027.map((off) => {
                      const active = data.fullName === off.fullName;
                      return (
                        <button
                          key={off.id}
                          type="button"
                          onClick={() =>
                            patch({
                              fullName: off.fullName,
                              roleTitle: off.roleFull,
                            })
                          }
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-left text-[11px] ${
                            active
                              ? 'bg-[#00629B]/35 border-[#00B5E2] text-white'
                              : 'bg-[#091529] border-slate-800 text-slate-300 hover:border-slate-600'
                          }`}
                        >
                          <span className="truncate font-semibold">{off.fullName}</span>
                          <span className="font-mono text-[9.5px] uppercase text-[#C96BC5] shrink-0">
                            {off.roleLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className={sectionCls}>
                  <Field label="Nombre completo">
                    <input className={inputCls} value={data.fullName} onChange={(e) => patch({ fullName: e.target.value })} />
                  </Field>
                  <Field label="Cargo en IEEE EMBS UMSA">
                    <input className={inputCls} value={data.roleTitle} onChange={(e) => patch({ roleTitle: e.target.value })} />
                  </Field>
                  <Field label="Línea institucional">
                    <input className={inputCls} value={data.chapterLine} onChange={(e) => patch({ chapterLine: e.target.value })} />
                  </Field>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label="Correo oficial">
                      <input className={inputCls} value={data.email} onChange={(e) => patch({ email: e.target.value })} />
                    </Field>
                    <Field label="WhatsApp / Tel">
                      <input className={inputCls} value={data.phone} onChange={(e) => patch({ phone: e.target.value })} />
                    </Field>
                    <Field label="Web">
                      <input className={inputCls} value={data.web} onChange={(e) => patch({ web: e.target.value })} />
                    </Field>
                    <Field label="Instagram">
                      <input className={inputCls} value={data.instagram} onChange={(e) => patch({ instagram: e.target.value })} />
                    </Field>
                  </div>
                  <Field label="LinkedIn">
                    <input className={inputCls} value={data.linkedin} onChange={(e) => patch({ linkedin: e.target.value })} />
                  </Field>
                  <Field label="URL pública del logo (para correo HTML externo)">
                    <input
                      className={inputCls}
                      placeholder="https://.../logo-embs-umsa-stacked-color.png"
                      value={data.logoPublicUrl || ''}
                      onChange={(e) => patch({ logoPublicUrl: e.target.value })}
                    />
                  </Field>
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={Boolean(data.transparentBg)}
                      onChange={(e) => patch({ transparentBg: e.target.checked })}
                      className="accent-[#00B5E2]"
                    />
                    Banner PNG (1200×300) con fondo transparente
                  </label>
                </div>
              </>
            )}

            {/* SCHEDULE / CRONOGRAMA */}
            {activeTemplate.id === 'event-schedule' && (
              <>
                <div className={sectionCls}>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label="Tag superior">
                      <input className={inputCls} value={data.eventTag} onChange={(e) => patch({ eventTag: e.target.value })} />
                    </Field>
                    <Field label="Encabezado de día">
                      <input className={inputCls} value={data.dayHeader} onChange={(e) => patch({ dayHeader: e.target.value })} />
                    </Field>
                  </div>
                  <Field label="Título del congreso / jornadas">
                    <input className={inputCls} value={data.eventTitle} onChange={(e) => patch({ eventTitle: e.target.value })} />
                  </Field>
                  <Field label="Sede / Auditorio">
                    <input className={inputCls} value={data.venueNote} onChange={(e) => patch({ venueNote: e.target.value })} />
                  </Field>
                  <Field label="Nota al pie (transmisión / acceso)">
                    <input className={inputCls} value={data.footerNote} onChange={(e) => patch({ footerNote: e.target.value })} />
                  </Field>
                </div>

                <div className={sectionCls}>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                      Bloques horarios ({scheduleItems.length})
                    </span>
                    <button
                      type="button"
                      onClick={addScheduleItem}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#00629B] hover:bg-[#0076ba] text-[11px] font-semibold text-white"
                    >
                      <Plus size={12} /> Agregar bloque
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {scheduleItems.map((it, idx) => (
                      <div key={it.id} className="p-2.5 rounded-lg bg-[#091529] border border-slate-800 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono font-bold text-slate-400">#{idx + 1}</span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => moveScheduleItem(idx, -1)}
                              disabled={idx === 0}
                              className="p-1 rounded bg-slate-800 text-slate-300 disabled:opacity-30"
                            >
                              <ArrowUp size={11} />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveScheduleItem(idx, 1)}
                              disabled={idx === scheduleItems.length - 1}
                              className="p-1 rounded bg-slate-800 text-slate-300 disabled:opacity-30"
                            >
                              <ArrowDown size={11} />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteScheduleItem(idx)}
                              disabled={scheduleItems.length <= 1}
                              className="p-1 rounded bg-red-950/70 text-red-300 disabled:opacity-30"
                            >
                              <Trash2 size={11} />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          <input
                            className={inputCls}
                            placeholder="09:00 – 10:00"
                            value={it.time}
                            onChange={(e) => updateScheduleItem(idx, { time: e.target.value })}
                          />
                          <select
                            className={inputCls}
                            value={it.type}
                            onChange={(e) => updateScheduleItem(idx, { type: e.target.value })}
                          >
                            {Object.keys(SCHEDULE_BLOCK_TYPES).map((k) => (
                              <option key={k} value={k}>
                                {k}
                              </option>
                            ))}
                          </select>
                        </div>

                        <input
                          className={inputCls}
                          placeholder="Título del bloque"
                          value={it.title}
                          onChange={(e) => updateScheduleItem(idx, { title: e.target.value })}
                        />
                        <div className="grid grid-cols-3 gap-1.5">
                          <input
                            className={`${inputCls} col-span-2`}
                            placeholder="Ponente / Institución"
                            value={it.speaker}
                            onChange={(e) => updateScheduleItem(idx, { speaker: e.target.value })}
                          />
                          <input
                            className={inputCls}
                            placeholder="Sala"
                            value={it.room}
                            onChange={(e) => updateScheduleItem(idx, { room: e.target.value })}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* CREDENTIALS / BADGES */}
            {activeTemplate.id === 'event-badge' && (
              <>
                <div className={sectionCls}>
                  <Field label="Vista de trabajo e impresión">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => patch({ viewMode: 'single' })}
                        className={`py-2 px-2 rounded-lg text-xs font-semibold border ${
                          data.viewMode !== 'sheet'
                            ? 'bg-[#00629B] border-[#00B5E2] text-white'
                            : 'bg-[#0d1b33] border-slate-700 text-slate-300'
                        }`}
                      >
                        Individual
                      </button>
                      <button
                        type="button"
                        onClick={() => patch({ viewMode: 'sheet' })}
                        className={`inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold border ${
                          data.viewMode === 'sheet'
                            ? 'bg-[#7B2377] border-[#C96BC5] text-white'
                            : 'bg-[#0d1b33] border-slate-700 text-slate-300'
                        }`}
                      >
                        <Grid2x2 size={13} /> Pliego 4× (Corte)
                      </button>
                    </div>
                  </Field>

                  <button
                    type="button"
                    onClick={onPrint}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#00629B] hover:bg-[#0076ba] text-xs font-semibold text-white"
                  >
                    <Printer size={14} /> Imprimir / Guardar PDF Pliego (Escala 100%)
                  </button>

                  <button
                    type="button"
                    onClick={() => setTab('batch')}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#7B2377]/35 hover:bg-[#7B2377]/55 border border-[#C96BC5]/60 text-xs font-semibold text-white"
                  >
                    <FileSpreadsheet size={14} /> Lote CSV ({mappedBatchItems.length} credenciales ·{' '}
                    {badgeSheetPages} hojas)
                  </button>
                </div>

                <div className={sectionCls}>
                  <Field label="Rol (Código de color IEEE oficial)">
                    <div className="grid grid-cols-2 gap-1.5">
                      {Object.values(BADGE_ROLES).map((r) => (
                        <button
                          key={r.label}
                          type="button"
                          onClick={() => patch({ role: r.label })}
                          className={`flex items-center gap-2 py-1.5 px-2.5 rounded-lg text-[11px] font-bold border transition-all ${
                            data.role === r.label
                              ? 'border-white text-white shadow'
                              : 'border-slate-700/80 text-slate-300 bg-[#0d1b33]'
                          }`}
                          style={data.role === r.label ? { backgroundColor: r.bg } : undefined}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-white/45"
                            style={{ backgroundColor: r.bg }}
                          />
                          <span>{r.label}</span>
                        </button>
                      ))}
                    </div>
                  </Field>

                  <Field label="Nombre del evento">
                    <input className={inputCls} value={data.eventName} onChange={(e) => patch({ eventName: e.target.value })} />
                  </Field>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label="Nombre (grande)">
                      <input className={inputCls} value={data.firstName} onChange={(e) => patch({ firstName: e.target.value })} />
                    </Field>
                    <Field label="Apellido">
                      <input className={inputCls} value={data.lastName} onChange={(e) => patch({ lastName: e.target.value })} />
                    </Field>
                  </div>
                  <Field label="Afiliación / Carrera">
                    <input className={inputCls} value={data.affiliation} onChange={(e) => patch({ affiliation: e.target.value })} />
                  </Field>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label="Código gafete">
                      <input className={inputCls} value={data.badgeCode} onChange={(e) => patch({ badgeCode: e.target.value })} />
                    </Field>
                    <Field label="Edición / Ciudad">
                      <input className={inputCls} value={data.editionYear} onChange={(e) => patch({ editionYear: e.target.value })} />
                    </Field>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                      <input type="checkbox" checked={Boolean(data.showPhoto)} onChange={(e) => patch({ showPhoto: e.target.checked })} className="accent-[#00B5E2]" />
                      Incluir foto
                    </label>
                    <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                      <input type="checkbox" checked={Boolean(data.showQr)} onChange={(e) => patch({ showQr: e.target.checked })} className="accent-[#00B5E2]" />
                      Incluir QR
                    </label>
                  </div>
                  {data.showQr && (
                    <div className="grid grid-cols-2 gap-2">
                      <Field label="URL QR">
                        <input className={inputCls} value={data.qrUrl} onChange={(e) => patch({ qrUrl: e.target.value })} />
                      </Field>
                      <Field label="Etiqueta QR">
                        <input className={inputCls} value={data.qrLabel} onChange={(e) => patch({ qrLabel: e.target.value })} />
                      </Field>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Common Social handles */}
            {['social-event', 'social-speaker', 'social-board', 'social-carousel', 'video-screen', 'event-schedule'].includes(
              activeTemplate.id
            ) && (
              <div className={sectionCls}>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Pie institucional y redes
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Instagram">
                    <input className={inputCls} value={data.instagram || ''} onChange={(e) => patch({ instagram: e.target.value })} />
                  </Field>
                  <Field label="Web">
                    <input className={inputCls} value={data.web || ''} onChange={(e) => patch({ web: e.target.value })} />
                  </Field>
                </div>
                <Field label="Correo">
                  <input className={inputCls} value={data.email || ''} onChange={(e) => patch({ email: e.target.value })} />
                </Field>
              </div>
            )}

            {/* Presets & Reset */}
            <div className={sectionCls}>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  <BookMarked size={13} className="text-[#00B5E2]" />
                  Presets guardados
                </span>
                <button
                  type="button"
                  onClick={onResetTemplate}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white"
                  title="Restablecer valores por defecto"
                >
                  <RotateCcw size={12} /> Restablecer
                </button>
              </div>
              <div className="flex gap-1.5">
                <input
                  className={inputCls}
                  placeholder="Nombre del preset..."
                  value={presetName}
                  onChange={(e) => setPresetName(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!presetName.trim()) return;
                    onSavePreset(presetName.trim());
                    setPresetName('');
                  }}
                  className="px-2.5 rounded-lg bg-[#00629B] hover:bg-[#0076ba] text-white shrink-0"
                  title="Guardar preset personalizado"
                >
                  <Save size={14} />
                </button>
              </div>
              {templatePresets.length > 0 && (
                <div className="space-y-1 max-h-72 overflow-y-auto studio-scroll pr-1">
                  {templatePresets.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#091529] border border-slate-800 text-xs"
                    >
                      <button
                        type="button"
                        onClick={() => onLoadPreset(p)}
                        className="text-left text-slate-200 hover:text-[#00B5E2] truncate flex-1 font-medium"
                      >
                        {p.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeletePreset(p.id)}
                        className="text-slate-500 hover:text-red-400"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {cloudUser && onSaveTemplateDefaultsToCloud && (
                <button
                  type="button"
                  onClick={() => onSaveTemplateDefaultsToCloud(activeTemplate.id, data)}
                  className="w-full py-1.5 px-2.5 rounded-lg bg-[#00843D]/25 hover:bg-[#00843D]/40 border border-[#00843D]/60 text-[11px] font-bold text-emerald-200 transition-colors"
                  title="Fija estos textos/datos como predeterminados en la nube para toda la Directiva 2027"
                >
                  Fijar como datos oficiales en la nube
                </button>
              )}
            </div>
          </>
        )}

        {/* ================= TAB 2: MEDIOS & LOGOS ================= */}
        {tab === 'media' && (
          <>
            <div className={sectionCls}>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                Fotografía (Ponente / Directivo / Credencial / Miniatura)
              </div>
              <label className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border border-dashed border-slate-600 hover:border-[#00B5E2] bg-[#091529] cursor-pointer text-xs font-semibold text-slate-200 transition-colors">
                <Upload size={14} className="text-[#00B5E2]" />
                <span>{media.photo ? 'Cambiar fotografía' : 'Subir fotografía (JPG/PNG)'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleSingleImageUpload(e, 'photo')}
                />
              </label>

              {media.photo && (
                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center justify-between">
                    <img
                      src={media.photo}
                      alt="Preview"
                      className="w-12 h-12 rounded-lg object-cover border border-slate-700"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (cloudUser && onDeleteCloudMedia && media.storagePaths?.photo) {
                          onDeleteCloudMedia('photo', media.storagePaths.photo);
                        } else {
                          onChangeMedia({ ...media, photo: null, photoZoom: 1, photoX: 0, photoY: 0 });
                        }
                      }}
                      className="text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1"
                    >
                      <Trash2 size={12} /> Quitar
                    </button>
                  </div>

                  <Field label={`Zoom (${(media.photoZoom || 1).toFixed(2)}×)`}>
                    <input
                      type="range"
                      min="0.8"
                      max="2.5"
                      step="0.05"
                      value={media.photoZoom ?? 1}
                      onChange={(e) => onChangeMedia({ ...media, photoZoom: Number(e.target.value) })}
                      className="w-full accent-[#00B5E2]"
                    />
                  </Field>
                  <Field label={`Desplazamiento X (${media.photoX || 0} px)`}>
                    <input
                      type="range"
                      min="-150"
                      max="150"
                      step="2"
                      value={media.photoX ?? 0}
                      onChange={(e) => onChangeMedia({ ...media, photoX: Number(e.target.value) })}
                      className="w-full accent-[#00B5E2]"
                    />
                  </Field>
                  <Field label={`Desplazamiento Y (${media.photoY || 0} px)`}>
                    <input
                      type="range"
                      min="-150"
                      max="150"
                      step="2"
                      value={media.photoY ?? 0}
                      onChange={(e) => onChangeMedia({ ...media, photoY: Number(e.target.value) })}
                      className="w-full accent-[#00B5E2]"
                    />
                  </Field>
                  <button
                    type="button"
                    onClick={() => onChangeMedia({ ...media, photoZoom: 1, photoX: 0, photoY: 0 })}
                    className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-300"
                  >
                    Centrar encuadre
                  </button>
                </div>
              )}
            </div>

            <div className={sectionCls}>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Co-organizadores (Encabezado · Marcos uniformes)
              </div>
              <label className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-dashed border-slate-600 hover:border-[#00B5E2] bg-[#091529] cursor-pointer text-xs text-slate-300">
                <Plus size={14} /> Agregar logos co-organizadores
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => handleMultiLogoUpload(e, 'coLogos')}
                />
              </label>
              {(media.coLogos || []).length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {media.coLogos.map((logo) => (
                    <div
                      key={logo.id}
                      className="relative group bg-white rounded-md p-1.5 h-10 flex items-center"
                    >
                      <img src={logo.dataUrl} alt={logo.name} className="h-full max-w-[72px] object-contain" />
                      <button
                        type="button"
                        onClick={() => {
                          if (cloudUser && onDeleteCloudMedia && logo.storagePath) {
                            onDeleteCloudMedia(`co:${logo.id}`, logo.storagePath);
                          } else {
                            onChangeMedia({
                              ...media,
                              coLogos: media.coLogos.filter((c) => c.id !== logo.id),
                            });
                          }
                        }}
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] flex items-center justify-center"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className={sectionCls}>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Auspiciadores (Franja inferior uniforme)
              </div>
              <label className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-dashed border-slate-600 hover:border-[#7B2377] bg-[#091529] cursor-pointer text-xs text-slate-300">
                <Plus size={14} /> Agregar logos auspiciadores
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => handleMultiLogoUpload(e, 'sponsorLogos')}
                />
              </label>
              {(media.sponsorLogos || []).length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {media.sponsorLogos.map((logo) => (
                    <div
                      key={logo.id}
                      className="relative bg-white rounded-md p-1.5 h-10 flex items-center"
                    >
                      <img src={logo.dataUrl} alt={logo.name} className="h-full max-w-[72px] object-contain" />
                      <button
                        type="button"
                        onClick={() => {
                          if (cloudUser && onDeleteCloudMedia && logo.storagePath) {
                            onDeleteCloudMedia(`sponsor:${logo.id}`, logo.storagePath);
                          } else {
                            onChangeMedia({
                              ...media,
                              sponsorLogos: media.sponsorLogos.filter((c) => c.id !== logo.id),
                            });
                          }
                        }}
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] flex items-center justify-center"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className={sectionCls}>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Firmas PNG Transparentes (Documentos y Certificados)
              </div>
              {[0, 1, 2].map((idx) => {
                const sigUrl = media.signatures?.[idx];
                return (
                  <div key={idx} className="flex items-center justify-between gap-2 bg-[#091529] p-2 rounded-lg border border-slate-800">
                    <span className="text-xs text-slate-300 font-medium">Firma #{idx + 1}</span>
                    <div className="flex items-center gap-2">
                      {sigUrl && (
                        <img src={sigUrl} alt={`Firma ${idx + 1}`} className="h-7 max-w-[80px] object-contain bg-white rounded px-1" />
                      )}
                      <label className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200 cursor-pointer">
                        {sigUrl ? 'Cambiar' : 'Subir PNG'}
                        <input
                          type="file"
                          accept="image/png,image/*"
                          className="hidden"
                          onChange={(e) => handleSignatureUpload(e, idx)}
                        />
                      </label>
                      {sigUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            if (cloudUser && onDeleteCloudMedia && media.storagePaths?.[`sig:${idx}`]) {
                              onDeleteCloudMedia(`sig:${idx}`, media.storagePaths[`sig:${idx}`]);
                            } else {
                              const next = [...(media.signatures || [null, null, null])];
                              next[idx] = null;
                              onChangeMedia({ ...media, signatures: next });
                            }
                          }}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* ================= TAB 3: ESTILO & GUÍAS ================= */}
        {tab === 'style' && (
          <>
            {/* 8 COMPLETELY DISTINCT DESIGN STYLES */}
            <div className={sectionCls}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                  Diseño Visual ({DESIGN_STYLES.length} estilos distintos)
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {DESIGN_STYLES.map((ds, idx) => {
                  const active = (styleConfig.designStyle || 'cinematic') === ds.id;
                  return (
                    <button
                      key={ds.id}
                      type="button"
                      onClick={() => onChangeStyle({ ...styleConfig, designStyle: ds.id })}
                      title={ds.shortDesc}
                      className={`w-full text-left px-2.5 py-2 rounded-lg border transition-all ${
                        active
                          ? 'bg-gradient-to-r from-[#00629B] to-[#7B2377] border-[#00B5E2] text-white shadow'
                          : 'bg-[#0d1b33] border-slate-800 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <div className="text-[11px] font-bold truncate">
                        {idx + 1}. {ds.label}
                      </div>
                      <div className={`text-[9.5px] leading-tight mt-0.5 line-clamp-2 ${active ? 'text-white/85' : 'text-slate-400'}`}>
                        {ds.shortDesc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* GENERATED 3D AI ARTWORK GALLERY */}
            {!activeTemplate.transparent && activeTemplate.id !== 'doc-email-signature' && (
              <div className={sectionCls}>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C96BC5]">
                    Arte 3D Biomédico ({VISUAL_ARTWORKS.length - 1} opciones)
                  </span>
                  <label className="text-[10.5px] font-semibold text-[#00B5E2] hover:underline cursor-pointer">
                    + Subir fondo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const dataUrl = await readFileAsDataUrl(file);
                        onChangeMedia({ ...media, customArtwork: dataUrl });
                        onChangeStyle({ ...styleConfig, artworkId: 'custom' });
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-1.5 max-h-64 overflow-y-auto studio-scroll pr-1">
                  {VISUAL_ARTWORKS.map((art) => {
                    const active = (styleConfig.artworkId || 'dna-glass') === art.id;
                    return (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => onChangeStyle({ ...styleConfig, artworkId: art.id })}
                        className={`relative h-14 rounded-lg overflow-hidden border text-left transition-all ${
                          active
                            ? 'border-[#00B5E2] ring-2 ring-[#00B5E2]/50'
                            : 'border-slate-700/80 hover:border-slate-500'
                        }`}
                      >
                        {art.src ? (
                          <img src={art.src} alt={art.label} className="absolute inset-0 w-full h-full object-cover" />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-br from-[#071933] via-[#002855] to-[#4A1448]" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                        <span className="relative z-10 absolute bottom-1 left-2 right-1 text-[10px] font-bold text-white truncate">
                          {art.label}
                        </span>
                      </button>
                    );
                  })}
                  {media.customArtwork && (
                    <button
                      type="button"
                      onClick={() => onChangeStyle({ ...styleConfig, artworkId: 'custom' })}
                      className={`relative h-14 rounded-lg overflow-hidden border text-left ${
                        styleConfig.artworkId === 'custom'
                          ? 'border-[#00B5E2] ring-2 ring-[#00B5E2]/50'
                          : 'border-slate-700/80'
                      }`}
                    >
                      <img src={media.customArtwork} alt="Personalizado" className="absolute inset-0 w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                      <span className="relative z-10 absolute bottom-1 left-2 text-[10px] font-bold text-white">
                        Fondo propio
                      </span>
                    </button>
                  )}
                </div>

                {styleConfig.artworkId !== 'none' && (
                  <Field
                    label={`Presencia del arte 3D (${Math.round(
                      (styleConfig.artworkIntensity ?? 0.72) * 100
                    )}%)`}
                  >
                    <input
                      type="range"
                      min="0.2"
                      max="1"
                      step="0.05"
                      value={styleConfig.artworkIntensity ?? 0.72}
                      onChange={(e) =>
                        onChangeStyle({ ...styleConfig, artworkIntensity: Number(e.target.value) })
                      }
                      className="w-full accent-[#00B5E2]"
                    />
                  </Field>
                )}
              </div>
            )}

            {formatOptions && (
              <div className={sectionCls}>
                <Field label="Formato / Dimensiones">
                  <div className="space-y-1.5">
                    {formatOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChangeStyle({ ...styleConfig, formatId: opt.id })}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                          styleConfig.formatId === opt.id
                            ? 'bg-[#00629B] border-[#00B5E2] text-white'
                            : 'bg-[#0d1b33] border-slate-800 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className="font-mono text-[10px] opacity-80">
                          {opt.width}×{opt.height}
                        </span>
                      </button>
                    ))}
                  </div>
                </Field>
              </div>
            )}

            {activeTemplate.id === 'event-badge' && (
              <div className={sectionCls}>
                <Field label="Tamaño de credencial (porta-gafete)">
                  <div className="space-y-1.5">
                    {Object.values(BADGE_SIZES).map((bs) => (
                      <button
                        key={bs.id}
                        type="button"
                        onClick={() => patch({ badgeSizeId: bs.id })}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold border ${
                          data.badgeSizeId === bs.id
                            ? 'bg-[#00629B] border-[#00B5E2] text-white'
                            : 'bg-[#0d1b33] border-slate-800 text-slate-300'
                        }`}
                      >
                        <span>{bs.label}</span>
                        <span className="font-mono text-[10px] opacity-80">
                          {bs.width}×{bs.height}
                        </span>
                      </button>
                    ))}
                  </div>
                </Field>

                <Field label="Hoja del pliego de impresión (4 por hoja)">
                  <div className="grid grid-cols-2 gap-2">
                    {Object.values(PAPER_FORMATS_PORTRAIT).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => patch({ paperId: p.id })}
                        className={`py-2 px-2 rounded-lg text-xs font-semibold border ${
                          (data.paperId || 'carta') === p.id
                            ? 'bg-[#7B2377] border-[#C96BC5] text-white'
                            : 'bg-[#0d1b33] border-slate-800 text-slate-300'
                        }`}
                      >
                        {p.id.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </Field>
              </div>
            )}

            {!activeTemplate.transparent && activeTemplate.id !== 'doc-email-signature' && (
              <div className={sectionCls}>
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#00B5E2]">
                  <Palette size={13} /> Motivo Biomédico SVG (Determinista)
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {BIOMEDICAL_MOTIFS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onChangeStyle({ ...styleConfig, motif: m.id })}
                      className={`px-2.5 py-2 rounded-lg text-[11px] font-semibold border text-left transition-all ${
                        styleConfig.motif === m.id
                          ? 'bg-[#7B2377] border-[#C96BC5] text-white'
                          : 'bg-[#0d1b33] border-slate-800 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {styleConfig.motif !== 'none' && (
                  <>
                    <div className="flex items-end gap-2">
                      <div className="flex-1">
                        <Field label={`Semilla fija (#${styleConfig.seed})`}>
                          <input
                            type="range"
                            min="1"
                            max="999"
                            value={styleConfig.seed}
                            onChange={(e) => onChangeStyle({ ...styleConfig, seed: Number(e.target.value) })}
                            className="w-full accent-[#00B5E2]"
                          />
                        </Field>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onChangeStyle({ ...styleConfig, seed: Math.floor(Math.random() * 998) + 1 })
                        }
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 mb-0.5"
                        title="Nueva semilla determinista"
                      >
                        <Shuffle size={14} />
                      </button>
                    </div>

                    <Field
                      label={`Opacidad (${Math.round(
                        Math.min(styleConfig.opacity, maxMotifOpacity) * 100
                      )}% · Tope norma IEEE: ${Math.round(maxMotifOpacity * 100)}%)`}
                    >
                      <input
                        type="range"
                        min="0.02"
                        max={maxMotifOpacity}
                        step="0.005"
                        value={Math.min(styleConfig.opacity, maxMotifOpacity)}
                        onChange={(e) => onChangeStyle({ ...styleConfig, opacity: Number(e.target.value) })}
                        className="w-full accent-[#7B2377]"
                      />
                    </Field>
                  </>
                )}
              </div>
            )}

            <div className={sectionCls}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={15} className="text-[#00B5E2]" />
                  <div>
                    <div className="text-xs font-bold text-slate-100">Zonas Seguras</div>
                    <div className="text-[10px] text-slate-400">Solo vista previa (nunca se exporta)</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onChangeStyle({ ...styleConfig, showSafeZones: !activeStyleSafeZones(styleConfig) })}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors ${
                    styleConfig.showSafeZones
                      ? 'bg-[#00B5E2] text-[#051124]'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {styleConfig.showSafeZones ? 'ACTIVO' : 'OCULTO'}
                </button>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#002855]/45 border border-[#00629B]/50 space-y-1.5">
              <div className="text-[11px] font-bold text-[#00B5E2] uppercase tracking-wider">
                Cumplimiento IEEE EMBS UMSA · 2027
              </div>
              <div className="flex items-center gap-1.5">
                {['#00629B', '#7B2377', '#002855', '#00B5E2', '#007377', '#8E9093'].map((hex) => (
                  <span
                    key={hex}
                    className="w-5 h-5 rounded-md border border-white/20"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Tokens bloqueados a <code className="text-slate-200">BRAND_SYSTEM.md</code>. Directiva Electa 2027 pre-cargada.
              </p>
            </div>
          </>
        )}
      </div>

      {/* Persistent Reset Footer Bar (always accessible in every tab) */}
      {onResetSection && (
        <div className="shrink-0 border-t border-slate-800/90 bg-[#09162b] px-3 py-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setConfirmResetAll(false);
              onResetSection(tab);
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg bg-[#0d1d38] hover:bg-slate-800 border border-slate-700/80 text-[11px] font-semibold text-slate-200 transition-colors"
            title="Restaura únicamente los cambios de esta pestaña"
          >
            <RotateCcw size={12} className="text-[#00B5E2]" />
            <span>
              Restaurar{' '}
              {tab === 'content'
                ? 'Contenido'
                : tab === 'customize'
                  ? 'Libre'
                  : tab === 'media'
                    ? 'Medios'
                    : tab === 'batch'
                      ? 'CSV'
                      : 'Estilo'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (!confirmResetAll) {
                setConfirmResetAll(true);
                setTimeout(() => setConfirmResetAll(false), 3200);
                return;
              }
              setConfirmResetAll(false);
              onResetSection('all');
            }}
            className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg border text-[11px] font-bold transition-colors ${
              confirmResetAll
                ? 'bg-[#BA0C2F] border-red-400 text-white'
                : 'bg-red-950/40 hover:bg-red-900/50 border-red-900/60 text-red-200'
            }`}
            title="Restaura toda la plantilla activa (textos, estilo, colores y capas libres)"
          >
            <RotateCcw size={12} />
            <span>{confirmResetAll ? '¿Confirmar?' : 'Todo'}</span>
          </button>
        </div>
      )}
    </aside>
  );
}

function activeStyleSafeZones(cfg) {
  return Boolean(cfg?.showSafeZones);
}
