# Postal de Navidad con Astro y React

Página estática de una sola vista hecha con Astro y React para la actividad de Navidad. El diseño usa una paleta oscura de invierno (carbón, verde pino, granate y latón) adaptada a móvil y escritorio.

## Componentes

**Componentes externos de `astrocomponents.dev/es/` (`src/components/lib/`)**
- `GlassButton.astro`: botón translúcido usado en la cabecera.
- `AuroraBorderCard.astro`: tarjeta con borde degradado giratorio para el mensaje principal.
- `RainGlassCard.astro`: tres tarjetas de cristal esmerilado con gotas animadas en CSS.
- `FireworksButton.astro`: botón con estallido de chispas para brindar por 2027.
- `SegmentedRingProgress.astro`: anillo SVG segmentado que muestra el porcentaje consumido del año.
- `LiquidOrb.astro`: orbe decorativo con reflejo líquido giratorio usado como esfera de las bolas de Navidad.

**Componentes propios de Astro (`.astro`)**
- `BaseLayout.astro`: plantilla HTML base con `<slot />` y la hoja de estilos `public/styles/global.css` (donde se redefinen las variables `--c-*` de los componentes externos).
- `CabeceraNavidad.astro`: cabecera editorial con `Astro.props` y dos `GlassButton`.
- `ProgresoAnio.astro`: envuelve `SegmentedRingProgress`, calcula el porcentaje del año en Astro y lo actualiza en el navegador con la fecha real.
- `PiePagina.astro`: pie de página con `props`.

**Componente interactivo de React (`.jsx`)**
- `MuroDeseos.jsx` (`client:visible`): formulario controlado con `useState` para añadir y borrar deseos en memoria sin recargar la página.
- `BolaNavidad.jsx` (`client:visible`): envuelve un LiquidOrb recibido por children; usa useState para encender cada bola, balancearla y mostrar su mensaje al hacer clic.

## Ejecutar en local

```bash
npm install
npm run dev