// IEEE EMBS UMSA — Brand Tokens (Source of truth: BRAND_SYSTEM.md)

export const BRAND_COLORS = {
  // Primary colors pixel-audited directly from official IEEE EMBS UMSA logos
  ieeeBlue: '#00629B',
  embsBlueDeep: '#015D92',
  embsPurple: '#7B2377',
  embsOrchid: '#C96BC5',
  embsOrchidText: '#D482D0',
  ieeeNavy: '#002855',
  ieeeObsidian: '#051124',
  ieeeGrayRule: '#8E9093',

  // Secondary official IEEE accents
  ieeeCyan: '#00B5E2',
  ieeeTeal: '#007377',
  ieeeTealBright: '#009CA6',
  ieeeAmber: '#FFA300',
  ieeeAmberPrint: '#C47600',
  ieeeGreen: '#00843D',
  ieeeRed: '#BA0C2F',

  // Avatar official pastel gradient (low-opacity Light mode accent only)
  pastelCyan: '#B9E6FD',
  pastelLavender: '#DADAF2',
  pastelPink: '#FBCFE8',
};

export const BRAND_GRADIENTS = {
  avatarPastel: 'linear-gradient(45deg, #B9E6FD 0%, #DADAF2 52%, #FBCFE8 100%)',
  darkCanvas:
    'radial-gradient(circle at 82% 16%, rgba(123, 35, 119, 0.28) 0%, rgba(0, 98, 155, 0.22) 38%, rgba(5, 17, 36, 0) 72%), linear-gradient(155deg, #071933 0%, #051124 58%, #09132B 100%)',
  accentBar: 'linear-gradient(90deg, #00629B 0%, #7B2377 65%, #00B5E2 100%)',
  accentBarVertical: 'linear-gradient(180deg, #7B2377 0%, #00629B 55%, #00B5E2 100%)',
};

export const LOGOS = {
  stackedColor: './assets/logo-embs-umsa-stacked-color.png',
  stackedWhite: './assets/logo-embs-umsa-stacked-blanco.png',
  horizontalColor: './assets/logo-embs-umsa-horizontal-color.png',
  horizontalWhite: './assets/logo-embs-umsa-horizontal-blanco.png',
  avatar: './assets/avatar-embs-umsa-oficial.jpg',
};

export const LOGO_KIT_ZIP_URL = './assets/ieee-embs-umsa-logos-oficiales.zip';

export const OFFICIAL_LOGO_KIT = [
  {
    id: 'stacked-color-tight',
    name: 'Apilado Color (Recortado)',
    filename: '06_embs-umsa-apilado-color.png',
    src: './assets/logo-kit/06_embs-umsa-apilado-color.png',
    group: 'color',
    previewBg: 'light',
    aspect: 1.06,
    usage: 'Fondos claros y documentos oficiales',
  },
  {
    id: 'stacked-color-margin',
    name: 'Apilado Color (Con margen)',
    filename: '01_embs-umsa-apilado-color-margen.png',
    src: './assets/logo-kit/01_embs-umsa-apilado-color-margen.png',
    group: 'color',
    previewBg: 'light',
    aspect: 1.0,
    usage: 'Cuadrado con área de resguardo IEEE',
  },
  {
    id: 'horiz-color-tagline',
    name: 'Horizontal Color + Tagline',
    filename: '04_embs-umsa-horizontal-color-tagline.png',
    src: './assets/logo-kit/04_embs-umsa-horizontal-color-tagline.png',
    group: 'color',
    previewBg: 'light',
    aspect: 4.34,
    usage: 'Membretes, certificados y banners claros',
  },
  {
    id: 'horiz-color-compact',
    name: 'Horizontal Color Compacto',
    filename: '05_embs-umsa-horizontal-color-compacto.png',
    src: './assets/logo-kit/05_embs-umsa-horizontal-color-compacto.png',
    group: 'color',
    previewBg: 'light',
    aspect: 4.2,
    usage: 'Encabezados compactos sobre fondo blanco',
  },
  {
    id: 'stacked-white-tight',
    name: 'Apilado Blanco (Recortado)',
    filename: '03_embs-umsa-apilado-blanco.png',
    src: './assets/logo-kit/03_embs-umsa-apilado-blanco.png',
    group: 'white',
    previewBg: 'dark',
    aspect: 1.06,
    usage: 'Posters oscuros, historias y fondos 3D',
  },
  {
    id: 'stacked-white-margin',
    name: 'Apilado Blanco (Con margen)',
    filename: '02_embs-umsa-apilado-blanco-margen.png',
    src: './assets/logo-kit/02_embs-umsa-apilado-blanco-margen.png',
    group: 'white',
    previewBg: 'dark',
    aspect: 1.0,
    usage: 'Cuadrado blanco con resguardo',
  },
  {
    id: 'horiz-white-tagline',
    name: 'Horizontal Blanco + Tagline',
    filename: '09_embs-umsa-horizontal-blanco-tagline.png',
    src: './assets/logo-kit/09_embs-umsa-horizontal-blanco-tagline.png',
    group: 'white',
    previewBg: 'dark',
    aspect: 4.34,
    usage: 'Banners oscuros, YouTube y streaming',
  },
  {
    id: 'horiz-white-compact',
    name: 'Horizontal Blanco Compacto',
    filename: '08_embs-umsa-horizontal-blanco-compacto.png',
    src: './assets/logo-kit/08_embs-umsa-horizontal-blanco-compacto.png',
    group: 'white',
    previewBg: 'dark',
    aspect: 4.2,
    usage: 'Encabezados compactos en modo oscuro',
  },
  {
    id: 'horiz-black-tagline',
    name: 'Horizontal Negro + Tagline',
    filename: '07_embs-umsa-horizontal-negro-tagline.png',
    src: './assets/logo-kit/07_embs-umsa-horizontal-negro-tagline.png',
    group: 'black',
    previewBg: 'light',
    aspect: 4.34,
    usage: 'Impresión blanco/negro y actas oficiales',
  },
  {
    id: 'stacked-black-tight',
    name: 'Apilado Negro (Recortado)',
    filename: '10_embs-umsa-apilado-negro.png',
    src: './assets/logo-kit/10_embs-umsa-apilado-negro.png',
    group: 'black',
    previewBg: 'light',
    aspect: 1.06,
    usage: 'Sellos, bordados y serigrafía monocroma',
  },
  {
    id: 'stacked-black-margin',
    name: 'Apilado Negro (Con margen)',
    filename: '11_embs-umsa-apilado-negro-margen.png',
    src: './assets/logo-kit/11_embs-umsa-apilado-negro-margen.png',
    group: 'black',
    previewBg: 'light',
    aspect: 1.0,
    usage: 'Versión cuadrada monocromática B/N',
  },
  {
    id: 'avatar-pastel-center',
    name: 'Avatar Pastel (Centrado)',
    filename: '12_embs-umsa-avatar-pastel-centrado.jpg',
    src: './assets/logo-kit/12_embs-umsa-avatar-pastel-centrado.jpg',
    group: 'avatar',
    previewBg: 'light',
    aspect: 1.0,
    usage: 'Foto de perfil circular (IG / TikTok / WA)',
  },
  {
    id: 'avatar-pastel-left',
    name: 'Avatar Pastel (Alineado izq.)',
    filename: '13_embs-umsa-avatar-pastel-izquierda.jpg',
    src: './assets/logo-kit/13_embs-umsa-avatar-pastel-izquierda.jpg',
    group: 'avatar',
    previewBg: 'light',
    aspect: 1.0,
    usage: 'Foto de perfil oficial Facebook / LinkedIn',
  },
];

export const FONTS = {
  sans: '"Open Sans", Arial, Verdana, Helvetica, sans-serif',
  serif: '"Libre Caslon Text", Georgia, "Times New Roman", serif',
  mono: '"IBM Plex Mono", Consolas, "Courier New", monospace',
};

export const CHAPTER_DEFAULTS = {
  name: 'IEEE EMBS UMSA',
  fullNameEs: 'Capítulo Estudiantil IEEE EMBS — UMSA',
  fullNameEn: 'IEEE Engineering in Medicine & Biology Society — UMSA Student Branch Chapter',
  branch: 'Rama Estudiantil IEEE — Universidad Mayor de San Andrés',
  location: 'La Paz, Bolivia',
  year: '2027',
  instagram: '@ieee.embs.umsa',
  facebook: '/IEEEEMBSUMSA',
  linkedin: 'IEEE EMBS UMSA',
  email: 'embs.umsa@ieee.org',
  web: 'umsa.ieee.org.bo',
};

// Directiva Electa — Gestión 2027 (Resultados oficiales de elección)
export const BOARD_2027 = [
  {
    id: 'presidencia',
    ribbon: 'PRESIDENCIA',
    roleLabel: 'Presidenta',
    roleFull: 'Presidenta · Gestión 2027',
    fullName: 'Joseline Belén Llanco Rivas',
    firstName: 'Joseline Belén',
    lastName: 'Llanco Rivas',
    initials: 'JL',
    major: 'Universidad Mayor de San Andrés',
    accentColor: '#7B2377',
    badgeCode: 'DIR-2027-001',
    email: 'embs.umsa@ieee.org',
  },
  {
    id: 'vicepresidencia',
    ribbon: 'VICEPRESIDENCIA',
    roleLabel: 'Vicepresidenta',
    roleFull: 'Vicepresidenta · Gestión 2027',
    fullName: 'Claudia Dafne Huanca Calsina',
    firstName: 'Claudia Dafne',
    lastName: 'Huanca Calsina',
    initials: 'CH',
    major: 'Universidad Mayor de San Andrés',
    accentColor: '#7B2377',
    badgeCode: 'DIR-2027-002',
    email: 'embs.umsa@ieee.org',
  },
  {
    id: 'secretaria',
    ribbon: 'SECRETARÍA',
    roleLabel: 'Secretario',
    roleFull: 'Secretario · Gestión 2027',
    fullName: 'Josué Iván Poma Chávez',
    firstName: 'Josué Iván',
    lastName: 'Poma Chávez',
    initials: 'JP',
    major: 'Universidad Mayor de San Andrés',
    accentColor: '#00629B',
    badgeCode: 'DIR-2027-003',
    email: 'embs.umsa@ieee.org',
  },
  {
    id: 'tesoreria',
    ribbon: 'TESORERÍA',
    roleLabel: 'Tesorero',
    roleFull: 'Tesorero · Gestión 2027',
    fullName: 'Aaron David Alvarez Chura',
    firstName: 'Aaron David',
    lastName: 'Alvarez Chura',
    initials: 'AA',
    major: 'Universidad Mayor de San Andrés',
    accentColor: '#00629B',
    badgeCode: 'DIR-2027-004',
    email: 'embs.umsa@ieee.org',
  },
  {
    id: 'webmaster',
    ribbon: 'WEBMASTER',
    roleLabel: 'Webmaster',
    roleFull: 'Webmaster · Gestión 2027',
    fullName: 'Rodrigo Miguel Iporre Coca',
    firstName: 'Rodrigo Miguel',
    lastName: 'Iporre Coca',
    initials: 'RI',
    major: 'Universidad Mayor de San Andrés',
    accentColor: '#007377',
    badgeCode: 'DIR-2027-005',
    email: 'embs.umsa@ieee.org',
  },
];

export const MENTOR_2027_DEFAULT = {
  id: 'mentor',
  ribbon: 'MENTOR DEL CAPÍTULO',
  roleLabel: 'Mentor / Consejero',
  fullName: 'Por definir',
  degree: 'Mentor y Consejero Académico · IEEE EMBS',
  major: 'Universidad Mayor de San Andrés · La Paz, Bolivia',
  initials: 'MC',
  accentColor: '#C47600',
};

/**
 * Returns theme tokens strictly obeying BRAND_SYSTEM.md
 * @param {'dark' | 'light'} mode
 * @param {boolean} crispMode - Nitidez Redes/WhatsApp (ON by default)
 */
export function getThemeTokens(mode = 'dark', crispMode = true) {
  const isDark = mode === 'dark';

  if (isDark) {
    return {
      mode: 'dark',
      isDark: true,
      crispMode,
      bgCanvas: '#051124',
      bgCanvasGradient: BRAND_GRADIENTS.darkCanvas,
      bgSurface: crispMode ? 'rgba(11, 31, 61, 0.92)' : 'rgba(11, 31, 61, 0.84)',
      bgElevated: crispMode ? 'rgba(16, 44, 84, 0.95)' : 'rgba(16, 44, 84, 0.88)',
      bgPillBlue: crispMode ? 'rgba(0, 98, 155, 0.44)' : 'rgba(0, 98, 155, 0.30)',
      bgPillPurple: crispMode ? 'rgba(123, 35, 119, 0.44)' : 'rgba(123, 35, 119, 0.30)',
      bgPillTeal: crispMode ? 'rgba(0, 115, 119, 0.44)' : 'rgba(0, 115, 119, 0.30)',
      textPrimary: '#FFFFFF',
      textBody: crispMode ? '#E8F0FA' : '#DCE6F2',
      textMuted: crispMode ? '#B2C6DC' : '#9BB2CB',
      textPillBlue: '#D8F5FE',
      textPillPurple: '#F9DDF8',
      borderSubtle: crispMode ? 'rgba(185, 230, 253, 0.26)' : 'rgba(185, 230, 253, 0.16)',
      borderStrong: crispMode ? 'rgba(0, 181, 226, 0.62)' : 'rgba(0, 181, 226, 0.45)',
      borderPurple: crispMode ? 'rgba(212, 130, 208, 0.62)' : 'rgba(201, 107, 197, 0.45)',
      divider: crispMode ? 'rgba(255, 255, 255, 0.28)' : 'rgba(255, 255, 255, 0.20)',
      accentPrimary: '#00B5E2',
      accentStructure: '#00629B',
      accentEmbs: '#7B2377',
      accentEmbsText: '#D482D0',
      accentSignal: '#00B5E2',
      logoHorizontal: LOGOS.horizontalWhite,
      logoStacked: LOGOS.stackedWhite,
      strokeWidth: crispMode ? 2 : 1,
      bodyWeight: crispMode ? 500 : 400,
      smallWeight: crispMode ? 600 : 500,
      minFontDelta: crispMode ? 2 : 0,
      motifColorPrimary: '#00B5E2',
      motifColorSecondary: '#C96BC5',
      motifMaxOpacity: 0.14,
      motifDefaultOpacity: 0.11,
    };
  }

  return {
    mode: 'light',
    isDark: false,
    crispMode,
    bgCanvas: '#FFFFFF',
    bgCanvasGradient:
      'linear-gradient(160deg, #FFFFFF 0%, #F6F9FC 62%, #EEF4FA 100%)',
    bgSurface: '#FFFFFF',
    bgElevated: '#F5F8FC',
    bgPillBlue: crispMode ? '#E0EFFA' : '#EDF4FA',
    bgPillPurple: crispMode ? '#F3E3F3' : '#F7EFF7',
    bgPillTeal: crispMode ? '#DFEFF0' : '#EBF5F5',
    textPrimary: '#002855',
    textBody: '#1E2D3D',
    textMuted: crispMode ? '#3E5164' : '#4E6174',
    textPillBlue: '#005182',
    textPillPurple: '#7B2377',
    borderSubtle: crispMode ? '#C4D4E4' : '#D7E2EC',
    borderStrong: '#00629B',
    borderPurple: crispMode ? 'rgba(123, 35, 119, 0.45)' : 'rgba(123, 35, 119, 0.28)',
    divider: '#8E9093',
    accentPrimary: '#00629B',
    accentStructure: '#00629B',
    accentEmbs: '#7B2377',
    accentEmbsText: '#7B2377',
    accentSignal: '#007377',
    logoHorizontal: LOGOS.horizontalColor,
    logoStacked: LOGOS.stackedColor,
    strokeWidth: crispMode ? 1.75 : 1,
    bodyWeight: crispMode ? 500 : 400,
    smallWeight: crispMode ? 600 : 500,
    minFontDelta: crispMode ? 1 : 0,
    motifColorPrimary: '#00629B',
    motifColorSecondary: '#7B2377',
    motifMaxOpacity: 0.1,
    motifDefaultOpacity: 0.07,
  };
}

export const COLOR_PRESET_PALETTES = [
  {
    id: 'ieee-official',
    label: 'EMBS Oficial',
    swatches: ['#051124', '#00629B', '#7B2377', '#00B5E2'],
    overrides: {},
  },
  {
    id: 'cyber-cyan',
    label: 'Telemetría Cian',
    swatches: ['#030A18', '#00E5FF', '#00629B', '#FFFFFF'],
    overrides: {
      bgCanvas: '#030A18',
      accentPrimary: '#00E5FF',
      accentSecondary: '#009CA6',
    },
  },
  {
    id: 'gala-gold',
    label: 'Gala Dorada',
    swatches: ['#041229', '#FFA300', '#00629B', '#FFF8E6'],
    overrides: {
      bgCanvas: '#041229',
      accentPrimary: '#FFA300',
      accentSecondary: '#C47600',
    },
  },
  {
    id: 'clinical-teal',
    label: 'Clínico Turquesa',
    swatches: ['#041C24', '#00C2CB', '#007377', '#E6FBFC'],
    overrides: {
      bgCanvas: '#041C24',
      accentPrimary: '#00C2CB',
      accentSecondary: '#007377',
    },
  },
  {
    id: 'andes-emerald',
    label: 'Bio Esmeralda',
    swatches: ['#041B15', '#10B981', '#00843D', '#ECFDF5'],
    overrides: {
      bgCanvas: '#041B15',
      accentPrimary: '#10B981',
      accentSecondary: '#00843D',
    },
  },
  {
    id: 'crimson-cardio',
    label: 'Cardio Carmesí',
    swatches: ['#1A0610', '#F43F5E', '#BA0C2F', '#FFF1F2'],
    overrides: {
      bgCanvas: '#1A0610',
      accentPrimary: '#F43F5E',
      accentSecondary: '#BA0C2F',
    },
  },
  {
    id: 'xmas-crimson-gold',
    label: 'Navidad Rojo & Oro',
    swatches: ['#1B060D', '#FFA300', '#BA0C2F', '#FFF8E6'],
    overrides: {
      bgCanvas: '#1B060D',
      accentPrimary: '#FFA300',
      accentSecondary: '#BA0C2F',
    },
  },
  {
    id: 'xmas-pine-gold',
    label: 'Pino & Dorado',
    swatches: ['#051D17', '#FFB833', '#00843D', '#ECFDF5'],
    overrides: {
      bgCanvas: '#051D17',
      accentPrimary: '#FFB833',
      accentSecondary: '#00843D',
    },
  },
];

function hexToRgba(hex, alpha = 1) {
  if (!hex || typeof hex !== 'string') return `rgba(0, 98, 155, ${alpha})`;
  const clean = hex.replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  if (full.length !== 6) return `rgba(0, 98, 155, ${alpha})`;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Applies one of the 8 Design Styles' signature visual tokens PLUS any user manual color overrides.
 */
export function applyDesignStyleAndColors(baseTheme, designStyle = 'cinematic', colorOverrides = {}) {
  const t = { ...baseTheme, designStyle };
  const isDark = t.isDark;

  // 1. Style-specific visual token transformations for the 5 new styles
  if (designStyle === 'neon-cyber') {
    if (isDark) {
      t.bgCanvas = '#030816';
      t.bgCanvasGradient =
        'radial-gradient(circle at 85% 15%, rgba(224, 64, 251, 0.34) 0%, rgba(0, 229, 255, 0.22) 42%, rgba(3, 8, 22, 0) 74%), linear-gradient(150deg, #040B1E 0%, #020612 60%, #0D0620 100%)';
      t.accentPrimary = '#00E5FF';
      t.accentSignal = '#00E5FF';
      t.accentEmbsText = '#F07BFF';
      t.borderStrong = 'rgba(0, 229, 255, 0.85)';
      t.borderPurple = 'rgba(240, 123, 255, 0.78)';
      t.bgSurface = 'rgba(6, 15, 38, 0.92)';
      t.bgElevated = 'rgba(10, 24, 58, 0.94)';
      t.motifColorPrimary = '#00E5FF';
      t.motifColorSecondary = '#E040FB';
    } else {
      t.bgCanvas = '#F6FAFF';
      t.bgCanvasGradient = 'linear-gradient(145deg, #FFFFFF 0%, #EDF5FF 55%, #F8EEFF 100%)';
      t.accentPrimary = '#0077C8';
      t.accentEmbsText = '#A21CAF';
      t.borderStrong = '#0096D6';
    }
  } else if (designStyle === 'minimal-swiss') {
    if (isDark) {
      t.bgCanvas = '#0B1220';
      t.bgCanvasGradient = 'linear-gradient(180deg, #0F172A 0%, #0B1220 100%)';
      t.bgSurface = 'rgba(15, 23, 42, 0.96)';
      t.bgElevated = 'rgba(22, 33, 56, 0.96)';
      t.borderSubtle = 'rgba(226, 232, 240, 0.22)';
      t.accentPrimary = '#38BDF8';
      t.accentEmbsText = '#E2E8F0';
    } else {
      t.bgCanvas = '#FFFFFF';
      t.bgCanvasGradient = 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)';
      t.bgSurface = '#FFFFFF';
      t.bgElevated = '#F8FAFC';
      t.borderSubtle = '#CBD5E1';
      t.textPrimary = '#0F172A';
    }
  } else if (designStyle === 'glass-aurora') {
    if (isDark) {
      t.bgCanvas = '#07132B';
      t.bgCanvasGradient =
        'radial-gradient(circle at 18% 18%, rgba(0, 181, 226, 0.38) 0%, rgba(0, 181, 226, 0) 52%), radial-gradient(circle at 84% 24%, rgba(168, 85, 247, 0.36) 0%, rgba(123, 35, 119, 0) 54%), radial-gradient(circle at 52% 88%, rgba(0, 156, 166, 0.30) 0%, rgba(5, 17, 36, 0) 60%), linear-gradient(155deg, #091B3A 0%, #081228 55%, #160D2E 100%)';
      t.accentPrimary = '#5CE1E6';
      t.accentEmbsText = '#E9A8F5';
      t.borderSubtle = 'rgba(255, 255, 255, 0.26)';
      t.bgSurface = 'rgba(255, 255, 255, 0.09)';
      t.bgElevated = 'rgba(255, 255, 255, 0.14)';
    } else {
      t.bgCanvas = '#F6F8FF';
      t.bgCanvasGradient =
        'radial-gradient(circle at 15% 15%, rgba(185, 230, 253, 0.72) 0%, transparent 52%), radial-gradient(circle at 86% 20%, rgba(245, 208, 254, 0.65) 0%, transparent 52%), radial-gradient(circle at 50% 90%, rgba(204, 251, 241, 0.6) 0%, transparent 55%), linear-gradient(155deg, #FFFFFF 0%, #F4F7FF 100%)';
      t.accentPrimary = '#00629B';
      t.accentEmbsText = '#7B2377';
    }
  } else if (designStyle === 'academic-gold') {
    if (isDark) {
      t.bgCanvas = '#041229';
      t.bgCanvasGradient =
        'radial-gradient(circle at 50% 18%, rgba(255, 163, 0, 0.20) 0%, rgba(0, 40, 85, 0) 62%), linear-gradient(160deg, #061A3A 0%, #041229 58%, #020A18 100%)';
      t.accentPrimary = '#FFB833';
      t.accentSignal = '#FFA300';
      t.accentEmbsText = '#FFD480';
      t.borderSubtle = 'rgba(255, 184, 51, 0.34)';
      t.borderStrong = 'rgba(255, 184, 51, 0.78)';
      t.borderPurple = 'rgba(255, 163, 0, 0.62)';
      t.bgPillPurple = 'rgba(196, 118, 0, 0.32)';
      t.textPillPurple = '#FFE8B8';
      t.motifColorPrimary = '#FFA300';
      t.motifColorSecondary = '#00B5E2';
    } else {
      t.bgCanvas = '#FDFBF7';
      t.bgCanvasGradient = 'linear-gradient(160deg, #FFFDF9 0%, #FAF5EA 100%)';
      t.bgSurface = '#FFFFFF';
      t.bgElevated = '#FAF5EA';
      t.accentPrimary = '#B46900';
      t.accentEmbsText = '#8C5200';
      t.borderSubtle = '#E5D3B3';
      t.borderStrong = '#C47600';
      t.borderPurple = 'rgba(196, 118, 0, 0.45)';
      t.bgPillPurple = '#FFF3DC';
      t.textPillPurple = '#8C5200';
      t.motifColorPrimary = '#C47600';
    }
  } else if (designStyle === 'blueprint-lab') {
    if (isDark) {
      t.bgCanvas = '#041E3E';
      t.bgCanvasGradient =
        'linear-gradient(160deg, #062852 0%, #041E3E 58%, #03152E 100%)';
      t.accentPrimary = '#64D8FF';
      t.accentSignal = '#64D8FF';
      t.accentEmbsText = '#9BE9FF';
      t.borderSubtle = 'rgba(100, 216, 255, 0.34)';
      t.borderStrong = 'rgba(100, 216, 255, 0.80)';
      t.bgSurface = 'rgba(4, 34, 72, 0.88)';
      t.bgElevated = 'rgba(8, 46, 94, 0.92)';
      t.motifColorPrimary = '#64D8FF';
      t.motifColorSecondary = '#FFFFFF';
    } else {
      t.bgCanvas = '#F3F9FE';
      t.bgCanvasGradient = 'linear-gradient(160deg, #F8FCFF 0%, #EAF4FC 100%)';
      t.bgSurface = '#FFFFFF';
      t.bgElevated = '#EDF6FD';
      t.accentPrimary = '#005A9C';
      t.accentEmbsText = '#007377';
      t.borderSubtle = '#B7D5ED';
      t.borderStrong = '#00629B';
    }
  } else if (designStyle === 'christmas-festive') {
    if (isDark) {
      t.bgCanvas = '#06142A';
      t.bgCanvasGradient =
        'radial-gradient(circle at 82% 16%, rgba(255, 184, 51, 0.24) 0%, rgba(186, 12, 47, 0.16) 44%, rgba(6, 20, 42, 0) 76%), linear-gradient(155deg, #071934 0%, #051124 58%, #160A18 100%)';
      t.accentPrimary = '#FFB833';
      t.accentSignal = '#FFA300';
      t.accentEmbsText = '#FFD98E';
      t.borderSubtle = 'rgba(255, 204, 102, 0.32)';
      t.borderStrong = 'rgba(255, 184, 51, 0.80)';
      t.borderPurple = 'rgba(255, 163, 0, 0.58)';
      t.bgPillBlue = 'rgba(196, 118, 0, 0.30)';
      t.bgPillPurple = 'rgba(186, 12, 47, 0.32)';
      t.textPillPurple = '#FFEBD0';
      t.motifColorPrimary = '#FFD480';
      t.motifColorSecondary = '#00B5E2';
    } else {
      t.bgCanvas = '#FFFDF8';
      t.bgCanvasGradient = 'linear-gradient(160deg, #FFFDF9 0%, #FBF5E8 100%)';
      t.bgSurface = '#FFFFFF';
      t.bgElevated = '#FAF4E6';
      t.accentPrimary = '#B46900';
      t.accentEmbs = '#BA0C2F';
      t.accentEmbsText = '#9E0A28';
      t.borderSubtle = '#E7D5B4';
      t.borderStrong = '#C47600';
      t.borderPurple = 'rgba(186, 12, 47, 0.42)';
      t.bgPillPurple = '#FCECEF';
      t.textPillPurple = '#9E0A28';
      t.motifColorPrimary = '#C47600';
      t.motifColorSecondary = '#BA0C2F';
    }
  }

  // 2. Manual user color overrides (highest priority)
  const ov = colorOverrides || {};
  if (ov.bgCanvas) {
    t.bgCanvas = ov.bgCanvas;
    const sec = ov.accentSecondary || t.accentEmbs;
    const pri = ov.accentPrimary || t.accentPrimary;
    t.bgCanvasGradient = isDark
      ? `radial-gradient(circle at 82% 16%, ${hexToRgba(sec, 0.28)} 0%, ${hexToRgba(pri, 0.18)} 40%, ${hexToRgba(ov.bgCanvas, 0)} 74%), linear-gradient(155deg, ${ov.bgCanvas} 0%, ${ov.bgCanvas} 100%)`
      : `linear-gradient(160deg, ${ov.bgCanvas} 0%, ${ov.bgCanvas} 100%)`;
  }
  if (ov.accentPrimary) {
    t.accentPrimary = ov.accentPrimary;
    t.accentStructure = ov.accentPrimary;
    t.accentSignal = ov.accentPrimary;
    t.borderStrong = hexToRgba(ov.accentPrimary, isDark ? 0.72 : 0.9);
    t.bgPillBlue = hexToRgba(ov.accentPrimary, isDark ? 0.38 : 0.16);
    t.motifColorPrimary = ov.accentPrimary;
  }
  if (ov.accentSecondary) {
    t.accentEmbs = ov.accentSecondary;
    t.accentEmbsText = ov.accentSecondary;
    t.borderPurple = hexToRgba(ov.accentSecondary, isDark ? 0.68 : 0.55);
    t.bgPillPurple = hexToRgba(ov.accentSecondary, isDark ? 0.38 : 0.14);
    t.motifColorSecondary = ov.accentSecondary;
  }
  if (ov.textPrimary) {
    t.textPrimary = ov.textPrimary;
  }
  if (ov.surfaceTint) {
    t.bgSurface = hexToRgba(ov.surfaceTint, isDark ? 0.88 : 0.95);
    t.bgElevated = hexToRgba(ov.surfaceTint, isDark ? 0.94 : 0.9);
    t.customSurfaceTint = ov.surfaceTint;
  }

  return t;
}

// Credential Roles (strictly approved IEEE palette accents)
export const BADGE_ROLES = {
  DIRECTIVA: {
    label: 'DIRECTIVA',
    bg: '#7B2377',
    text: '#FFFFFF',
    softBg: '#F7EFF7',
    softText: '#7B2377',
    darkSoftBg: 'rgba(123, 35, 119, 0.35)',
    darkSoftText: '#F7D7F6',
  },
  STAFF: {
    label: 'STAFF',
    bg: '#00629B',
    text: '#FFFFFF',
    softBg: '#EDF4FA',
    softText: '#00629B',
    darkSoftBg: 'rgba(0, 98, 155, 0.35)',
    darkSoftText: '#D4F3FC',
  },
  PONENTE: {
    label: 'PONENTE',
    bg: '#007377',
    text: '#FFFFFF',
    softBg: '#EBF5F5',
    softText: '#007377',
    darkSoftBg: 'rgba(0, 115, 119, 0.38)',
    darkSoftText: '#C5F1F3',
  },
  PARTICIPANTE: {
    label: 'PARTICIPANTE',
    bg: '#002855',
    text: '#FFFFFF',
    softBg: '#EBF0F7',
    softText: '#002855',
    darkSoftBg: 'rgba(0, 40, 85, 0.65)',
    darkSoftText: '#DCE6F2',
  },
  AUSPICIADOR: {
    label: 'AUSPICIADOR',
    bg: '#C47600',
    text: '#FFFFFF',
    softBg: '#FFF6E5',
    softText: '#9A5B00',
    darkSoftBg: 'rgba(255, 163, 0, 0.25)',
    darkSoftText: '#FFD27A',
  },
};

// Schedule block types
export const SCHEDULE_BLOCK_TYPES = {
  Inauguración: {
    label: 'Inauguración',
    color: '#7B2377',
    darkColor: '#D482D0',
    lightBg: '#F7EFF7',
    darkBg: 'rgba(123, 35, 119, 0.30)',
  },
  Ponencia: {
    label: 'Ponencia',
    color: '#00629B',
    darkColor: '#00B5E2',
    lightBg: '#EDF4FA',
    darkBg: 'rgba(0, 98, 155, 0.28)',
  },
  Taller: {
    label: 'Taller',
    color: '#007377',
    darkColor: '#36C9D2',
    lightBg: '#EBF5F5',
    darkBg: 'rgba(0, 115, 119, 0.32)',
  },
  Panel: {
    label: 'Panel',
    color: '#015D92',
    darkColor: '#6AD6F5',
    lightBg: '#E8F3FA',
    darkBg: 'rgba(0, 181, 226, 0.22)',
  },
  'Break / Café': {
    label: 'Break / Café',
    color: '#6C737B',
    darkColor: '#B2C0CE',
    lightBg: '#F1F3F6',
    darkBg: 'rgba(142, 144, 147, 0.22)',
  },
};

export const BIOMEDICAL_MOTIFS = [
  { id: 'ecg-telemetry', label: 'Trazo ECG / PPG' },
  { id: 'clinical-grid', label: 'Retícula Clínica' },
  { id: 'dna-helix-lattice', label: 'Hélice Molecular EMBS' },
  { id: 'neural-cellular-mesh', label: 'Malla Neuronal / Celular' },
  { id: 'biosignal-contours', label: 'Curvas de Telemetría' },
  { id: 'christmas-snowflakes', label: 'Copos & Destellos Navideños' },
  { id: 'none', label: 'Sin motivo' },
];

export const SOCIAL_FORMATS = {
  '4:5': { id: '4:5', label: 'Instagram 4:5 (Recomendado)', width: 1080, height: 1350 },
  '1:1': { id: '1:1', label: 'Cuadrado 1:1 (IG / LinkedIn)', width: 1080, height: 1080 },
  '9:16': { id: '9:16', label: 'Historia / Reel / WhatsApp 9:16', width: 1080, height: 1920 },
};

export const SCHEDULE_FORMATS = {
  '4:5': { id: '4:5', label: 'Instagram 4:5 (1080×1350)', width: 1080, height: 1350 },
  '9:16': { id: '9:16', label: 'Historia / WhatsApp (1080×1920)', width: 1080, height: 1920 },
  '16:9': { id: '16:9', label: 'Pantalla / Proyector (1920×1080)', width: 1920, height: 1080 },
};

export const VIDEO_OVERLAY_FORMATS = {
  '9:16': { id: '9:16', label: 'Reels / TikTok (1080×1920)', width: 1080, height: 1920 },
  '16:9': { id: '16:9', label: 'Horizontal Video (1920×1080)', width: 1920, height: 1080 },
};

// Document paper formats rendered at clean 150-DPI-equivalent logical canvas
// (exporting at 2x gives true 300 DPI raster, and @media print prints exact mm!)
export const PAPER_FORMATS_PORTRAIT = {
  carta: {
    id: 'carta',
    label: 'Carta (215.9 × 279.4 mm)',
    width: 1020,
    height: 1320,
    mmWidth: 215.9,
    mmHeight: 279.4,
  },
  a4: {
    id: 'a4',
    label: 'A4 (210 × 297 mm)',
    width: 992,
    height: 1403,
    mmWidth: 210,
    mmHeight: 297,
  },
};

export const PAPER_FORMATS_LANDSCAPE = {
  carta: {
    id: 'carta',
    label: 'Carta Horizontal (279.4 × 215.9 mm)',
    width: 1320,
    height: 1020,
    mmWidth: 279.4,
    mmHeight: 215.9,
  },
  a4: {
    id: 'a4',
    label: 'A4 Horizontal (297 × 210 mm)',
    width: 1403,
    height: 992,
    mmWidth: 297,
    mmHeight: 210,
  },
};

// Credentials at exact 300-DPI-equivalent ratios (1x preview logical = 300dpi * 0.72 so 2x export > 400 DPI!)
// Or exact 300 DPI (90mm = 1063px, 125mm = 1476px; 85mm = 1004px, 120mm = 1417px)
export const BADGE_SIZES = {
  '90x125': {
    id: '90x125',
    label: 'Estándar 90 × 125 mm',
    mmWidth: 90,
    mmHeight: 125,
    width: 1063,
    height: 1476,
    lanyardPx: 177, // 15 mm at 300 DPI (15 / 25.4 * 300 = 177.16px)
  },
  '85x120': {
    id: '85x120',
    label: 'Compacto 85 × 120 mm',
    mmWidth: 85,
    mmHeight: 120,
    width: 1004,
    height: 1417,
    lanyardPx: 177,
  },
};

export const TEMPLATE_CATALOG = [
  // Category A: Social
  {
    id: 'social-event',
    category: 'social',
    name: 'Evento / Taller / Webinar',
    shortName: 'Evento / Taller',
    defaultMode: 'dark',
    defaultMotif: 'ecg-telemetry',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'cardiac-ecg',
    transparent: false,
    printable: false,
  },
  {
    id: 'social-speaker',
    category: 'social',
    name: 'Ponente / Invitado',
    shortName: 'Ponente',
    defaultMode: 'dark',
    defaultMotif: 'neural-cellular-mesh',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'bionic-neuro',
    transparent: false,
    printable: false,
  },
  {
    id: 'social-board',
    category: 'social',
    name: 'Mesa Directiva / Convocatoria',
    shortName: 'Directiva / Convoc.',
    defaultMode: 'dark',
    defaultMotif: 'dna-helix-lattice',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'dna-glass',
    transparent: false,
    printable: false,
  },
  {
    id: 'social-carousel',
    category: 'social',
    name: 'Efeméride / Carrusel Multi-lámina',
    shortName: 'Carrusel / Efeméride',
    defaultMode: 'dark',
    defaultMotif: 'biosignal-contours',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'cell-microscopy',
    transparent: false,
    printable: false,
  },
  {
    id: 'social-fb-cover',
    category: 'social',
    name: 'Portada Facebook / Banner',
    shortName: 'Portada FB',
    defaultMode: 'dark',
    defaultMotif: 'ecg-telemetry',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'bio-lab',
    transparent: false,
    printable: false,
  },
  {
    id: 'social-highlights-vcard',
    category: 'social',
    name: 'Destacadas Instagram (8) & Tarjeta vCard QR',
    shortName: 'Destacadas & vCard',
    defaultMode: 'dark',
    defaultMotif: 'dna-helix-lattice',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'dna-glass',
    transparent: false,
    printable: false,
  },

  // Category B: Video & Streaming
  {
    id: 'video-youtube',
    category: 'video',
    name: 'Miniatura YouTube (1920×1080)',
    shortName: 'Miniatura YT',
    defaultMode: 'dark',
    defaultMotif: 'ecg-telemetry',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'bio-lab',
    transparent: false,
    printable: false,
  },
  {
    id: 'video-lower-third',
    category: 'video',
    name: 'Zócalo / Lower-Third (PNG Transparente)',
    shortName: 'Lower-Third',
    defaultMode: 'dark',
    defaultMotif: 'none',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'none',
    transparent: true,
    printable: false,
  },
  {
    id: 'video-overlay',
    category: 'video',
    name: 'Marco + Pie Overlay (Transparente)',
    shortName: 'Marco Overlay',
    defaultMode: 'dark',
    defaultMotif: 'none',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'none',
    transparent: true,
    printable: false,
  },
  {
    id: 'video-screen',
    category: 'video',
    name: 'Pantalla Inicio / Espera / Cierre',
    shortName: 'Inicio / Cierre',
    defaultMode: 'dark',
    defaultMotif: 'biosignal-contours',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'dna-glass',
    transparent: false,
    printable: false,
  },

  // Category C: Documents & Email
  {
    id: 'doc-letterhead',
    category: 'docs',
    name: 'Hoja Membretada Oficial',
    shortName: 'Hoja Membretada',
    defaultMode: 'light',
    defaultMotif: 'clinical-grid',
    defaultDesignStyle: 'editorial',
    defaultArtwork: 'dna-glass',
    transparent: false,
    printable: true,
  },
  {
    id: 'doc-certificate',
    category: 'docs',
    name: 'Certificado Oficial',
    shortName: 'Certificado',
    defaultMode: 'light',
    defaultMotif: 'dna-helix-lattice',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'dna-glass',
    transparent: false,
    printable: true,
  },
  {
    id: 'doc-email-signature',
    category: 'docs',
    name: 'Firma de Correo Institucional',
    shortName: 'Firma de Correo',
    defaultMode: 'light',
    defaultMotif: 'none',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'none',
    transparent: false,
    printable: false,
  },
  {
    id: 'doc-office-kit',
    category: 'docs',
    name: 'Kit de Oficina (Word / Slides 16:9)',
    shortName: 'Kit de Oficina',
    defaultMode: 'dark',
    defaultMotif: 'ecg-telemetry',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'bio-lab',
    transparent: false,
    printable: false,
  },
  {
    id: 'doc-sponsor-dossier',
    category: 'docs',
    name: 'Dossier de Auspicio y Patrocinios (Tesorería 2027)',
    shortName: 'Dossier Auspicio',
    defaultMode: 'light',
    defaultMotif: 'dna-helix-lattice',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'dna-glass',
    transparent: false,
    printable: true,
  },

  // Category D: Events & Print
  {
    id: 'event-schedule',
    category: 'events',
    name: 'Cronograma / Agenda de Congreso',
    shortName: 'Cronograma',
    defaultMode: 'dark',
    defaultMotif: 'clinical-grid',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'cardiac-ecg',
    transparent: false,
    printable: false,
  },
  {
    id: 'event-badge',
    category: 'events',
    name: 'Credenciales / Gafetes + Pliego Impresión',
    shortName: 'Credenciales',
    defaultMode: 'light',
    defaultMotif: 'dna-helix-lattice',
    defaultDesignStyle: 'cinematic',
    defaultArtwork: 'dna-glass',
    transparent: false,
    printable: true,
  },
];

export const CATEGORIES = [
  { id: 'social', label: 'Social' },
  { id: 'video', label: 'Video' },
  { id: 'docs', label: 'Documentos' },
  { id: 'events', label: 'Eventos' },
  { id: 'calendar', label: 'Calendario 2027' },
];
