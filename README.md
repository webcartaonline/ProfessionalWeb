# WebCartaOnline
## Versión de los archivos (caché)

El dominio guarda CSS, JS e imágenes en el navegador durante 4 horas.
Para que los visitantes reciban los cambios al momento, cada archivo se
carga con `?v=AAAA-MM-DD` (en los `.html` y en los `@import` de `index.css`).

Cuando cambies CSS o JS, cambia esa fecha en todos los archivos por la del día:

    grep -rl "?v=2026-12-03-3" --include=*.html --include=index.css . | xargs sed -i "s/?v=2026-12-03-3/?v=NUEVA-FECHA/g"

## Oferta limitada

La oferta (barra inferior en todas las páginas y pagos de entrada rebajados
en Precios y Planes) se controla desde `WCO.site.offer` en
`js/components/site-data.js`: porcentaje, textos y fecha de fin (`endsAt`).

- Al pasar la fecha de fin, la barra desaparece sola y los precios vuelven a
  los de siempre. No hace falta tocar nada ese día.
- Solo se rebajan los precios marcados con `data-entry-price` (los pagos de
  entrada). El mantenimiento, el editor y los extras no lo llevan.
- Lo que solo debe verse durante la oferta lleva `data-offer-only`
  (el aviso y la nota de `precios.html`).
- Si cambias el porcentaje o la fecha, revisa también los textos fijos del
  aviso en `precios.html` (buscar `offer-note`).

Archivos: `js/components/offer.js`, la barra en `js/components/organisms.js`
y los estilos en `css/components/offer.css`.
