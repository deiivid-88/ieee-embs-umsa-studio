---
trigger: always_on
description: Reglas obligatorias de cumplimiento de marca IEEE / IEEE EMBS UMSA para todas las plantillas, componentes, estilos y exportaciones del Brand Studio.
---

# Regla de Cumplimiento de Marca — IEEE EMBS UMSA

Fuente única de verdad: `BRAND_SYSTEM.md`. Toda nueva plantilla, ajuste visual o componente creado en este repositorio DEBE obedecer estrictamente las siguientes normas sin excepción.

## 1. Paleta Cromática Estricta (Prohibido inventar colores fuera de norma)
- **Primarios auditados de los logos oficiales:**
  - IEEE Master Brand Blue: `#00629B` (y variante isotipo `#015D92`)
  - EMBS Signature Purple: `#7B2377` (y tinte accesible `#C96BC5` / `#D482D0` solo para texto/bordes finos sobre fondo oscuro)
  - IEEE Deep Navy: `#002855`
  - IEEE Lockup Gray: `#8E9093`
- **Acentos IEEE secundarios permitidos:**
  - IEEE Bright Cyan: `#00B5E2` (telemetría / destacados en Modo Oscuro)
  - IEEE Dark Teal: `#007377` / `#009CA6` (Ponente / Talleres)
  - IEEE Amber Gold: `#FFA300` / `#C47600` (Auspiciador / avisos clave)
  - IEEE Green: `#00843D` (estado positivo / validación)
  - IEEE Crimson: `#BA0C2F` (alertas críticas / EN VIVO)
- **Superficies oficiales:**
  - **Modo Claro:** `#FFFFFF`, `#F5F8FC`, `#EDF4FA`, `#F7EFF7`; texto `#002855` / `#1E2D3D` / `#4E6174`; borde `#D7E2EC`.
  - **Modo Oscuro:** `#051124` (nunca negro `#000000`), tarjetas `#0B1F3D` / `#102C54`; texto `#FFFFFF` / `#DCE6F2` / `#9BB2CB`; borde `rgba(185, 230, 253, 0.16)`.
  - **Degradado oficial del avatar:** `linear-gradient(45deg, #B9E6FD 0%, #DADAF2 52%, #FBCFE8 100%)` solo a baja opacidad decorativa en Modo Claro.

## 2. Uso Correcto e Integridad de Logos (`public/assets/`)
- **Fondo claro → SOLO logo a color:** `logo-embs-umsa-horizontal-color.png` o `logo-embs-umsa-stacked-color.png`.
- **Fondo oscuro / video / foto oscura → SOLO logo blanco:** `logo-embs-umsa-horizontal-blanco.png` o `logo-embs-umsa-stacked-blanco.png`.
- **Prohibido:** deformar proporciones (usar siempre `object-fit: contain`), aplicar `drop-shadow`, contornos, recolorear con filtros CSS, recortar la hélice de ADN o el texto *"Universidad Mayor de San Andrés"*, o pegar el JPG cuadrado `avatar-embs-umsa-oficial.jpg` dentro de afiches o documentos.
- **Área de respeto mínima:** `≥ 1×` la altura de la palabra `"IEEE"` del logo (`1.5×` recomendado en piezas editoriales y documentos).
- **Tamaños mínimos:** `stacked ≥ 140 px`, `horizontal-blanco ≥ 220 px`, `horizontal-color (con tagline) ≥ 320 px` (`≥ 65 mm` impreso).

## 3. Tipografía Obligatoria
- **Principal (Web oficial IEEE):** `Open Sans` (equivalente oficial gratuito de *Formata*).
- **Ceremonial (solo Certificados Oficiales):** `Libre Caslon Text` (equivalente gratuito de *Adobe Caslon Pro*).
- **Técnica / Horarios / Códigos:** `IBM Plex Mono` con `font-variant-numeric: tabular-nums`.
- **Correo HTML (inline):** `'Open Sans', Arial, Verdana, Helvetica, sans-serif` (solo `<table>` + estilos inline, cero CSS externo).
- Esperar siempre a `await document.fonts.ready` antes de exportar imágenes.

## 4. Motivos Biomédicos SVG y Cero Emojis Genéricos
- Usar exclusivamente motivos SVG procedurales deterministas con semilla fija (`ecg-telemetry`, `clinical-grid`, `dna-helix-lattice`, `neural-cellular-mesh`, `biosignal-contours`).
- **Tope de opacidad estricto:** `0.03 – 0.05` en Documentos/Certificados, `0.05 – 0.10` en Modo Claro y `0.08 – 0.14` en Modo Oscuro.
- **Cero emojis genéricos** en plantillas oficiales: usar íconos vectoriales sobrios de `lucide-react`.

## 5. Zonas Seguras, Impresión y Exportación Técnica
- Respetar las zonas seguras documentadas en `BRAND_SYSTEM.md` (IG 4:5, Reels/Stories `250 px` sup / `320 px` inf / `140 px` der, Portada FB `1120×624` centro móvil, YouTube esquina inf-der `240×96`, Video Title Safe `10%`, Documentos margen `≥ 15 mm`, Credenciales franja superior **`15 mm`** libre para lanyard).
- Las capas de guía de Zona Segura y el fondo ajedrezado de previsualización **nunca** deben renderizarse en el clon de exportación ni en `@media print`.
- Exportar siempre desde un **clon 1:1 sin transformar (`scale(1)`)**; en Overlays y Lower-Thirds transparentes, **no pasar `backgroundColor`** a `html-to-image` para preservar el canal alfa real.
- Mantener **Nitidez Redes/WhatsApp** activada por defecto (`texto mínimo ≥ 22 px` en lienzo `1080 px`, trazos `≥ 1.5 px`).
