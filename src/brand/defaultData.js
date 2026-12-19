import { BOARD_2027, CHAPTER_DEFAULTS, MENTOR_2027_DEFAULT } from './theme';
import { IG_HIGHLIGHTS_PRESETS } from '../templates/social/HighlightsVcardTemplate';

const [presidenta, vicepresidenta, secretario, tesorero, webmaster] = BOARD_2027;

export const SAMPLE_CERTIFICATES_CSV = `nombre,rol,horas,codigo_verificacion
Joseline Belén Llanco Rivas,Organizador,16 horas académicas,EMBS-UMSA-2027-0001
Claudia Dafne Huanca Calsina,Organizador,16 horas académicas,EMBS-UMSA-2027-0002
Josué Iván Poma Chávez,Organizador,16 horas académicas,EMBS-UMSA-2027-0003
Aaron David Alvarez Chura,Organizador,16 horas académicas,EMBS-UMSA-2027-0004
Rodrigo Miguel Iporre Coca,Organizador,16 horas académicas,EMBS-UMSA-2027-0005
Camila Fernanda Rojas Mamani,Participante,12 horas académicas,EMBS-UMSA-2027-0006`;

export const SAMPLE_BADGES_CSV = `nombre,apellido,rol,afiliacion,qr_url
Joseline Belén,Llanco Rivas,DIRECTIVA,Presidenta · IEEE EMBS UMSA 2027,https://umsa.ieee.org.bo/embs/directiva
Claudia Dafne,Huanca Calsina,DIRECTIVA,Vicepresidenta · IEEE EMBS UMSA 2027,https://umsa.ieee.org.bo/embs/directiva
Josué Iván,Poma Chávez,DIRECTIVA,Secretario · IEEE EMBS UMSA 2027,https://umsa.ieee.org.bo/embs/directiva
Aaron David,Alvarez Chura,DIRECTIVA,Tesorero · IEEE EMBS UMSA 2027,https://umsa.ieee.org.bo/embs/directiva
Rodrigo Miguel,Iporre Coca,DIRECTIVA,Webmaster · IEEE EMBS UMSA 2027,https://umsa.ieee.org.bo/embs/directiva
Dra. Valeria,Mendoza Quispe,PONENTE,Investigadora Biomédica · IEEE Senior,https://umsa.ieee.org.bo/embs/ponentes
Andrea,Gutiérrez Choque,STAFF,Voluntariado · IEEE EMBS UMSA,https://umsa.ieee.org.bo/embs/staff
Carlos Eduardo,Quispe Mamani,PARTICIPANTE,Ing. Electrónica · UMSA,https://umsa.ieee.org.bo/embs/asistencia`;

export const DEFAULT_TEMPLATE_DATA = {
  'social-event': {
    kicker: 'TALLER PRÁCTICO DE BIOINSTRUMENTACIÓN',
    badgeText: 'WEBINAR + LAB',
    certificateNote: 'CERTIFICADO IEEE',
    title: 'Adquisición y Procesamiento de Señales ECG con Python y ESP32',
    subtitle:
      'Aprende desde el acondicionamiento analógico de bioseñales hasta el filtrado digital en tiempo real para diagnóstico clínico.',
    date: 'Viernes 24 de Octubre',
    time: '19:00 – 21:00 BOT',
    modality: 'Presencial + Zoom',
    location: 'Auditorio Facultad de Ingeniería · UMSA',
    showQr: true,
    qrUrl: 'https://umsa.ieee.org.bo/embs-registro',
    qrLabel: 'INSCRÍBETE AQUÍ',
    ctaText: 'Ingreso gratuito · Cupos limitados para laboratorio',
    ctaHighlight: 'GESTIÓN 2027',
    instagram: CHAPTER_DEFAULTS.instagram,
    web: CHAPTER_DEFAULTS.web,
    email: CHAPTER_DEFAULTS.email,
  },

  'social-speaker': {
    kicker: 'PONENTE INVITADO',
    eventSeries: 'JORNADAS BIOMÉDICAS 2027',
    speakerName: 'Dra. Valeria Mendoza Quispe',
    degree: 'Ph.D. en Ingeniería Biomédica · Investigadora Senior',
    affiliation: 'Laboratorio de Bioseñales e Imágenes Médicas — UMSA / IEEE Senior Member',
    talkTopic: 'Inteligencia Artificial Explicable para Detección Temprana de Arritmias en Altura',
    talkSummary:
      'Desafíos clínicos y arquitecturas de aprendizaje profundo aplicadas a registros electrocardiográficos de pacientes en los Andes.',
    date: 'Sábado 25 Oct',
    time: '18:30 BOT',
    modality: 'Zoom + YouTube Live',
    photoShape: 'circle',
    instagram: CHAPTER_DEFAULTS.instagram,
    web: CHAPTER_DEFAULTS.web,
    email: CHAPTER_DEFAULTS.email,
  },

  'social-board': {
    variant: 'directiva', // 'directiva' | 'grupal' | 'mentor' | 'convocatoria'
    term: '2027',
    selectedOfficerId: presidenta.id,
    roleTitle: presidenta.ribbon,
    memberName: presidenta.fullName,
    memberMajor: presidenta.major,
    memberTagline: 'Capítulo Estudiantil IEEE EMBS · Rama Estudiantil UMSA',
    photoShape: 'circle', // 'circle' | 'editorial' | 'tech'
    showQuote: false,
    memberQuote: '',
    // Group poster fields
    groupKicker: 'CONOCE A NUESTRA DIRECTIVA ELECTA',
    groupTitle: 'Mesa Directiva 2027',
    groupSubtitle: 'Capítulo Estudiantil IEEE EMBS — Universidad Mayor de San Andrés',
    includeMentorInGroup: false,
    // Mentor fields (name not yet defined)
    mentorRoleTitle: MENTOR_2027_DEFAULT.ribbon,
    mentorName: MENTOR_2027_DEFAULT.fullName,
    mentorDegree: MENTOR_2027_DEFAULT.degree,
    mentorOrg: MENTOR_2027_DEFAULT.major,
    mentorStatusBadge: 'DESIGNACIÓN PRÓXIMAMENTE · 2027',
    // Recruitment fields
    callKicker: 'CONVOCATORIA DE VOLUNTARIOS · 2027',
    callTitle: 'Únete al Capítulo Estudiantil IEEE EMBS UMSA',
    callSubtitle:
      'Buscamos estudiantes apasionados por tecnología médica, bioseñales, diseño, logística y divulgación científica.',
    callBullets: [
      'Participa en proyectos de bioinstrumentación, IA clínica y robótica médica.',
      'Accede a mentorías internacionales, ponencias y red global IEEE EMBS.',
      'Certificación oficial de voluntariado y liderazgo en congresos.',
    ],
    callDeadline: 'Postulaciones abiertas · Gestión 2027',
    showQr: true,
    qrUrl: 'https://umsa.ieee.org.bo/embs-voluntarios',
    instagram: CHAPTER_DEFAULTS.instagram,
    web: CHAPTER_DEFAULTS.web,
    email: CHAPTER_DEFAULTS.email,
  },

  'social-carousel': {
    seriesTag: 'BIOMÉDICA EXPLICADA',
    activeSlideIndex: 0,
    showQrOnClosing: true,
    qrUrl: 'https://umsa.ieee.org.bo/embs',
    instagram: CHAPTER_DEFAULTS.instagram,
    web: CHAPTER_DEFAULTS.web,
    email: CHAPTER_DEFAULTS.email,
    slides: [
      {
        id: 'slide-1',
        type: 'portada',
        kicker: 'DIVULGACIÓN CIENTÍFICA · EMBS',
        title: '¿Cómo mide un oxímetro de pulso tu saturación de oxígeno?',
        body: 'Descubre la fotopletismografía (PPG) y la óptica biomédica detrás de uno de los sensores clínicos más usados del mundo.',
        bullets: [],
        highlightStat: '',
        highlightLabel: '',
        dateDay: '07',
        dateMonth: 'ABRIL',
      },
      {
        id: 'slide-2',
        type: 'contenido',
        kicker: 'PRINCIPIO FÍSICO · ÓPTICA CLÍNICA',
        title: 'Dos longitudes de onda, una señal vital',
        body: 'El sensor emite luz roja (660 nm) e infrarroja (940 nm) a través del tejido capilar para diferenciar la absorción de la hemoglobina.',
        bullets: [
          'La oxihemoglobina absorbe mayor luz infrarroja.',
          'La desoxihemoglobina absorbe mayor luz roja.',
          'Un fotodiodo convierte las microvariaciones pulsátiles en voltaje.',
        ],
        highlightStat: '660 / 940 nm',
        highlightLabel: 'Espectro óptico estándar en oximetría de pulso',
        dateDay: '07',
        dateMonth: 'ABRIL',
      },
      {
        id: 'slide-3',
        type: 'efemeride',
        kicker: 'EFEMÉRIDE DE SALUD BIOMÉDICA',
        title: 'Día Mundial de la Salud',
        body: 'Desde IEEE EMBS UMSA reafirmamos nuestro compromiso con el desarrollo de dispositivos médicos accesibles, seguros y validados para nuestra comunidad.',
        bullets: [],
        highlightStat: '100+',
        highlightLabel: 'Estudiantes e investigadores conectados en tecnología para la salud',
        dateDay: '07',
        dateMonth: 'ABRIL',
      },
      {
        id: 'slide-4',
        type: 'cierre',
        kicker: 'IEEE EMBS UMSA · GESTIÓN 2027',
        title: '¿Te apasiona la Ingeniería en Medicina y Biología?',
        body: 'Síguenos para más cápsulas técnicas, talleres prácticos y convocatorias de investigación biomédica en la UMSA.',
        bullets: [],
        highlightStat: '',
        highlightLabel: '',
        dateDay: '07',
        dateMonth: 'ABRIL',
      },
    ],
  },

  'social-fb-cover': {
    kicker: 'CAPÍTULO ESTUDIANTIL · GESTIÓN 2027',
    headline: 'Ingeniería al Servicio de la Medicina y Biología',
    tagline:
      'Investigación, bioinstrumentación, salud digital y formación técnica en la Universidad Mayor de San Andrés.',
    instagram: CHAPTER_DEFAULTS.instagram,
    web: CHAPTER_DEFAULTS.web,
    location: CHAPTER_DEFAULTS.location,
  },

  'social-highlights-vcard': {
    mode: 'highlights', // 'highlights' | 'vcard'
    activeHighlightIndex: 0,
    showHighlightLabel: true,
    usePerHighlightArt: true,
    highlights: IG_HIGHLIGHTS_PRESETS.map((h) => ({ ...h })),
    // Digital vCard QR fields (defaults to Tesorero 2027: Aaron David Alvarez Chura)
    selectedOfficerId: tesorero.id,
    initials: tesorero.initials,
    ribbon: tesorero.ribbon,
    fullName: tesorero.fullName,
    roleTitle: tesorero.roleFull,
    organization: 'Capítulo Estudiantil IEEE EMBS UMSA',
    phone: '+591 7000-0000',
    email: CHAPTER_DEFAULTS.email,
    web: CHAPTER_DEFAULTS.web,
    instagram: CHAPTER_DEFAULTS.instagram,
    location: CHAPTER_DEFAULTS.location,
    badgeCode: tesorero.badgeCode,
  },

  'video-youtube': {
    kicker: 'WEBINAR TÉCNICO · EMBS UMSA',
    seriesBadge: 'NUEVO VIDEO',
    isLive: false,
    headline: 'Señales ECG en Tiempo Real con Python',
    highlightLine: 'FILTRADO DIGITAL PASO A PASO',
    speakerOrMeta: `${webmaster.fullName} · Ciclo de Bioinstrumentación 2027`,
    showPhoto: true,
  },

  'video-lower-third': {
    kicker: 'PRESIDENTA · GESTIÓN 2027',
    speakerName: presidenta.fullName,
    speakerRole: 'Presidenta — Capítulo Estudiantil IEEE EMBS UMSA',
    subStrip: 'II Jornadas de Ingeniería Biomédica · @ieee.embs.umsa',
    align: 'left',
    showTopBug: true,
    liveLabel: 'EN VIVO',
  },

  'video-overlay': {
    topTag: 'BIOMÉDICA EN 60 SEG',
    topicBanner: 'Calibración de sensores EMG en laboratorio',
    footerNote: 'IEEE EMBS UMSA · GESTIÓN 2027',
    instagram: CHAPTER_DEFAULTS.instagram,
    web: CHAPTER_DEFAULTS.web,
    youtube: '@IEEEEMBSUMSA',
    showFrameBorder: true,
  },

  'video-screen': {
    screenMode: 'inicio',
    statusLabel: 'TRANSMISIÓN INICIANDO PRONTO',
    sessionTag: 'CICLO BIOMÉDICO · 2027',
    eventTitle: 'II Simposio de Ingeniería Biomédica y Salud Digital',
    subtitle:
      'Comenzamos en unos minutos. Prepara tus preguntas para la sesión en vivo junto a nuestros especialistas invitados.',
    showQr: true,
    qrUrl: 'https://umsa.ieee.org.bo/embs-asistencia',
    qrLabel: 'REGISTRO DE ASISTENCIA',
    instagram: CHAPTER_DEFAULTS.instagram,
    web: CHAPTER_DEFAULTS.web,
    email: CHAPTER_DEFAULTS.email,
  },

  'doc-letterhead': {
    headerSection: 'IEEE SECCIÓN BOLIVIA · REGIÓN 9',
    headerUnit: 'Capítulo Estudiantil IEEE EMBS — UMSA',
    headerCity: 'La Paz, Bolivia',
    citeCode: 'CITE: IEEE-EMBS-UMSA / N° 001-2027',
    dateLine: 'La Paz, 15 de febrero de 2027',
    recipientName: 'Ing. Roberto Carlos Salinas Paredes',
    recipientTitle: 'Decano de la Facultad de Ingeniería',
    recipientOrg: 'Universidad Mayor de San Andrés (UMSA)',
    subject:
      'Presentación de la Directiva Electa Gestión 2027 y solicitud de auditorio para las Jornadas de Ingeniería Biomédica',
    body: `De nuestra mayor consideración:

Por medio de la presente, el Capítulo Estudiantil IEEE Engineering in Medicine and Biology Society (EMBS) perteneciente a la Rama Estudiantil IEEE de la Universidad Mayor de San Andrés, hace llegar a usted un cordial saludo y los mejores deseos de éxito en sus funciones académicas y administrativas.

El motivo de la presente misiva es presentar oficialmente a la Directiva Electa para la Gestión 2027 y solicitar respetuosamente su autorización para el uso del Auditorio Principal de la Facultad de Ingeniería en el marco de nuestras Jornadas de Ingeniería Biomédica y Salud Digital — UMSA 2027, actividad científica sin fines de lucro orientada a fortalecer las capacidades técnicas de estudiantes de ingeniería y ciencias de la salud.

Agradeciendo de antemano su valiosa atención y constante apoyo a las iniciativas estudiantiles de investigación e innovación tecnológica, nos despedimos con las consideraciones más distinguidas.`,
    signerName: presidenta.fullName,
    signerRole: 'Presidenta — Capítulo Estudiantil IEEE EMBS UMSA (Gestión 2027)',
    signerOrg: 'Rama Estudiantil IEEE · Universidad Mayor de San Andrés',
    email: CHAPTER_DEFAULTS.email,
    web: CHAPTER_DEFAULTS.web,
    instagram: CHAPTER_DEFAULTS.instagram,
    footerAddress: 'Plaza del Obelisco, Facultad de Ingeniería UMSA · La Paz, Bolivia',
  },

  'doc-certificate': {
    roleBadge: 'PARTICIPACIÓN',
    roleText: 'PARTICIPANTE',
    recipientName: 'Camila Fernanda Rojas Mamani',
    eventName: 'II Jornadas de Ingeniería Biomédica y Salud Digital — UMSA 2027',
    hoursText: '12 horas académicas',
    issuePlaceDate: 'La Paz, Bolivia · Gestión 2027',
    signatureCount: 3,
    signers: [
      {
        name: presidenta.fullName,
        role: 'Presidenta · Gestión 2027',
        org: 'Capítulo Estudiantil IEEE EMBS UMSA',
      },
      {
        name: vicepresidenta.fullName,
        role: 'Vicepresidenta · Gestión 2027',
        org: 'Capítulo Estudiantil IEEE EMBS UMSA',
      },
      {
        name: secretario.fullName,
        role: 'Secretario · Gestión 2027',
        org: 'Capítulo Estudiantil IEEE EMBS UMSA',
      },
    ],
    showQr: true,
    verifyCode: 'EMBS-UMSA-2027-0001',
    verifyUrl: 'https://umsa.ieee.org.bo/verificar/EMBS-UMSA-2027-0001',
    // Phase 3: Batch CSV state
    batchEnabled: false,
    batchCsvText: SAMPLE_CERTIFICATES_CSV,
    batchActiveRow: 0,
  },

  'doc-email-signature': {
    fullName: presidenta.fullName,
    roleTitle: presidenta.roleFull,
    chapterLine: 'IEEE EMBS Student Branch Chapter — Universidad Mayor de San Andrés',
    email: CHAPTER_DEFAULTS.email,
    phone: '+591 7000-0000',
    web: CHAPTER_DEFAULTS.web,
    instagram: CHAPTER_DEFAULTS.instagram,
    linkedin: CHAPTER_DEFAULTS.linkedin,
    logoPublicUrl: '',
    transparentBg: false,
  },

  'doc-office-kit': {
    footerLabel: 'IEEE EMBS UMSA · Universidad Mayor de San Andrés · Gestión 2027',
  },

  'doc-sponsor-dossier': {
    eyebrow: 'PROPUESTA OFICIAL DE AUSPICIO · 2027',
    title: 'Alianzas y Patrocinio — Ingeniería Biomédica UMSA',
    eventSubtitle: 'II Jornadas de Ingeniería Biomédica, Talleres de Bioinstrumentación y Actividades Gestión 2027',
    intro:
      'El Capítulo Estudiantil IEEE Engineering in Medicine and Biology Society (EMBS) de la Universidad Mayor de San Andrés impulsa la formación técnica en dispositivos médicos, bioseñales, ingeniería clínica e inteligencia artificial aplicada a la salud en Bolivia. Invitamos a su institución o empresa a sumarse como aliado estratégico de nuestra Gestión 2027 con presencia de marca de alto impacto académico y profesional.',
    metrics: [
      { value: '300+', label: 'Estudiantes, tesistas y profesionales de ingeniería y salud' },
      { value: '4 Redes', label: 'Presencia activa anual en Instagram, Facebook, LinkedIn y TikTok' },
      { value: '12+ Eventos', label: 'Talleres de laboratorio, webinars internacionales y Jornadas 2027' },
    ],
    tiers: [
      {
        id: 'oro',
        name: 'Auspiciador Oro',
        badge: 'MÁXIMA VISIBILIDAD',
        price: 'Bs 3.500 / $500',
        tagline: 'Presencia estelar como socio principal de la Gestión 2027',
        benefits: [
          'Logo destacado en portada de flyers, certificados, credenciales y banner de auditorio',
          'Stand preferencial de demostración tecnológica en las Jornadas Biomédicas 2027',
          'Ponencia institucional o demo técnica de 20 minutos ante toda la audiencia',
          'Mención dedicada en Reels/TikTok, LinkedIn y agradecimiento en acto inaugural',
          'Acceso a difusión de pasantías o convocatorias laborales a nuestra comunidad',
          'Certificado oficial de reconocimiento y reporte final de métricas de alcance',
        ],
      },
      {
        id: 'plata',
        name: 'Auspiciador Plata',
        badge: 'ALIANZA ESTRATÉGICA',
        price: 'Bs 1.800 / $260',
        tagline: 'Visibilidad integral en piezas digitales, eventos y material gráfico',
        benefits: [
          'Logo oficial en franja de auspiciadores en flyers digitales, cronograma y pantalla',
          'Espacio de exhibición o distribución de material corporativo en eventos presenciales',
          'Publicación de agradecimiento y etiquetado en Instagram, Facebook y LinkedIn',
          'Mención especial durante la apertura y clausura de las Jornadas Biomédicas',
          'Certificado institucional de respaldo académico firmado por la Directiva 2027',
        ],
      },
      {
        id: 'bronce',
        name: 'Aliado Bronce',
        badge: 'IMPULSO COMUNITARIO',
        price: 'Bs 850 / En especie',
        tagline: 'Aporte económico, becas, componentes de laboratorio o refrigerios',
        benefits: [
          'Logo en franja de aliados en piezas digitales y diapositivas de transmisión',
          'Mención en historias destacadas ("Aliados") y post de cierre en redes sociales',
          'Posibilidad de entregar premios o kits a ganadores de retos técnicos y talleres',
          'Reconocimiento oficial del Capítulo Estudiantil IEEE EMBS — UMSA 2027',
        ],
      },
    ],
    contactName: tesorero.fullName,
    contactRole: 'Tesorero · Gestión 2027 — Capítulo Estudiantil IEEE EMBS UMSA',
    contactPhone: '+591 7000-0000',
    contactEmail: CHAPTER_DEFAULTS.email,
    contactWeb: CHAPTER_DEFAULTS.web,
    instagram: CHAPTER_DEFAULTS.instagram,
    showQr: true,
    qrUrl: 'https://umsa.ieee.org.bo/embs-auspicios',
    qrLabel: 'CONTACTO / DOSSIER',
    footerNote: 'Organización estudiantil sin fines de lucro · IEEE Sección Bolivia — Región 9',
    location: 'Facultad de Ingeniería UMSA · La Paz, Bolivia',
  },

  'event-schedule': {
    eventTag: 'CONGRESO BIOMÉDICO 2027',
    dayHeader: 'DÍA 1 · JUEVES 24 OCTUBRE',
    eventTitle: 'II Jornadas de Ingeniería Biomédica UMSA',
    venueNote: 'Auditorio Principal · Facultad de Ingeniería',
    footerNote: 'TRANSMISIÓN SIMULTÁNEA POR YOUTUBE LIVE',
    instagram: CHAPTER_DEFAULTS.instagram,
    web: CHAPTER_DEFAULTS.web,
    email: CHAPTER_DEFAULTS.email,
    items: [
      {
        id: 's1',
        time: '08:30 – 09:00',
        type: 'Inauguración',
        title: 'Registro de participantes y acto inaugural',
        speaker: `Directiva IEEE EMBS UMSA 2027 · ${presidenta.fullName}`,
        room: 'Auditorio A',
      },
      {
        id: 's2',
        time: '09:00 – 10:00',
        type: 'Ponencia',
        title: 'IA Explicable en Señales Electrocardiográficas de Altura',
        speaker: 'Dra. Valeria Mendoza Quispe · Investigadora Senior',
        room: 'Auditorio A',
      },
      {
        id: 's3',
        time: '10:00 – 10:30',
        type: 'Break / Café',
        title: 'Pausa activa y exhibición de pósters científicos',
        speaker: 'Hall Central — Zona de Demostraciones EMBS',
        room: 'Hall Central',
      },
      {
        id: 's4',
        time: '10:30 – 12:00',
        type: 'Taller',
        title: 'Diseño de Amplificador de Instrumentación para EMG',
        speaker: `${tesorero.fullName} · Lab. Bioinstrumentación`,
        room: 'Lab. 302',
      },
      {
        id: 's5',
        time: '14:30 – 15:45',
        type: 'Panel',
        title: 'Regulación y Futuro de Dispositivos Médicos en Bolivia',
        speaker: 'Mesa interdisciplinaria de Ingeniería Clínica y Salud',
        room: 'Auditorio A',
      },
      {
        id: 's6',
        time: '16:00 – 17:15',
        type: 'Ponencia',
        title: 'Prótesis Mioeléctricas de Bajo Costo con Manufactura Aditiva',
        speaker: 'M.Sc. Andrés Condori · Grupo de Robótica Médica',
        room: 'Auditorio A',
      },
    ],
  },

  'event-badge': {
    eventName: 'IEEE EMBS UMSA · GESTIÓN 2027',
    editionYear: 'LA PAZ · 2027',
    role: 'DIRECTIVA',
    firstName: presidenta.firstName,
    lastName: presidenta.lastName,
    affiliation: 'Presidenta · IEEE EMBS UMSA 2027',
    showPhoto: true,
    showQr: true,
    qrUrl: 'https://umsa.ieee.org.bo/embs/directiva',
    qrLabel: 'ASISTENCIA / CONTACTO',
    badgeCode: presidenta.badgeCode,
    badgeSizeId: '90x125',
    paperId: 'carta',
    viewMode: 'single', // 'single' | 'sheet'
    // Phase 3: Batch CSV state (pre-loaded with all 5 Directiva 2027 + event roles -> 2 sheets of 4!)
    batchEnabled: false,
    batchCsvText: SAMPLE_BADGES_CSV,
    batchActiveRow: 0,
  },
};
