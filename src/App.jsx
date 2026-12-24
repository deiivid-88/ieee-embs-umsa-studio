import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toJpeg, toPng } from 'html-to-image';
import {
  Activity,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Download,
  FileImage,
  FileSpreadsheet,
  FolderArchive,
  Grid2x2,
  HelpCircle,
  Maximize2,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Printer,
  ShieldCheck,
  Sparkles,
  Sun,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

import {
  BADGE_SIZES,
  BOARD_2027,
  CATEGORIES,
  LOGOS,
  PAPER_FORMATS_LANDSCAPE,
  PAPER_FORMATS_PORTRAIT,
  SCHEDULE_FORMATS,
  SOCIAL_FORMATS,
  TEMPLATE_CATALOG,
  VIDEO_OVERLAY_FORMATS,
  applyDesignStyleAndColors,
  getThemeTokens,
} from './brand/theme';
import { DEFAULT_STUDIO_PRESETS, DEFAULT_TEMPLATE_DATA } from './brand/defaultData';
import { INITIAL_CALENDAR_2027 } from './brand/calendar2027';
import { DESIGN_STYLES, DesignStyleOverlay, resolveBaseLayout } from './brand/DynamicVisuals';
import {
  mapBadgeCsvRow,
  mapCertificateCsvRow,
  parseCsvRecords,
} from './brand/csvUtils';
import SafeZoneOverlay from './brand/SafeZoneOverlay';
import SidebarEditor from './components/SidebarEditor';
import EditorialCalendar from './components/EditorialCalendar';
import CloudAuthModal from './components/CloudAuthModal';
import QuickGuideModal from './components/QuickGuideModal';
import LogoKitModal from './components/LogoKitModal';
import FreeformLayersOverlay from './components/FreeformLayersOverlay';
import { supabase, isSupabaseConfigured } from './lib/supabaseClient';
import {
  buildMediaPatchFromRows,
  compressImageForUpload,
  deleteCloudCalendarEvent,
  deleteCloudPreset,
  deleteSharedMediaSlot,
  fetchCloudCalendar,
  fetchCloudMediaRows,
  fetchCloudPresets,
  fetchStudioSettings,
  uploadFreeformImageFile,
  uploadSharedMediaFile,
  upsertCloudCalendarBatch,
  upsertCloudCalendarEvent,
  upsertCloudPreset,
  upsertStudioSetting,
} from './lib/cloudSync';

// Social templates
import EventTemplate from './templates/social/EventTemplate';
import SpeakerTemplate from './templates/social/SpeakerTemplate';
import BoardTemplate from './templates/social/BoardTemplate';
import CarouselTemplate from './templates/social/CarouselTemplate';
import FbCoverTemplate from './templates/social/FbCoverTemplate';
import HighlightsVcardTemplate, {
  IG_HIGHLIGHTS_PRESETS,
  IgHighlightsStripPreview,
} from './templates/social/HighlightsVcardTemplate';

// Video templates
import YoutubeThumbTemplate from './templates/video/YoutubeThumbTemplate';
import LowerThirdTemplate from './templates/video/LowerThirdTemplate';
import VideoOverlayTemplate from './templates/video/VideoOverlayTemplate';
import StreamScreenTemplate from './templates/video/StreamScreenTemplate';

// Docs templates
import LetterheadTemplate, {
  LetterheadFooterStrip,
  LetterheadHeaderStrip,
} from './templates/docs/LetterheadTemplate';
import CertificateTemplate from './templates/docs/CertificateTemplate';
import EmailSignatureTemplate, {
  buildEmailSignatureHtml,
} from './templates/docs/EmailSignatureTemplate';
import OfficeSlideMaster from './templates/docs/OfficeSlideMaster';
import SponsorDossierTemplate from './templates/docs/SponsorDossierTemplate';

// Events templates
import ScheduleTemplate from './templates/events/ScheduleTemplate';
import BadgeCard, { BadgeSheetImposition } from './templates/events/BadgeTemplate';

const DRAFT_STORAGE_KEY = 'ieee_embs_umsa_studio_draft_v3_dynamic';
const PRESETS_STORAGE_KEY = 'ieee_embs_umsa_studio_presets_v1';
const CALENDAR_STORAGE_KEY = 'ieee_embs_umsa_calendar_2027_v2_46';

// Clear stale quotes from previously cached drafts cleanly
function loadSavedDraft() {
  try {
    const raw =
      localStorage.getItem(DRAFT_STORAGE_KEY) ||
      localStorage.getItem('ieee_embs_umsa_studio_draft_v2_2027');
    if (!raw) return null;
    const normalized = raw
      .replace(/Aarón David Álvarez Chura/g, 'Aaron David Alvarez Chura')
      .replace(/Aarón David/g, 'Aaron David')
      .replace(/Álvarez Chura/g, 'Alvarez Chura');
    const parsed = JSON.parse(normalized);
    if (parsed?.templateDataMap?.['social-board']) {
      parsed.templateDataMap['social-board'].showQuote = false;
      parsed.templateDataMap['social-board'].memberQuote = '';
    }
    return parsed;
  } catch {
    return null;
  }
}

function mergeWithBaseCalendar(list) {
  const safeList = Array.isArray(list) ? list : [];
  const existingIds = new Set(safeList.map((ev) => ev.id));
  const missing = INITIAL_CALENDAR_2027.filter((ev) => !existingIds.has(ev.id));
  return missing.length > 0 ? [...safeList, ...missing] : safeList;
}

function mergeWithDefaultPresets(list) {
  const safeList = Array.isArray(list) ? list : [];
  const defaultIds = new Set(DEFAULT_STUDIO_PRESETS.map((p) => p.id));
  const userPresets = safeList.filter((p) => !defaultIds.has(p.id));
  return [...userPresets, ...DEFAULT_STUDIO_PRESETS];
}

function loadSavedPresets() {
  try {
    const raw = localStorage.getItem(PRESETS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return mergeWithDefaultPresets(parsed);
  } catch {
    return DEFAULT_STUDIO_PRESETS;
  }
}

function loadSavedCalendar() {
  try {
    const rawV2 = localStorage.getItem(CALENDAR_STORAGE_KEY);
    if (rawV2) {
      const parsed = JSON.parse(rawV2);
      if (Array.isArray(parsed) && parsed.length > 0) return mergeWithBaseCalendar(parsed);
    }
    // Migrate statuses & any custom events from legacy v1 (30 dates) into the new 48-date calendar
    const rawV1 = localStorage.getItem('ieee_embs_umsa_calendar_2027_v1');
    if (rawV1) {
      const parsedV1 = JSON.parse(rawV1);
      if (Array.isArray(parsedV1) && parsedV1.length > 0) {
        const statusById = new Map(parsedV1.map((ev) => [ev.id, ev.status]));
        const customEvents = parsedV1.filter((ev) => ev.isCustom);
        const mergedBase = INITIAL_CALENDAR_2027.map((ev) => ({
          ...ev,
          status: statusById.get(ev.id) || ev.status,
        }));
        return [...mergedBase, ...customEvents];
      }
    }
    return INITIAL_CALENDAR_2027;
  } catch {
    return INITIAL_CALENDAR_2027;
  }
}

function slugifyName(str = '') {
  return (
    String(str)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 40) || 'item'
  );
}

function triggerDownload(dataUrl, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function waitForNodeAssets(node) {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  if (!node) return;
  const imgs = Array.from(node.querySelectorAll('img'));
  await Promise.all(
    imgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) {
        return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
      }
      return new Promise((resolve) => {
        const done = () => resolve();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
        setTimeout(done, 2500);
      });
    })
  );
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
}

export default function App() {
  const saved = useMemo(() => loadSavedDraft(), []);

  const [activeCategory, setActiveCategory] = useState(saved?.activeCategory || 'social');
  const [activeTemplateId, setActiveTemplateId] = useState(saved?.activeTemplateId || 'social-event');
  const [themeMode, setThemeMode] = useState(saved?.themeMode || 'dark');
  const [crispMode, setCrispMode] = useState(saved?.crispMode ?? true);
  const [motionEnabled, setMotionEnabled] = useState(saved?.motionEnabled ?? true);
  const [exportScale, setExportScale] = useState(saved?.exportScale || 2);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [calendarEvents, setCalendarEvents] = useState(() => loadSavedCalendar());

  const [templateDataMap, setTemplateDataMap] = useState(() => {
    const merged = {};
    for (const key of Object.keys(DEFAULT_TEMPLATE_DATA)) {
      merged[key] = {
        ...DEFAULT_TEMPLATE_DATA[key],
        ...(saved?.templateDataMap?.[key] || {}),
      };
    }
    return merged;
  });

  const [media, setMedia] = useState({
    photo: null,
    photoZoom: 1,
    photoX: 0,
    photoY: 0,
    customArtwork: null,
    boardPhotos: {},
    coLogos: [],
    sponsorLogos: [],
    signatures: [null, null, null],
  });

  const [styleConfigMap, setStyleConfigMap] = useState(() => {
    const base = {};
    for (const tpl of TEMPLATE_CATALOG) {
      let defaultFormat = '4:5';
      if (tpl.id === 'video-overlay') defaultFormat = '9:16';
      else if (
        tpl.id === 'doc-letterhead' ||
        tpl.id === 'doc-certificate' ||
        tpl.id === 'doc-sponsor-dossier'
      ) {
        defaultFormat = 'carta';
      } else if (tpl.id === 'event-schedule') defaultFormat = '4:5';

      base[tpl.id] = {
        formatId: defaultFormat,
        motif: tpl.defaultMotif,
        designStyle: tpl.defaultDesignStyle || 'cinematic',
        artworkId: tpl.defaultArtwork || 'dna-glass',
        artworkIntensity: 0.72,
        seed: 42,
        opacity:
          tpl.id === 'doc-letterhead' ||
          tpl.id === 'doc-certificate' ||
          tpl.id === 'doc-sponsor-dossier'
            ? 0.04
            : tpl.defaultMode === 'dark'
              ? 0.11
              : 0.07,
        showSafeZones: false,
        ...(saved?.styleConfigMap?.[tpl.id] || {}),
      };
    }
    return base;
  });

  const [presets, setPresets] = useState(() => loadSavedPresets());
  const [exportStatus, setExportStatus] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  // Supabase Cloud Sync & Directiva Auth
  const [cloudUser, setCloudUser] = useState(null);
  const [cloudStatus, setCloudStatus] = useState(isSupabaseConfigured ? 'syncing' : 'offline');
  const [cloudModalOpen, setCloudModalOpen] = useState(false);
  const [cloudCalendarCount, setCloudCalendarCount] = useState(0);
  const [guideOpen, setGuideOpen] = useState(false);
  const [logoKitOpen, setLogoKitOpen] = useState(false);
  const [selectedLayerId, setSelectedLayerId] = useState(null);

  const [carouselSlideOverride, setCarouselSlideOverride] = useState(null);
  const [highlightIdxOverride, setHighlightIdxOverride] = useState(null);
  const [batchDataOverride, setBatchDataOverride] = useState(null);
  const [officeAssetType, setOfficeAssetType] = useState(null);
  const [printBatchItems, setPrintBatchItems] = useState(null);

  const stageRef = useRef(null);
  const exportCloneRef = useRef(null);
  const officeCloneRef = useRef(null);
  const [stageRect, setStageRect] = useState({ width: 900, height: 700 });
  const [zoomMode, setZoomMode] = useState('fit');
  const [manualZoom, setManualZoom] = useState(1);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setStageRect({ width: Math.max(200, width), height: Math.max(200, height) });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeCategory]);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(
          DRAFT_STORAGE_KEY,
          JSON.stringify({
            activeCategory,
            activeTemplateId,
            themeMode,
            crispMode,
            motionEnabled,
            exportScale,
            templateDataMap,
            styleConfigMap,
          })
        );
      } catch {
        // Ignore storage quota errors
      }
    }, 450);
    return () => clearTimeout(timer);
  }, [
    activeCategory,
    activeTemplateId,
    themeMode,
    crispMode,
    motionEnabled,
    exportScale,
    templateDataMap,
    styleConfigMap,
  ]);

  useEffect(() => {
    try {
      localStorage.setItem(CALENDAR_STORAGE_KEY, JSON.stringify(calendarEvents));
    } catch {
      // ignore
    }
  }, [calendarEvents]);

  const syncFromCloud = useCallback(async () => {
    if (!supabase) {
      setCloudStatus('offline');
      return;
    }
    setCloudStatus('syncing');
    try {
      const [calRes, preRes, mediaRes, settingsRes] = await Promise.all([
        fetchCloudCalendar(),
        fetchCloudPresets(),
        fetchCloudMediaRows(),
        fetchStudioSettings(),
      ]);

      if (!calRes.error && Array.isArray(calRes.data)) {
        setCloudCalendarCount(calRes.data.length);
        if (calRes.data.length > 0) {
          setCalendarEvents(mergeWithBaseCalendar(calRes.data));
        }
      }
      if (!settingsRes.error && settingsRes.data?.template_defaults) {
        const cloudDefaults = settingsRes.data.template_defaults;
        setTemplateDataMap((prev) => {
          const next = { ...prev };
          for (const key of Object.keys(cloudDefaults)) {
            next[key] = { ...(DEFAULT_TEMPLATE_DATA[key] || {}), ...cloudDefaults[key] };
          }
          return next;
        });
      }
      if (!preRes.error && Array.isArray(preRes.data) && preRes.data.length > 0) {
        const mergedPresets = mergeWithDefaultPresets(preRes.data);
        setPresets(mergedPresets);
        try {
          localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(mergedPresets));
        } catch {
          // ignore
        }
      }
      if (!mediaRes.error && Array.isArray(mediaRes.data) && mediaRes.data.length > 0) {
        const patch = buildMediaPatchFromRows(mediaRes.data);
        setMedia((prev) => ({
          ...prev,
          photo: patch.photo || prev.photo,
          customArtwork: patch.customArtwork || prev.customArtwork,
          boardPhotos: { ...(prev.boardPhotos || {}), ...patch.boardPhotos },
          coLogos: patch.coLogos.length > 0 ? patch.coLogos : prev.coLogos,
          sponsorLogos: patch.sponsorLogos.length > 0 ? patch.sponsorLogos : prev.sponsorLogos,
          signatures: [
            patch.signatures[0] || prev.signatures?.[0] || null,
            patch.signatures[1] || prev.signatures?.[1] || null,
            patch.signatures[2] || prev.signatures?.[2] || null,
          ],
          storagePaths: { ...(prev.storagePaths || {}), ...patch.storagePaths },
        }));
      }

      if (calRes.error && preRes.error && mediaRes.error) {
        setCloudStatus('offline');
      } else {
        setCloudStatus('synced');
      }
    } catch {
      setCloudStatus('offline');
    }
  }, []);

  // Auth listener + initial cloud fetch + Realtime subscriptions
  useEffect(() => {
    if (!supabase) return undefined;

    supabase.auth.getSession().then(({ data }) => {
      setCloudUser(data?.session?.user || null);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setCloudUser(session?.user || null);
    });

    syncFromCloud();

    const channel = supabase
      .channel('embs-studio-sync')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'calendar_events' },
        async () => {
          const { data, error } = await fetchCloudCalendar();
          if (!error && Array.isArray(data)) {
            setCloudCalendarCount(data.length);
            if (data.length > 0) setCalendarEvents(mergeWithBaseCalendar(data));
          }
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'studio_settings' },
        async () => {
          const { data, error } = await fetchStudioSettings();
          if (!error && data?.template_defaults) {
            const cloudDefaults = data.template_defaults;
            setTemplateDataMap((prev) => {
              const next = { ...prev };
              for (const key of Object.keys(cloudDefaults)) {
                next[key] = { ...(DEFAULT_TEMPLATE_DATA[key] || {}), ...cloudDefaults[key] };
              }
              return next;
            });
          }
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'shared_presets' },
        async () => {
          const { data, error } = await fetchCloudPresets();
          if (!error && Array.isArray(data)) {
            setPresets(mergeWithDefaultPresets(data));
          }
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'shared_media' },
        async () => {
          const { data, error } = await fetchCloudMediaRows();
          if (!error && Array.isArray(data)) {
            const patch = buildMediaPatchFromRows(data);
            setMedia((prev) => ({
              ...prev,
              photo: patch.photo,
              customArtwork: patch.customArtwork,
              boardPhotos: patch.boardPhotos,
              coLogos: patch.coLogos,
              sponsorLogos: patch.sponsorLogos,
              signatures: patch.signatures,
              storagePaths: patch.storagePaths,
            }));
          }
        }
      )
      .subscribe();

    return () => {
      authListener?.subscription?.unsubscribe();
      supabase.removeChannel(channel);
    };
  }, [syncFromCloud]);

  const handleSeedCalendarToCloud = async () => {
    const { error } = await upsertCloudCalendarBatch(calendarEvents);
    if (error) throw error;
    setCloudCalendarCount(calendarEvents.length);
    setCloudStatus('synced');
    setExportStatus(`${calendarEvents.length} fechas sincronizadas en Supabase`);
    setTimeout(() => setExportStatus(''), 3200);
  };

  const handleSaveTemplateDefaultsToCloud = async (templateId, templateData) => {
    if (!cloudUser) return;
    setExportStatus('Guardando datos oficiales en la nube...');
    const { data: existing } = await fetchStudioSettings();
    const mergedDefaults = {
      ...(existing?.template_defaults || {}),
      [templateId]: templateData,
    };
    const { error } = await upsertStudioSetting('template_defaults', mergedDefaults);
    if (error) {
      setExportStatus(`Error al guardar: ${error.message}`);
    } else {
      setExportStatus('Datos oficiales fijados en la nube para todos');
    }
    setTimeout(() => setExportStatus(''), 3200);
  };

  const handleUploadCloudMedia = async (file, slotKey, kind, label = '') => {
    setExportStatus('Subiendo imagen a la nube...');
    const { data, error } = await uploadSharedMediaFile(file, slotKey, kind, label);
    if (error) {
      setExportStatus(`Error al subir: ${error.message}`);
      setTimeout(() => setExportStatus(''), 4000);
      return;
    }
    const { publicUrl, storagePath } = data;
    setMedia((prev) => {
      const nextPaths = { ...(prev.storagePaths || {}), [slotKey]: storagePath };
      if (kind === 'photo') return { ...prev, photo: publicUrl, storagePaths: nextPaths };
      if (kind === 'customArtwork') return { ...prev, customArtwork: publicUrl, storagePaths: nextPaths };
      if (kind === 'board') {
        const memberId = slotKey.replace(/^board:/, '');
        return {
          ...prev,
          boardPhotos: { ...(prev.boardPhotos || {}), [memberId]: publicUrl },
          storagePaths: nextPaths,
        };
      }
      if (kind === 'coLogo') {
        const id = slotKey.replace(/^co:/, '');
        return {
          ...prev,
          coLogos: [...(prev.coLogos || []), { id, name: label || 'Co-organizador', dataUrl: publicUrl, storagePath }],
          storagePaths: nextPaths,
        };
      }
      if (kind === 'sponsorLogo') {
        const id = slotKey.replace(/^sponsor:/, '');
        return {
          ...prev,
          sponsorLogos: [...(prev.sponsorLogos || []), { id, name: label || 'Auspiciador', dataUrl: publicUrl, storagePath }],
          storagePaths: nextPaths,
        };
      }
      if (kind === 'signature') {
        const idx = parseInt(slotKey.replace(/^sig:/, ''), 10);
        const nextSigs = [...(prev.signatures || [null, null, null])];
        if (!Number.isNaN(idx) && idx >= 0 && idx < 3) nextSigs[idx] = publicUrl;
        return { ...prev, signatures: nextSigs, storagePaths: nextPaths };
      }
      return { ...prev, storagePaths: nextPaths };
    });
    setExportStatus('Imagen guardada en la nube (visible para todos)');
    setTimeout(() => setExportStatus(''), 3200);
  };

  const handleDeleteCloudMedia = async (slotKey, storagePath) => {
    const { error } = await deleteSharedMediaSlot(slotKey, storagePath);
    if (error) {
      setExportStatus(`Error al eliminar: ${error.message}`);
      setTimeout(() => setExportStatus(''), 3500);
      return;
    }
    setMedia((prev) => {
      const nextPaths = { ...(prev.storagePaths || {}) };
      delete nextPaths[slotKey];
      if (slotKey === 'photo') return { ...prev, photo: null, photoZoom: 1, photoX: 0, photoY: 0, storagePaths: nextPaths };
      if (slotKey === 'customArtwork') return { ...prev, customArtwork: null, storagePaths: nextPaths };
      if (slotKey.startsWith('board:')) {
        const memberId = slotKey.replace(/^board:/, '');
        const nextBoard = { ...(prev.boardPhotos || {}) };
        delete nextBoard[memberId];
        return { ...prev, boardPhotos: nextBoard, storagePaths: nextPaths };
      }
      if (slotKey.startsWith('co:')) {
        const id = slotKey.replace(/^co:/, '');
        return { ...prev, coLogos: (prev.coLogos || []).filter((c) => c.id !== id), storagePaths: nextPaths };
      }
      if (slotKey.startsWith('sponsor:')) {
        const id = slotKey.replace(/^sponsor:/, '');
        return { ...prev, sponsorLogos: (prev.sponsorLogos || []).filter((c) => c.id !== id), storagePaths: nextPaths };
      }
      if (slotKey.startsWith('sig:')) {
        const idx = parseInt(slotKey.replace(/^sig:/, ''), 10);
        const nextSigs = [...(prev.signatures || [null, null, null])];
        if (!Number.isNaN(idx) && idx >= 0 && idx < 3) nextSigs[idx] = null;
        return { ...prev, signatures: nextSigs, storagePaths: nextPaths };
      }
      return { ...prev, storagePaths: nextPaths };
    });
    setExportStatus('Archivo eliminado de la nube');
    setTimeout(() => setExportStatus(''), 2500);
  };

  const activeTemplate = useMemo(
    () => TEMPLATE_CATALOG.find((t) => t.id === activeTemplateId) || TEMPLATE_CATALOG[0],
    [activeTemplateId]
  );

  const categoryTemplates = useMemo(
    () => TEMPLATE_CATALOG.filter((t) => t.category === activeCategory),
    [activeCategory]
  );

  const activeData = templateDataMap[activeTemplate.id] || DEFAULT_TEMPLATE_DATA[activeTemplate.id];
  const activeStyle = styleConfigMap[activeTemplate.id] || {
    formatId: '4:5',
    motif: activeTemplate.defaultMotif,
    designStyle: activeTemplate.defaultDesignStyle || 'cinematic',
    artworkId: activeTemplate.defaultArtwork || 'dna-glass',
    artworkIntensity: 0.72,
    seed: 42,
    opacity: 0.1,
    showSafeZones: false,
  };

  const rawDesignStyle = activeStyle.designStyle || activeTemplate.defaultDesignStyle || 'cinematic';
  const baseLayoutStyle = resolveBaseLayout(rawDesignStyle);

  const theme = useMemo(
    () =>
      applyDesignStyleAndColors(
        getThemeTokens(themeMode, crispMode),
        rawDesignStyle,
        activeStyle.colorOverrides
      ),
    [themeMode, crispMode, rawDesignStyle, activeStyle.colorOverrides]
  );

  const batchMappedItems = useMemo(() => {
    if (activeTemplate.id === 'doc-certificate') {
      const rows = parseCsvRecords(activeData.batchCsvText || '');
      return rows.map((r, i) => mapCertificateCsvRow(r, activeData, i));
    }
    if (activeTemplate.id === 'event-badge') {
      const rows = parseCsvRecords(activeData.batchCsvText || '');
      return rows.map((r, i) => mapBadgeCsvRow(r, activeData, i));
    }
    return [];
  }, [activeTemplate.id, activeData]);

  const isBatchPreviewActive =
    (activeTemplate.id === 'doc-certificate' || activeTemplate.id === 'event-badge') &&
    Boolean(activeData.batchEnabled) &&
    batchMappedItems.length > 0;

  const activeBatchIndex = isBatchPreviewActive
    ? Math.min(Math.max(0, activeData.batchActiveRow || 0), batchMappedItems.length - 1)
    : 0;

  const badgeBatchPageIndex = Math.floor(activeBatchIndex / 4);
  const badgeBatchTotalPages = Math.max(1, Math.ceil(batchMappedItems.length / 4));

  const effectivePreviewData = isBatchPreviewActive ? batchMappedItems[activeBatchIndex] : activeData;

  const canvasDims = useMemo(() => {
    const id = activeTemplate.id;
    if (['social-event', 'social-speaker', 'social-board', 'social-carousel'].includes(id)) {
      const fmt = SOCIAL_FORMATS[activeStyle.formatId] || SOCIAL_FORMATS['4:5'];
      return { width: fmt.width, height: fmt.height, label: fmt.label };
    }
    if (id === 'social-fb-cover') {
      return { width: 1640, height: 624, label: 'Portada Facebook (1640×624)' };
    }
    if (id === 'social-highlights-vcard') {
      if ((activeData.mode || 'highlights') === 'vcard') {
        const fmt = SOCIAL_FORMATS[activeStyle.formatId] || SOCIAL_FORMATS['4:5'];
        return { width: fmt.width, height: fmt.height, label: `vCard QR · ${fmt.label}` };
      }
      return { width: 1080, height: 1080, label: 'Destacada IG Circular (1080×1080)' };
    }
    if (
      id === 'video-youtube' ||
      id === 'video-lower-third' ||
      id === 'video-screen' ||
      id === 'doc-office-kit'
    ) {
      return {
        width: 1920,
        height: 1080,
        label:
          id === 'doc-office-kit'
            ? `Patrón Slide 16:9 (${themeMode === 'dark' ? 'Oscuro' : 'Claro'} · 1920×1080)`
            : 'Full HD 16:9 (1920×1080)',
      };
    }
    if (id === 'video-overlay') {
      const fmt = VIDEO_OVERLAY_FORMATS[activeStyle.formatId] || VIDEO_OVERLAY_FORMATS['9:16'];
      return { width: fmt.width, height: fmt.height, label: fmt.label };
    }
    if (id === 'doc-letterhead' || id === 'doc-sponsor-dossier') {
      const fmt = PAPER_FORMATS_PORTRAIT[activeStyle.formatId] || PAPER_FORMATS_PORTRAIT.carta;
      return { width: fmt.width, height: fmt.height, paperSpec: fmt, label: fmt.label };
    }
    if (id === 'doc-certificate') {
      const fmt = PAPER_FORMATS_LANDSCAPE[activeStyle.formatId] || PAPER_FORMATS_LANDSCAPE.carta;
      return { width: fmt.width, height: fmt.height, paperSpec: fmt, label: fmt.label };
    }
    if (id === 'doc-email-signature') {
      return { width: 1200, height: 300, label: 'Banner Firma PNG (1200×300)' };
    }
    if (id === 'event-schedule') {
      const fmt = SCHEDULE_FORMATS[activeStyle.formatId] || SCHEDULE_FORMATS['4:5'];
      return { width: fmt.width, height: fmt.height, label: fmt.label };
    }
    if (id === 'event-badge') {
      const badgeSpec = BADGE_SIZES[activeData.badgeSizeId] || BADGE_SIZES['90x125'];
      const paperSpec = PAPER_FORMATS_PORTRAIT[activeData.paperId] || PAPER_FORMATS_PORTRAIT.carta;
      if (activeData.viewMode === 'sheet') {
        return {
          width: paperSpec.width,
          height: paperSpec.height,
          badgeSpec,
          paperSpec,
          label: `Pliego ${paperSpec.id.toUpperCase()} (4× ${badgeSpec.mmWidth}×${badgeSpec.mmHeight} mm)`,
        };
      }
      return {
        width: badgeSpec.width,
        height: badgeSpec.height,
        badgeSpec,
        paperSpec,
        label: `Credencial ${badgeSpec.mmWidth}×${badgeSpec.mmHeight} mm`,
      };
    }
    return { width: 1080, height: 1350, label: '1080×1350' };
  }, [
    activeTemplate.id,
    activeStyle.formatId,
    activeData.mode,
    activeData.badgeSizeId,
    activeData.paperId,
    activeData.viewMode,
    themeMode,
  ]);

  const isTransparentPiece =
    activeTemplate.transparent ||
    (activeTemplate.id === 'doc-email-signature' && Boolean(activeData.transparentBg));

  const fitScale = useMemo(() => {
    const padX = 72;
    const isHighlightsStripVisible =
      activeTemplate.id === 'social-highlights-vcard' &&
      (activeData.mode || 'highlights') === 'highlights';
    const padY = isHighlightsStripVisible ? 248 : 96;
    const availW = Math.max(160, stageRect.width - padX);
    const availH = Math.max(160, stageRect.height - padY);
    const ratio = Math.min(availW / canvasDims.width, availH / canvasDims.height, 1);
    return Math.max(0.12, Number(ratio.toFixed(4)));
  }, [stageRect, canvasDims.width, canvasDims.height, activeTemplate.id, activeData.mode]);

  const displayScale = zoomMode === 'fit' ? fitScale : manualZoom;

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    setSelectedLayerId(null);
    if (catId === 'calendar') return;
    const first = TEMPLATE_CATALOG.find((t) => t.category === catId);
    if (first) {
      setActiveTemplateId(first.id);
      setThemeMode(first.defaultMode);
      setZoomMode('fit');
    }
  };

  const handleSelectTemplate = (tpl) => {
    setActiveTemplateId(tpl.id);
    setSelectedLayerId(null);
    setThemeMode(tpl.defaultMode);
    setZoomMode('fit');
  };

  const handleChangeData = (nextData) => {
    setTemplateDataMap((prev) => ({ ...prev, [activeTemplate.id]: nextData }));
  };

  const handleChangeStyle = (nextStyle) => {
    setStyleConfigMap((prev) => ({ ...prev, [activeTemplate.id]: nextStyle }));
  };

  const handleUpdateFreeformLayer = useCallback(
    (layerId, updates) => {
      setStyleConfigMap((prev) => {
        const cur = prev[activeTemplate.id] || {};
        const layers = (cur.layers || []).map((l) => (l.id === layerId ? { ...l, ...updates } : l));
        return { ...prev, [activeTemplate.id]: { ...cur, layers } };
      });
    },
    [activeTemplate.id]
  );

  const handleDeleteFreeformLayer = useCallback(
    (layerId) => {
      setStyleConfigMap((prev) => {
        const cur = prev[activeTemplate.id] || {};
        const layers = (cur.layers || []).filter((l) => l.id !== layerId);
        return { ...prev, [activeTemplate.id]: { ...cur, layers } };
      });
      setSelectedLayerId((cur) => (cur === layerId ? null : cur));
    },
    [activeTemplate.id]
  );

  const handleAddFreeformPhoto = async (file) => {
    if (!file) return;
    let srcUrl = null;
    try {
      const compressed = await compressImageForUpload(file, 'photo');
      if (cloudUser && supabase) {
        setExportStatus('Subiendo foto libre a la nube...');
        const { url, error } = await uploadFreeformImageFile(compressed);
        if (!error && url) {
          srcUrl = url;
          setExportStatus('Foto libre agregada (guardada en la nube)');
          setTimeout(() => setExportStatus(''), 2600);
        }
      }
      if (!srcUrl) {
        srcUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = reject;
          reader.readAsDataURL(compressed);
        });
      }
    } catch {
      return;
    }

    const cw = canvasDims.width;
    const ch = canvasDims.height;
    const size = Math.min(400, Math.round(cw * 0.36));
    const newLayer = {
      id: `layer-img-${Date.now()}`,
      type: 'image',
      label: file.name.replace(/\.[^.]+$/, '').slice(0, 20) || 'Foto',
      src: srcUrl,
      shape: 'rounded',
      objectFit: 'cover',
      x: Math.round((cw - size) / 2),
      y: Math.round((ch - size) / 2),
      width: size,
      height: size,
      rotation: 0,
      opacity: 1,
      borderColor: theme.accentPrimary || '#00B5E2',
      borderWidth: 4,
      borderRadius: 28,
      shadow: true,
    };
    handleChangeStyle({
      ...activeStyle,
      layers: [...(activeStyle.layers || []), newLayer],
    });
    setSelectedLayerId(newLayer.id);
  };

  const handleInsertOfficialLogo = (logo) => {
    const cw = canvasDims.width;
    const ch = canvasDims.height;
    const aspect = logo.aspect || 1;
    const w =
      aspect > 2
        ? Math.min(540, Math.round(cw * 0.5))
        : Math.min(280, Math.round(cw * 0.26));
    const h = Math.max(48, Math.round(w / aspect));
    const newLayer = {
      id: `layer-logo-${Date.now()}`,
      type: 'image',
      label: logo.name.slice(0, 22),
      src: logo.src,
      shape: 'rect',
      objectFit: 'contain',
      x: Math.round((cw - w) / 2),
      y: Math.round((ch - h) / 2),
      width: w,
      height: h,
      rotation: 0,
      opacity: 1,
      borderWidth: 0,
      borderRadius: 0,
      shadow: false,
    };
    handleChangeStyle({
      ...activeStyle,
      layers: [...(activeStyle.layers || []), newLayer],
    });
    setSelectedLayerId(newLayer.id);
    setExportStatus('Logo insertado en el lienzo (arrastrable)');
    setTimeout(() => setExportStatus(''), 2600);
  };

  // Calendar 2027 handlers (auto-sync to Supabase when Directiva is signed in)
  const handleAddCalendarEvent = async (ev) => {
    setCalendarEvents((prev) => [...prev, ev]);
    if (cloudUser) {
      const { error } = await upsertCloudCalendarEvent(ev);
      if (!error) setCloudCalendarCount((c) => c + 1);
      setExportStatus(
        error
          ? `Guardado local (error nube: ${error.message})`
          : `Fecha publicada en la nube: ${ev.title}`
      );
    } else {
      setExportStatus(`Fecha agregada (local): ${ev.title}`);
    }
    setTimeout(() => setExportStatus(''), 3000);
  };

  const handleUpdateCalendarEvent = async (updatedEv) => {
    setCalendarEvents((prev) => prev.map((ev) => (ev.id === updatedEv.id ? { ...ev, ...updatedEv } : ev)));
    if (cloudUser) {
      const { error } = await upsertCloudCalendarEvent(updatedEv);
      setExportStatus(
        error ? `Actualizado local (error nube)` : `Fecha actualizada en la nube: ${updatedEv.title}`
      );
    } else {
      setExportStatus(`Fecha actualizada (local): ${updatedEv.title}`);
    }
    setTimeout(() => setExportStatus(''), 2800);
  };

  const handleCycleCalendarStatus = async (id) => {
    const order = ['pendiente', 'disenado', 'publicado'];
    let updatedEvent = null;
    setCalendarEvents((prev) =>
      prev.map((ev) => {
        if (ev.id !== id) return ev;
        const nextIdx = (order.indexOf(ev.status) + 1) % order.length;
        updatedEvent = { ...ev, status: order[nextIdx] };
        return updatedEvent;
      })
    );
    if (cloudUser && updatedEvent) {
      await upsertCloudCalendarEvent(updatedEvent);
    }
  };

  const handleDeleteCalendarEvent = async (id) => {
    setCalendarEvents((prev) => prev.filter((ev) => ev.id !== id));
    if (cloudUser) {
      await deleteCloudCalendarEvent(id);
    }
  };

  // Magic 1-click Calendar -> Studio Bridge!
  const handleOpenCalendarEventInStudio = (ev) => {
    const targetTpl =
      TEMPLATE_CATALOG.find((t) => t.id === ev.templateId) ||
      TEMPLATE_CATALOG.find((t) => t.id === 'social-carousel');
    if (!targetTpl) return;

    // Auto-populate the target template with this calendar date's title, date, and copy!
    setTemplateDataMap((prev) => {
      const cur = prev[targetTpl.id] || DEFAULT_TEMPLATE_DATA[targetTpl.id];
      let updated = { ...cur };

      if (targetTpl.id === 'social-carousel') {
        const slides = [...(cur.slides || [])];
        const efIdx = slides.findIndex((s) => s.type === 'efemeride');
        const targetIdx = efIdx >= 0 ? efIdx : 0;
        slides[targetIdx] = {
          ...(slides[targetIdx] || {}),
          type: 'efemeride',
          dateDay: ev.day,
          dateMonth: ev.monthLabel,
          kicker: ev.kicker || `CALENDARIO 2027 · ${(ev.platforms || []).slice(0, 2).join(' & ')}`,
          title: ev.title,
          body: ev.hook || cur.slides?.[targetIdx]?.body || '',
          ...(ev.highlightStat !== undefined ? { highlightStat: ev.highlightStat } : {}),
          ...(ev.highlightLabel !== undefined ? { highlightLabel: ev.highlightLabel } : {}),
        };
        updated = { ...cur, slides, activeSlideIndex: targetIdx };
      } else if (targetTpl.id === 'social-event') {
        updated = {
          ...cur,
          title: ev.title,
          subtitle: ev.hook || cur.subtitle,
          date: `${ev.day} de ${ev.monthLabel.charAt(0) + ev.monthLabel.slice(1).toLowerCase()} · 2027`,
          kicker: `CALENDARIO IEEE EMBS 2027`,
        };
      } else if (targetTpl.id === 'social-board') {
        const isCall = ev.title.toLowerCase().includes('convocatoria');
        updated = isCall
          ? { ...cur, variant: 'convocatoria', callTitle: ev.title, callSubtitle: ev.hook || cur.callSubtitle }
          : { ...cur, variant: 'directiva', term: '2027' };
      } else if (targetTpl.id === 'social-speaker') {
        updated = {
          ...cur,
          talkTopic: ev.title,
          talkSummary: ev.hook || cur.talkSummary,
          date: `${ev.day} ${ev.monthLabel.slice(0, 3)} 2027`,
        };
      } else if (targetTpl.id === 'video-overlay') {
        updated = {
          ...cur,
          topTag: `${ev.day} ${ev.monthLabel.slice(0, 3)} · REEL/TIKTOK`,
          topicBanner: ev.title,
        };
      } else if (targetTpl.id === 'event-schedule') {
        updated = {
          ...cur,
          eventTitle: ev.title,
          dayHeader: `${ev.day} DE ${ev.monthLabel} · 2027`,
        };
      }
      return { ...prev, [targetTpl.id]: updated };
    });

    // Apply recommended format, 3D artwork & design style
    setStyleConfigMap((prev) => ({
      ...prev,
      [targetTpl.id]: {
        ...(prev[targetTpl.id] || {}),
        formatId: ev.formatId || prev[targetTpl.id]?.formatId || '4:5',
        designStyle: ev.designStyle || 'cinematic',
        artworkId: ev.artworkId || targetTpl.defaultArtwork || 'dna-glass',
        ...(ev.isFestive && ev.month === 12
          ? { motif: 'christmas-snowflakes', opacity: 0.2, artworkIntensity: 0.85 }
          : {}),
      },
    }));

    // Mark status as 'disenado' if currently 'pendiente'
    setCalendarEvents((prev) =>
      prev.map((item) =>
        item.id === ev.id && item.status === 'pendiente' ? { ...item, status: 'disenado' } : item
      )
    );

    setActiveCategory(targetTpl.category);
    setActiveTemplateId(targetTpl.id);
    setThemeMode(ev.mode || targetTpl.defaultMode || 'dark');
    setZoomMode('fit');
    setExportStatus(`Cargado desde Calendario: ${ev.day} ${ev.monthLabel}`);
    setTimeout(() => setExportStatus(''), 3200);
  };

  const handleSavePreset = async (name) => {
    const entry = {
      id: `preset-${Date.now()}`,
      name,
      templateId: activeTemplate.id,
      themeMode,
      data: activeData,
      style: activeStyle,
      isCloud: Boolean(cloudUser),
    };
    const next = [entry, ...presets];
    setPresets(next);
    try {
      localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    if (cloudUser) {
      const { error } = await upsertCloudPreset(entry, cloudUser.id);
      setExportStatus(error ? `Preset local (error nube)` : `Preset "${name}" guardado en la nube`);
    } else {
      setExportStatus(`Preset "${name}" guardado`);
    }
    setTimeout(() => setExportStatus(''), 2800);
  };

  const handleLoadPreset = (preset) => {
    const targetTpl = TEMPLATE_CATALOG.find((t) => t.id === preset.templateId) || activeTemplate;
    const baseStyle = buildDefaultStyleForTemplate(targetTpl);
    setTemplateDataMap((prev) => ({ ...prev, [preset.templateId]: preset.data }));
    if (preset.style) {
      setStyleConfigMap((prev) => ({
        ...prev,
        [preset.templateId]: {
          ...baseStyle,
          ...preset.style,
          colorOverrides: preset.style.colorOverrides || {},
          layers: preset.style.layers || [],
          layoutShift: preset.style.layoutShift || { x: 0, y: 0, scale: 1 },
        },
      }));
    }
    if (preset.themeMode) setThemeMode(preset.themeMode);
    setSelectedLayerId(null);
    setExportStatus(`Preset "${preset.name}" aplicado`);
    setTimeout(() => setExportStatus(''), 2200);
  };

  const handleDeletePreset = async (id) => {
    const next = presets.filter((p) => p.id !== id);
    setPresets(next);
    try {
      localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    if (cloudUser) {
      await deleteCloudPreset(id);
    }
  };

  const buildDefaultStyleForTemplate = (tpl) => {
    let defaultFormat = '4:5';
    if (tpl.id === 'video-overlay') defaultFormat = '9:16';
    else if (
      tpl.id === 'doc-letterhead' ||
      tpl.id === 'doc-certificate' ||
      tpl.id === 'doc-sponsor-dossier'
    ) {
      defaultFormat = 'carta';
    } else if (tpl.id === 'event-schedule') defaultFormat = '4:5';

    return {
      formatId: defaultFormat,
      motif: tpl.defaultMotif,
      designStyle: tpl.defaultDesignStyle || 'cinematic',
      artworkId: tpl.defaultArtwork || 'dna-glass',
      artworkIntensity: 0.72,
      seed: 42,
      opacity:
        tpl.id === 'doc-letterhead' ||
        tpl.id === 'doc-certificate' ||
        tpl.id === 'doc-sponsor-dossier'
          ? 0.04
          : tpl.defaultMode === 'dark'
            ? 0.11
            : 0.07,
      showSafeZones: false,
      colorOverrides: {},
      layers: [],
      layoutShift: { x: 0, y: 0, scale: 1 },
    };
  };

  const handleResetTemplate = () => {
    setTemplateDataMap((prev) => ({
      ...prev,
      [activeTemplate.id]: DEFAULT_TEMPLATE_DATA[activeTemplate.id],
    }));
    setExportStatus('Contenido restablecido a Gestión 2027');
    setTimeout(() => setExportStatus(''), 2400);
  };

  const handleResetSection = (section = 'all') => {
    const id = activeTemplate.id;
    const defStyle = buildDefaultStyleForTemplate(activeTemplate);

    if (section === 'content') {
      setTemplateDataMap((prev) => ({ ...prev, [id]: DEFAULT_TEMPLATE_DATA[id] }));
      setExportStatus('Contenido restablecido a Gestión 2027');
    } else if (section === 'customize') {
      setStyleConfigMap((prev) => ({
        ...prev,
        [id]: {
          ...(prev[id] || defStyle),
          layers: [],
          colorOverrides: {},
          layoutShift: { x: 0, y: 0, scale: 1 },
        },
      }));
      setSelectedLayerId(null);
      setExportStatus('Capas libres, colores y posición restablecidos');
    } else if (section === 'style') {
      setStyleConfigMap((prev) => {
        const cur = prev[id] || {};
        return {
          ...prev,
          [id]: {
            ...defStyle,
            layers: cur.layers || [],
            colorOverrides: cur.colorOverrides || {},
            layoutShift: cur.layoutShift || { x: 0, y: 0, scale: 1 },
          },
        };
      });
      setThemeMode(activeTemplate.defaultMode || 'dark');
      setExportStatus('Estilo, arte 3D y formato restablecidos');
    } else if (section === 'media') {
      setMedia({
        photo: null,
        photoZoom: 1,
        photoX: 0,
        photoY: 0,
        customArtwork: null,
        boardPhotos: {},
        coLogos: [],
        sponsorLogos: [],
        signatures: [null, null, null],
      });
      setExportStatus('Medios locales limpiados');
    } else if (section === 'batch') {
      const def = DEFAULT_TEMPLATE_DATA[id] || {};
      setTemplateDataMap((prev) => ({
        ...prev,
        [id]: {
          ...(prev[id] || def),
          batchEnabled: false,
          batchCsvText: def.batchCsvText || '',
          batchActiveRow: 0,
        },
      }));
      setExportStatus('Lote CSV restablecido al ejemplo 2027');
    } else {
      // 'all' — reset entire active template cleanly
      setTemplateDataMap((prev) => ({ ...prev, [id]: DEFAULT_TEMPLATE_DATA[id] }));
      setStyleConfigMap((prev) => ({ ...prev, [id]: defStyle }));
      setThemeMode(activeTemplate.defaultMode || 'dark');
      setSelectedLayerId(null);
      setExportStatus('Plantilla completa restablecida a valores oficiales');
    }
    setTimeout(() => setExportStatus(''), 2800);
  };

  const renderActiveCanvas = useCallback(
    (uidPrefix, slideIdxOverride = null, dataOverride = null) => {
      const renderData = dataOverride || effectivePreviewData;
      const isPreview = uidPrefix === 'preview';
      const effectiveArtIntensity =
        rawDesignStyle === 'minimal-swiss'
          ? Math.min(activeStyle.artworkIntensity ?? 0.72, 0.22)
          : activeStyle.artworkIntensity ?? 0.72;

      const commonProps = {
        data: renderData,
        theme,
        width: canvasDims.width,
        height: canvasDims.height,
        motif: activeStyle.motif,
        seed: activeStyle.seed,
        opacity: activeStyle.opacity,
        designStyle: baseLayoutStyle,
        artworkId: activeStyle.artworkId || activeTemplate.defaultArtwork || 'dna-glass',
        artworkIntensity: effectiveArtIntensity,
        animate: isPreview && motionEnabled,
        media,
        uid: `${uidPrefix}-${activeTemplate.id}`,
      };

      let baseContent = null;
      switch (activeTemplate.id) {
        case 'social-event':
          baseContent = <EventTemplate {...commonProps} />;
          break;
        case 'social-speaker':
          baseContent = <SpeakerTemplate {...commonProps} />;
          break;
        case 'social-board':
          baseContent = <BoardTemplate {...commonProps} />;
          break;
        case 'social-carousel':
          baseContent = <CarouselTemplate {...commonProps} slideIndexOverride={slideIdxOverride} />;
          break;
        case 'social-fb-cover':
          baseContent = <FbCoverTemplate {...commonProps} />;
          break;
        case 'social-highlights-vcard':
          baseContent = (
            <HighlightsVcardTemplate
              {...commonProps}
              highlightIndexOverride={uidPrefix === 'export' ? highlightIdxOverride : null}
            />
          );
          break;
        case 'video-youtube':
          baseContent = <YoutubeThumbTemplate {...commonProps} />;
          break;
        case 'video-lower-third':
          baseContent = <LowerThirdTemplate {...commonProps} />;
          break;
        case 'video-overlay':
          baseContent = <VideoOverlayTemplate {...commonProps} />;
          break;
        case 'video-screen':
          baseContent = <StreamScreenTemplate {...commonProps} />;
          break;
        case 'doc-letterhead':
          baseContent = <LetterheadTemplate {...commonProps} />;
          break;
        case 'doc-certificate':
          baseContent = <CertificateTemplate {...commonProps} />;
          break;
        case 'doc-email-signature':
          baseContent = <EmailSignatureTemplate {...commonProps} />;
          break;
        case 'doc-office-kit':
          baseContent = (
            <OfficeSlideMaster
              mode={themeMode}
              motif={activeStyle.motif}
              seed={activeStyle.seed}
              designStyle={baseLayoutStyle}
              artworkId={activeStyle.artworkId || 'bio-lab'}
              customArtworkUrl={media?.customArtwork}
              footerLabel={renderData.footerLabel}
              uid={`${uidPrefix}-office-slide`}
            />
          );
          break;
        case 'doc-sponsor-dossier':
          baseContent = <SponsorDossierTemplate {...commonProps} />;
          break;
        case 'event-schedule':
          baseContent = <ScheduleTemplate {...commonProps} />;
          break;
        case 'event-badge': {
          const badgeSpec = canvasDims.badgeSpec || BADGE_SIZES['90x125'];
          const paperSpec = canvasDims.paperSpec || PAPER_FORMATS_PORTRAIT.carta;
          if (!dataOverride && activeData.viewMode === 'sheet') {
            const sheetSlice = isBatchPreviewActive
              ? batchMappedItems.slice(badgeBatchPageIndex * 4, badgeBatchPageIndex * 4 + 4)
              : null;
            baseContent = (
              <BadgeSheetImposition
                data={renderData}
                items={sheetSlice}
                pageNumber={isBatchPreviewActive ? badgeBatchPageIndex + 1 : 1}
                totalPages={isBatchPreviewActive ? badgeBatchTotalPages : 1}
                theme={theme}
                badgeSpec={badgeSpec}
                paperSpec={paperSpec}
                motif={activeStyle.motif}
                seed={activeStyle.seed}
                opacity={activeStyle.opacity}
                designStyle={baseLayoutStyle}
                artworkId={activeStyle.artworkId || 'dna-glass'}
                media={media}
                uid={`${uidPrefix}-sheet-${badgeBatchPageIndex}`}
              />
            );
          } else {
            baseContent = (
              <BadgeCard
                {...commonProps}
                width={badgeSpec.width}
                height={badgeSpec.height}
                lanyardPx={badgeSpec.lanyardPx}
              />
            );
          }
          break;
        }
        default:
          return null;
      }

      const shift = activeStyle.layoutShift || { x: 0, y: 0, scale: 1 };
      const hasShift = (shift.x || 0) !== 0 || (shift.y || 0) !== 0 || (shift.scale ?? 1) !== 1;
      const isBadgeSheet = activeTemplate.id === 'event-badge' && !dataOverride && activeData.viewMode === 'sheet';

      return (
        <div
          style={{
            position: 'relative',
            width: canvasDims.width,
            height: canvasDims.height,
            overflow: 'hidden',
            backgroundColor: isTransparentPiece ? 'transparent' : theme.bgCanvas,
          }}
        >
          <div
            style={
              hasShift && !isBadgeSheet
                ? {
                    width: '100%',
                    height: '100%',
                    transform: `translate(${shift.x || 0}px, ${shift.y || 0}px) scale(${shift.scale ?? 1})`,
                    transformOrigin: 'center center',
                  }
                : { width: '100%', height: '100%' }
            }
          >
            {baseContent}
          </div>

          {!isBadgeSheet && (
            <DesignStyleOverlay
              designStyle={rawDesignStyle}
              theme={theme}
              width={canvasDims.width}
              height={canvasDims.height}
              transparent={isTransparentPiece}
            />
          )}

          {!isBadgeSheet && (
            <FreeformLayersOverlay
              layers={activeStyle.layers || []}
              selectedLayerId={isPreview ? selectedLayerId : null}
              onSelectLayer={setSelectedLayerId}
              onUpdateLayer={handleUpdateFreeformLayer}
              onDeleteLayer={handleDeleteFreeformLayer}
              displayScale={displayScale}
              canvasWidth={canvasDims.width}
              canvasHeight={canvasDims.height}
              interactive={isPreview}
            />
          )}
        </div>
      );
    },
    [
      effectivePreviewData,
      activeData.viewMode,
      isBatchPreviewActive,
      batchMappedItems,
      badgeBatchPageIndex,
      badgeBatchTotalPages,
      theme,
      themeMode,
      rawDesignStyle,
      baseLayoutStyle,
      isTransparentPiece,
      canvasDims,
      activeStyle,
      activeTemplate.defaultArtwork,
      motionEnabled,
      media,
      activeTemplate.id,
      highlightIdxOverride,
      selectedLayerId,
      handleUpdateFreeformLayer,
      handleDeleteFreeformLayer,
      displayScale,
    ]
  );

  const handleExportImage = async (format = 'png') => {
    if (isExporting || !exportCloneRef.current) return;
    setIsExporting(true);
    setExportStatus(`Generando ${format.toUpperCase()} (${exportScale}×)...`);
    try {
      const node = exportCloneRef.current;
      await waitForNodeAssets(node);

      const baseOpts = {
        pixelRatio: exportScale,
        cacheBust: true,
        width: canvasDims.width,
        height: canvasDims.height,
      };

      let dataUrl;
      if (format === 'png') {
        const pngOpts = isTransparentPiece ? baseOpts : { ...baseOpts, backgroundColor: theme.bgCanvas };
        dataUrl = await toPng(node, pngOpts);
      } else {
        dataUrl = await toJpeg(node, {
          ...baseOpts,
          quality: 0.96,
          backgroundColor: theme.bgCanvas,
        });
      }

      const stamp = new Date().toISOString().slice(0, 10);
      const filename = `ieee-embs-umsa_${activeTemplate.id}_${activeStyle.designStyle || 'cinematic'}_${
        canvasDims.width * exportScale
      }x${canvasDims.height * exportScale}_${stamp}.${format}`;
      triggerDownload(dataUrl, filename);
      setExportStatus(`Exportado ${filename}`);
    } catch (err) {
      console.error('Export error:', err);
      setExportStatus('Error al exportar: revisa la consola');
    } finally {
      setIsExporting(false);
      setTimeout(() => setExportStatus(''), 3500);
    }
  };

  const captureOfficeAsset = async (type) => {
    setOfficeAssetType(type);
    await new Promise((r) => setTimeout(r, 140));
    const node = officeCloneRef.current;
    if (!node) throw new Error('Office clone missing');
    await waitForNodeAssets(node);

    const isTransparentStrip = type === 'header' || type === 'footer';
    const dataUrl = await toPng(node, {
      pixelRatio: 1,
      cacheBust: true,
      ...(isTransparentStrip
        ? {}
        : {
            width: 1920,
            height: 1080,
            backgroundColor: type === 'slide-dark' ? '#051124' : '#FFFFFF',
          }),
    });

    const filenameMap = {
      header: 'encabezado-ieee-embs-umsa.png',
      footer: 'pie-de-pagina-ieee-embs-umsa.png',
      'slide-light': 'fondo-slide-16x9-claro.png',
      'slide-dark': 'fondo-slide-16x9-oscuro.png',
    };
    triggerDownload(dataUrl, filenameMap[type]);
  };

  const handleExportSingleOfficeAsset = async (type) => {
    if (isExporting) return;
    setIsExporting(true);
    setExportStatus('Exportando activo de oficina...');
    try {
      await captureOfficeAsset(type);
      setExportStatus('Activo de oficina descargado');
    } catch (err) {
      console.error(err);
      setExportStatus('Error exportando activo de oficina');
    } finally {
      setOfficeAssetType(null);
      setIsExporting(false);
      setTimeout(() => setExportStatus(''), 3200);
    }
  };

  const handleExportOfficeKit = async () => {
    if (isExporting) return;
    setIsExporting(true);
    const list = [
      { id: 'header', label: '1/4 Encabezado Word (2400px)' },
      { id: 'footer', label: '2/4 Pie Word (2400px)' },
      { id: 'slide-light', label: '3/4 Fondo Slide Claro (1920×1080)' },
      { id: 'slide-dark', label: '4/4 Fondo Slide Oscuro (1920×1080)' },
    ];
    try {
      for (const item of list) {
        setExportStatus(`Kit de Oficina: ${item.label}...`);
        await captureOfficeAsset(item.id);
        await new Promise((r) => setTimeout(r, 220));
      }
      setExportStatus('Kit de Oficina exportado (4 PNG listos)');
    } catch (err) {
      console.error(err);
      setExportStatus('Error exportando Kit de Oficina');
    } finally {
      setOfficeAssetType(null);
      setIsExporting(false);
      setTimeout(() => setExportStatus(''), 3800);
    }
  };

  const handleExportAllCarouselSlides = async () => {
    if (isExporting || activeTemplate.id !== 'social-carousel') return;
    const slides = activeData.slides || [];
    if (!slides.length) return;

    const targetScale = Math.max(2, exportScale);
    setIsExporting(true);
    try {
      for (let i = 0; i < slides.length; i++) {
        setExportStatus(`Exportando lámina ${i + 1} de ${slides.length} (${targetScale}×)...`);
        setCarouselSlideOverride(i);
        await new Promise((r) => setTimeout(r, 150));
        const node = exportCloneRef.current;
        await waitForNodeAssets(node);
        const dataUrl = await toPng(node, {
          pixelRatio: targetScale,
          cacheBust: true,
          width: canvasDims.width,
          height: canvasDims.height,
          backgroundColor: theme.bgCanvas,
        });
        const num = String(i + 1).padStart(2, '0');
        const slug = slugifyName(slides[i].type || 'slide');
        triggerDownload(dataUrl, `${num}_${slug}.png`);
        await new Promise((r) => setTimeout(r, 200));
      }
      setExportStatus(`${slides.length} láminas exportadas (${targetScale}×)`);
    } catch (err) {
      console.error(err);
      setExportStatus('Error exportando carrusel');
    } finally {
      setCarouselSlideOverride(null);
      setIsExporting(false);
      setTimeout(() => setExportStatus(''), 3600);
    }
  };

  const handleExportBoard2027Pack = async () => {
    if (isExporting || activeTemplate.id !== 'social-board') return;
    const targetScale = Math.max(2, exportScale);
    setIsExporting(true);
    try {
      for (let i = 0; i < BOARD_2027.length; i++) {
        const off = BOARD_2027[i];
        setExportStatus(`Exportando Directiva 2027 (${i + 1}/5): ${off.roleLabel}...`);
        setBatchDataOverride({
          ...activeData,
          variant: 'directiva',
          term: '2027',
          selectedOfficerId: off.id,
          roleTitle: off.ribbon,
          memberName: off.fullName,
          memberMajor: off.major,
          showQuote: false,
          memberQuote: '',
        });
        await new Promise((r) => setTimeout(r, 150));
        const node = exportCloneRef.current;
        await waitForNodeAssets(node);
        const dataUrl = await toPng(node, {
          pixelRatio: targetScale,
          cacheBust: true,
          width: canvasDims.width,
          height: canvasDims.height,
          backgroundColor: theme.bgCanvas,
        });
        triggerDownload(
          dataUrl,
          `${String(i + 1).padStart(2, '0')}_${off.id}_${slugifyName(off.fullName)}_2027.png`
        );
        await new Promise((r) => setTimeout(r, 200));
      }
      setExportStatus('5 tarjetas de Directiva Electa 2027 exportadas');
    } catch (err) {
      console.error(err);
      setExportStatus('Error exportando Directiva 2027');
    } finally {
      setBatchDataOverride(null);
      setIsExporting(false);
      setTimeout(() => setExportStatus(''), 3800);
    }
  };

  const handleExportAllHighlights = async () => {
    if (isExporting || activeTemplate.id !== 'social-highlights-vcard') return;
    const list =
      activeData.highlights && activeData.highlights.length
        ? activeData.highlights
        : IG_HIGHLIGHTS_PRESETS;
    const targetScale = Math.max(2, exportScale);
    setIsExporting(true);
    try {
      for (let i = 0; i < list.length; i++) {
        const hl = list[i];
        setExportStatus(`Exportando Destacada IG (${i + 1}/${list.length}): ${hl.label}...`);
        setHighlightIdxOverride(i);
        await new Promise((r) => setTimeout(r, 150));
        const node = exportCloneRef.current;
        await waitForNodeAssets(node);
        const dataUrl = await toPng(node, {
          pixelRatio: targetScale,
          cacheBust: true,
          width: 1080,
          height: 1080,
          backgroundColor: theme.bgCanvas,
        });
        triggerDownload(
          dataUrl,
          `${String(i + 1).padStart(2, '0')}_destacada_ig_${slugifyName(hl.label)}.png`
        );
        await new Promise((r) => setTimeout(r, 190));
      }
      setExportStatus(`${list.length} portadas de Destacadas IG exportadas`);
    } catch (err) {
      console.error(err);
      setExportStatus('Error exportando Destacadas IG');
    } finally {
      setHighlightIdxOverride(null);
      setIsExporting(false);
      setTimeout(() => setExportStatus(''), 3800);
    }
  };

  const handleExportAllVcards = async () => {
    if (isExporting || activeTemplate.id !== 'social-highlights-vcard') return;
    const targetScale = Math.max(2, exportScale);
    setIsExporting(true);
    try {
      for (let i = 0; i < BOARD_2027.length; i++) {
        const off = BOARD_2027[i];
        setExportStatus(`Exportando vCard QR (${i + 1}/5): ${off.roleLabel}...`);
        setBatchDataOverride({
          ...activeData,
          mode: 'vcard',
          selectedOfficerId: off.id,
          ribbon: off.ribbon,
          fullName: off.fullName,
          roleTitle: off.roleFull,
          email: off.email,
          badgeCode: off.badgeCode,
        });
        await new Promise((r) => setTimeout(r, 160));
        const node = exportCloneRef.current;
        await waitForNodeAssets(node);
        const dataUrl = await toPng(node, {
          pixelRatio: targetScale,
          cacheBust: true,
          width: canvasDims.width,
          height: canvasDims.height,
          backgroundColor: theme.bgCanvas,
        });
        triggerDownload(
          dataUrl,
          `${String(i + 1).padStart(2, '0')}_vcard_${off.id}_${slugifyName(off.fullName)}_2027.png`
        );
        await new Promise((r) => setTimeout(r, 200));
      }
      setExportStatus('5 tarjetas vCard QR de Directiva 2027 exportadas');
    } catch (err) {
      console.error(err);
      setExportStatus('Error exportando vCards 2027');
    } finally {
      setBatchDataOverride(null);
      setIsExporting(false);
      setTimeout(() => setExportStatus(''), 3800);
    }
  };

  const handleExportBatchPngs = async (items) => {
    if (isExporting || !items || !items.length) return;
    const targetScale = 2;
    const isBadge = activeTemplate.id === 'event-badge';
    const badgeSpec = BADGE_SIZES[activeData.badgeSizeId] || BADGE_SIZES['90x125'];
    const targetW = isBadge ? badgeSpec.width : canvasDims.width;
    const targetH = isBadge ? badgeSpec.height : canvasDims.height;

    setIsExporting(true);
    try {
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const label = isBadge ? `${item.firstName} ${item.lastName}` : item.recipientName;
        setExportStatus(`Lote PNG 2× (${i + 1}/${items.length}): ${label}...`);
        setBatchDataOverride(item);
        await new Promise((r) => setTimeout(r, 160));
        const node = exportCloneRef.current;
        await waitForNodeAssets(node);
        const dataUrl = await toPng(node, {
          pixelRatio: targetScale,
          cacheBust: true,
          width: targetW,
          height: targetH,
          backgroundColor: theme.bgCanvas,
        });
        const prefix = String(i + 1).padStart(2, '0');
        const kind = isBadge ? 'credencial' : 'certificado';
        triggerDownload(dataUrl, `${prefix}_${kind}_${slugifyName(label)}.png`);
        await new Promise((r) => setTimeout(r, 200));
      }
      setExportStatus(`Lote completado: ${items.length} PNG 2× descargados`);
    } catch (err) {
      console.error(err);
      setExportStatus('Error durante la exportación en lote');
    } finally {
      setBatchDataOverride(null);
      setIsExporting(false);
      setTimeout(() => setExportStatus(''), 4000);
    }
  };

  const triggerPrintWithPageRule = (batchItemsOverride = null) => {
    let pageSizeCss = 'letter portrait';
    if (activeTemplate.id === 'doc-letterhead' || activeTemplate.id === 'doc-sponsor-dossier') {
      pageSizeCss = activeStyle.formatId === 'a4' ? 'A4 portrait' : 'letter portrait';
    } else if (activeTemplate.id === 'doc-certificate') {
      pageSizeCss = activeStyle.formatId === 'a4' ? 'A4 landscape' : 'letter landscape';
    } else if (activeTemplate.id === 'event-badge') {
      pageSizeCss = activeData.paperId === 'a4' ? 'A4 portrait' : 'letter portrait';
    }

    let styleEl = document.getElementById('studio-dynamic-page-size');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'studio-dynamic-page-size';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `@media print { @page { size: ${pageSizeCss}; margin: 0; } }`;

    if (batchItemsOverride) {
      setPrintBatchItems(batchItemsOverride);
      setTimeout(() => window.print(), 180);
    } else {
      setPrintBatchItems(null);
      setTimeout(() => window.print(), 60);
    }
  };

  const handlePrint = () => {
    if (isBatchPreviewActive && batchMappedItems.length > 0) {
      triggerPrintWithPageRule(batchMappedItems);
    } else {
      triggerPrintWithPageRule(null);
    }
  };

  const handlePrintBatch = (items) => {
    if (!items || !items.length) return;
    triggerPrintWithPageRule(items);
  };

  const renderPrintContent = () => {
    const printTheme = applyDesignStyleAndColors(
      getThemeTokens('light', crispMode),
      rawDesignStyle,
      activeStyle.colorOverrides
    );

    if (activeTemplate.id === 'doc-letterhead') {
      const paper = PAPER_FORMATS_PORTRAIT[activeStyle.formatId] || PAPER_FORMATS_PORTRAIT.carta;
      const scaleToMm = (paper.mmWidth * 3.7795275591) / paper.width;
      return (
        <div className="print-page-sheet" style={{ width: `${paper.mmWidth}mm`, height: `${paper.mmHeight}mm`, overflow: 'hidden', backgroundColor: printTheme.bgCanvas }}>
          <div style={{ width: paper.width, height: paper.height, transform: `scale(${scaleToMm})`, transformOrigin: 'top left', position: 'relative' }}>
            <LetterheadTemplate
              data={activeData}
              theme={printTheme}
              width={paper.width}
              height={paper.height}
              motif={activeStyle.motif}
              seed={activeStyle.seed}
              opacity={activeStyle.opacity}
              designStyle={baseLayoutStyle}
              artworkId={activeStyle.artworkId || 'dna-glass'}
              media={media}
              uid="print-ltr"
            />
            <DesignStyleOverlay designStyle={rawDesignStyle} theme={printTheme} width={paper.width} height={paper.height} />
            <FreeformLayersOverlay layers={activeStyle.layers || []} canvasWidth={paper.width} canvasHeight={paper.height} interactive={false} />
          </div>
        </div>
      );
    }

    if (activeTemplate.id === 'doc-sponsor-dossier') {
      const paper = PAPER_FORMATS_PORTRAIT[activeStyle.formatId] || PAPER_FORMATS_PORTRAIT.carta;
      const scaleToMm = (paper.mmWidth * 3.7795275591) / paper.width;
      return (
        <div className="print-page-sheet" style={{ width: `${paper.mmWidth}mm`, height: `${paper.mmHeight}mm`, overflow: 'hidden', backgroundColor: printTheme.bgCanvas }}>
          <div style={{ width: paper.width, height: paper.height, transform: `scale(${scaleToMm})`, transformOrigin: 'top left', position: 'relative' }}>
            <SponsorDossierTemplate
              data={activeData}
              theme={printTheme}
              width={paper.width}
              height={paper.height}
              motif={activeStyle.motif}
              seed={activeStyle.seed}
              opacity={activeStyle.opacity}
              designStyle={baseLayoutStyle}
              artworkId={activeStyle.artworkId || 'dna-glass'}
              media={media}
              uid="print-spon"
            />
            <DesignStyleOverlay designStyle={rawDesignStyle} theme={printTheme} width={paper.width} height={paper.height} />
            <FreeformLayersOverlay layers={activeStyle.layers || []} canvasWidth={paper.width} canvasHeight={paper.height} interactive={false} />
          </div>
        </div>
      );
    }

    if (activeTemplate.id === 'doc-certificate') {
      const paper = PAPER_FORMATS_LANDSCAPE[activeStyle.formatId] || PAPER_FORMATS_LANDSCAPE.carta;
      const scaleToMm = (paper.mmWidth * 3.7795275591) / paper.width;
      const certList =
        printBatchItems && printBatchItems.length > 0
          ? printBatchItems
          : isBatchPreviewActive
            ? batchMappedItems
            : [activeData];

      return certList.map((certItem, idx) => (
        <div key={idx} className="print-page-sheet" style={{ width: `${paper.mmWidth}mm`, height: `${paper.mmHeight}mm`, overflow: 'hidden', backgroundColor: printTheme.bgCanvas }}>
          <div style={{ width: paper.width, height: paper.height, transform: `scale(${scaleToMm})`, transformOrigin: 'top left', position: 'relative' }}>
            <CertificateTemplate
              data={certItem}
              theme={printTheme}
              width={paper.width}
              height={paper.height}
              motif={activeStyle.motif}
              seed={activeStyle.seed}
              opacity={activeStyle.opacity}
              designStyle={baseLayoutStyle}
              artworkId={activeStyle.artworkId || 'dna-glass'}
              animate={false}
              media={media}
              uid={`print-cert-${idx}`}
            />
            <DesignStyleOverlay designStyle={rawDesignStyle} theme={printTheme} width={paper.width} height={paper.height} />
            <FreeformLayersOverlay layers={activeStyle.layers || []} canvasWidth={paper.width} canvasHeight={paper.height} interactive={false} />
          </div>
        </div>
      ));
    }

    if (activeTemplate.id === 'event-badge') {
      const badgeSpec = BADGE_SIZES[activeData.badgeSizeId] || BADGE_SIZES['90x125'];
      const paperSpec = PAPER_FORMATS_PORTRAIT[activeData.paperId] || PAPER_FORMATS_PORTRAIT.carta;
      const sourceList =
        printBatchItems && printBatchItems.length > 0
          ? printBatchItems
          : isBatchPreviewActive
            ? batchMappedItems
            : null;

      if (sourceList && sourceList.length > 0) {
        const chunks = [];
        for (let i = 0; i < sourceList.length; i += 4) {
          chunks.push(sourceList.slice(i, i + 4));
        }
        return chunks.map((chunk, pageIdx) => (
          <div key={pageIdx} className="print-page-sheet">
            <BadgeSheetImposition
              data={activeData}
              items={chunk}
              pageNumber={pageIdx + 1}
              totalPages={chunks.length}
              theme={theme}
              badgeSpec={badgeSpec}
              paperSpec={paperSpec}
              motif={activeStyle.motif}
              seed={activeStyle.seed}
              opacity={activeStyle.opacity}
              designStyle={activeStyle.designStyle || 'cinematic'}
              artworkId={activeStyle.artworkId || 'dna-glass'}
              media={media}
              forPrint
              uid={`print-badge-sheet-${pageIdx}`}
            />
          </div>
        ));
      }

      return (
        <div className="print-page-sheet">
          <BadgeSheetImposition
            data={activeData}
            theme={theme}
            badgeSpec={badgeSpec}
            paperSpec={paperSpec}
            motif={activeStyle.motif}
            seed={activeStyle.seed}
            opacity={activeStyle.opacity}
            designStyle={activeStyle.designStyle || 'cinematic'}
            artworkId={activeStyle.artworkId || 'dna-glass'}
            media={media}
            forPrint
            uid="print-badge-sheet-single"
          />
        </div>
      );
    }

    return null;
  };

  const exportCloneW =
    batchDataOverride && activeTemplate.id === 'event-badge'
      ? (canvasDims.badgeSpec || BADGE_SIZES['90x125']).width
      : canvasDims.width;
  const exportCloneH =
    batchDataOverride && activeTemplate.id === 'event-badge'
      ? (canvasDims.badgeSpec || BADGE_SIZES['90x125']).height
      : canvasDims.height;

  const finalOutW = canvasDims.width * exportScale;
  const finalOutH = canvasDims.height * exportScale;
  const isCalendarView = activeCategory === 'calendar';

  return (
    <>
      <div className="studio-ui-shell h-screen w-screen overflow-hidden flex flex-col bg-[#060f1f] text-slate-100">
        {/* ================= TOP BAR ================= */}
        <header className="shrink-0 bg-[#081529] border-b border-slate-800/90 px-3.5 py-2 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2.5">
            {!isCalendarView && (
              <button
                type="button"
                onClick={() => setSidebarOpen((v) => !v)}
                className="p-2 rounded-lg bg-[#0d1d38] hover:bg-slate-800 text-slate-300 border border-slate-700/70"
                title={sidebarOpen ? 'Ocultar panel lateral' : 'Mostrar panel lateral'}
              >
                {sidebarOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
              </button>
            )}

            <div className="flex items-center gap-2.5 pr-2 border-r border-slate-800">
              <img
                src={LOGOS.avatar}
                alt="IEEE EMBS UMSA"
                className="w-8 h-8 rounded-lg object-cover border border-white/15"
              />
              <div className="leading-tight">
                <div className="text-xs font-extrabold tracking-tight text-white">IEEE EMBS UMSA</div>
                <div className="text-[10px] font-mono font-semibold text-[#00B5E2] uppercase tracking-wider">
                  Brand Studio · 2027
                </div>
              </div>
            </div>

            <nav className="flex items-center gap-1 bg-[#0b1930] p-1 rounded-xl border border-slate-800">
              {CATEGORIES.map((cat) => {
                const active = cat.id === activeCategory;
                const isCal = cat.id === 'calendar';
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      active
                        ? isCal
                          ? 'bg-gradient-to-r from-[#00629B] to-[#7B2377] text-white shadow'
                          : 'bg-[#00629B] text-white shadow'
                        : isCal
                          ? 'text-[#9BE9FF] hover:text-white hover:bg-slate-800/70'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                    }`}
                  >
                    {isCal && <CalendarDays size={13} />}
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setCloudModalOpen(true)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-all ${
                cloudUser
                  ? 'bg-[#00843D]/25 border-[#00843D]/70 text-emerald-200 hover:bg-[#00843D]/35'
                  : 'bg-[#0d1d38] border-slate-700/80 text-slate-200 hover:bg-slate-800'
              }`}
              title="Base de datos compartida (Supabase) y acceso de Directiva 2027"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  cloudStatus === 'synced'
                    ? 'bg-emerald-400'
                    : cloudStatus === 'syncing'
                      ? 'bg-[#00B5E2] animate-pulse'
                      : 'bg-amber-400'
                }`}
              />
              <Cloud size={13} />
              <span className="hidden sm:inline">{cloudUser ? 'Directiva' : 'Nube'}</span>
            </button>

            <button
              type="button"
              onClick={() => setLogoKitOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0d1d38] hover:bg-slate-800 border border-slate-700/80 text-xs font-bold text-slate-200 transition-all"
              title="Ver y descargar todos los 13 logos oficiales IEEE EMBS UMSA en .ZIP"
            >
              <FolderArchive size={13} className="text-[#00B5E2]" />
              <span className="hidden sm:inline">Logos</span>
            </button>

            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="p-1.5 rounded-lg bg-[#0d1d38] hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white"
              title="Guía rápida para la Directiva 2027"
              aria-label="Guía rápida"
            >
              <HelpCircle size={15} />
            </button>
          </div>

          {!isCalendarView && (
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setThemeMode((m) => (m === 'dark' ? 'light' : 'dark'))}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0d1d38] hover:bg-slate-800 border border-slate-700/80 text-xs font-semibold text-slate-200"
              >
                {themeMode === 'dark' ? (
                  <>
                    <Moon size={14} className="text-[#00B5E2]" />
                    <span>Oscuro</span>
                  </>
                ) : (
                  <>
                    <Sun size={14} className="text-[#FFA300]" />
                    <span>Claro</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMotionEnabled((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                  motionEnabled
                    ? 'bg-[#7B2377]/30 border-[#C96BC5]/70 text-[#F5D8F4]'
                    : 'bg-[#0d1d38] border-slate-700/80 text-slate-400'
                }`}
                title="Activa animaciones biomédicas suaves en vista previa y pantallas de streaming"
              >
                <Activity size={13} className={motionEnabled ? 'text-[#00B5E2]' : 'text-slate-500'} />
                <span>Animación</span>
              </button>

              <button
                type="button"
                onClick={() => setCrispMode((c) => !c)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                  crispMode
                    ? 'bg-[#00629B]/30 border-[#00B5E2]/70 text-[#D8F5FE]'
                    : 'bg-[#0d1d38] border-slate-700/80 text-slate-400'
                }`}
              >
                <Sparkles size={13} className={crispMode ? 'text-[#00B5E2]' : 'text-slate-500'} />
                <span>Nitidez {crispMode ? 'ON' : 'OFF'}</span>
              </button>

              <div className="inline-flex items-center gap-1.5 bg-[#0b1930] px-2 py-1 rounded-lg border border-slate-800">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3].map((sc) => (
                    <button
                      key={sc}
                      type="button"
                      onClick={() => setExportScale(sc)}
                      className={`px-2 py-1 rounded text-[11px] font-mono font-bold transition-colors ${
                        exportScale === sc ? 'bg-[#7B2377] text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {sc}×
                    </button>
                  ))}
                </div>
                <span className="text-[11px] font-mono text-slate-300 pl-1 border-l border-slate-700">
                  {finalOutW}×{finalOutH}px
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleExportImage('png')}
                disabled={isExporting}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00629B] hover:bg-[#0076ba] text-xs font-bold text-white shadow disabled:opacity-50"
              >
                <Download size={14} />
                <span>PNG{isTransparentPiece ? ' Alfa' : ''}</span>
              </button>

              <button
                type="button"
                onClick={() => handleExportImage('jpg')}
                disabled={isExporting}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0d1d38] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 disabled:opacity-50"
              >
                <FileImage size={14} />
                <span>JPG 96%</span>
              </button>

              {activeTemplate.printable && (
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7B2377] hover:bg-[#932c8e] text-xs font-bold text-white shadow"
                >
                  <Printer size={14} />
                  <span>{isBatchPreviewActive ? `PDF Lote (${batchMappedItems.length})` : 'PDF / Imprimir'}</span>
                </button>
              )}
            </div>
          )}
        </header>

        {/* ================= MAIN VIEW: CALENDAR 2027 OR STUDIO ================= */}
        {isCalendarView ? (
          <EditorialCalendar
            events={calendarEvents}
            onAddEvent={handleAddCalendarEvent}
            onUpdateEvent={handleUpdateCalendarEvent}
            onCycleStatus={handleCycleCalendarStatus}
            onDeleteEvent={handleDeleteCalendarEvent}
            onOpenInStudio={handleOpenCalendarEventInStudio}
          />
        ) : (
          <>
            {/* ================= SUB-SELECTOR + 3-STYLE QUICK SWITCHER BAR ================= */}
            <div className="shrink-0 bg-[#0a182f] border-b border-slate-800/80 px-4 py-1.5 flex items-center justify-between gap-3 overflow-x-auto">
              <div className="flex items-center gap-1.5">
                {categoryTemplates.map((tpl) => {
                  const active = tpl.id === activeTemplate.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleSelectTemplate(tpl)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                        active
                          ? 'bg-[#7B2377]/35 border-[#C96BC5] text-white'
                          : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                      }`}
                    >
                      {tpl.shortName}
                    </button>
                  );
                })}
              </div>

              {/* 1-CLICK 8 DISTINCT DESIGN OPTIONS SWITCHER */}
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex items-center gap-1 bg-[#061124] p-1 rounded-xl border border-slate-800 overflow-x-auto studio-scroll max-w-[740px]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 px-1.5 shrink-0 hidden 2xl:inline">
                    Diseño ({DESIGN_STYLES.length}):
                  </span>
                  {DESIGN_STYLES.map((ds, idx) => {
                    const isAct = rawDesignStyle === ds.id;
                    return (
                      <button
                        key={ds.id}
                        type="button"
                        onClick={() => handleChangeStyle({ ...activeStyle, designStyle: ds.id })}
                        title={ds.shortDesc}
                        className={`px-2 py-1 rounded-lg text-[10.5px] font-bold whitespace-nowrap transition-all shrink-0 ${
                          isAct
                            ? 'bg-gradient-to-r from-[#00629B] to-[#7B2377] text-white shadow'
                            : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                        }`}
                      >
                        {idx + 1}. {ds.label}
                      </button>
                    );
                  })}
                </div>

                {exportStatus && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#00843D]/25 border border-[#00843D]/60 text-[11px] font-semibold text-emerald-200 whitespace-nowrap shrink-0">
                    <Check size={12} /> {exportStatus}
                  </span>
                )}
              </div>
            </div>

            {/* ================= WORKSPACE BODY ================= */}
            <div className="flex-1 flex min-h-0 overflow-hidden">
              {sidebarOpen && (
                <SidebarEditor
                  activeTemplate={activeTemplate}
                  data={activeData}
                  onChangeData={handleChangeData}
                  media={media}
                  onChangeMedia={setMedia}
                  styleConfig={activeStyle}
                  onChangeStyle={handleChangeStyle}
                  presets={presets}
                  onSavePreset={handleSavePreset}
                  onLoadPreset={handleLoadPreset}
                  onDeletePreset={handleDeletePreset}
                  onResetTemplate={handleResetTemplate}
                  onResetSection={handleResetSection}
                  onPrint={handlePrint}
                  onPrintBatch={handlePrintBatch}
                  onExportLetterheadStrip={handleExportSingleOfficeAsset}
                  onExportOfficeKit={handleExportOfficeKit}
                  onExportAllCarouselSlides={handleExportAllCarouselSlides}
                  onExportBoard2027Pack={handleExportBoard2027Pack}
                  onExportAllHighlights={handleExportAllHighlights}
                  onExportAllVcards={handleExportAllVcards}
                  onExportBatchPngs={handleExportBatchPngs}
                  cloudUser={cloudUser}
                  onUploadCloudMedia={handleUploadCloudMedia}
                  onDeleteCloudMedia={handleDeleteCloudMedia}
                  onSaveTemplateDefaultsToCloud={handleSaveTemplateDefaultsToCloud}
                  canvasDims={canvasDims}
                  selectedLayerId={selectedLayerId}
                  onSelectLayer={setSelectedLayerId}
                  onAddFreeformPhoto={handleAddFreeformPhoto}
                  onOpenLogoKit={() => setLogoKitOpen(true)}
                  isExporting={isExporting}
                  theme={theme}
                />
              )}

              {/* ================= CENTRAL STAGE ================= */}
              <main className="flex-1 flex flex-col min-w-0 bg-[#050d1b] relative overflow-hidden">
                <div
                  className={`flex-1 overflow-auto flex p-6 relative studio-scroll ${
                    motionEnabled ? 'studio-motion-on' : ''
                  }`}
                  ref={stageRef}
                  onClick={() => setSelectedLayerId(null)}
                  style={{
                    backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.14) 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                  }}
                >
                  <div className="m-auto flex flex-col items-center shrink-0">
                    <div
                      style={{
                      width: Math.round(canvasDims.width * displayScale),
                      height: Math.round(canvasDims.height * displayScale),
                      position: 'relative',
                      flexShrink: 0,
                      boxShadow:
                        '0 24px 70px rgba(0, 0, 0, 0.58), 0 0 0 1px rgba(148, 163, 184, 0.18)',
                      borderRadius: 6,
                      overflow: 'hidden',
                    }}
                    className={
                      isTransparentPiece
                        ? theme.isDark
                          ? 'studio-checkerboard'
                          : 'studio-checkerboard-light'
                        : ''
                    }
                  >
                    <div
                      style={{
                        width: canvasDims.width,
                        height: canvasDims.height,
                        transform: `scale(${displayScale})`,
                        transformOrigin: 'top left',
                        position: 'relative',
                      }}
                    >
                      {renderActiveCanvas('preview')}

                      {activeStyle.showSafeZones && activeData.viewMode !== 'sheet' && (
                        <SafeZoneOverlay
                          templateId={activeTemplate.id}
                          formatId={activeStyle.formatId}
                          width={canvasDims.width}
                          height={canvasDims.height}
                          badgeSize={canvasDims.badgeSpec}
                        />
                      )}
                    </div>
                  </div>

                  {/* Instagram 8-Highlights Interactive Strip Preview */}
                  {activeTemplate.id === 'social-highlights-vcard' &&
                    (activeData.mode || 'highlights') === 'highlights' && (
                      <IgHighlightsStripPreview
                        highlights={activeData.highlights}
                        activeIndex={activeData.activeHighlightIndex || 0}
                        onSelectIndex={(idx) =>
                          handleChangeData({ ...activeData, activeHighlightIndex: idx })
                        }
                        designStyle={activeStyle.designStyle || 'cinematic'}
                        theme={theme}
                      />
                    )}

                  {/* Email Signature Live HTML Preview Card */}
                  {activeTemplate.id === 'doc-email-signature' && (
                    <div className="mt-6 w-full max-w-[660px] rounded-xl bg-[#0a182f] border border-slate-700/80 p-4 shadow-xl">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#00B5E2]">
                          Vista Previa HTML Inline (Gmail / Outlook)
                        </span>
                        <span className="text-[11px] text-slate-400">
                          Diseño: {DESIGN_STYLES.find((d) => d.id === activeStyle.designStyle)?.label || 'Poster 3D'}
                        </span>
                      </div>
                      <div className="bg-white rounded-lg p-4 overflow-x-auto">
                        <div
                          dangerouslySetInnerHTML={{
                            __html: buildEmailSignatureHtml(
                              activeData,
                              activeData.logoPublicUrl,
                              activeStyle.designStyle || 'cinematic'
                            ),
                          }}
                        />
                      </div>
                    </div>
                  )}
                  </div>
                </div>

                {/* Bottom Stage Quick Bar */}
                <div className="shrink-0 bg-[#081529] border-t border-slate-800/90 px-4 py-2 flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() =>
                        handleChangeStyle({ ...activeStyle, showSafeZones: !activeStyle.showSafeZones })
                      }
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold border ${
                        activeStyle.showSafeZones
                          ? 'bg-[#00B5E2]/20 border-[#00B5E2] text-[#D8F5FE]'
                          : 'bg-[#0d1d38] border-slate-700 text-slate-300'
                      }`}
                    >
                      <ShieldCheck size={13} />
                      <span>Zonas Seguras</span>
                    </button>

                    {activeTemplate.id === 'social-highlights-vcard' && (
                      <div className="flex items-center gap-1.5 pl-2 border-l border-slate-800">
                        <button
                          type="button"
                          onClick={() => handleChangeData({ ...activeData, mode: 'highlights' })}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                            (activeData.mode || 'highlights') === 'highlights'
                              ? 'bg-[#7B2377] text-white'
                              : 'bg-[#0d1d38] text-slate-400 hover:text-white'
                          }`}
                        >
                          Destacadas IG (8)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleChangeData({ ...activeData, mode: 'vcard' })}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                            activeData.mode === 'vcard'
                              ? 'bg-[#00629B] text-white'
                              : 'bg-[#0d1d38] text-slate-400 hover:text-white'
                          }`}
                        >
                          Tarjeta vCard QR
                        </button>
                      </div>
                    )}

                    {activeTemplate.id === 'social-board' && (
                      <div className="flex items-center gap-1 pl-2 border-l border-slate-800 overflow-x-auto">
                        {[
                          { id: 'directiva', label: 'Individual' },
                          { id: 'grupal', label: 'Directiva Completa (5)' },
                          { id: 'mentor', label: 'Mentor Capítulo' },
                          { id: 'convocatoria', label: 'Convocatoria' },
                        ].map((bm) => (
                          <button
                            key={bm.id}
                            type="button"
                            onClick={() => handleChangeData({ ...activeData, variant: bm.id })}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap ${
                              (activeData.variant || 'directiva') === bm.id
                                ? 'bg-[#7B2377] text-white'
                                : 'bg-[#0d1d38] text-slate-400 hover:text-white'
                            }`}
                          >
                            {bm.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {activeTemplate.id === 'social-carousel' && (activeData.slides || []).length > 0 && (
                      <div className="flex items-center gap-1 pl-2 border-l border-slate-800 overflow-x-auto">
                        {activeData.slides.map((s, idx) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => handleChangeData({ ...activeData, activeSlideIndex: idx })}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold whitespace-nowrap ${
                              (activeData.activeSlideIndex || 0) === idx
                                ? 'bg-[#7B2377] text-white'
                                : 'bg-[#0d1d38] text-slate-400 hover:text-white'
                            }`}
                          >
                            {String(idx + 1).padStart(2, '0')} · {s.type}
                          </button>
                        ))}
                      </div>
                    )}

                    {activeTemplate.id === 'event-badge' && (
                      <div className="flex items-center gap-1.5 pl-2 border-l border-slate-800">
                        <button
                          type="button"
                          onClick={() => handleChangeData({ ...activeData, viewMode: 'single' })}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                            activeData.viewMode !== 'sheet'
                              ? 'bg-[#00629B] text-white'
                              : 'bg-[#0d1d38] text-slate-400'
                          }`}
                        >
                          Individual
                        </button>
                        <button
                          type="button"
                          onClick={() => handleChangeData({ ...activeData, viewMode: 'sheet' })}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                            activeData.viewMode === 'sheet'
                              ? 'bg-[#7B2377] text-white'
                              : 'bg-[#0d1d38] text-slate-400'
                          }`}
                        >
                          <Grid2x2 size={12} /> Pliego 4× (Corte)
                        </button>
                      </div>
                    )}

                    {isBatchPreviewActive && (
                      <div className="flex items-center gap-1.5 pl-2 border-l border-slate-800">
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#C96BC5]">
                          <FileSpreadsheet size={12} />
                          {activeTemplate.id === 'event-badge' && activeData.viewMode === 'sheet'
                            ? `Pliego ${badgeBatchPageIndex + 1}/${badgeBatchTotalPages}`
                            : `Lote ${activeBatchIndex + 1}/${batchMappedItems.length}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const step =
                              activeTemplate.id === 'event-badge' && activeData.viewMode === 'sheet'
                                ? 4
                                : 1;
                            handleChangeData({
                              ...activeData,
                              batchActiveRow: Math.max(0, activeBatchIndex - step),
                            });
                          }}
                          disabled={activeBatchIndex === 0}
                          className="p-1 rounded bg-[#0d1d38] hover:bg-slate-800 text-slate-200 disabled:opacity-35"
                        >
                          <ChevronLeft size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const step =
                              activeTemplate.id === 'event-badge' && activeData.viewMode === 'sheet'
                                ? 4
                                : 1;
                            handleChangeData({
                              ...activeData,
                              batchActiveRow: Math.min(batchMappedItems.length - 1, activeBatchIndex + step),
                            });
                          }}
                          disabled={
                            activeTemplate.id === 'event-badge' && activeData.viewMode === 'sheet'
                              ? badgeBatchPageIndex >= badgeBatchTotalPages - 1
                              : activeBatchIndex >= batchMappedItems.length - 1
                          }
                          className="p-1 rounded bg-[#0d1d38] hover:bg-slate-800 text-slate-200 disabled:opacity-35"
                        >
                          <ChevronRight size={13} />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-mono text-slate-400 mr-2 hidden md:inline">
                      {canvasDims.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setZoomMode('manual');
                        setManualZoom((z) =>
                          Math.max(0.15, Number(((zoomMode === 'fit' ? fitScale : z) - 0.1).toFixed(2)))
                        );
                      }}
                      className="p-1.5 rounded bg-[#0d1d38] hover:bg-slate-800 text-slate-300"
                      title="Alejar"
                    >
                      <ZoomOut size={13} />
                    </button>
                    <span className="font-mono text-[11px] text-slate-300 w-12 text-center">
                      {Math.round(displayScale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setZoomMode('manual');
                        setManualZoom((z) =>
                          Math.min(1.6, Number(((zoomMode === 'fit' ? fitScale : z) + 0.1).toFixed(2)))
                        );
                      }}
                      className="p-1.5 rounded bg-[#0d1d38] hover:bg-slate-800 text-slate-300"
                      title="Acercar"
                    >
                      <ZoomIn size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoomMode('fit')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-semibold ${
                        zoomMode === 'fit' ? 'bg-[#00629B] text-white' : 'bg-[#0d1d38] text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <Maximize2 size={11} /> Ajustar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZoomMode('manual');
                        setManualZoom(1);
                      }}
                      className={`px-2.5 py-1 rounded text-[11px] font-mono font-semibold ${
                        zoomMode === 'manual' && manualZoom === 1
                          ? 'bg-[#00629B] text-white'
                          : 'bg-[#0d1d38] text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      100%
                    </button>
                  </div>
                </div>
              </main>
            </div>
          </>
        )}
      </div>

      {/* ================= HIDDEN 1:1 UNSCALED EXPORT CLONE ================= */}
      <div
        className="export-clone-host"
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: -99999,
          top: 0,
          pointerEvents: 'none',
          opacity: 1,
          zIndex: -1,
        }}
      >
        <div ref={exportCloneRef} style={{ width: exportCloneW, height: exportCloneH, position: 'relative' }}>
          {renderActiveCanvas('export', carouselSlideOverride, batchDataOverride)}
        </div>

        {officeAssetType && (
          <div ref={officeCloneRef} style={{ width: officeAssetType === 'header' || officeAssetType === 'footer' ? 2400 : 1920 }}>
            {officeAssetType === 'header' && <LetterheadHeaderStrip data={templateDataMap['doc-letterhead']} />}
            {officeAssetType === 'footer' && <LetterheadFooterStrip data={templateDataMap['doc-letterhead']} />}
            {officeAssetType === 'slide-light' && (
              <OfficeSlideMaster
                mode="light"
                motif={styleConfigMap['doc-office-kit']?.motif || 'ecg-telemetry'}
                seed={styleConfigMap['doc-office-kit']?.seed || 42}
                designStyle={styleConfigMap['doc-office-kit']?.designStyle || 'cinematic'}
                artworkId={styleConfigMap['doc-office-kit']?.artworkId || 'bio-lab'}
                customArtworkUrl={media?.customArtwork}
                footerLabel={templateDataMap['doc-office-kit']?.footerLabel}
                uid="export-office-light"
              />
            )}
            {officeAssetType === 'slide-dark' && (
              <OfficeSlideMaster
                mode="dark"
                motif={styleConfigMap['doc-office-kit']?.motif || 'ecg-telemetry'}
                seed={styleConfigMap['doc-office-kit']?.seed || 42}
                designStyle={styleConfigMap['doc-office-kit']?.designStyle || 'cinematic'}
                artworkId={styleConfigMap['doc-office-kit']?.artworkId || 'bio-lab'}
                customArtworkUrl={media?.customArtwork}
                footerLabel={templateDataMap['doc-office-kit']?.footerLabel}
                uid="export-office-dark"
              />
            )}
          </div>
        )}
      </div>

      {/* ================= DEDICATED VECTORIAL @MEDIA PRINT TREE ================= */}
      <div id="print-root">{renderPrintContent()}</div>

      {/* ================= SUPABASE CLOUD AUTH MODAL ================= */}
      <CloudAuthModal
        open={cloudModalOpen}
        onClose={() => setCloudModalOpen(false)}
        user={cloudUser}
        cloudStatus={cloudStatus}
        calendarCount={calendarEvents.length}
        cloudCalendarCount={cloudCalendarCount}
        onSyncNow={syncFromCloud}
        onSeedCalendarToCloud={handleSeedCalendarToCloud}
      />

      <QuickGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />

      <LogoKitModal
        open={logoKitOpen}
        onClose={() => setLogoKitOpen(false)}
        canInsertOnCanvas={!isCalendarView}
        onInsertLogo={handleInsertOfficialLogo}
      />
    </>
  );
}
