// Calendario Editorial Anual 2027 — IEEE EMBS UMSA (La Paz, Bolivia)
// 48 fechas estratégicas verificadas: Salud, Pioneros de Ingeniería Biomédica, IEEE, UMSA, Bolivia y Fiestas

export const CALENDAR_MONTHS = [
  { id: 0, short: 'Todos', name: 'Todo el año 2027' },
  { id: 1, short: 'Ene', name: 'Enero' },
  { id: 2, short: 'Feb', name: 'Febrero' },
  { id: 3, short: 'Mar', name: 'Marzo' },
  { id: 4, short: 'Abr', name: 'Abril' },
  { id: 5, short: 'May', name: 'Mayo' },
  { id: 6, short: 'Jun', name: 'Junio' },
  { id: 7, short: 'Jul', name: 'Julio' },
  { id: 8, short: 'Ago', name: 'Agosto' },
  { id: 9, short: 'Sep', name: 'Septiembre' },
  { id: 10, short: 'Oct', name: 'Octubre' },
  { id: 11, short: 'Nov', name: 'Noviembre' },
  { id: 12, short: 'Dic', name: 'Diciembre' },
];

export const CALENDAR_PLATFORMS = ['Instagram', 'Facebook', 'LinkedIn', 'TikTok'];

export const CALENDAR_CATEGORIES = {
  salud: { label: 'Salud & Biomédica', color: '#7B2377', softBg: 'rgba(123, 35, 119, 0.28)', text: '#F5D8F4' },
  pioneros: { label: 'Pioneros Biomédicos', color: '#015D92', softBg: 'rgba(1, 93, 146, 0.34)', text: '#BAE6FD' },
  ieee: { label: 'IEEE & UMSA', color: '#00629B', softBg: 'rgba(0, 98, 155, 0.28)', text: '#D4F3FC' },
  evento: { label: 'Evento / Convocatoria', color: '#007377', softBg: 'rgba(0, 115, 119, 0.30)', text: '#C5F1F3' },
  divulgacion: { label: 'Divulgación Tech', color: '#00B5E2', softBg: 'rgba(0, 181, 226, 0.22)', text: '#D8F5FE' },
  bolivia: { label: 'Aniversarios / Bolivia', color: '#C47600', softBg: 'rgba(255, 163, 0, 0.22)', text: '#FFE099' },
};

export const CALENDAR_STATUSES = {
  pendiente: { label: 'Pendiente', bg: 'rgba(148, 163, 184, 0.18)', text: '#CBD5E1', border: 'rgba(148, 163, 184, 0.35)' },
  disenado: { label: 'Diseñado', bg: 'rgba(0, 181, 226, 0.22)', text: '#7CE4FA', border: 'rgba(0, 181, 226, 0.5)' },
  publicado: { label: 'Publicado', bg: 'rgba(0, 132, 61, 0.26)', text: '#86EFAC', border: 'rgba(0, 132, 61, 0.55)' },
};

/**
 * Generates tailored, ready-to-paste copy per platform (Instagram/FB, LinkedIn, or 40s TikTok/Reels script)
 */
export function buildPlatformCopy(ev, platform = 'instagram') {
  const dateLabel = `${ev.day} de ${ev.monthLabel.charAt(0) + ev.monthLabel.slice(1).toLowerCase()} de 2027`;
  const tags = ev.hashtags || '#IEEEEMBSUMSA #IngenieriaBiomedica #IEEE #UMSA';
  const isFestive = Boolean(ev.isFestive || ev.id === 'cal-31' || ev.id === 'cal-00');

  if (isFestive) {
    const isNewYear = ev.id === 'cal-00' || ev.month === 1;
    if (platform === 'linkedin') {
      return isNewYear
        ? `${ev.title}

Desde la Directiva Electa Gestión 2027 del Capítulo Estudiantil IEEE Engineering in Medicine and Biology Society (EMBS) — Universidad Mayor de San Andrés (UMSA), extendemos un cordial saludo a nuestras autoridades universitarias, docentes, investigadores, voluntarios y aliados estratégicos en este inicio de año.

${ev.hook}

Renovamos nuestro compromiso de impulsar la excelencia académica, la bioinstrumentación, la ingeniería clínica y la salud digital desde La Paz, Bolivia hacia toda la Región 9 de IEEE.

${tags} #IEEEBolivia #Region9 #HealthTech`
        : `${ev.title}

Desde el Capítulo Estudiantil IEEE Engineering in Medicine and Biology Society (EMBS) — Universidad Mayor de San Andrés (UMSA), extendemos un afectuoso saludo de fin de año a nuestras autoridades universitarias, docentes, investigadores, estudiantes, voluntarios y aliados.

${ev.hook}

Les deseamos salud, paz y bienestar junto a sus seres queridos, renovando nuestra vocación de poner la ingeniería al servicio de la vida y la salud durante la Gestión 2027.

${tags} #IEEEBolivia #Region9 #HealthTech`;
    }

    if (platform === 'tiktok') {
      return isNewYear
        ? `GUION CORTO TIKTOK / REELS (25–35 s) — ${ev.title}

[00–03s · APERTURA EN PANTALLA]
Texto grande: "¡Feliz Año Nuevo 2027!"
Directiva en cámara / voz en off: "¡Arrancamos la Gestión 2027 en IEEE EMBS UMSA!"

[03–15s · MENSAJE PRINCIPAL]
${ev.hook}
(Mostrar clips rápidos de talleres, prototipos de laboratorio o el arte 3D del capítulo.)

[15–25s · CIERRE Y COMUNIDAD]
"Gracias por ser parte de esta comunidad. Este año se vienen grandes talleres, ponencias y proyectos biomédicos en La Paz. ¡Síguenos en @ieee.embs.umsa!"

CAPTION TIKTOK:
${ev.title} — ${ev.hook}
${tags}`
        : `GUION CORTO TIKTOK / REELS (25–35 s) — ${ev.title}

[00–03s · APERTURA EN PANTALLA]
Texto grande: "¡Felices Fiestas! — IEEE EMBS UMSA"
Directiva en cámara / voz en off: "Desde el Capítulo Estudiantil IEEE EMBS UMSA queremos enviarte un saludo especial."

[03–15s · MENSAJE DE BIENESTAR]
${ev.hook}
(Fondo suave con música instrumental navideña y fotos del equipo o el diseño Gala Dorada.)

[15–25s · CIERRE]
"Nos vemos en la Gestión 2027 con más ciencia, tecnología médica y comunidad. ¡Felices fiestas!"

CAPTION TIKTOK:
${ev.title} — ${ev.hook}
${tags}`;
    }

    return isNewYear
      ? `¡Feliz Año Nuevo 2027! — IEEE EMBS UMSA

${ev.hook}

A toda nuestra comunidad universitaria, docentes, voluntarios y aliados: gracias por acompañarnos. Que este 2027 esté lleno de salud, aprendizaje, proyectos e innovación al servicio de la vida.

Síguenos en @ieee.embs.umsa para enterarte de nuestra convocatoria de voluntarios, talleres y Jornadas Biomédicas 2027.

${tags}`
      : `¡Feliz Navidad y Felices Fiestas! — IEEE EMBS UMSA

${ev.hook}

Que este cierre de año renueve nuestra energía para seguir impulsando la Ingeniería en Medicina y Biología en Bolivia durante la Gestión 2027.

Les deseamos unas fiestas llenas de salud, paz y bienestar junto a sus seres queridos.

${tags}`;
  }

  if (platform === 'linkedin') {
    return `${ev.title} | ${dateLabel}

Desde el Capítulo Estudiantil IEEE Engineering in Medicine and Biology Society (EMBS) de la Universidad Mayor de San Andrés (UMSA), destacamos esta fecha clave para nuestra comunidad académica y profesional.

${ev.hook}

En la gestión 2027 continuamos impulsando la bioinstrumentación, el procesamiento de bioseñales, la ingeniería clínica y la inteligencia artificial aplicada a la salud desde La Paz, Bolivia.

¿Qué innovación en tecnología médica consideras más urgente implementar en Latinoamérica? Te leemos en los comentarios.

Más información sobre nuestras actividades y alianzas institucionales en umsa.ieee.org.bo o embs.umsa@ieee.org.

${tags} #IEEEBolivia #Region9 #HealthTech`;
  }

  if (platform === 'tiktok') {
    return `GUION CORTO TIKTOK / REELS (35–45 s) — ${ev.title}

[00–03s · GANCHO EN PANTALLA]
Texto grande: "${ev.title.split('—')[0].trim()}"
Voz en off / cámara: "¿Sabías por qué hoy (${ev.day} de ${ev.monthLabel.toLowerCase()}) es una fecha clave en la Ingeniería Biomédica?"

[03–18s · DATO CIENTÍFICO CLAVE]
${ev.hook}
(Mostrar apoyo visual: gráfica ECG, prototipo del laboratorio o el arte 3D del capítulo.)

[18–32s · CONEXIÓN UMSA / IEEE EMBS]
"En IEEE EMBS UMSA estudiamos y aplicamos esta tecnología en talleres, proyectos de bioinstrumentación e investigación estudiantil en La Paz."

[32–40s · CIERRE Y LLAMADO A LA ACCIÓN]
"Guarda este video si estudias ingeniería o ciencias de la salud, y síguenos en @ieee.embs.umsa para nuestros próximos talleres 2027."

CAPTION TIKTOK:
${ev.title} — ${ev.hook}
${tags}`;
  }

  // Default: Instagram / Facebook
  return `${ev.title} (${ev.day} ${ev.monthLabel.slice(0, 3)})

${ev.hook}

Desde el Capítulo Estudiantil IEEE EMBS — UMSA (Gestión 2027) conectamos la ingeniería con la medicina y la biología para transformar la salud en Bolivia.

• Guarda esta publicación para tenerla a mano.
• Compártela con tus compañeros de ingeniería o ciencias de la salud.
• Síguenos en @ieee.embs.umsa para enterarte de talleres, ponencias y convocatorias.

${tags}`;
}

export const INITIAL_CALENDAR_2027 = [
  // ================= ENERO =================
  {
    id: 'cal-00',
    date: '2027-01-01',
    month: 1,
    day: '01',
    monthLabel: 'ENERO',
    title: '¡Feliz Año Nuevo 2027! — Inicio de Gestión IEEE EMBS UMSA',
    category: 'ieee',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'neon-cyber',
    artworkId: 'cardiac-ecg',
    mode: 'dark',
    status: 'pendiente',
    isFestive: true,
    kicker: 'GESTIÓN 2027 · IEEE EMBS UMSA',
    highlightStat: '2027',
    highlightLabel: 'Un nuevo año impulsando la Ingeniería en Medicina y Biología en Bolivia',
    hook: 'Iniciamos la Gestión 2027 con nuevos talleres de bioinstrumentación, investigación científica y grandes retos para nuestra comunidad UMSA.',
    hashtags: '#FelizAnioNuevo2027 #IEEEEMBSUMSA #Gestion2027 #IngenieriaBiomedica #UMSA',
  },
  {
    id: 'cal-01',
    date: '2027-01-12',
    month: 1,
    day: '12',
    monthLabel: 'ENERO',
    title: 'Presentación Oficial: Directiva Electa 2027',
    category: 'ieee',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-board',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'dna-glass',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Conoce a los 5 integrantes electos que liderarán IEEE EMBS UMSA durante la gestión 2027.',
    hashtags: '#IEEEEMBS #IEEEUMSA #Directiva2027 #IngenieriaBiomedica #Bolivia',
  },
  {
    id: 'cal-02',
    date: '2027-01-25',
    month: 1,
    day: '25',
    monthLabel: 'ENERO',
    title: 'Reel / TikTok: ¿Qué hace un Ingeniero Biomédico?',
    category: 'divulgacion',
    platforms: ['TikTok', 'Instagram'],
    templateId: 'video-overlay',
    formatId: '9:16',
    designStyle: 'kinetic',
    artworkId: 'bionic-neuro',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Video dinámico de 45s mostrando bioseñales, prótesis, IA médica y equipos hospitalarios en la UMSA.',
    hashtags: '#BiomedicaEn60Seg #TikTokCiencia #IEEEEMBSUMSA #STEMBolivia',
  },

  // ================= FEBRERO =================
  {
    id: 'cal-03',
    date: '2027-02-04',
    month: 2,
    day: '04',
    monthLabel: 'FEBRERO',
    title: 'Día Mundial contra el Cáncer — Diagnóstico por IA',
    category: 'salud',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'cell-microscopy',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Cómo la imagenología médica y la visión computacional aceleran la detección temprana oncológica.',
    hashtags: '#DiaMundialContraElCancer #SaludDigital #IEEEEMBS #Biomedica',
  },
  {
    id: 'cal-04',
    date: '2027-02-11',
    month: 2,
    day: '11',
    monthLabel: 'FEBRERO',
    title: 'Día Internacional de la Mujer y la Niña en la Ciencia',
    category: 'salud',
    platforms: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'editorial',
    artworkId: 'light-dna-crystal',
    mode: 'light',
    status: 'pendiente',
    hook: 'Celebrando a nuestras líderes (Presidenta y Vicepresidenta 2027) e investigadoras en ingeniería biomédica.',
    hashtags: '#MujeresEnSTEM #11F #IEEEWIE #IEEEEMBSUMSA',
  },
  {
    id: 'cal-p01',
    date: '2027-02-14',
    month: 2,
    day: '14',
    monthLabel: 'FEBRERO',
    title: 'Natalicio de Willem Kolff (1911) — Padre de los Órganos Artificiales',
    category: 'pioneros',
    platforms: ['Instagram', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'cardiac-ecg',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Construyó el primer riñón artificial funcional (hemodiálisis) y lideró el desarrollo del corazón artificial moderno.',
    hashtags: '#WillemKolff #OrganosArtificiales #PionerosBiomedicos #IEEEEMBS',
  },
  {
    id: 'cal-p02',
    date: '2027-02-17',
    month: 2,
    day: '17',
    monthLabel: 'FEBRERO',
    title: 'Natalicio de René Laennec (1781) — Inventor del Estetoscopio',
    category: 'pioneros',
    platforms: ['Instagram', 'Facebook'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'stethoscope-cyber',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Del cilindro acústico de madera a los estetoscopios digitales con filtrado IA de soplos cardíacos.',
    hashtags: '#ReneLaennec #EstetoscopioDigital #Bioacustica #IEEEEMBS',
  },
  {
    id: 'cal-p03',
    date: '2027-02-19',
    month: 2,
    day: '19',
    monthLabel: 'FEBRERO',
    title: 'Natalicio de Jennifer Doudna (1964) — Pionera de CRISPR-Cas9',
    category: 'pioneros',
    platforms: ['Instagram', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'kinetic',
    artworkId: 'dna-glass',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Premio Nobel de Química por revolucionar la edición genética de precisión y la biotecnología terapéutica.',
    hashtags: '#JenniferDoudna #CRISPR #Biotecnologia #PionerosBiomedicos #IEEEEMBS',
  },
  {
    id: 'cal-05',
    date: '2027-02-28',
    month: 2,
    day: '28',
    monthLabel: 'FEBRERO',
    title: 'Día de las Enfermedades Raras y Bioinformática',
    category: 'salud',
    platforms: ['Instagram', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'kinetic',
    artworkId: 'dna-glass',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Secuenciación genómica y medicina de precisión: el papel de la ingeniería biomédica.',
    hashtags: '#EnfermedadesRaras #Bioinformatica #IEEEEMBS',
  },

  // ================= MARZO =================
  {
    id: 'cal-06',
    date: '2027-03-08',
    month: 3,
    day: '08',
    monthLabel: 'MARZO',
    title: 'Convocatoria Abierta de Voluntarios EMBS 2027',
    category: 'evento',
    platforms: ['Instagram', 'Facebook', 'TikTok', 'LinkedIn'],
    templateId: 'social-board',
    formatId: '4:5',
    designStyle: 'kinetic',
    artworkId: 'bionic-neuro',
    mode: 'dark',
    status: 'pendiente',
    hook: '¡Únete al capítulo! Reclutamiento oficial para áreas técnica, diseño, eventos e investigación.',
    hashtags: '#VoluntariadoIEEE #UMSA #IEEEEMBSUMSA #Convocatoria2027',
  },
  {
    id: 'cal-07',
    date: '2027-03-21',
    month: 3,
    day: '21',
    monthLabel: 'MARZO',
    title: 'Taller Introductorio: Sensores ECG y PPG con Arduino/ESP32',
    category: 'evento',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-event',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'cardiac-ecg',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Primer taller práctico del semestre: captura tu propia señal cardíaca en laboratorio.',
    hashtags: '#Bioinstrumentacion #ECG #ESP32 #IEEEEMBSUMSA',
  },
  {
    id: 'cal-p04',
    date: '2027-03-27',
    month: 3,
    day: '27',
    monthLabel: 'MARZO',
    title: 'Natalicio de Wilhelm Röntgen (1845) — Descubridor de los Rayos X',
    category: 'pioneros',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'mri-rings',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Primer Premio Nobel de Física (1901): abrió para siempre la era de la imagenología médica no invasiva.',
    hashtags: '#WilhelmRontgen #RayosX #ImagenologiaMedica #PionerosBiomedicos #IEEEEMBS',
  },

  // ================= ABRIL =================
  {
    id: 'cal-08',
    date: '2027-04-07',
    month: 4,
    day: '07',
    monthLabel: 'ABRIL',
    title: 'Día Mundial de la Salud — Tecnología Médica Accesible',
    category: 'salud',
    platforms: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'clinical-light',
    mode: 'light',
    status: 'pendiente',
    hook: 'Efeméride central OMS: dispositivos médicos open-hardware y salud digital para Bolivia.',
    hashtags: '#DiaMundialDeLaSalud #OMS #TecnologiaMedica #IEEEEMBS',
  },
  {
    id: 'cal-p05',
    date: '2027-04-11',
    month: 4,
    day: '11',
    monthLabel: 'ABRIL',
    title: 'Día Mundial del Parkinson — Estimulación Cerebral Profunda (DBS)',
    category: 'salud',
    platforms: ['Instagram', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'brain-neural',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Neuroestimuladores implantables y sensores de temblor inerciales: cómo la neuroingeniería mejora la calidad de vida.',
    hashtags: '#DiaDelParkinson #DBS #Neuroingenieria #IEEEEMBS',
  },
  {
    id: 'cal-p06',
    date: '2027-04-22',
    month: 4,
    day: '22',
    monthLabel: 'ABRIL',
    title: 'Natalicio de Rita Levi-Montalcini (1909) — Neurociencia Celular',
    category: 'pioneros',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'editorial',
    artworkId: 'aurora-light',
    mode: 'light',
    status: 'pendiente',
    hook: 'Premio Nobel de Medicina por descubrir el Factor de Crecimiento Nervioso (NGF), pilar de la regeneración neuronal.',
    hashtags: '#RitaLeviMontalcini #Neurociencia #MujeresEnCiencia #IEEEEMBS',
  },
  {
    id: 'cal-09',
    date: '2027-04-25',
    month: 4,
    day: '25',
    monthLabel: 'ABRIL',
    title: 'Día Mundial del ADN — Ingeniería Genética y Biosensores',
    category: 'divulgacion',
    platforms: ['Instagram', 'TikTok', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'dna-glass',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Conmemorando el descubrimiento de la doble hélice — el símbolo oficial de IEEE EMBS.',
    hashtags: '#DiaDelADN #DNADay #IEEEEMBS #Biotecnologia',
  },

  // ================= MAYO =================
  {
    id: 'cal-p07',
    date: '2027-05-06',
    month: 5,
    day: '06',
    monthLabel: 'MAYO',
    title: 'Natalicio de Paul Lauterbur (1929) — Pionero de la Resonancia Magnética (MRI)',
    category: 'pioneros',
    platforms: ['Instagram', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'mri-rings',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Su idea de gradientes magnéticos hizo posible obtener imágenes 3D detalladas del cuerpo humano sin radiación ionizante.',
    hashtags: '#PaulLauterbur #MRI #ResonanciaMagnetica #PionerosBiomedicos #IEEEEMBS',
  },
  {
    id: 'cal-10',
    date: '2027-05-13',
    month: 5,
    day: '13',
    monthLabel: 'MAYO',
    title: 'Aniversario de Fundación de IEEE (1884)',
    category: 'ieee',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'editorial',
    artworkId: 'bio-lab',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Más de 140 años impulsando la tecnología en beneficio de la humanidad. Orgullo IEEE UMSA.',
    hashtags: '#IEEE #IEEEHistory #IEEEBolivia #IEEEEMBSUMSA',
  },
  {
    id: 'cal-11',
    date: '2027-05-17',
    month: 5,
    day: '17',
    monthLabel: 'MAYO',
    title: 'Día Mundial de la Hipertensión — Monitoreo en Altura',
    category: 'salud',
    platforms: ['Instagram', 'Facebook', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'cardiac-ecg',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Carrusel educativo: cómo funciona la medición oscilométrica y los wearables de presión arterial en La Paz.',
    hashtags: '#Hipertension #SaludCardiovascular #LaPaz #IEEEEMBS',
  },
  {
    id: 'cal-p08',
    date: '2027-05-21',
    month: 5,
    day: '21',
    monthLabel: 'MAYO',
    title: 'Día Doble de Bioseñales: Willem Einthoven (ECG) & Hans Berger (EEG)',
    category: 'pioneros',
    platforms: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'kinetic',
    artworkId: 'cardiac-ecg',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Un mismo 21 de mayo nacieron el creador del electrocardiograma práctico (1860) y el descubridor del electroencefalograma humano (1873).',
    hashtags: '#WillemEinthoven #HansBerger #ECG #EEG #Bioseñales #IEEEEMBS',
  },
  {
    id: 'cal-12',
    date: '2027-05-27',
    month: 5,
    day: '27',
    monthLabel: 'MAYO',
    title: 'Webinar Técnico: IA en Imágenes Médicas (MRI / CT)',
    category: 'evento',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-speaker',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'cell-microscopy',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Ponente invitado internacional explicando segmentación neuronal de tumores con PyTorch.',
    hashtags: '#ImagenesMedicas #AIinHealthcare #WebinarIEEE #EMBSUMSA',
  },

  // ================= JUNIO =================
  {
    id: 'cal-13',
    date: '2027-06-14',
    month: 6,
    day: '14',
    monthLabel: 'JUNIO',
    title: 'Día Mundial del Donante de Sangre — Hemodinámica y Lab',
    category: 'salud',
    platforms: ['Instagram', 'Facebook'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'molecular-stream',
    mode: 'dark',
    status: 'pendiente',
    hook: 'La ingeniería detrás de la conservación sanguínea, citometría de flujo y diagnósticos rápidos.',
    hashtags: '#DonanteDeSangre #IngenieriaClinica #IEEEEMBSUMSA',
  },
  {
    id: 'cal-14',
    date: '2027-06-24',
    month: 6,
    day: '24',
    monthLabel: 'JUNIO',
    title: 'TikTok / YouTube Short: Prótesis Mioeléctricas Impresas en 3D',
    category: 'divulgacion',
    platforms: ['TikTok', 'Instagram', 'Facebook'],
    templateId: 'video-overlay',
    formatId: '9:16',
    designStyle: 'cinematic',
    artworkId: 'bionic-neuro',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Demostración en 60s de cómo las señales EMG controlan dedos biónicos de bajo costo.',
    hashtags: '#Protesis3D #EMG #RoboticaMedica #IEEEEMBS',
  },

  // ================= JULIO =================
  {
    id: 'cal-15',
    date: '2027-07-16',
    month: 7,
    day: '16',
    monthLabel: 'JULIO',
    title: 'Aniversario de La Paz (16 de Julio) — Ciencia desde los Andes',
    category: 'bolivia',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'andes-biomed',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Homenaje a La Paz: destacando la investigación biomédica en fisiología de altura desde la UMSA.',
    hashtags: '#16DeJulio #LaPaz #UMSA #FisiologiaDeAltura #IEEEEMBS',
  },
  {
    id: 'cal-16',
    date: '2027-07-22',
    month: 7,
    day: '22',
    monthLabel: 'JULIO',
    title: 'Día Mundial del Cerebro — Interfaces Cerebro-Computadora (BCI)',
    category: 'salud',
    platforms: ['Instagram', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'brain-neural',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Neuroingeniería y señales EEG: cómo traducimos ondas cerebrales en control de dispositivos asistivos.',
    hashtags: '#DiaMundialDelCerebro #Neuroingenieria #EEG #BCI #IEEEEMBS',
  },
  {
    id: 'cal-p09',
    date: '2027-07-25',
    month: 7,
    day: '25',
    monthLabel: 'JULIO',
    title: 'Natalicio de Rosalind Franklin (1920) — Fotografía 51 del ADN',
    category: 'pioneros',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'editorial',
    artworkId: 'light-dna-crystal',
    mode: 'light',
    status: 'pendiente',
    hook: 'Su cristalografía de rayos X reveló la geometría helicoidal del ADN, transformando para siempre la biofísica moderna.',
    hashtags: '#RosalindFranklin #Foto51 #Biofisica #PionerosBiomedicos #IEEEEMBS',
  },

  // ================= AGOSTO =================
  {
    id: 'cal-17',
    date: '2027-08-06',
    month: 8,
    day: '06',
    monthLabel: 'AGOSTO',
    title: 'Día de la Independencia de Bolivia (6 de Agosto)',
    category: 'bolivia',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'editorial',
    artworkId: 'clinical-light',
    mode: 'light',
    status: 'pendiente',
    hook: '¡Felicidades Bolivia! Construyendo soberanía tecnológica en salud desde la ingeniería estudiantil.',
    hashtags: '#6DeAgosto #Bolivia #IEEEBolivia #IEEEEMBSUMSA',
  },
  {
    id: 'cal-18',
    date: '2027-08-20',
    month: 8,
    day: '20',
    monthLabel: 'AGOSTO',
    title: 'Taller 2° Semestre: Procesamiento Digital de Bioseñales con Python',
    category: 'evento',
    platforms: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok'],
    templateId: 'social-event',
    formatId: '4:5',
    designStyle: 'kinetic',
    artworkId: 'bio-lab',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Filtrado de ruido 50Hz, detección de picos R y análisis espectral en vivo con Jupyter y SciPy.',
    hashtags: '#PythonBiomedico #DSP #Bioseñales #IEEEEMBSUMSA',
  },
  {
    id: 'cal-p10',
    date: '2027-08-28',
    month: 8,
    day: '28',
    monthLabel: 'AGOSTO',
    title: 'Natalicio de Godfrey Hounsfield (1919) — Inventor de la Tomografía (CT)',
    category: 'pioneros',
    platforms: ['Instagram', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'mri-rings',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Ingeniero eléctrico ganador del Nobel de Medicina por co-desarrollar el escáner de tomografía computarizada.',
    hashtags: '#GodfreyHounsfield #Tomografia #CTScan #PionerosBiomedicos #IEEEEMBS',
  },
  {
    id: 'cal-p11',
    date: '2027-08-29',
    month: 8,
    day: '29',
    monthLabel: 'AGOSTO',
    title: 'Natalicio de Robert Langer (1948) — Ingeniería de Tejidos y Nanomedicina',
    category: 'pioneros',
    platforms: ['Instagram', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'kinetic',
    artworkId: 'cell-microscopy',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Uno de los ingenieros biomédicos más citados de la historia: biomateriales, liberación controlada de fármacos y tejidos sintéticos.',
    hashtags: '#RobertLanger #IngenieriaDeTejidos #Nanomedicina #IEEEEMBS',
  },

  // ================= SEPTIEMBRE =================
  {
    id: 'cal-p12',
    date: '2027-09-06',
    month: 9,
    day: '06',
    monthLabel: 'SEPTIEMBRE',
    title: 'Natalicio de Wilson Greatbatch (1919) — Inventor del Marcapasos Implantable',
    category: 'pioneros',
    platforms: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'cardiac-ecg',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Un error al escoger una resistencia en un circuito oscilador lo llevó a crear el marcapasos cardíaco que salvó millones de vidas.',
    hashtags: '#WilsonGreatbatch #Marcapasos #ElectronicaMedica #PionerosBiomedicos #IEEEEMBS',
  },
  {
    id: 'cal-19',
    date: '2027-09-13',
    month: 9,
    day: '13',
    monthLabel: 'SEPTIEMBRE',
    title: 'Día del Programador — Código que Salva Vidas',
    category: 'divulgacion',
    platforms: ['Instagram', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'kinetic',
    artworkId: 'bio-lab',
    mode: 'dark',
    status: 'pendiente',
    hook: 'De Python y C++ embebido hasta estándares DICOM y HL7 FHIR en hospitales modernos.',
    hashtags: '#DiaDelProgramador #HealthTech #SoftwareMedico #IEEEEMBS',
  },
  {
    id: 'cal-20',
    date: '2027-09-21',
    month: 9,
    day: '21',
    monthLabel: 'SEPTIEMBRE',
    title: 'Día del Estudiante Boliviano & Día Mundial del Alzheimer',
    category: 'bolivia',
    platforms: ['Instagram', 'Facebook', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'brain-neural',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Celebrando el talento estudiantil UMSA y el aporte de la neuroimagen e IA en la detección precoz del Alzheimer.',
    hashtags: '#DiaDelEstudiante #UMSA #DiaDelAlzheimer #IEEEEMBS',
  },
  {
    id: 'cal-21',
    date: '2027-09-29',
    month: 9,
    day: '29',
    monthLabel: 'SEPTIEMBRE',
    title: 'Día Mundial del Corazón — Marcapasos, Desfibriladores y ECG',
    category: 'salud',
    platforms: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'cardiac-ecg',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Una de las fechas cumbre para EMBS: infografía sobre ingeniería cardíaca y telemetría.',
    hashtags: '#DiaMundialDelCorazon #WorldHeartDay #ECG #IEEEEMBS',
  },

  // ================= OCTUBRE =================
  {
    id: 'cal-22',
    date: '2027-10-05',
    month: 10,
    day: '05',
    monthLabel: 'OCTUBRE',
    title: 'IEEE Day 2027 & Día del Ingeniero Boliviano',
    category: 'ieee',
    platforms: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok'],
    templateId: 'social-event',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'bionic-neuro',
    mode: 'dark',
    status: 'pendiente',
    hook: '¡Doble celebración histórica! Primer martes de octubre (IEEE Day) + Día del Ingeniero Boliviano.',
    hashtags: '#IEEEDay #IEEEDay2027 #DiaDelIngenieroBolivia #IEEEEMBSUMSA',
  },
  {
    id: 'cal-23',
    date: '2027-10-10',
    month: 10,
    day: '10',
    monthLabel: 'OCTUBRE',
    title: 'Día Mundial de la Salud Mental — Neurotecnología y Bienestar',
    category: 'salud',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'editorial',
    artworkId: 'clinical-light',
    mode: 'light',
    status: 'pendiente',
    hook: 'Biofeedback, monitoreo de sueño y apps clínicas validadas para cuidar la salud mental estudiantil.',
    hashtags: '#SaludMental #Neurotech #Bienestar #IEEEEMBS',
  },
  {
    id: 'cal-24',
    date: '2027-10-19',
    month: 10,
    day: '19',
    monthLabel: 'OCTUBRE',
    title: 'Día Mundial contra el Cáncer de Mama — Mamografía e IA',
    category: 'salud',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'cell-microscopy',
    mode: 'light',
    status: 'pendiente',
    hook: 'Cómo el procesamiento de imágenes y el ultrasonido avanzado apoyan el diagnóstico temprano.',
    hashtags: '#OctubreRosa #CancerDeMama #ImagenesMedicas #IEEEEMBS',
  },
  {
    id: 'cal-p13',
    date: '2027-10-21',
    month: 10,
    day: '21',
    monthLabel: 'OCTUBRE',
    title: 'Global Clinical Engineering Day — Día Mundial de la Ingeniería Clínica',
    category: 'ieee',
    platforms: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'kinetic',
    artworkId: 'stethoscope-cyber',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Celebración global IFMBE reconociendo a los ingenieros clínicos y biomédicos que garantizan tecnología hospitalaria segura.',
    hashtags: '#GlobalCEDay #IngenieriaClinica #ClinicalEngineering #IEEEEMBSUMSA',
  },
  {
    id: 'cal-25',
    date: '2027-10-28',
    month: 10,
    day: '28',
    monthLabel: 'OCTUBRE',
    title: 'Congreso / Jornadas de Ingeniería Biomédica UMSA 2027',
    category: 'evento',
    platforms: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok'],
    templateId: 'event-schedule',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'cardiac-ecg',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Evento insignia del año: agenda oficial, ponentes, talleres de laboratorio y certificación IEEE.',
    hashtags: '#JornadasBiomedicas2027 #CongresoEMBS #UMSA #IEEE',
  },

  // ================= NOVIEMBRE =================
  {
    id: 'cal-p14',
    date: '2027-11-07',
    month: 11,
    day: '07',
    monthLabel: 'NOVIEMBRE',
    title: 'Natalicio de Marie Curie (1867) — Física Médica y Radioterapia',
    category: 'pioneros',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'biophotonics-prism',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Única persona con Premios Nobel en Física y Química; impulsó las primeras unidades móviles de Rayos X hospitalarias.',
    hashtags: '#MarieCurie #FisicaMedica #PionerosBiomedicos #IEEEEMBS',
  },
  {
    id: 'cal-26',
    date: '2027-11-08',
    month: 11,
    day: '08',
    monthLabel: 'NOVIEMBRE',
    title: 'Día Mundial de la Radiología — Rayos X, Tomografía y Resonancia',
    category: 'salud',
    platforms: ['Instagram', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'mri-rings',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Conmemorando el descubrimiento de los Rayos X: física médica e ingeniería detrás de los escáneres hospitalarios.',
    hashtags: '#DiaDeLaRadiologia #FisicaMedica #Imagenologia #IEEEEMBS',
  },
  {
    id: 'cal-p15',
    date: '2027-11-10',
    month: 11,
    day: '10',
    monthLabel: 'NOVIEMBRE',
    title: 'Día Mundial de la Ciencia para la Paz y el Desarrollo (UNESCO)',
    category: 'divulgacion',
    platforms: ['Instagram', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'editorial',
    artworkId: 'aurora-light',
    mode: 'light',
    status: 'pendiente',
    hook: 'Destacando proyectos estudiantiles de ciencia abierta y soluciones biomédicas para comunidades rurales de Bolivia.',
    hashtags: '#DiaDeLaCiencia #UNESCO #CienciaAbierta #IEEEEMBSUMSA',
  },
  {
    id: 'cal-27',
    date: '2027-11-14',
    month: 11,
    day: '14',
    monthLabel: 'NOVIEMBRE',
    title: 'Día Mundial de la Diabetes — Glucómetros Continuos (CGM)',
    category: 'salud',
    platforms: ['Instagram', 'Facebook', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'wearable-biosensor',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Biosensores electroquímicos y bombas de insulina de lazo cerrado (páncreas artificial).',
    hashtags: '#DiaMundialDeLaDiabetes #Biosensores #CGM #IEEEEMBS',
  },
  {
    id: 'cal-28',
    date: '2027-11-30',
    month: 11,
    day: '30',
    monthLabel: 'NOVIEMBRE',
    title: 'Aniversario de la UMSA (30 de Noviembre — Fundada en 1830)',
    category: 'ieee',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'andes-biomed',
    mode: 'dark',
    status: 'pendiente',
    hook: '197 años formando ciencia, pensamiento crítico e ingeniería en la Universidad Mayor de San Andrés.',
    hashtags: '#AniversarioUMSA #UMSA #OrgulloUMSA #IEEEEMBSUMSA',
  },

  // ================= DICIEMBRE =================
  {
    id: 'cal-29',
    date: '2027-12-03',
    month: 12,
    day: '03',
    monthLabel: 'DICIEMBRE',
    title: 'Día Internacional de las Personas con Discapacidad — Tecnología Asistiva',
    category: 'salud',
    platforms: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'biomech-lattice',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Exoesqueletos, órtesis inteligentes y accesibilidad: ingeniería biomédica con impacto humano.',
    hashtags: '#TecnologiaAsistiva #Inclusion #IngenieriaBiomedica #IEEEEMBS',
  },
  {
    id: 'cal-p16',
    date: '2027-12-10',
    month: 12,
    day: '10',
    monthLabel: 'DICIEMBRE',
    title: 'Premios Nobel de Medicina y Física — Avances Biomédicos del Año',
    category: 'pioneros',
    platforms: ['Instagram', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'kinetic',
    artworkId: 'dna-glass',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Especial de divulgación explicando los descubrimientos galardonados y su impacto en la tecnología médica del futuro.',
    hashtags: '#PremiosNobel #CienciaBiomedica #DivulgacionCientifica #IEEEEMBS',
  },
  {
    id: 'cal-30',
    date: '2027-12-18',
    month: 12,
    day: '18',
    monthLabel: 'DICIEMBRE',
    title: 'Retrospectiva y Cierre de Gestión IEEE EMBS UMSA 2027',
    category: 'ieee',
    platforms: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'kinetic',
    artworkId: 'cell-microscopy',
    mode: 'dark',
    status: 'pendiente',
    hook: 'Métricas del año, talleres realizados, voluntarios destacados y agradecimientos de la Directiva 2027.',
    hashtags: '#Resumen2027 #IEEEEMBSUMSA #ComunidadIEEE #Bolivia',
  },
  {
    id: 'cal-31',
    date: '2027-12-25',
    month: 12,
    day: '25',
    monthLabel: 'DICIEMBRE',
    title: '¡Feliz Navidad y Felices Fiestas! — IEEE EMBS UMSA',
    category: 'ieee',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'christmas-festive',
    artworkId: 'xmas-dna-tree',
    mode: 'dark',
    status: 'pendiente',
    isFestive: true,
    kicker: 'SALUDO INSTITUCIONAL · IEEE EMBS UMSA',
    highlightStat: '2027',
    highlightLabel: 'Salud, paz y ciencia al servicio de la vida para toda nuestra comunidad',
    hook: 'Desde el Capítulo Estudiantil IEEE EMBS UMSA deseamos a estudiantes, docentes, voluntarios y aliados unas felices fiestas llenas de salud, paz y unión.',
    hashtags: '#FelizNavidad #FelicesFiestas #IEEEEMBSUMSA #IEEEBolivia #UMSA',
  },
];
