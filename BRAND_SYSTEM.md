# BRAND SYSTEM — IEEE EMBS UMSA

> **Documento Maestro de Identidad Visual y Cumplimiento Institucional**  
> **Organización:** IEEE Engineering in Medicine and Biology Society (EMBS) — Capítulo Estudiantil Universidad Mayor de San Andrés (UMSA)  
> **Afiliación:** Rama Estudiantil IEEE UMSA · IEEE Sección Bolivia · Región 9  
> **Versión:** 1.0 · **Estado:** Pendiente de aprobación de directiva (Fase 1)  
> **Fuentes auditadas:** 5 activos oficiales en `public/assets/` (auditoría exacta de píxeles y cajas de contenido) + Lineamientos Oficiales **IEEE Brand Identity Guidelines** e **IEEE EMBS Visual Identity**.

---

## 0. Nota de Auditoría y Trazabilidad

- Todos los códigos cromáticos primarios del capítulo (`#00629B`, `#015D92`, `#7B2377`, `#8E9093` y el degradado institucional del avatar `#B9E6FD → #DADAF2 → #FBCFE8`) fueron **extraídos directamente mediante inspección píxel a píxel de los logos oficiales** suministrados por la directiva.
- Los colores complementarios funcionales (Navy `#002855`, Cian `#00B5E2`, Teal `#007377`, Ámbar `#FFA300`, Verde `#00843D`, Rojo `#BA0C2F`) y la jerarquía tipográfica (**Formata** → **Open Sans** web oficial IEEE / **Caslon** → **Libre Caslon Text**) provienen estrictamente de la paleta y normativa oficial **IEEE Master Brand / IEEE EMBS**.
- **Hallazgo técnico corregido en activos:** El archivo original `logo-embs-umsa-horizontal-blanco.png` (`2000×438 px`) contenía un margen transparente vacío asimétrico de `610 px` a la izquierda y `188 px` en la base. Los originales íntegros se resguardan intactos en `public/assets/originals/`, y en `public/assets/` se colocaron copias con recorte exclusivo de alfa vacío (`A = 0`, margen simétrico de seguridad `4 px`, **cero alteración ni deformación de píxeles visibles**) para garantizar alineación milimétrica en todas las plantillas.
- Si el capítulo incorpora un archivo local `docs/manual-marca-ieee.pdf` o actualiza `docs/notas-capitulo.txt`, este documento será la única fuente de verdad a sincronizar antes de generar nuevas piezas.

---

## 1. Cumplimiento Estricto IEEE / EMBS

### 1.1 Paleta Oficial de Marca (Tokens Exactos)

#### A. Colores Primarios Institucionales (Extraídos de los Logos Oficiales)

| Token | Nombre Oficial | HEX | RGB | RGBA (100% / 15%) | Equivalencia Print (PMS / CMYK) | Uso Principal |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--embs-blue` | **IEEE Master Brand Blue** | `#00629B` | `0, 98, 155` | `rgba(0, 98, 155, 1)` / `rgba(0, 98, 155, 0.15)` | PMS 3015 C · `100, 35, 3, 21` | Color maestro institucional, encabezados, enlaces, cintillos de estructura y texto de Rama Estudiantil UMSA. |
| `--embs-blue-deep` | **IEEE EMBS Helix Blue** | `#015D92` | `1, 93, 146` | `rgba(1, 93, 146, 1)` / `rgba(1, 93, 146, 0.15)` | Derivado directo del isotipo EMBS | Hover de botones, bordes acentuados en modo claro y trazo secundario en motivos SVG. |
| `--embs-purple` | **EMBS Signature Purple** | `#7B2377` | `123, 35, 119` | `rgba(123, 35, 119, 1)` / `rgba(123, 35, 119, 0.15)` | PMS 259 C / Familia `#772583` · `48, 96, 0, 12` | Identificador distintivo de EMBS (Medicina y Biología), acentos de categoría, ribbons, rol Directiva y diferenciación visual del capítulo. |
| `--ieee-navy` | **IEEE Deep Navy** | `#002855` | `0, 40, 85` | `rgba(0, 40, 85, 1)` / `rgba(0, 40, 85, 0.15)` | PMS 295 C · `100, 69, 8, 54` | Títulos principales en Modo Claro, base cromática de superficies oscuras y rol Participante. |
| `--embs-gray-rule` | **IEEE Lockup Gray** | `#8E9093` | `142, 144, 147` | `rgba(142, 144, 147, 1)` / `rgba(142, 144, 147, 0.25)` | IEEE Cool Gray (`#75787B`–`#8E9093`) | Filetes divisores oficiales en lockups, separadores de co-branding y metadatos neutros. |

#### B. Acentos Secundarios IEEE Aprobados (Soporte Biomédico, Contraste Oscuro y Roles de Evento)

| Token | Nombre Oficial | HEX | RGB | Uso Autorizado |
| :--- | :--- | :--- | :--- | :--- |
| `--ieee-cyan` | **IEEE Bright Cyan** | `#00B5E2` | `0, 181, 226` | Acento luminoso de telemetría en Modo Oscuro, líneas ECG destacadas, kickers técnicos y etiquetas activas. |
| `--embs-purple-glow` | **EMBS Orchid Light** *(tinte accesible de `#7B2377`)* | `#C96BC5` | `201, 107, 197` | Exclusivamente para texto pequeño, íconos y bordes sobre fondos oscuros (`#051124`) para cumplir WCAG AA (`≥ 5.4:1`). Nunca sustituye al `#7B2377` en rellenos sólidos ni en el logo. |
| `--ieee-teal` | **IEEE Dark Teal** | `#007377` | `0, 115, 119` | Rol **PONENTE** en credenciales, bloques de **Taller** en cronogramas y acentos clínicos sobrios. |
| `--ieee-teal-bright` | **IEEE Teal Accent** | `#009CA6` | `0, 156, 166` | Etiquetas de modalidad virtual/taller en Modo Oscuro. |
| `--ieee-amber` | **IEEE Amber Gold** | `#FFA300` | `255, 163, 0` | Aviso de fecha límite / destacado de alto impacto en Modo Oscuro y acento de **AUSPICIADOR** (texto oscuro encima o `#B46900` sobre fondo claro). |
| `--ieee-green` | **IEEE Green** | `#00843D` | `0, 132, 61` | Indicadores de estado positivo ("Inscripciones Abiertas", "Gratuito", verificación válida de certificado). |
| `--ieee-red` | **IEEE Crimson** | `#BA0C2F` | `186, 12, 47` | Únicamente alertas críticas ("Últimos Cupos", "Cierre Hoy", badge "EN VIVO" en streaming). |

#### C. Degradado Oficial del Avatar del Capítulo (Solo uso puntual decorativo en Modo Claro)

Extraído de `avatar-embs-umsa-oficial.jpg`:
- **Parada inferior-izquierda:** `#B9E6FD` (Celeste Biomédico Pastel)
- **Parada centro:** `#DADAF2` (Lavanda Institucional)
- **Parada superior-derecha:** `#FBCFE8` (Rosa Clínico Suave)
- **CSS Oficial:** `linear-gradient(45deg, #B9E6FD 0%, #DADAF2 52%, #FBCFE8 100%)`
- **Restricción:** Usar únicamente a baja opacidad (`10%–22%`) como lavado ambiental de cabeceras claras, tarjetas de efemérides o portadas suaves. Nunca como fondo detrás de texto claro ni en documentos formales imprimibles.

#### D. Proporciones de Uso Cromático (Regla 65 / 20 / 10 / 5)

- **65% – 70% Superficie neutra:** Blanco puro `#FFFFFF` / Alabastro `#F6F9FC` (Modo Claro) o Azul Marino Profundo `#051124` / `#0A1D3B` (Modo Oscuro).
- **20% – 25% Estructura IEEE:** `#00629B` y `#002855` (encabezados, bloques estructurales, jerarquía editorial).
- **8% – 12% Firma EMBS:** `#7B2377` (o `#C96BC5` en acentos finos sobre oscuro) para anclar el carácter biomédico del capítulo.
- **≤ 5% Acento funcional / telemetría:** `#00B5E2`, `#007377`, `#FFA300` o `#BA0C2F` (solo badges, horas, CTAs o diferenciación de roles).

---

### 1.2 Inventario de Logos Oficiales (`public/assets/`) y Reglas de Uso

| Archivo en `public/assets/` | Dimensiones (Recorte limpio) | Ratio | Composición | Fondos Permitidos | Uso Recomendado |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `logo-embs-umsa-stacked-color.png` | `2000 × 1542 px` | `1.30:1` | EMBS color arriba + línea gris + UMSA IEEE Student Branch abajo | Blanco `#FFFFFF`, `#F6F9FC`, pastel oficial muy claro | Portadas claras, certificados (sello central/superior), credenciales claras, tarjetas de mesa directiva claras, firmas de correo. |
| `logo-embs-umsa-stacked-blanco.png` | `2000 × 1534 px` | `1.30:1` | Misma arquitectura apilada en blanco puro `#FFFFFF` | `#051124`, `#002855`, `#00629B`, `#7B2377`, fotografía oscura con scrim `≥ 70%` | Pantallas de inicio/cierre de video, credenciales oscuras, efemérides/afiches oscuros donde el logo protagoniza. |
| `logo-embs-umsa-horizontal-color.png` | `1729 × 398 px` | `4.34:1` | UMSA IEEE Student Branch \| barra gris \| EMBS color + tagline *"A Student Chapter of the IEEE Engineering in Medicine & Biology Society"* | Blanco `#FFFFFF` y superficies muy claras (`luminancia > 90%`) | **Encabezado oficial de Hoja Membretada**, certificados horizontales, pie de página Word/Docs, banners anchos claros y encabezados de cronogramas claros. |
| `logo-embs-umsa-horizontal-blanco.png` | `1275 × 242 px` | `5.27:1` | EMBS blanco izquierda + UMSA IEEE Student Branch derecha (sin tagline inferior, ultra legible a escala media) | `#051124`, `#0A1D3B`, `#002855`, `#00629B`, video con sombra/barra oscura | **Encabezados/pies de posts oscuros**, **Zócalos / Lower-Thirds transparentes**, **Marcos de Reels/TikTok**, miniaturas YouTube, portada Facebook oscura. |
| `avatar-embs-umsa-oficial.jpg` | `2000 × 2000 px` | `1.00:1` | Logo apilado a color sobre degradado oficial `#B9E6FD → #FBCFE8` | Independiente (JPG sin alfa) | Foto de perfil en Instagram, Facebook, LinkedIn, YouTube, WhatsApp Business y previsualización de firma/redes. |

#### Reglas Obligatorias de Integridad, Área de Respeto y Tamaños Mínimos

1. **Área de Respeto (Clear Space):**
   - Definir la unidad **`x`** como la altura de la palabra **"IEEE"** dentro del bloque EMBS.
   - Mantener un perímetro libre mínimo de **`1.5x`** en los cuatro lados para piezas editoriales/impresas y **`1x`** como mínimo absoluto en barras compactas (lower-thirds, headers de Reels). Ningún texto, borde, QR, foto ni motivo SVG de alta opacidad puede invadir esta zona.
2. **Tamaños Mínimos de Reproducción:**
   - **Logo Apilado (`stacked`):** Mínimo **`140 px`** de ancho en pantalla (ideal `≥ 200 px` en canvas 1080px) y **`30 mm`** en impresión.
   - **Logo Horizontal Blanco (`horizontal-blanco`):** Mínimo **`220 px`** de ancho en pantalla (ideal `≥ 280 px` en canvas 1080px / `≥ 340 px` en 1920px) y **`45 mm`** en impresión.
   - **Logo Horizontal Color con Tagline (`horizontal-color`):** Debido a la tipografía fina del tagline inferior, nunca reducir por debajo de **`320 px`** en pantalla ni **`65 mm`** en impresión (ideal `80–110 mm` en Hoja Membretada y Certificados).
3. **Co-Branding Institucional (Rama Estudiantil IEEE UMSA, IEEE Master Brand y Auspiciadores):**
   - El logo oficial de **IEEE EMBS UMSA** ocupa siempre la posición jerárquica primaria (**izquierda** en lectura horizontal o **superior-izquierda** en afiches).
   - Los co-organizadores (p. ej. *Rama Estudiantil IEEE UMSA*, *Facultad de Ingeniería / Medicina UMSA*, capítulos hermanos IEEE) se ubican a la derecha separados por una línea vertical `1 px` en `#8E9093` (claro) o `rgba(255,255,255,0.28)` (oscuro), con **altura óptica equivalente** (`80%–95%` de la altura del logo principal).
   - Los auspiciadores externos van en una franja inferior independiente etiquetada `"CON EL APOYO DE"` / `"AUSPICIAN"`, dentro de **marcos uniformes** (`height` constante, `object-fit: contain`, fondo píldora blanca translúcida o limpia en modo oscuro si el logo externo no tiene versión blanca).
4. **Usos Estrictamente Prohibidos:**
   - **Prohibido** estirar, comprimir o distorsionar el aspect ratio (siempre `object-fit: contain` con ancho o alto único).
   - **Prohibido** aplicar `filter: hue-rotate`, `drop-shadow` difuso, contornos artificiales (`stroke`), biseles o gradientes sobre el logo.
   - **Prohibido** colocar el logo **a color** sobre fondos oscuros, saturados o fotografías (el púrpura `#7B2377` y azul `#00629B` pierden contraste; usar obligatoriamente la versión **blanca**).
   - **Prohibido** colocar el logo **blanco** sobre fondos claros o sobre el degradado pastel del avatar.
   - **Prohibido** recortar la hélice de ADN, el texto *"IEEE Engineering in Medicine & Biology Society"* o *"Universidad Mayor de San Andrés"*.
   - **Prohibido** usar el avatar JPG (`avatar-embs-umsa-oficial.jpg`) pegado como parche cuadrado dentro de afiches o documentos oficiales (usar siempre los PNG con canal alfa transparente).

---

## 2. Dos Modos Visuales Coherentes + Modo Nitidez

Ambos modos comparten exactamente la misma arquitectura tipográfica, la misma familia de motivos biomédicos y el ADN cromático `#00629B` + `#7B2377`, diferenciándose exclusivamente por el contexto de uso:

### 2.1 Modo Claro — Institucional / Académico

> **Propósito:** Comunicados oficiales, hojas membretadas, certificados, credenciales imprimibles (ahorro de tinta y legibilidad bajo iluminación de auditorio), firmas de correo y divulgación académica sobria.

| Token Semántico | Valor HEX / RGBA | Contraste / Rol |
| :--- | :--- | :--- |
| `bgCanvas` | `#FFFFFF` | Fondo principal limpio (impresión y documentos). |
| `bgSurface` | `#F5F8FC` | Fondo alternativo editorial / tarjetas suaves. |
| `bgElevated` | `#FFFFFF` | Tarjetas sobre `#F5F8FC` con borde sutil. |
| `bgTinted` | `#EDF4FA` | Banda de encabezado secundario, bloques de horarios, citas. |
| `bgPurpleTint` | `#F7EFF7` | Pills / badges temáticos EMBS (con texto `#7B2377`, contraste `7.4:1`). |
| `textPrimary` | `#002855` | Títulos y encabezados principales (contraste `14.1:1` sobre blanco). |
| `textBody` | `#1E2D3D` | Cuerpo de texto largo y descripciones (`13.8:1` sobre blanco). |
| `textMuted` | `#4E6174` | Subtítulos secundarios, pies de foto, metadatos (`6.3:1` sobre blanco). |
| `borderSubtle` | `#D7E2EC` | Líneas de separación, grillas de cronograma, marcos de firmas. |
| `borderStrong` | `#00629B` | Acentos estructurales, barra izquierda de cita o tarjeta destacada. |
| `accentPrimary` | `#00629B` | IEEE Blue (estructura, CTAs, enlaces). |
| `accentEmbs` | `#7B2377` | EMBS Purple (firma biomédica, etiquetas principales, ribbons). |
| `accentSignal` | `#007377` | IEEE Teal (etiquetas de modalidad/taller con contraste `5.5:1`). |
| `logoVariant` | `color` | Usa `logo-embs-umsa-horizontal-color.png` o `logo-embs-umsa-stacked-color.png`. |

### 2.2 Modo Oscuro — Científico / Tech Biomédico

> **Propósito:** Talleres, webinars, ponentes, cronogramas digitales, Reels/TikTok, miniaturas de YouTube, pantallas de streaming y difusión en Instagram/Facebook/WhatsApp.

| Token Semántico | Valor HEX / RGBA | Contraste / Rol |
| :--- | :--- | :--- |
| `bgCanvas` | `#051124` | Azul marino profundo IEEE (derivado oscuro de `#002855`; nunca negro plano). |
| `bgCanvasGradient` | `radial-gradient(circle at 82% 16%, rgba(123, 35, 119, 0.28) 0%, rgba(0, 98, 155, 0.22) 38%, rgba(5, 17, 36, 0) 72%), linear-gradient(155deg, #071933 0%, #051124 58%, #09132B 100%)` | Atmósfera científica biomédica sobria con resplandor controlado EMBS + IEEE. |
| `bgSurface` | `rgba(11, 31, 61, 0.84)` (`#0B1F3D`) | Tarjetas de datos, bloques de cronograma, paneles de ponente. |
| `bgElevated` | `rgba(16, 44, 84, 0.90)` (`#102C54`) | Bloques destacados (ponencia magistral, CTA, caja QR). |
| `bgPurpleTint` | `rgba(123, 35, 119, 0.30)` | Badge EMBS con borde `rgba(201, 107, 197, 0.55)` y texto `#F5D8F4`. |
| `bgBlueTint` | `rgba(0, 98, 155, 0.30)` | Badge IEEE con borde `rgba(0, 181, 226, 0.50)` y texto `#D4F3FC`. |
| `textPrimary` | `#FFFFFF` | Títulos principales y nombres de ponentes (`18.5:1` sobre `#051124`). |
| `textBody` | `#DCE6F2` | Cuerpo de texto y subtítulos (`14.3:1` sobre `#051124`). |
| `textMuted` | `#9BB2CB` | Etiquetas secundarias, fechas auxiliares, notas al pie (`8.1:1` sobre `#051124`). |
| `borderSubtle` | `rgba(185, 230, 253, 0.16)` | Bordes técnicos nítidos tipo instrumentación. |
| `borderStrong` | `rgba(0, 181, 226, 0.45)` | Resalte de tarjetas clave y marcos de fotografía. |
| `accentPrimary` | `#00B5E2` | IEEE Bright Cyan para datos de alta legibilidad, íconos y trazos ECG. |
| `accentEmbs` | `#7B2377` *(relleno sólido)* / `#D482D0` *(texto/borde sobre oscuro)* | Firma EMBS garantizando contraste WCAG AA (`6.7:1` para `#D482D0` sobre `#051124`). |
| `accentSignal` | `#00B5E2` | Señal principal de telemetría. |
| `logoVariant` | `white` | Usa `logo-embs-umsa-horizontal-blanco.png` o `logo-embs-umsa-stacked-blanco.png`. |

### 2.3 Modo Nitidez Redes / WhatsApp (`socialCrispMode: true` por defecto)

Instagram, Facebook y especialmente los Estados de WhatsApp aplican submuestreo cromático `4:2:0` y compresión agresiva que destruye líneas finas y textos pequeños sobre oscuro. Cuando **Nitidez Redes/WhatsApp** está activo (ON por defecto en el Brand Studio):
- **Refuerzo tipográfico:** Tamaño mínimo efectivo de cualquier texto visible `≥ 22 px` en lienzo `1080 px` (`≥ 26 px` en `1920 px`); los pesos suben un escalón en texto pequeño (`400 → 500`, `500 → 600`).
- **Refuerzo de bordes y trazos:** Divisores y bordes de tarjeta suben de `1 px` a `1.5–2 px`; la opacidad de bordes sutiles en Modo Oscuro sube de `0.16` a `0.26`.
- **Refuerzo de chips/badges:** Fondos de etiquetas suben opacidad `+0.14` (p. ej. `0.30 → 0.44`) para que el texto sobre EMBS Purple o IEEE Blue no sangre al comprimirse.
- **Control de ruido de fondo:** La opacidad del motivo biomédico se limita a un máximo efectivo de `0.11` detrás de bloques de texto denso (como cronogramas).

---

## 3. Sistema Tipográfico

### 3.1 Familias Oficiales y Equivalentes Gratuitos (Google Fonts)

| Rol Tipográfico | Norma Oficial IEEE (Print / Comercial) | Equivalente Oficial Gratuito (Google Fonts — Brand Studio) | Fallback Seguro (Correo HTML / Oficina) | Propósito |
| :--- | :--- | :--- | :--- | :--- |
| **Sans-Serif Principal** | **Formata** *(comercial)* | **`Open Sans`** *(Fuente web oficial designada por IEEE; pesos 400, 500, 600, 700, 800 + Itálica)* | `'Open Sans', Arial, Verdana, Helvetica, sans-serif` | Títulos, subtítulos, cuerpo de texto, encabezados, tarjetas, firmas, credenciales y UI institucional. |
| **Serif Editorial / Ceremonial** | **Adobe Caslon Pro** *(comercial)* | **`Libre Caslon Text`** *(revival libre y fiel de Caslon; pesos 400, 400i, 700)* | `Georgia, 'Times New Roman', serif` | Exclusivamente en **Certificados Oficiales** (nombre del homenajeado/participante, menciones honoríficas) y citas solemnes en Modo Claro. |
| **Monospace Técnico / Biomédico** | *(Complemento técnico de ingeniería)* | **`IBM Plex Mono`** *(pesos 400, 500, 600 + `tabular-nums`)* | `Consolas, 'Courier New', monospace` | Horarios de cronograma (`09:00 – 10:30`), kickers técnicos, códigos de verificación (`EMBS-UMSA-2026-0042`), salas/tracks, frecuencias y metadatos tabulares. |

> **Regla de carga:** El motor de exportación del Brand Studio cargará Google Fonts (`Open Sans`, `Libre Caslon Text`, `IBM Plex Mono`) y esperará obligatoriamente a `await document.fonts.ready` antes de renderizar cualquier PNG/JPG.

### 3.2 Escala Jerárquica y Métricas

#### A. Piezas Digitales (Referencia lienzo base `1080 px` Social · multiplicar `×1.25–1.35` en `1920×1080` Video)

| Nivel | Familia | Peso | Tamaño (`1080px`) | Tamaño (`1920px`) | Interlineado (`line-height`) | Tracking (`letter-spacing`) | Uso |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | `Open Sans` | `800` ExtraBold | `68 – 84 px` | `88 – 112 px` | `1.04` | `-0.028em` | Títulos cortos de alto impacto (Miniatura YT, Portada Carrusel, Efeméride). |
| **H1 Título Pieza** | `Open Sans` | `800` ExtraBold | `52 – 64 px` | `64 – 78 px` | `1.08` | `-0.022em` | Título principal de Evento, Taller, Webinar, Cronograma. |
| **H2 Subtítulo / Ponente** | `Open Sans` | `700` Bold | `34 – 42 px` | `42 – 52 px` | `1.16` | `-0.015em` | Nombre de ponente, título de sección, cargo directivo. |
| **Lead / Bajada** | `Open Sans` | `500` Medium | `26 – 30 px` | `32 – 38 px` | `1.38` | `-0.005em` | Tema de ponencia, subtítulo descriptivo, cita directiva. |
| **Kicker / Etiqueta Técnica** | `IBM Plex Mono` | `600` SemiBold | `20 – 22 px` *(UPPERCASE)* | `22 – 26 px` | `1.20` | `+0.12em` | `WEBINAR TÉCNICO`, `DÍA 1 · JUE 15 OCT`, `MESA DIRECTIVA 2026`. |
| **Cuerpo / Bloques Agenda** | `Open Sans` | `400` / `600` | `23 – 26 px` | `26 – 30 px` | `1.42` | `0em` | Párrafos breves, ítems de cronograma, afiliaciones. |
| **Metadato / Horario Tabular** | `IBM Plex Mono` | `500` Medium | `21 – 24 px` | `24 – 28 px` | `1.25` | `+0.02em` | `19:00 – 20:30 BOT`, `AUDITORIO PRINCIPAL`, `@ieee.embs.umsa`. |
| **Pie Institucional** | `Open Sans` | `600` SemiBold | `18 – 20 px` *(min 22 px con Nitidez ON)* | `22 – 24 px` | `1.30` | `+0.02em` | Dirección web, redes sociales, co-organizadores. |

#### B. Documentos Oficiales e Impresión (`pt` / `mm`)

| Pieza / Nivel | Familia | Peso | Tamaño | Interlineado | Notas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hoja Membretada — Título / Asunto** | `Open Sans` | `700` Bold | `12 – 13 pt` | `1.30` | Color `#002855`, alineación izquierda. |
| **Hoja Membretada — Cuerpo Carta** | `Open Sans` | `400` Regular | `10 – 10.5 pt` | `1.52` | Color `#1E2D3D`, párrafo limpio (nunca menor a `9.5 pt`). |
| **Hoja Membretada — Pie / Contacto** | `Open Sans` | `500` Medium | `8 – 8.5 pt` | `1.35` | Color `#4E6174` con línea superior `#00629B` (`1 pt`). |
| **Certificado — Título Principal** | `Open Sans` | `800` ExtraBold | `28 – 34 pt` *(UPPERCASE)* | `1.08` | Tracking `+0.08em`, `#002855`. |
| **Certificado — Nombre Participante** | `Libre Caslon Text` | `700` Bold | `30 – 38 pt` | `1.12` | Color `#00629B` o `#002855` con filete EMBS `#7B2377` debajo. |
| **Certificado — Código Verificación** | `IBM Plex Mono` | `500` Medium | `8.5 – 9.5 pt` | `1.25` | Junto a código QR mínimo `22 × 22 mm`. |
| **Credencial — Nombre (Legible a 2 m)** | `Open Sans` | `800` ExtraBold | `22 – 26 pt` | `1.04` | Máxima jerarquía visual de la credencial. |
| **Credencial — Apellido / Afiliación** | `Open Sans` | `600` / `400` | `14 – 16 pt` / `10 – 11 pt` | `1.20` | Claro y sin sobrecarga; nunca menor a `9 pt`. |
| **Credencial — Banda de Rol** | `Open Sans` | `800` ExtraBold | `13 – 15 pt` *(UPPERCASE)* | `1.00` | Tracking `+0.16em`, blanco sobre color de rol oficial. |

---

## 4. Lenguaje Visual Biomédico (5 Motivos SVG Procedurales Deterministas)

Para aportar personalidad científica de **Ingeniería Biomédica** sin caer en gráficos genéricos ni ensuciar la sobriedad institucional de IEEE, todas las plantillas comparten 5 motivos vectoriales SVG generados mediante un **PRNG determinista con semilla entera fija (`mulberry32(seed)`)**, de modo que nunca cambian ni "saltan" al editar textos o cambiar datos.

| ID Técnico | Nombre del Motivo | Geometría y Referencia Biomédica | Parámetros Deterministas | Opacidad Modo Claro | Opacidad Modo Oscuro | Uso Ideal |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `ecg-telemetry` | **Trazo ECG / PPG Minimalista** | 2 a 4 trazos horizontales suaves de ondas P-QRS-T y pulso pletismográfico con grosor `1.4 px` y micro-nodos circulares (`r=3`) en picos R seleccionados. | `seed`, `waveCount (2–4)`, `amplitude`, `colorPrimary/Embs` | `0.06 – 0.10` | `0.09 – 0.14` | Eventos técnicos, ponentes, miniaturas YouTube, zócalos de video, cronogramas. |
| `clinical-grid` | **Retícula Milimetrada Clínica** | Cuadrícula de registro biomédico (subdivisión mayor `80 px` + menor `16 px`, cruces `+` sutiles en intersecciones mayores) con máscara radial para desvanecerse hacia el texto central. | `seed`, `cellSize`, `radialMask` | `0.05 – 0.08` | `0.07 – 0.11` | Cronogramas, hojas membretadas (0.04), credenciales, infografías y carruseles. |
| `dna-helix-lattice` | **Hélice Molecular EMBS** | Franja lateral o diagonal de doble hélice geométrica minimalista (barras redondeadas + pares de nodos inspirados en la geometría del isotipo EMBS, siempre abstractos y sin invadir el logo). | `seed`, `strandPhase`, `side (left/right)` | `0.06 – 0.09` *(0.04 en docs)* | `0.08 – 0.13` | Certificados, efemérides de salud, mesa directiva, pantallas de cierre, credenciales. |
| `neural-cellular-mesh` | **Malla Neuronal / Celular** | Constelación geométrica de baja densidad (18–32 nodos) ubicados en esquinas periféricas con conexiones sinápticas finas (`0.9 px`) y halos concéntricos en 3–4 nodos clave. | `seed`, `nodeCount`, `maxLinkDist` | `0.06 – 0.10` | `0.08 – 0.13` | Talleres de IA en salud, bioinstrumentación, neuroingeniería, convocatorias. |
| `biosignal-contours` | **Curvas de Telemetría / Isocontornos** | Familia de 6–9 curvas paramétricas armónicas paralelas que evocan filtrado de bioseñales e imagenología médica en bordes superiores/inferiores. | `seed`, `harmonics`, `phaseShift` | `0.05 – 0.09` | `0.08 – 0.13` | Portadas Facebook, banners de correo, carruseles de divulgación, esperas de streaming. |

#### Reglas de Disciplina Visual para Motivos SVG
1. **Nunca superar `0.14` de opacidad** en Modo Oscuro ni **`0.10`** en Modo Claro (`0.05` máximo en Hoja Membretada y Certificado).
2. **Zona de calma detrás del contenido:** Aplicar siempre una máscara radial o lineal suave para atenuar el motivo en la zona central donde vive el título principal y el logo.
3. **Cero emojis genéricos:** Para íconos funcionales (fecha, hora, ubicación, enlace, modalidad, micrófono, código) usar exclusivamente íconos vectoriales de trazo limpio (`lucide-react`, `strokeWidth: 1.75–2`).

---

## 5. Arquitectura de Piezas (4 Categorías del Brand Studio)

### Categoría A: Redes Sociales (Instagram, Facebook, LinkedIn, WhatsApp)

- **Formatos seleccionables en plantillas A1–A4:**
  - **`1080 × 1350 px` (4:5 — Recomendado por defecto para IG/FB)**
  - **`1080 × 1080 px` (1:1 — Cuadrado clásico / LinkedIn)**
  - **`1080 × 1920 px` (9:16 — Historia / Reel / Estado WhatsApp)**
- **Modo recomendado por defecto:** **Modo Oscuro** (excepto Comunicados Institucionales / Efemérides editoriales donde el usuario puede alternar a Modo Claro).

| Plantilla | Formato(s) | Logo Recomendado | Anatomía Modular |
| :--- | :--- | :--- | :--- |
| **A1. Evento / Taller / Webinar** | `4:5`, `1:1`, `9:16` | Horizontal blanco (oscuro) / Horizontal color (claro) | Barra superior institucional + Kicker de tipo (`WEBINAR`, `TALLER PRÁCTICO`) + Título H1 + Tarjeta estructurada de Fecha/Hora/Modalidad/Lugar + QR opcional + Franja de co-organizadores + Pie con redes. |
| **A2. Ponente / Invitado** | `4:5`, `1:1`, `9:16` | Horizontal blanco / color | Encabezado institucional + Retrato editorial con recorte circular o marco geométrico biomédico (ajuste X/Y/Zoom) + Nombre H2 + Grado/Afiliación + Tarjeta de tema de la charla + Fecha/Hora + Pie institucional. |
| **A3. Mesa Directiva / Convocatoria** | `4:5`, `1:1`, `9:16` | Stacked o Horizontal | Dos sub-modos: **(1) Cargo Directivo** (foto con marco EMBS, banda de cargo en `#7B2377`, nombre, gestión y cita/misión); **(2) Convocatoria de Voluntarios** (titular de alto contraste, 3 beneficios con íconos, fecha límite y QR de postulación). |
| **A4. Efeméride / Divulgación / Carrusel Multi-lámina** | `4:5`, `1:1`, `9:16` | Horizontal (interior) / Stacked (portada y cierre) | Gestor dinámico de láminas (`Portada`, `Contenido 1..N`, `Dato/Gráfico`, `Cierre/CTA`) con numerador `01 / 05` consistente, barra de progreso continua inferior y preset **Efeméride Biomédica** (fecha destacada + reseña científica). |
| **A5. Portada Facebook / Banner** | `1640 × 624 px` fijo | Horizontal blanco / Stacked blanco | Composición centrada dentro del área segura móvil (`1120 × 624 px`), texto principal y lema del capítulo a la derecha del área reservada del avatar, motivos biomédicos expandidos en las alas laterales. |

---

### Categoría B: Video y Streaming (OBS, CapCut, Premiere, YouTube)

- **Exportación crítica:** En **B2** y **B3**, el PNG se exporta con **canal alfa 100% transparente** (sin `backgroundColor` en `html-to-image`); el patrón ajedrezado se muestra exclusivamente en el visor de vista previa.

| Plantilla | Dimensiones | Canal Alfa | Logo Recomendado | Anatomía Modular |
| :--- | :--- | :--- | :--- | :--- |
| **B1. Miniatura YouTube** | `1920 × 1080 px` | Opaco | Horizontal blanco (esquina superior izquierda) | Alto contraste (Modo Oscuro), título máximo 4–6 palabras en `Open Sans 800` (`96–112 px`), foto opcional del ponente recortada a la derecha con halo azul/púrpura, badge superior de serie/evento, esquina inferior derecha libre para duración de YT. |
| **B2. Zócalo / Lower-Third de Ponente** | `1920 × 1080 px` | **100% Transparente** | Horizontal blanco (compacto) o badge EMBS | Barra arquitectónica en tercio inferior izquierdo (dentro de Title Safe `192 px` izq / `108 px` inf): barra lateral vertical `#7B2377 → #00B5E2`, fondo `#051124` al `94%`, nombre del ponente, cargo/institución y logo del capítulo. |
| **B3. Marco + Pie Overlay (Reels / Videos)** | `1080 × 1920 px` y `1920 × 1080 px` | **100% Transparente** | Horizontal blanco | Encabezado superior delgado con logo + etiqueta de tema/evento; pie inferior fino con redes del capítulo y línea de acento `#00629B → #7B2377`, respetando 100% el centro despejado para el video y las zonas seguras de Reels/TikTok. |
| **B4. Pantalla de Inicio / Espera / Cierre** | `1920 × 1080 px` | Opaco | Stacked blanco (protagonista) | Sub-modos: `INICIANDO PRONTO`, `EN PAUSA / BREAK`, `GRACIAS POR PARTICIPAR` (Outro). Incluye título del evento, hora/mensaje de estado, redes oficiales y QR opcional. |

---

### Categoría C: Documentos y Correo

- **Modo recomendado por defecto:** **Modo Claro (Institucional / Académico)** para legibilidad documental, ahorro de tinta y fidelidad corporativa IEEE.

| Plantilla | Formato / Salida | Logo Recomendado | Anatomía y Exportación |
| :--- | :--- | :--- | :--- |
| **C1. Hoja Membretada Oficial** | **Carta (`215.9 × 279.4 mm`)** y **A4 (`210 × 297 mm`)** | `logo-embs-umsa-horizontal-color.png` | Encabezado oficial (`26 mm` alto) con doble filete `#00629B` (`2 pt`) + `#7B2377` (`0.75 pt`), marca de agua biomédica (`opacidad 0.04`), cuerpo editable (ciudad/fecha, cite/código, destinatario, asunto, contenido, bloque de firma con PNG subible) y pie institucional (`16 mm`). Exporta: **PDF vectorial limpio (`@media print`)** + **PNG transparente de solo Encabezado y solo Pie (`2400 px` ancho)** para Word/Google Docs. |
| **C2. Certificado Oficial** | **Horizontal Carta (`279.4 × 215.9 mm`)** y **A4 (`297 × 210 mm`)** | `logo-embs-umsa-horizontal-color.png` (+ co-organizadores) | Marco perimetral sobrio (`10 mm` margen interior, doble trazo `#002855` y detalle EMBS `#7B2377`), título institucional, badge de Rol (`PARTICIPANTE` / `PONENTE` / `ORGANIZADOR` / `TALLERISTA`), nombre destacado en **`Libre Caslon Text 700`**, detalle del evento, carga horaria, fecha/lugar, 2 o 3 columnas de firmas (PNG transparente), código alfanumérico (`IBM Plex Mono`) y QR de verificación. |
| **C3. Firma de Correo Institucional** | **HTML Inline (`max-width: 600 px`)** + **Banner PNG (`1200 × 300 px`)** | `logo-embs-umsa-stacked-color.png` o `horizontal-color.png` | Layout basado en **`<table>` HTML puro con estilos inline** (sin Flexbox, sin Grid, sin `<style>` externo) para 100% compatibilidad en Gmail, Outlook Web/Desktop y Apple Mail. Columna izquierda: logo oficial; divisor vertical `2 px` `#7B2377`; columna derecha: nombre (`#002855` Bold), cargo (`#7B2377` SemiBold), *"IEEE EMBS Student Branch Chapter — UMSA"*, correo, WhatsApp, web y enlaces a redes. Incluye botones **"Copiar Firma HTML"** y **"Exportar Banner PNG (`1200×300`)"**. |

---

### Categoría D: Eventos e Impresión (Congresos y Jornadas)

| Plantilla | Formatos / Salida | Logo Recomendado | Arquitectura y Código de Color |
| :--- | :--- | :--- | :--- |
| **D1. Cronograma / Agenda de Congreso** | `1080 × 1350 px` (IG 4:5), `1080 × 1920 px` (Historia/WA), `1920 × 1080 px` (Proyector 16:9) | Horizontal blanco (oscuro) / Horizontal color (claro) | Encabezado de evento + cintillo de día (`DÍA 1 · JUEVES 15 OCT`) + lista dinámica de bloques horarios con columna izquierda fija en `IBM Plex Mono` (`09:00 – 10:00`) y barra vertical codificada por tipo de bloque:<br>• **Ponencia / Charla:** `#00629B` (IEEE Blue)<br>• **Taller / Workshop:** `#007377` (IEEE Dark Teal)<br>• **Inauguración / Magistral:** `#7B2377` (EMBS Purple)<br>• **Panel / Mesa Redonda:** `#00B5E2` (IEEE Cyan)<br>• **Break / Networking:** `#8E9093` (Cool Gray)<br>+ Sala/Track opcional y pie de sede/transmisión. |
| **D2. Credenciales / Gafetes + Pliego de Impresión** | Individual: **`90 × 125 mm`** (`1063 × 1476 px` @ 300 DPI) o **`85 × 120 mm`** (`1004 × 1417 px` @ 300 DPI).<br>Pliego: **Carta o A4 (2×2 = 4 credenciales por hoja con marcas de corte)** | Stacked color (Modo Claro recomendado para impresión) o Stacked blanco (Modo Oscuro opcional) | Reserva superior estricta de **`15 mm`** para perforación de lanyard (banda de color superior + guía visual de troquel solo en preview), logo oficial, nombre del evento, fotografía circular opcional, **Nombre grande (`22–26 pt`)**, Apellido, Afiliación/Carrera, QR opcional (LinkedIn/asistencia) y **banda inferior de Rol** codificada exclusivamente con paleta IEEE:<br>• **`DIRECTIVA`:** `#7B2377` (EMBS Purple · texto `#FFFFFF`)<br>• **`STAFF`:** `#00629B` (IEEE Master Blue · texto `#FFFFFF`)<br>• **`PONENTE`:** `#007377` (IEEE Dark Teal · texto `#FFFFFF`)<br>• **`PARTICIPANTE`:** `#002855` (IEEE Deep Navy · texto `#FFFFFF`)<br>• **`AUSPICIADOR`:** `#C47600` (Ámbar IEEE impreso oscuro para contraste `≥ 4.5:1` con texto `#FFFFFF`, o banda `#FFA300` con texto `#002855`). |

---

## 6. Reglas de Nitidez y Zonas Seguras (Safe Zones)

Las guías de zona segura se renderizan únicamente como capa de ayuda (`pointer-events: none`) en el visor del Brand Studio y **nunca** se incluyen en el clon de exportación ni en impresión.

| Plataforma / Pieza | Dimensiones Lienzo | Zona Segura Estructural | Áreas de Exclusión Críticas (No colocar texto ni logos) |
| :--- | :--- | :--- | :--- |
| **Instagram Feed 4:5** | `1080 × 1350 px` | Margen perimetral `64 px` (`952 × 1222 px` útil) | Franjas superior e inferior de `135 px` se recortan en la cuadrícula 1:1 del perfil: mantener título principal y logo dentro del bloque central `1080 × 1080 px` cuando se requiera armonía en el grid. |
| **Instagram Cuadrado 1:1** | `1080 × 1080 px` | Margen perimetral `64 px` (`952 × 952 px` útil) | Sin recortes de plataforma; mantener mínimo `48 px` libres en bordes. |
| **IG Stories / Reels / Estados WhatsApp** | `1080 × 1920 px` | Margen lateral `64 px`; área segura central `952 × 1350 px` | **Superior `250 px`** (usuario/barra estado), **Inferior `320 px`** (caja de respuesta/caption/música), **Lateral derecho `140 px`** en el tercio inferior (botones Like/Comentar/Compartir en Reels). |
| **Portada Facebook** | `1640 × 624 px` | Centro seguro móvil **`1120 × 624 px`** (`260 px` libres a izq. y der.) | Alas izquierda/derecha (`0–260 px` y `1380–1640 px`) se ocultan en móvil; zona inferior izquierda de escritorio (`320 × 140 px`) puede quedar tras la foto de perfil. |
| **Miniatura YouTube** | `1920 × 1080 px` | Margen perimetral `80 px` | Esquina inferior derecha (`240 × 96 px`) reservada para el sello de duración de YouTube. |
| **Video Lower-Third / Overlays** | `1920 × 1080 px` | Action Safe `5%` (`96 × 54 px`) · Title Safe `10%` (`192 × 108 px`) | Todo texto del zócalo debe quedar dentro de `Title Safe` (`x ≥ 120 px`, `y ≤ 972 px`). |
| **Documentos Carta / A4** | `215.9 × 279.4 mm` / `210 × 297 mm` | Margen mínimo de impresión **`15 mm`** (`20 mm` recomendado en cuerpo de texto) | Evitar bloques de color a sangre (`bleed`) en impresoras de oficina; imprimir a **Escala 100%**. |
| **Credenciales / Gafetes** | `90 × 125 mm` / `85 × 120 mm` | Margen interno `6 mm` izq./der./inf. | **Franja superior `15 mm` reservada para perforación de lanyard** (slot central `15 × 4 mm` a `8–12 mm` del borde superior). En pliego A4/Carta (4 por hoja): marcas de corte de `4 mm` separadas `2 mm` del borde final; imprimir obligatoriamente a **Escala 100% / Tamaño real**. |

---

## 7. Checklist de Cumplimiento Antes de Exportar

1. ¿El logo utilizado corresponde al fondo (**Color** sobre claro / **Blanco** sobre oscuro)?
2. ¿Se mantiene intacta la proporción original del logo (`object-fit: contain`) y su área de respeto mínima (`≥ 1×` altura de `"IEEE"`)?
3. ¿Todos los colores empleados pertenecen estrictamente a la Sección 1.1 de este manual?
4. ¿El contraste texto/fondo cumple al menos **WCAG AA (`≥ 4.5:1`)** y está activo **Nitidez Redes/WhatsApp** para piezas de difusión móvil?
5. ¿Los motivos biomédicos SVG respetan el tope de opacidad (`≤ 0.10` claro / `≤ 0.14` oscuro / `≤ 0.05` documentos)?
6. ¿El texto principal, fechas, QR y logos están completamente dentro de las **Zonas Seguras** correspondientes?
7. En credenciales/documentos imprimibles: ¿la exportación PDF mantiene **Escala 100%** y respeta los **15 mm** de margen o perforación?
