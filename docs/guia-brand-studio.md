# Brand Studio — IEEE EMBS UMSA (Guía y Prompts para Google Antigravity)

Como ya no se trata de un solo afiche sino de la **línea gráfica institucional completa del capítulo estudiantil IEEE EMBS UMSA** (redes, video, documentos y operación de eventos), lo ideal en **Google Antigravity** es trabajarlo como un **Sistema de Marca Modular** en 2 fases:

1. **Fase 1 (Auditoría de marca):** El agente lee tu manual oficial de IEEE / EMBS y tus logos reales para crear un archivo estricto `BRAND_SYSTEM.md` (con los HEX permitidos, reglas de área de respeto del logo y motivos biomédicos).
2. **Fase 2 (Construcción del Brand Studio):** El agente construye la app web local con los 4 módulos: **Redes Sociales**, **Video / Overlays transparentes**, **Documentos / Firmas de Correo** y **Eventos / Impresión (Cronogramas y Credenciales)**, verificándolos visualmente con `/browser`.

---

## Preparación de la carpeta en Antigravity

Antes de pegar el primer prompt, crea una carpeta nueva (ej. `ieee-embs-umsa-studio/`) y organiza tus archivos oficiales así:

```text
ieee-embs-umsa-studio/
├── docs/
│   ├── manual-marca-ieee.pdf          # Lineamientos oficiales de IEEE / EMBS
│   └── notas-capitulo.txt             # (Opcional) redes, correo, gestión, directiva
└── public/
    └── assets/
        ├── logo-embs-umsa-color.png   # Logo principal del capítulo (PNG o SVG)
        ├── logo-embs-umsa-blanco.png  # Versión para fondos oscuros
        ├── logo-ieee-mb.png           # Master Brand IEEE (si aplica)
        └── logo-rama-umsa.png         # (Opcional) Rama Estudiantil IEEE UMSA
```

> **Consejo clave:** Tener el manual oficial dentro de `docs/` permite que el agente extraiga los códigos HEX exactos y nunca "invente" colores fuera de norma IEEE.

---

## Fase 1: Prompt para definir la línea gráfica oficial (`BRAND_SYSTEM.md`)

Pega este prompt primero en Antigravity (ajusta los nombres de tus archivos con `@` según cómo los hayas guardado):

~~~text
Actúa como Director de Arte y Especialista en Identidad Institucional para capítulos estudiantiles de IEEE.

Lee cuidadosamente la documentación oficial de marca en @docs/ y revisa los logos disponibles en @public/assets/.
Tu objetivo NO es programar todavía, sino crear el documento `BRAND_SYSTEM.md` (y una regla en `.agent/rules/ieee-brand-compliance.md`) que defina la línea gráfica oficial de **IEEE EMBS UMSA** (Engineering in Medicine and Biology Society — Capítulo Estudiantil UMSA) para la gestión actual.

El documento `BRAND_SYSTEM.md` debe contener:

1. **Cumplimiento estricto IEEE / EMBS:**
   - Paleta oficial exacta en HEX/RGBA extraída EXCLUSIVAMENTE de los documentos adjuntos (colores primarios, secundarios, neutros y proporciones de uso permitidas).
   - Reglas de uso de los logos de @public/assets/ (cuándo usar versión a color vs. versión blanca, área de respeto mínima, tamaños mínimos, co-branding correcto con Rama Estudiantil IEEE UMSA y qué está prohibido hacer).

2. **Dos modos visuales coherentes (misma identidad, distinto uso):**
   - **Modo Claro (Institucional / Académico):** ideal para comunicados oficiales, documentos, cartas membretadas, certificados, credenciales imprimibles y firmas de correo.
   - **Modo Oscuro (Científico / Tech Biomédico):** ideal para afiches de eventos, ponentes, cronogramas digitales, reels, miniaturas y difusión en Instagram/Facebook/WhatsApp.

3. **Sistema Tipográfico:**
   - Fuentes oficiales indicadas en el manual (o sus equivalentes gratuitos más fieles en Google Fonts si la fuente oficial es de pago, dejándolo documentado).
   - Jerarquía de tamaños, pesos, interlineados y tracking para títulos, subtítulos, etiquetas técnicas, tablas de horarios y cuerpos de texto.

4. **Lenguaje visual biomédico (Motivos SVG procedurales):**
   - Propón 4 a 5 motivos vectoriales sutiles y deterministas acordes a Ingeniería Biomédica (ej. trazos de señal ECG/PPG minimalistas, retículas clínicas/milimetradas, nodos neuronales o celulares geométricos, curvas de telemetría).
   - Define opacidades bajas (0.06–0.14) para que aporten identidad científica sin ensuciar la lectura ni romper la sobriedad institucional de IEEE.

5. **Arquitectura de piezas (4 categorías):**
   - **Redes Sociales:** Post IG 4:5 (`1080×1350`), Post Cuadrado (`1080×1080`), Carrusel multi-lámina, Historia/Reel (`1080×1920`), Portada Facebook (`1640×624`), Efemérides de salud/biomédica y Presentación de Mesa Directiva.
   - **Video y Streaming:** Miniatura YouTube (`1920×1080`), Zócalo / Lower-third de ponente con fondo transparente (`1920×1080`), Marco / Pie de página overlay para Reels/TikTok (`1080×1920` transparente) y Pantalla de Cierre/Outro.
   - **Documentos y Correo:** Hoja membretada oficial (Carta/A4), Certificado de participación/ponencia (horizontal con firmas y código/QR), tira de Encabezado/Pie de Página exportable en PNG transparente para Word/Docs, y **Firma de Correo Institucional** (copiable en HTML para Gmail/Outlook + versión imagen).
   - **Eventos e Impresión:** **Cronograma / Agenda de Congreso o Jornadas** (versión redes 4:5 / 9:16 y versión pantalla 16:9) y **Credenciales / Gafetes** (Staff, Directiva, Ponente, Participante) con código de color por rol y hoja A4/Carta de imposición con marcas de corte.

6. **Reglas de nitidez y zonas seguras:**
   - Zonas seguras para Instagram Reels/Stories, Portada de Facebook, Estados de WhatsApp, área de perforación de lanyard en credenciales (15 mm superior) y márgenes de impresión (15 mm).

Al terminar, muéstrame un resumen ejecutivo de la paleta, tipografía y motivos propuestos para que yo los apruebe antes de construir la aplicación.
~~~

---

## Fase 2: Prompt Maestro para construir el Brand Studio de IEEE EMBS UMSA

Una vez revises y apruebes `BRAND_SYSTEM.md`, pega este segundo prompt para construir toda la herramienta interactiva:

~~~text
Con base estricta en @BRAND_SYSTEM.md y usando los logos reales de @public/assets/, construye una aplicación local llamada **IEEE EMBS UMSA — Brand Studio** con Vite + React + Tailwind CSS + `lucide-react` + `html-to-image`.

### 1. Arquitectura modular del código
Organiza el proyecto para que sea fácil mantener y agregar nuevas plantillas durante toda la gestión:
- `src/brand/theme.js` — Tokens exactos de @BRAND_SYSTEM.md (Modo Claro, Modo Oscuro y modo Nitidez Redes/WhatsApp).
- `src/brand/BiomedicalLayers.jsx` — Fondos SVG procedurales deterministas (PRNG con semilla fija: ECG, retícula biomédica, nodos/celdas, curvas técnicas) para que nunca salten al editar texto.
- `src/brand/HeaderFooterBars.jsx` — Componentes reutilizables de encabezado, co-branding y pie de página institucional con logos reales de `public/assets/`.
- `src/templates/social/` — Plantillas de redes sociales.
- `src/templates/video/` — Plantillas de video y overlays con fondo transparente.
- `src/templates/docs/` — Plantillas de documentos institucionales y firma de correo.
- `src/templates/events/` — Cronogramas de congresos y credenciales imprimibles.
- `src/components/SidebarEditor.jsx` — Editor dinámico según la plantilla activa.
- `src/App.jsx` — Workspace principal, zoom, zonas seguras y motor de exportación.

### 2. Catálogo de plantillas (selector por categoría)

#### Categoría A: Redes Sociales (Instagram, Facebook, LinkedIn, WhatsApp)
1. **Evento / Taller / Webinar:** Kicker, título, fecha, hora, modalidad, lugar/enlace, QR opcional, co-organizadores y pie institucional.
2. **Ponente / Invitado:** Slot para foto del ponente (con recorte circular/editorial y ajuste de posición/zoom), nombre, grado/afiliación, tema de la charla y horario.
3. **Mesa Directiva / Convocatoria:** Tarjeta de presentación de cargo (Presidente, Vicepresidente, Secretario, Tesorero, Webmaster, etc.) con foto, nombre, gestión y cita/rol, o comunicado de reclutamiento de voluntarios.
4. **Efeméride / Divulgación / Carrusel Multi-lámina:** Editor con selector de láminas (`Portada`, `Contenido 1..N`, `Cierre/CTA`) permitiendo agregar/duplicar/reordenar láminas; incluye modo efeméride (Día Mundial de la Salud, Día de la Ingeniería Biomédica, etc.).
5. **Portada Facebook / Banner:** Formato `1640×624` con guía visual de área segura móvil vs. escritorio.
*Formatos seleccionables en Social:* `1080×1350` (IG 4:5 recomendado), `1080×1080` (Cuadrado), `1080×1920` (Historia/Reel).

#### Categoría B: Video y Streaming (OBS, CapCut, Premiere, YouTube)
1. **Miniatura YouTube (`1920×1080`):** Alto contraste, título corto de alto impacto, foto opcional y marca IEEE EMBS UMSA.
2. **Zócalo / Lower-Third (`1920×1080` transparente):** Barra inferior elegante con nombre del ponente, cargo/institución y logo del capítulo, exportable en **PNG con fondo 100% transparente** (mostrar patrón damero/ajedrez solo en la vista previa).
3. **Marco + Pie de Página para Reels/Videos (`1080×1920` y `1920×1080` transparente):** Encabezado y pie institucional fijo con redes del capítulo para superponer sobre cualquier video.
4. **Pantalla de Inicio / Espera / Cierre (`1920×1080`):** Con espacio para título del evento y redes sociales.

#### Categoría C: Documentos y Correo
1. **Hoja Membretada Oficial (Carta / A4):** Encabezado oficial, marca de agua biomédica ultra tenue, cuerpo editable (asunto, fecha, destinatario, texto, firma de directiva) y pie de página institucional. Botón **"Imprimir / Guardar PDF vectorial"** (`@media print` limpio sin UI) y botón **"Exportar solo Encabezado y Pie (PNG transparente)"** para usar en Word/Google Docs.
2. **Certificado Oficial (Horizontal A4/Carta):** Nombre del participante, rol (Participante / Ponente / Organizador), nombre del evento, carga horaria, fecha, 2 o 3 espacios para firmas (subibles como PNG transparente) y código/QR de verificación.
3. **Firma de Correo Institucional (Directiva):** Nombre completo, cargo en IEEE EMBS UMSA, teléfono/WhatsApp, correo, redes y logo oficial. Debe incluir:
   - Botón **"Copiar Firma HTML (para Gmail / Outlook)"** que copie HTML con estilos inline compatibles con clientes de correo (tablas limpias, sin CSS externo).
   - Botón **"Exportar como Banner PNG (`1200×300`)"** (fondo sólido o transparente) como alternativa gráfica.

#### Categoría D: Eventos e Impresión (Congresos y Jornadas)
1. **Cronograma / Agenda de Evento:**
   - Permite elegir formato: **Instagram 4:5 (`1080×1350`)**, **Historia/WhatsApp (`1080×1920`)** o **Pantalla / Proyector (`1920×1080`)**.
   - Editor dinámico de bloques horarios (agregar/eliminar/reordenar ítems) con: hora inicio–fin, tipo de bloque (`Ponencia`, `Taller`, `Break / Café`, `Inauguración`, `Panel`), título, ponente/institución y sala/track opcional.
   - Soporte para encabezado de día (`DÍA 1 · JUEVES 15 OCT`) y nota al pie de lugar/transmisión.
2. **Credenciales / Gafetes (Staff, Directiva, Ponente, Participante):**
   - Tamaño estándar vertical (`90 × 125 mm` a 300 DPI equivalente en px, o `85 × 120 mm` seleccionable).
   - Banda superior/inferior con diferenciación visual limpia por **Rol** (usando únicamente acentos aprobados en @BRAND_SYSTEM.md: `STAFF`, `DIRECTIVA`, `PONENTE`, `PARTICIPANTE`, `AUSPICIADOR`).
   - Campos: nombre del evento, foto opcional, nombre grande legible a distancia, apellido, afiliación/carrera, QR opcional (LinkedIn, asistencia o contacto) y guía de **zona segura superior de 15 mm** para perforación del lanyard (visible solo en preview).
   - Toggle **"Vista Individual / Pliego A4-Carta para Imprimir (4 credenciales por hoja con marcas de corte)"** + botón **"Imprimir / Guardar PDF"** listo para imprenta.

### 3. Interfaz del Studio (UX tipo estudio profesional)
- **Barra superior:**
  - Selector de Categoría (`Social` | `Video` | `Documentos` | `Eventos`) y sub-selector de Plantilla.
  - Toggle **Tema Claro / Tema Oscuro** (respetando la paleta oficial de @BRAND_SYSTEM.md).
  - Toggle **Nitidez Redes/WhatsApp (ON por defecto)** que refuerza textos pequeños, contraste de etiquetas y líneas finas.
  - Selector de resolución (`1×`, `2×` por defecto, `3×`) mostrando dimensiones finales reales en px.
  - Botones **Exportar PNG** (respeta transparencia en overlays), **Exportar JPG (96%)** y **Guardar PDF / Imprimir** (en Documentos y Credenciales).
- **Panel lateral colapsable con pestañas:**
  - `Contenido`: formularios limpios adaptados a la plantilla activa + guardado automático del borrador en `localStorage` + botón de presets ("Guardar plantilla personalizada").
  - `Medios & Logos`: subir foto de ponente/directivo/credencial (con controles de zoom y desplazamiento X/Y), subir logos de auspiciadores/co-organizadores en marcos uniformes, y subir firmas PNG para documentos.
  - `Estilo & Guías`: selector de formato, semilla y opacidad del fondo biomédico, toggle de **Zonas Seguras** (IG Reels, Estados WhatsApp, Portada FB, Perforación de Credencial o Márgenes de impresión — nunca exportadas).
- **Escenario central:**
  - Auto-escalado fluido con `ResizeObserver` + botón `Ajustar` / `100%`.
  - En piezas transparentes de Video, mostrar fondo ajedrezado sutil solo en preview.

### 4. Reglas técnicas críticas
- **Clon 1:1 para exportación:** Renderiza un clon oculto sin escalar para `html-to-image`, esperando siempre a `document.fonts.ready` y asegurando que las imágenes locales de `public/assets/` carguen sin errores.
- **Cero recortes y cero emojis genéricos:** Usa solo íconos de `lucide-react` o símbolos tipográficos limpios; verifica que nada se desborde en ningún formato.
- **Modo transparente real:** Al exportar Overlays o Lower-Thirds en PNG, NO pases `backgroundColor` a `html-to-image` para preservar el canal alfa.

### 5. Verificación visual obligatoria con `/browser`
Antes de terminar:
1. Inicia el servidor con `npm run dev`.
2. Abre la app con `/browser` y verifica visualmente al menos una plantilla de cada categoría:
   - Un post de Evento en `1080×1350` (Modo Oscuro y Modo Claro).
   - Un Lower-Third / Overlay de video en `1920×1080` verificando transparencia y legibilidad.
   - Una Hoja Membretada, un Certificado y la Firma de Correo verificando alineación y botón de copia HTML.
   - Un Cronograma de Congreso (`1080×1350`) y una Credencial de Staff (vista individual y pliego imprimible con marcas de corte).
3. Toma capturas, revisa que los logos oficiales no estén deformados ni cortados y corrige cualquier fallo de espaciado o contraste antes de entregar el resultado.
~~~

---

## Fase 3: Prompts opcionales para automatizar el trabajo de la directiva

Cuando el Studio ya esté funcionando, puedes pedirle a Antigravity estas automatizaciones que ahorran horas de trabajo en congresos y eventos:

### 1. Certificados y Credenciales en lote desde CSV/Excel
~~~text
Agrega una pestaña "Lote CSV" tanto en **Certificado Oficial** como en **Credenciales / Gafetes**.
- En Certificados: acepta columnas `nombre,rol,horas,codigo_verificacion`, permite previsualizar fila por fila y exportar todos en PNG 2× o un PDF multipágina.
- En Credenciales: acepta columnas `nombre,apellido,rol,afiliacion,qr_url` y genera automáticamente un PDF paginado en pliegos Carta/A4 (4 credenciales por hoja con marcas de corte) listo para llevar directo a la imprenta.
~~~

### 2. Kit listo para Google Docs / Word y PowerPoint
~~~text
En la categoría Documentos, agrega un botón "Exportar Kit de Oficina" que descargue:
1. `encabezado-ieee-embs-umsa.png` (2400px de ancho, fondo transparente)
2. `pie-de-pagina-ieee-embs-umsa.png` (2400px de ancho, fondo transparente)
3. `fondo-slide-16x9-claro.png` y `fondo-slide-16x9-oscuro.png` (`1920×1080`) para usar directamente como patrón de diapositivas en PowerPoint o Google Slides.
~~~

### 3. Exportación completa de Carruseles de Instagram
~~~text
En la plantilla de Carrusel Multi-lámina, agrega un botón "Exportar todas las láminas" que recorra automáticamente cada slide del carrusel, renderice cada una a 2× (`2160×2700` en 4:5) y las descargue numeradas (`01_portada.png`, `02_slide.png`, ...).
~~~

---

## 4 recomendaciones clave para trabajar la marca de IEEE EMBS UMSA

- **Prioriza `1080×1350` (4:5) para Instagram y Facebook:** Ocupa más pantalla en el celular que el cuadrado tradicional (`1080×1080`) y genera mejor retención, dejando el cuadrado como opción secundaria.
- **Separa el Modo Claro del Modo Oscuro por propósito:** Usa **Modo Claro** para cartas, certificados, credenciales imprimibles (ahorra tinta y se lee mejor con luz de auditorio) y comunicados formales; usa **Modo Oscuro** para talleres, webinars, ponentes, cronogramas digitales y videos.
- **Impresión de credenciales sin sorpresas:** Al imprimir el pliego PDF en imprenta o papelería, asegúrate de marcar **"Escala 100% / Tamaño real"** (nunca "Ajustar a página") para que las credenciales queden exactamente del tamaño de tus porta-gafetes (`90×125 mm` o `85×120 mm`).
- **Activa siempre el archivo de reglas `.agent/rules/ieee-brand-compliance.md`:** Así, cada vez que otro miembro de tu directiva abra el proyecto en Antigravity para pedir una nueva plantilla o ajuste, el agente respetará automáticamente las normas de IEEE sin salirse de los colores ni deformar los logos.