// Genera las secciones Shopify (Dawn) de la landing de prueba "tabla para hacer helados" (2026-12-15),
// convertida desde herramientas/landing-prueba-helados.html. El formulario propio se reemplazó por EasySell:
// los botones abren window.openTysloForm() y el bloque de ofertas cambia ?variant= en la URL.
// Uso: node generar-secciones.mjs  (escribe los .liquid en esta misma carpeta)
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const DIR = dirname(fileURLToPath(import.meta.url));
const S = '#shopify-section-{{ section.id }}';

const ICONOS = {
  billete: '<rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/>',
  camion: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" stroke-linejoin="round"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z" stroke-linejoin="round"/>',
  reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2" stroke-linecap="round"/>',
  fresa: '<path d="M12 8c4 0 6.5 2.3 6 6-.5 3.6-3.4 6.5-6 6.5S6.5 17.6 6 14c-.5-3.7 2-6 6-6z"/><path d="M9 5.5l3 2.5 3-2.5M12 8V3.5" stroke-linecap="round"/>',
  familia: '<circle cx="8" cy="7" r="2.5"/><circle cx="16.5" cy="9" r="2"/><path d="M3.5 19c0-3 2-5 4.5-5s4.5 2 4.5 5M13 19c0-2.4 1.5-4 3.5-4s3.5 1.6 3.5 4" stroke-linecap="round"/>',
  copo: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5L12 6.5l2.5-2M9.5 19.5l2.5-2 2.5 2" stroke-linecap="round" stroke-linejoin="round"/>',
  escudo: '<path d="M12 3l7 3v5.5c0 4.4-3 7.8-7 9.5-4-1.7-7-5.1-7-9.5V6z" stroke-linejoin="round"/><path d="M8.8 12l2.2 2.2 4.2-4.4" stroke-linecap="round" stroke-linejoin="round"/>',
  check: '<path d="M5 12.5l4.2 4.2L19 7" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
};
const WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.6c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A7.9 7.9 0 1 1 12 19.8zm4.4-5.9c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.2-.2z"/></svg>';
const icono = (v) => '{%- case ' + v + ' -%}' + Object.entries(ICONOS).map(([k, d]) =>
  `{%- when '${k}' -%}<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8">${d}</svg>`).join('') + '{%- endcase -%}';
const iconoSetting = (def) => ({ type: 'select', id: 'icono', label: 'Ícono', default: def,
  options: Object.keys(ICONOS).map((k) => ({ value: k, label: k[0].toUpperCase() + k.slice(1) })) });

const COLORES = {
  fondo: ['Fondo', '#FFFFFF'], fondo_2: ['Fondo degradado (abajo)', '#FFFFFF'], texto: ['Texto', '#10243F'],
  texto_suave: ['Texto suave', '#52637A'], acento: ['Acento', '#0A7A6E'], acento_oscuro: ['Acento oscuro', '#0A7A6E'],
  acento_suave: ['Acento suave', '#CFF5EE'], menta: ['Verde', '#1FB36B'], menta_suave: ['Verde suave', '#DFF5EA'],
  boton: ['Botón (naranja)', '#FF8A1F'], boton_2: ['Botón (degradado)', '#FFB547'], boton_texto: ['Texto del botón', '#0F223B'],
  linea: ['Bordes', '#D9E3EA'], tarjeta: ['Tarjetas', '#FFFFFF']
};

function seccion({ archivo, nombre, raiz, colores = {}, tam = {}, pad = [24, 40, 40, 56], css, html, js = '', settings = [], blocks, max, preset, ancho = 1100, sinBoton = false }) {
  const col = { ...Object.fromEntries(Object.entries(COLORES).map(([k, [l, d]]) => [k, d])), ...colores };
  const T = { ...tam };
  if (sinBoton) delete T.boton;
  const R = `${S} .${raiz}`;
  const vars = Object.keys(col).map((k) => `--c-${k.replace(/_/g, '-')}: {{ section.settings.color_${k} }} !important;`).join('\n    ');
  const tm = Object.keys(T).map((k) => `--t-${k}: {{ section.settings.tamano_${k}_movil }}px !important;`).join('\n    ');
  const td = Object.keys(T).map((k) => `--t-${k}: {{ section.settings.tamano_${k} }}px !important;`).join('\n      ');
  const style = `{%- style -%}
  ${R}{
    ${vars}
    ${tm}
    --ancho: {{ section.settings.ancho_contenido }}px !important;
    padding-top: {{ section.settings.padding_superior_movil }}px !important;
    padding-bottom: {{ section.settings.padding_inferior_movil }}px !important;
    background: linear-gradient(180deg, var(--c-fondo), var(--c-fondo-2)) !important;
    color: var(--c-texto) !important;
    font-family: "Manrope", system-ui, -apple-system, "Segoe UI", sans-serif !important;
    font-size: var(--t-texto) !important;
    line-height: 1.5 !important;
    -webkit-font-smoothing: antialiased !important;
  }
  ${R} :where(h1,h2,h3,h4,h5,p,a,ul,ol,li,b,s,em,strong,span,small,summary,blockquote,figcaption,button,table,th,td,label){ color: inherit !important; font-family: inherit !important; }
  ${R} *{ box-sizing: border-box !important; }
  ${R} img{ display: block !important; max-width: 100% !important; height: auto !important; }
  ${R} p{ margin: 0 !important; }
  ${R} .th__wrap{ max-width: var(--ancho) !important; margin-inline: auto !important; padding-inline: 20px !important; }
  ${R} .th__h{ margin: 0 !important; font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif !important; font-size: var(--t-titulo) !important; font-weight: 800 !important; line-height: 1.08 !important; letter-spacing: -.01em !important; overflow-wrap: anywhere !important; }
  ${R} .th__h em{ font-style: normal !important; color: var(--c-acento) !important; }
  ${R} .th__eyebrow{ display: inline-block !important; margin-bottom: 12px !important; padding: 4px 12px !important; border-radius: 999px !important; background: var(--c-acento-suave) !important; color: var(--c-acento-oscuro) !important; font-weight: 800 !important; font-size: 14px !important; }
  ${R} .th__lead{ color: var(--c-texto-suave) !important; }
  ${R} .th__btn{ display: flex !important; align-items: center !important; justify-content: center !important; gap: 8px !important; width: 100% !important; min-height: 58px !important; margin: 0 !important; padding: 14px 18px !important; border: 0 !important; border-radius: 999px !important; background: linear-gradient(135deg, var(--c-boton-2), var(--c-boton)) !important; color: var(--c-boton-texto) !important; font-family: "Manrope", system-ui, -apple-system, "Segoe UI", sans-serif !important; font-size: var(--t-boton, 17px) !important; font-weight: 800 !important; line-height: 1.15 !important; text-align: center !important; text-decoration: none !important; cursor: pointer !important; box-shadow: 0 10px 24px -12px color-mix(in srgb, var(--c-boton) 80%, transparent) !important; -webkit-tap-highlight-color: transparent !important; transition: transform 150ms cubic-bezier(.22,.8,.35,1), box-shadow 150ms cubic-bezier(.22,.8,.35,1) !important; }
  ${R} .th__btn:active{ transform: translateY(2px) scale(.98) !important; box-shadow: none !important; }
  ${R} .th__riesgo{ margin-top: 10px !important; text-align: center !important; font-size: 14px !important; color: var(--c-texto-suave) !important; }
  ${R} a:focus-visible, ${R} button:focus-visible, ${R} summary:focus-visible, ${R} [tabindex]:focus-visible{ outline: 3px solid #2E6FD9 !important; outline-offset: 3px !important; }
${css(R)}
  @media screen and (min-width: 750px){
    ${R}{
      ${td}
      padding-top: {{ section.settings.padding_superior }}px !important;
      padding-bottom: {{ section.settings.padding_inferior }}px !important;
    }
    ${R} .th__wrap{ padding-inline: 32px !important; }
    ${R} .th__btn{ width: auto !important; min-width: 380px !important; }
  }
  @media (prefers-reduced-motion: reduce){
    ${R} *{ transition-duration: 1ms !important; animation-duration: 1ms !important; scroll-behavior: auto !important; }
  }
{%- endstyle -%}`;
  const lab = { titulo: 'título', texto: 'texto', boton: 'botón' };
  const tipo = [{ type: 'header', content: 'Tipografía' }];
  const lim = { titulo: [16, 80, 2], texto: [12, 24, 1], boton: [12, 22, 1], precio: [16, 60, 2] };
  for (const [k, [m, d]] of Object.entries(T)) {
    const [mn, mx, st] = lim[k] || [10, 60, 1];
    tipo.push({ type: 'range', id: `tamano_${k}`, label: `Tamaño del ${lab[k] || k} (escritorio)`, min: mn, max: mx, step: st, unit: 'px', default: d });
    tipo.push({ type: 'range', id: `tamano_${k}_movil`, label: `Tamaño del ${lab[k] || k} (móvil)`, min: mn, max: mx, step: st, unit: 'px', default: m });
  }
  const esp = [{ type: 'header', content: 'Espaciado' },
    { type: 'range', id: 'padding_superior', label: 'Padding superior (escritorio)', min: 0, max: 120, step: 4, unit: 'px', default: pad[2] },
    { type: 'range', id: 'padding_inferior', label: 'Padding inferior (escritorio)', min: 0, max: 120, step: 4, unit: 'px', default: pad[3] },
    { type: 'range', id: 'padding_superior_movil', label: 'Padding superior (móvil)', min: 0, max: 120, step: 4, unit: 'px', default: pad[0] },
    { type: 'range', id: 'padding_inferior_movil', label: 'Padding inferior (móvil)', min: 0, max: 120, step: 4, unit: 'px', default: pad[1] },
    { type: 'header', content: 'Layout' },
    { type: 'range', id: 'ancho_contenido', label: 'Ancho máximo del contenido', min: 600, max: 1800, step: 20, unit: 'px', default: ancho }];
  const cols = [{ type: 'header', content: 'Colores' }, ...Object.keys(col).map((k) => ({ type: 'color', id: `color_${k}`, label: COLORES[k][0], default: col[k] }))];
  const schema = { name: nombre, tag: 'section', settings: [...settings, ...tipo, ...esp, ...cols] };
  if (blocks) { schema.blocks = blocks; schema.max_blocks = max; }
  schema.presets = [{ name: nombre, ...(preset ? { blocks: preset } : {}) }];
  for (const n of [schema.name, ...(blocks || []).map((b) => b.name)]) if (n.length > 25) throw new Error('Nombre largo: ' + n);
  const script = js ? `\n<script>\n  (function(){\n    var root = document.querySelector('.${raiz}-{{ section.id }}');\n    if (!root || root.dataset.init) return;\n    root.dataset.init = '1';\n${js}\n  })();\n</script>\n` : '';
  const out = `${style}\n\n${html}\n${script}\n{% schema %}\n${JSON.stringify(schema)}\n{% endschema %}\n`;
  writeFileSync(join(DIR, `tovelya-helados-${archivo}.liquid`), out);
}

const PEDIR_JS = `    window.tovHeladosPedir = window.tovHeladosPedir || function(ancla){
      if (ancla){ var d = document.getElementById(ancla); if (d){ d.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; } }
      if (typeof window.openTysloForm === 'function'){ window.openTysloForm(); return; }
      var v = new URL(location.href).searchParams.get('variant') || root.dataset.variante;
      if (v) location.href = '{{ routes.cart_url }}/' + v + ':1';
    };
    root.addEventListener('click', function(e){
      var b = e.target.closest('[data-pedir]');
      if (!b) return;
      e.preventDefault();
      window.tovHeladosPedir(b.dataset.pedir);
    });`;
const accionSettings = (def) => [
  { type: 'select', id: 'accion', label: 'Qué hace el botón', default: def, options: [
    { value: 'formulario', label: 'Abre el formulario de pedido' }, { value: 'ancla', label: 'Baja a otra sección' }] },
  { type: 'text', id: 'ancla', label: 'Ancla a la que baja', default: 'oferta', info: 'Solo si el botón baja a otra sección' }];
const boton = (cls = 'th__btn', texto = 'section.settings.texto_boton') =>
  `<a class="${cls}" href="#{{ section.settings.ancla }}" data-pedir="{% if section.settings.accion == 'ancla' %}{{ section.settings.ancla }}{% endif %}">{{ ${texto} }}</a>`;
const VAR = `data-variante="{{ product.selected_or_first_available_variant.id }}"`;

// 1. Barra superior
seccion({
  archivo: 'topbar', nombre: 'Helados · Barra superior', raiz: 'th-top', pad: [0, 0, 0, 0], tam: { texto: [14, 14] }, sinBoton: true,
  colores: { fondo: '#0F223B', fondo_2: '#16355C', texto: '#FFFFFF' },
  settings: [{ type: 'text', id: 'texto', label: 'Texto', default: '🚚 Envío GRATIS a toda Colombia · 💵 Pagas al recibir' },
    { type: 'checkbox', id: 'cargar_fuentes', label: 'Cargar tipografías (Baloo 2 y Nunito)', default: true }],
  css: (R) => `  ${R}{ background: linear-gradient(90deg, var(--c-fondo), var(--c-fondo-2)) !important; }
  ${R} .th-top__t{ display: flex !important; align-items: center !important; justify-content: center !important; min-height: 38px !important; padding-inline: 12px !important; font-weight: 800 !important; text-align: center !important; white-space: nowrap !important; overflow: hidden !important; }`,
  html: `{%- if section.settings.cargar_fuentes -%}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
{%- endif -%}
<div class="th-top th-top-{{ section.id }}" role="note"><p class="th-top__t">{{ section.settings.texto }}</p></div>`
});

// 2. Hero
seccion({
  archivo: 'hero', nombre: 'Helados · Inicio', raiz: 'th-hero', pad: [16, 24, 56, 56], tam: { titulo: [34, 52], texto: [17, 19], boton: [17, 17], precio: [34, 42] },
  colores: { fondo: '#EAF4F2' },
  settings: [
    { type: 'image_picker', id: 'imagen', label: 'Foto principal' },
    { type: 'text', id: 'alt', label: 'Texto alternativo de la foto', default: 'Mamá e hija haciendo helado en rollitos con la tabla' },
    { type: 'range', id: 'posicion_foto', label: 'Encuadre vertical de la foto', min: 0, max: 100, step: 5, unit: '%', default: 25, info: '0 = arriba, 100 = abajo' },
    { type: 'text', id: 'chip', label: 'Etiqueta sobre la foto', default: 'Pagas al recibir' },
    { type: 'text', id: 'eyebrow', label: 'Etiqueta', default: 'Tabla para hacer helados' },
    { type: 'inline_richtext', id: 'titulo', label: 'Título', default: 'Helado en rollitos, hecho en casa <em>en minutos</em>', info: 'Lo que vaya en cursiva sale en rosado' },
    { type: 'text', id: 'subtitulo', label: 'Subtítulo', default: 'Con la fruta que tú escojas. Sin electricidad: solo la congelas y listo.' },
    { type: 'text', id: 'texto_pack', label: 'Texto del pack de 2', default: 'Llevando 2:', info: 'Se completa con el precio por unidad del pack de 2' },
    { type: 'text', id: 'texto_boton', label: 'Texto del botón', default: '✅ PEDIR AHORA – PAGO AL RECIBIR' },
    ...accionSettings('ancla'),
    { type: 'text', id: 'riesgo', label: 'Texto bajo el botón', default: 'No pagas nada ahora · Envío gratis · Te confirmamos por WhatsApp' }
  ],
  css: (R) => `  ${R} .th-hero__grid{ display: grid !important; gap: 16px !important; }
  ${R} .th-hero__media{ position: relative !important; border-radius: 18px !important; overflow: hidden !important; aspect-ratio: 4/3 !important; background: var(--c-acento-suave) !important; }
  ${R} .th-hero__media img{ width: 100% !important; height: 100% !important; object-fit: cover !important; object-position: 50% {{ section.settings.posicion_foto }}% !important; }
  ${R} .th-hero__ph{ width: 100% !important; height: 100% !important; border: 2px dashed var(--c-linea) !important; border-radius: 18px !important; }
  ${R} .th-hero__chip{ position: absolute !important; left: 12px !important; top: 12px !important; padding: 6px 12px !important; border-radius: 999px !important; background: #FFFFFF !important; color: var(--c-texto) !important; font-weight: 800 !important; font-size: 13px !important; box-shadow: 0 4px 14px rgba(0,0,0,.1) !important; }
  ${R} .th-hero__sub{ margin-top: 8px !important; }
  ${R} .th-hero__precio{ display: flex !important; align-items: baseline !important; flex-wrap: wrap !important; gap: 4px 12px !important; margin: 12px 0 !important; }
  ${R} .th-hero__actual{ font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif !important; font-size: var(--t-precio) !important; font-weight: 800 !important; line-height: 1 !important; }
  ${R} .th-hero__ahorro{ padding: 3px 10px !important; border-radius: 999px !important; background: var(--c-menta-suave) !important; color: var(--c-menta) !important; font-weight: 800 !important; font-size: 13px !important; }
  @media screen and (min-width: 750px){
    ${R} .th-hero__grid{ grid-template-columns: minmax(0,6fr) minmax(0,5fr) !important; align-items: center !important; gap: 56px !important; }
    ${R} .th-hero__media{ aspect-ratio: 1/1 !important; }
  }`,
  html: `{%- liquid
  assign v1 = product.variants.first
  if product.variants.size > 1
    assign v2 = product.variants[1]
    assign c2 = v2.price | divided_by: 2 | divided_by: 100 | times: 100
  endif
-%}
<section class="th-hero th-hero-{{ section.id }}" ${VAR}>
  <div class="th__wrap th-hero__grid">
    <div class="th-hero__media">
      {%- if section.settings.imagen != blank -%}
        {{ section.settings.imagen | image_url: width: 1200 | image_tag: widths: '450, 750, 1000, 1200', sizes: '(min-width: 750px) 55vw, 100vw', loading: 'eager', fetchpriority: 'high', alt: section.settings.alt }}
      {%- else -%}<div class="th-hero__ph"></div>{%- endif -%}
      {%- if section.settings.chip != blank -%}<span class="th-hero__chip">{{ section.settings.chip }}</span>{%- endif -%}
    </div>
    <div>
      {%- if section.settings.eyebrow != blank -%}<span class="th__eyebrow">{{ section.settings.eyebrow }}</span>{%- endif -%}
      <h1 class="th__h">{{ section.settings.titulo }}</h1>
      <p class="th__lead th-hero__sub">{{ section.settings.subtitulo }}</p>
      {%- if v1 -%}
      <div class="th-hero__precio">
        <span class="th-hero__actual">{{ v1.price | money_without_trailing_zeros }}</span>
        {%- if v2 and section.settings.texto_pack != blank -%}<span class="th-hero__ahorro">{{ section.settings.texto_pack }} {{ c2 | money_without_trailing_zeros }} c/u</span>{%- endif -%}
      </div>
      {%- endif -%}
      ${boton()}
      <p class="th__riesgo">{{ section.settings.riesgo }}</p>
    </div>
  </div>
</section>`,
  js: PEDIR_JS
});

// 3. Prueba social corta
seccion({
  archivo: 'social', nombre: 'Helados · Confianza', raiz: 'th-soc', pad: [16, 24, 24, 32], tam: { texto: [13, 15] }, sinBoton: true,
  max: 6,
  blocks: [{ type: 'item', name: 'Ítem', settings: [iconoSetting('billete'), { type: 'text', id: 'texto', label: 'Texto', default: 'Pagas cuando te llega' }] }],
  preset: [['billete', 'Pagas cuando te llega'], ['camion', 'Envío gratis a toda Colombia'], ['chat', 'Te confirmamos por WhatsApp']].map(([i, t]) => ({ type: 'item', settings: { icono: i, texto: t } })),
  css: (R) => `  ${R} .th-soc__fila{ display: grid !important; grid-template-columns: repeat(3, minmax(0,1fr)) !important; gap: 8px !important; }
  ${R} .th-soc__item{ display: flex !important; flex-direction: column !important; align-items: center !important; gap: 4px !important; padding: 12px 6px !important; border-radius: 12px !important; background: var(--c-tarjeta) !important; border: 1px solid var(--c-linea) !important; font-weight: 800 !important; text-align: center !important; line-height: 1.2 !important; }
  ${R} .th-soc__item svg{ width: 26px !important; height: 26px !important; color: var(--c-menta) !important; }
  @media screen and (min-width: 750px){ ${R} .th-soc__fila{ gap: 16px !important; } ${R} .th-soc__item{ padding: 18px 12px !important; } }`,
  html: `<section class="th-soc th-soc-{{ section.id }}">
  <div class="th__wrap th-soc__fila">
    {%- for block in section.blocks -%}
      <div class="th-soc__item" {{ block.shopify_attributes }}>${icono('block.settings.icono')}<span>{{ block.settings.texto }}</span></div>
    {%- endfor -%}
  </div>
</section>`
});

// 4. Problema
seccion({
  archivo: 'problema', nombre: 'Helados · Problema', raiz: 'th-prob', pad: [40, 40, 56, 56], tam: { titulo: [28, 38], texto: [17, 19], cierre: [20, 22] }, sinBoton: true,
  colores: { fondo: '#0F223B', fondo_2: '#16355C', texto: '#FFFFFF' },
  max: 6,
  settings: [{ type: 'text', id: 'titulo', label: 'Título', default: '"Mami, ¿me compras un helado?"' },
    { type: 'text', id: 'cierre', label: 'Frase final', default: '¿Y si el helado lo hacen ustedes, juntos?' }],
  blocks: [{ type: 'punto', name: 'Punto', settings: [{ type: 'text', id: 'texto', label: 'Texto', default: 'Todas las tardes lo mismo.' }] }],
  preset: ['Todas las tardes lo mismo, y un helado por niño en la tienda ya no sale barato.', 'Los niños se aburren en la casa y terminan otra vez pegados al celular.', 'Y uno quisiera saber qué es lo que se están comiendo.'].map((t) => ({ type: 'punto', settings: { texto: t } })),
  css: (R) => `  ${R}{ background: linear-gradient(160deg, var(--c-fondo), var(--c-fondo-2)) !important; }
  ${R} .th-prob__lista{ display: grid !important; gap: 12px !important; margin: 24px 0 0 !important; padding: 0 !important; list-style: none !important; }
  ${R} .th-prob__lista li{ margin: 0 !important; padding: 14px 16px !important; border-radius: 12px !important; background: color-mix(in srgb, #FFFFFF 9%, transparent) !important; }
  ${R} .th-prob__cierre{ margin-top: 24px !important; font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif !important; font-size: var(--t-cierre) !important; font-weight: 700 !important; line-height: 1.15 !important; color: var(--c-acento-suave) !important; }`,
  html: `<section class="th-prob th-prob-{{ section.id }}">
  <div class="th__wrap">
    <h2 class="th__h">{{ section.settings.titulo }}</h2>
    <ul class="th-prob__lista">
      {%- for block in section.blocks -%}<li {{ block.shopify_attributes }}>{{ block.settings.texto }}</li>{%- endfor -%}
    </ul>
    {%- if section.settings.cierre != blank -%}<p class="th-prob__cierre">{{ section.settings.cierre }}</p>{%- endif -%}
  </div>
</section>`
});

// 5. Solución / beneficios
seccion({
  archivo: 'solucion', nombre: 'Helados · Beneficios', raiz: 'th-sol', pad: [40, 40, 56, 56], tam: { titulo: [28, 38], texto: [15, 16], item: [19, 21] }, sinBoton: true,
  max: 8,
  settings: [{ type: 'text', id: 'eyebrow', label: 'Etiqueta', default: 'La solución' },
    { type: 'inline_richtext', id: 'titulo', label: 'Título', default: 'Helado de heladería, <em>en tu cocina</em>' }],
  blocks: [{ type: 'beneficio', name: 'Beneficio', settings: [iconoSetting('reloj'), { type: 'text', id: 'titulo', label: 'Título', default: 'Listo en minutos' }, { type: 'text', id: 'texto', label: 'Texto', default: 'Viertes la mezcla y la enrollas.' }] }],
  preset: [['reloj', 'Listo en minutos', 'Viertes la mezcla, la extiendes y en poco tiempo ya la estás enrollando.'],
    ['fresa', 'Tú escoges qué le pones', 'Leche, yogur, fresas, banano, mango o chocolate: lo que haya en la nevera.'],
    ['familia', 'Un plan de tarde con los niños', 'Ellos raspan y enrollan con sus espátulas. Se divierten y se lo comen.'],
    ['copo', 'Sin cables ni pilas', 'No es eléctrica: la dejas en el congelador y queda lista para usar.']].map(([i, t, x]) => ({ type: 'beneficio', settings: { icono: i, titulo: t, texto: x } })),
  css: (R) => `  ${R} .th-sol__grid{ display: grid !important; gap: 12px !important; margin-top: 24px !important; }
  ${R} .th-sol__b{ display: grid !important; grid-template-columns: 52px minmax(0,1fr) !important; gap: 14px !important; align-items: center !important; padding: 14px !important; border-radius: 18px !important; background: var(--c-tarjeta) !important; border: 1px solid var(--c-linea) !important; }
  ${R} .th-sol__ico{ display: grid !important; place-items: center !important; width: 52px !important; height: 52px !important; border-radius: 16px !important; background: var(--c-acento-suave) !important; color: var(--c-acento-oscuro) !important; }
  ${R} .th-sol__ico svg{ width: 28px !important; height: 28px !important; }
  ${R} .th-sol__b h3{ margin: 0 !important; font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif !important; font-size: var(--t-item) !important; font-weight: 800 !important; line-height: 1.1 !important; }
  ${R} .th-sol__b p{ color: var(--c-texto-suave) !important; }
  @media screen and (min-width: 750px){ ${R} .th-sol__grid{ grid-template-columns: repeat(2, minmax(0,1fr)) !important; gap: 16px !important; } ${R} .th-sol__b{ padding: 18px !important; } }`,
  html: `<section class="th-sol th-sol-{{ section.id }}">
  <div class="th__wrap">
    {%- if section.settings.eyebrow != blank -%}<span class="th__eyebrow">{{ section.settings.eyebrow }}</span>{%- endif -%}
    <h2 class="th__h">{{ section.settings.titulo }}</h2>
    <div class="th-sol__grid">
      {%- for block in section.blocks -%}
        <div class="th-sol__b" {{ block.shopify_attributes }}><span class="th-sol__ico">${icono('block.settings.icono')}</span><div><h3>{{ block.settings.titulo }}</h3><p>{{ block.settings.texto }}</p></div></div>
      {%- endfor -%}
    </div>
  </div>
</section>`
});

// 6. Demostración (carrusel de fotos)
seccion({
  archivo: 'demo', nombre: 'Helados · Fotos', raiz: 'th-demo', pad: [40, 40, 56, 56], tam: { titulo: [28, 38], texto: [17, 18] }, sinBoton: true,
  colores: { fondo: '#F5F9F8', fondo_2: '#F5F9F8' },
  max: 10,
  settings: [{ type: 'text', id: 'eyebrow', label: 'Etiqueta', default: 'Míralo' },
    { type: 'inline_richtext', id: 'titulo', label: 'Título', default: 'Así quedan <em>tus rollitos</em>' },
    { type: 'text', id: 'pista', label: 'Texto bajo las fotos', default: 'Desliza para ver más →' }],
  blocks: [{ type: 'foto', name: 'Foto', settings: [{ type: 'image_picker', id: 'imagen', label: 'Foto' }, { type: 'text', id: 'alt', label: 'Texto alternativo' }, { type: 'text', id: 'texto', label: 'Texto bajo la foto', default: 'Rollitos de fresa y vainilla' }] }],
  preset: [['Vaso con rollitos de helado de fresa y vainilla', 'Rollitos de fresa y vainilla'], ['Tres sabores de helado en rollitos con frutas', 'Fresa, chocolate y mango'],
    ['Dos hermanos haciendo helado juntos', 'Los niños los hacen solos'], ['La tabla con sus dos espátulas', 'Tabla + 2 espátulas']].map(([a, t]) => ({ type: 'foto', settings: { alt: a, texto: t } })),
  css: (R) => `  ${R} .th-demo__track{ display: grid !important; grid-auto-flow: column !important; grid-auto-columns: min(78vw, 320px) !important; gap: 12px !important; overflow-x: auto !important; scroll-snap-type: x mandatory !important; margin-top: 24px !important; margin-inline: calc(50% - 50vw) !important; padding-inline: calc(50vw - 50%) !important; scroll-padding-inline: calc(50vw - 50%) !important; scrollbar-width: none !important; }
  ${R} .th-demo__track::-webkit-scrollbar{ display: none !important; }
  ${R} .th-demo__card{ margin: 0 !important; scroll-snap-align: start !important; border-radius: 18px !important; overflow: hidden !important; background: var(--c-tarjeta) !important; border: 1px solid var(--c-linea) !important; }
  ${R} .th-demo__card img, ${R} .th-demo__ph{ width: 100% !important; aspect-ratio: 1/1 !important; object-fit: cover !important; }
  ${R} .th-demo__ph{ border: 2px dashed var(--c-linea) !important; background: var(--c-acento-suave) !important; }
  ${R} .th-demo__card figcaption{ padding: 10px 14px 14px !important; font-weight: 800 !important; }
  ${R} .th-demo__pista{ margin-top: 10px !important; text-align: center !important; font-size: 13px !important; color: var(--c-texto-suave) !important; }
  @media screen and (min-width: 990px){ ${R} .th-demo__track{ grid-auto-columns: minmax(0,1fr) !important; margin-inline: 0 !important; padding-inline: 0 !important; overflow: visible !important; } ${R} .th-demo__pista{ display: none !important; } }`,
  html: `<section class="th-demo th-demo-{{ section.id }}">
  <div class="th__wrap">
    {%- if section.settings.eyebrow != blank -%}<span class="th__eyebrow">{{ section.settings.eyebrow }}</span>{%- endif -%}
    <h2 class="th__h">{{ section.settings.titulo }}</h2>
    <div class="th-demo__track" tabindex="0" aria-label="{{ section.settings.titulo | strip_html | escape }}">
      {%- for block in section.blocks -%}
        <figure class="th-demo__card" {{ block.shopify_attributes }}>
          {%- if block.settings.imagen != blank -%}{{ block.settings.imagen | image_url: width: 700 | image_tag: widths: '320, 500, 700', sizes: '(min-width: 990px) 25vw, 78vw', loading: 'lazy', alt: block.settings.alt }}{%- else -%}<div class="th-demo__ph"></div>{%- endif -%}
          {%- if block.settings.texto != blank -%}<figcaption>{{ block.settings.texto }}</figcaption>{%- endif -%}
        </figure>
      {%- endfor -%}
    </div>
    {%- if section.settings.pista != blank -%}<p class="th-demo__pista">{{ section.settings.pista }}</p>{%- endif -%}
  </div>
</section>`
});

// 7. Comparación
seccion({
  archivo: 'compara', nombre: 'Helados · Comparación', raiz: 'th-comp', pad: [40, 40, 56, 56], tam: { titulo: [28, 38], texto: [15, 16] }, sinBoton: true,
  max: 8,
  settings: [{ type: 'text', id: 'eyebrow', label: 'Etiqueta', default: 'Haz la cuenta' },
    { type: 'inline_richtext', id: 'titulo', label: 'Título', default: 'Tabla de helados vs. <em>comprar afuera</em>' },
    { type: 'text', id: 'col_1', label: 'Columna nuestra', default: 'Con la tabla' },
    { type: 'text', id: 'col_2', label: 'Columna de la competencia', default: 'Comprar helado' }],
  blocks: [{ type: 'fila', name: 'Fila', settings: [{ type: 'text', id: 'etiqueta', label: 'Qué se compara', default: 'Qué lleva' },
    { type: 'text', id: 'nuestra', label: 'Con la tabla', default: 'Lo que tú le pongas' }, { type: 'text', id: 'otra', label: 'Comprar helado', default: 'Lo que traiga', info: 'Vacío = muestra una raya' }] }],
  preset: [['Qué lleva', 'Lo que tú le pongas', 'Lo que traiga'], ['Cuánto pagas', 'Una sola vez, y la usas todo el año', 'Cada vez que se antoja'],
    ['Los niños', 'Lo hacen ellos y se divierten', 'Solo se lo comen'], ['Pantallas', 'Un rato lejos del celular', '']].map(([e, n, o]) => ({ type: 'fila', settings: { etiqueta: e, nuestra: n, otra: o } })),
  css: (R) => `  ${R} .th-comp__tabla{ width: 100% !important; margin-top: 24px !important; border-collapse: separate !important; border-spacing: 0 !important; border-radius: 18px !important; overflow: hidden !important; background: var(--c-tarjeta) !important; border: 1px solid var(--c-linea) !important; font-size: var(--t-texto) !important; }
  ${R} .th-comp__tabla th, ${R} .th-comp__tabla td{ padding: 12px 10px !important; text-align: left !important; vertical-align: top !important; border: 0 !important; border-bottom: 1px solid var(--c-linea) !important; line-height: 1.35 !important; }
  ${R} .th-comp__tabla tr:last-child th, ${R} .th-comp__tabla tr:last-child td{ border-bottom: 0 !important; }
  ${R} .th-comp__tabla thead th{ background: var(--c-texto) !important; color: #FFFFFF !important; font-size: 14px !important; font-weight: 800 !important; }
  ${R} .th-comp__tabla thead th.th-comp__n{ background: var(--c-acento) !important; }
  ${R} .th-comp__tabla tbody th{ font-weight: 800 !important; width: 30% !important; }
  ${R} .th-comp__tabla td.th-comp__n{ background: color-mix(in srgb, var(--c-acento-suave) 45%, #FFFFFF) !important; font-weight: 700 !important; }
  ${R} .th-comp__si{ color: var(--c-menta) !important; font-weight: 800 !important; }
  ${R} .th-comp__no{ color: var(--c-acento-oscuro) !important; font-weight: 800 !important; }
  @media screen and (min-width: 750px){ ${R} .th-comp__tabla th, ${R} .th-comp__tabla td{ padding: 16px 18px !important; } }`,
  html: `<section class="th-comp th-comp-{{ section.id }}">
  <div class="th__wrap">
    {%- if section.settings.eyebrow != blank -%}<span class="th__eyebrow">{{ section.settings.eyebrow }}</span>{%- endif -%}
    <h2 class="th__h">{{ section.settings.titulo }}</h2>
    <table class="th-comp__tabla">
      <thead><tr><th scope="col"></th><th scope="col" class="th-comp__n">{{ section.settings.col_1 }}</th><th scope="col">{{ section.settings.col_2 }}</th></tr></thead>
      <tbody>
        {%- for block in section.blocks -%}
          <tr {{ block.shopify_attributes }}><th scope="row">{{ block.settings.etiqueta }}</th><td class="th-comp__n"><span class="th-comp__si" aria-hidden="true">✓</span> {{ block.settings.nuestra }}</td><td>{%- if block.settings.otra != blank -%}<span class="th-comp__no" aria-hidden="true">✕</span> {{ block.settings.otra }}{%- else -%}—{%- endif -%}</td></tr>
        {%- endfor -%}
      </tbody>
    </table>
  </div>
</section>`
});

// 8. Cómo se usa
seccion({
  archivo: 'pasos', nombre: 'Helados · Pasos', raiz: 'th-pasos', pad: [40, 40, 56, 56], tam: { titulo: [28, 38], texto: [15, 16], boton: [17, 17], item: [20, 22] },
  colores: { fondo: '#E6F7F3', fondo_2: '#FFFFFF' },
  max: 6,
  settings: [{ type: 'text', id: 'eyebrow', label: 'Etiqueta', default: 'Así de fácil' },
    { type: 'inline_richtext', id: 'titulo', label: 'Título', default: 'Cómo se usa, <em>en 3 pasos</em>' },
    { type: 'text', id: 'texto_boton', label: 'Texto del botón', default: 'Quiero hacer helado en casa · $59.900' },
    ...accionSettings('ancla'),
    { type: 'text', id: 'riesgo', label: 'Texto bajo el botón', default: 'Pagas al recibir · Envío gratis' }],
  blocks: [{ type: 'paso', name: 'Paso', settings: [{ type: 'image_picker', id: 'imagen', label: 'Foto' }, { type: 'text', id: 'alt', label: 'Texto alternativo' }, { type: 'text', id: 'titulo', label: 'Título', default: 'Congélala' }, { type: 'text', id: 'texto', label: 'Texto', default: 'Deja la tabla en el congelador.' }] }],
  preset: [['Metiendo la tabla al congelador', 'Congélala', 'Deja la tabla en el congelador desde la noche anterior.'],
    ['Vertiendo la mezcla de leche y fresas sobre la tabla', 'Vierte la mezcla', 'Leche o yogur con la fruta que quieras, y extiéndela delgadita.'],
    ['Enrollando el helado con la espátula', 'Raspa y enrolla', 'Con la espátula forma los rollitos y sírvelos.']].map(([a, t, x]) => ({ type: 'paso', settings: { alt: a, titulo: t, texto: x } })),
  css: (R) => `  ${R} .th-pasos__lista{ display: grid !important; gap: 16px !important; margin: 24px 0 !important; padding: 0 !important; list-style: none !important; }
  ${R} .th-pasos__paso{ display: grid !important; grid-template-columns: 120px minmax(0,1fr) !important; gap: 14px !important; align-items: center !important; margin: 0 !important; }
  ${R} .th-pasos__paso img, ${R} .th-pasos__ph{ width: 120px !important; height: 120px !important; object-fit: cover !important; border-radius: 18px !important; }
  ${R} .th-pasos__ph{ border: 2px dashed var(--c-linea) !important; background: var(--c-tarjeta) !important; }
  ${R} .th-pasos__num{ display: inline-grid !important; place-items: center !important; width: 30px !important; height: 30px !important; margin-bottom: 6px !important; border-radius: 50% !important; background: var(--c-boton) !important; color: #FFFFFF !important; font-weight: 800 !important; }
  ${R} .th-pasos__paso h3{ margin: 0 !important; font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif !important; font-size: var(--t-item) !important; font-weight: 800 !important; line-height: 1.1 !important; }
  ${R} .th-pasos__paso p{ color: var(--c-texto-suave) !important; }
  @media screen and (min-width: 750px){
    ${R} .th-pasos__lista{ grid-template-columns: repeat(3, minmax(0,1fr)) !important; gap: 24px !important; }
    ${R} .th-pasos__paso{ grid-template-columns: 1fr !important; align-items: start !important; }
    ${R} .th-pasos__paso img, ${R} .th-pasos__ph{ width: 100% !important; height: auto !important; aspect-ratio: 1/1 !important; }
    ${R} .th__btn{ margin-inline: auto !important; }
  }`,
  html: `<section class="th-pasos th-pasos-{{ section.id }}" ${VAR}>
  <div class="th__wrap">
    {%- if section.settings.eyebrow != blank -%}<span class="th__eyebrow">{{ section.settings.eyebrow }}</span>{%- endif -%}
    <h2 class="th__h">{{ section.settings.titulo }}</h2>
    <ol class="th-pasos__lista">
      {%- for block in section.blocks -%}
        <li class="th-pasos__paso" {{ block.shopify_attributes }}>
          {%- if block.settings.imagen != blank -%}{{ block.settings.imagen | image_url: width: 600 | image_tag: widths: '240, 400, 600', sizes: '(min-width: 750px) 30vw, 120px', loading: 'lazy', alt: block.settings.alt }}{%- else -%}<div class="th-pasos__ph"></div>{%- endif -%}
          <div><span class="th-pasos__num">{{ forloop.index }}</span><h3>{{ block.settings.titulo }}</h3><p>{{ block.settings.texto }}</p></div>
        </li>
      {%- endfor -%}
    </ol>
    {%- if section.settings.texto_boton != blank -%}${boton()}<p class="th__riesgo">{{ section.settings.riesgo }}</p>{%- endif -%}
  </div>
</section>`,
  js: PEDIR_JS
});

// 9. Oferta por cantidad (cambia ?variant= para EasySell)
seccion({
  archivo: 'oferta', nombre: 'Helados · Ofertas', raiz: 'th-of', pad: [40, 40, 56, 56], tam: { titulo: [28, 38], texto: [17, 18], boton: [17, 17], precio: [24, 28] },
  max: 6,
  settings: [{ type: 'text', id: 'ancla_id', label: 'Ancla de esta sección', default: 'oferta' },
    { type: 'text', id: 'eyebrow', label: 'Etiqueta', default: 'Escoge tu oferta' },
    { type: 'inline_richtext', id: 'titulo', label: 'Título', default: 'Una para la casa, <em>otra para regalar</em>' },
    { type: 'range', id: 'inicial', label: 'Oferta marcada al entrar', min: 1, max: 6, step: 1, default: 2 },
    { type: 'checkbox', id: 'mostrar_ahorro', label: 'Mostrar precio por separado y ahorro', default: true },
    { type: 'text', id: 'texto_boton', label: 'Texto del botón', default: '✅ PEDIR [oferta] – [precio]', info: '[oferta] y [precio] se cambian por la oferta marcada' },
    { type: 'text', id: 'riesgo', label: 'Texto bajo el botón', default: 'El color (rosado o verde) depende de la disponibilidad' }],
  blocks: [{ type: 'oferta', name: 'Oferta', settings: [{ type: 'range', id: 'variante', label: 'Variante del producto (1ª, 2ª…)', min: 1, max: 6, step: 1, default: 1 },
    { type: 'text', id: 'titulo', label: 'Título', default: '1 tabla' }, { type: 'text', id: 'detalle', label: 'Detalle', default: 'Tabla + 2 espátulas' },
    { type: 'text', id: 'badge', label: 'Etiqueta destacada' }] }],
  preset: [[1, '1 tabla', 'Tabla + 2 espátulas', ''], [2, '2 tablas', 'Una para la casa y otra para regalar', 'MÁS VENDIDO'], [3, '3 tablas', 'Para la familia', '']]
    .map(([v, t, d, b]) => ({ type: 'oferta', settings: { variante: v, titulo: t, detalle: d, badge: b } })),
  css: (R) => `  ${R} .th-of__lista{ display: grid !important; gap: 14px !important; margin-top: 24px !important; }
  ${R} .th-of__op{ position: relative !important; display: grid !important; grid-template-columns: 24px minmax(0,1fr) auto !important; gap: 12px !important; align-items: center !important; width: 100% !important; margin: 0 !important; padding: 16px !important; border-radius: 18px !important; background: var(--c-tarjeta) !important; border: 2px solid var(--c-linea) !important; text-align: left !important; font-family: "Manrope", system-ui, -apple-system, "Segoe UI", sans-serif !important; font-size: var(--t-texto) !important; color: var(--c-texto) !important; cursor: pointer !important; line-height: 1.3 !important; }
  ${R} .th-of__radio{ width: 22px !important; height: 22px !important; border-radius: 50% !important; border: 2px solid var(--c-linea) !important; }
  ${R} .th-of__op[aria-checked="true"]{ border-color: var(--c-boton) !important; background: #FFF6EC !important; box-shadow: 0 0 0 4px color-mix(in srgb, var(--c-boton) 18%, transparent) !important; }
  ${R} .th-of__op[aria-checked="true"] .th-of__radio{ border: 7px solid var(--c-boton) !important; }
  ${R} .th-of__t{ display: block !important; font-size: 18px !important; font-weight: 800 !important; }
  ${R} .th-of__d{ display: block !important; font-size: 14px !important; color: var(--c-texto-suave) !important; }
  ${R} .th-of__p{ text-align: right !important; }
  ${R} .th-of__p b{ display: block !important; font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif !important; font-size: var(--t-precio) !important; font-weight: 800 !important; line-height: 1 !important; }
  ${R} .th-of__p s{ font-size: 13px !important; color: var(--c-texto-suave) !important; }
  ${R} .th-of__ahorro{ display: inline-block !important; margin-top: 4px !important; padding: 2px 8px !important; border-radius: 999px !important; background: var(--c-menta-suave) !important; color: var(--c-menta) !important; font-size: 12px !important; font-weight: 800 !important; white-space: nowrap !important; }
  ${R} .th-of__badge{ position: absolute !important; top: -12px !important; left: 16px !important; padding: 3px 12px !important; border-radius: 999px !important; background: var(--c-acento) !important; color: #FFFFFF !important; font-size: 12px !important; font-weight: 800 !important; letter-spacing: .03em !important; }
  ${R} .th__btn{ margin-top: 24px !important; }
  @media screen and (min-width: 750px){ ${R} .th-of__lista{ max-width: 640px !important; margin-inline: auto !important; } ${R} .th__btn{ margin-inline: auto !important; } ${R} .th-of__cab{ text-align: center !important; } }`,
  html: `{%- liquid
  assign v1 = product.variants.first
  assign unidad = v1.price
-%}
<section class="th-of th-of-{{ section.id }}" id="{{ section.settings.ancla_id }}" data-inicial="{{ section.settings.inicial }}" data-texto="{{ section.settings.texto_boton | escape }}" data-variante="{{ v1.id }}">
  <div class="th__wrap">
    <div class="th-of__cab">
      {%- if section.settings.eyebrow != blank -%}<span class="th__eyebrow">{{ section.settings.eyebrow }}</span>{%- endif -%}
      <h2 class="th__h">{{ section.settings.titulo }}</h2>
    </div>
    <div class="th-of__lista" role="radiogroup" aria-label="{{ section.settings.titulo | strip_html | escape }}">
      {%- for block in section.blocks -%}
        {%- assign i = block.settings.variante | minus: 1 -%}
        {%- assign v = product.variants[i] -%}
        {%- if v -%}
          {%- assign n = block.settings.variante -%}
          {%- assign lista = unidad | times: n -%}
          {%- assign ahorro = lista | minus: v.price -%}
          {%- assign cu = v.price | divided_by: n | divided_by: 100 | times: 100 -%}
          <button type="button" class="th-of__op" role="radio" aria-checked="false" data-v="{{ v.id }}" data-pos="{{ n }}" data-t="{{ block.settings.titulo | upcase | escape }}" data-p="{{ v.price | money_without_trailing_zeros | escape }}" {{ block.shopify_attributes }}>
            {%- if block.settings.badge != blank -%}<span class="th-of__badge">{{ block.settings.badge }}</span>{%- endif -%}
            <span class="th-of__radio" aria-hidden="true"></span>
            <span><span class="th-of__t">{{ block.settings.titulo }}</span><span class="th-of__d">{{ block.settings.detalle }}{% if n > 1 %} · {{ cu | money_without_trailing_zeros }} c/u{% endif %}</span></span>
            <span class="th-of__p">
              {%- if section.settings.mostrar_ahorro and ahorro > 0 -%}<s aria-label="Precio comprando por separado {{ lista | money_without_trailing_zeros }}">{{ lista | money_without_trailing_zeros }}</s>{%- endif -%}
              <b>{{ v.price | money_without_trailing_zeros }}</b>
              {%- if section.settings.mostrar_ahorro and ahorro > 0 -%}<span class="th-of__ahorro">Ahorras {{ ahorro | money_without_trailing_zeros }}</span>{%- endif -%}
            </span>
          </button>
        {%- endif -%}
      {%- endfor -%}
    </div>
    <a class="th__btn" href="#" data-pedir="" data-of-btn>{{ section.settings.texto_boton }}</a>
    {%- if section.settings.riesgo != blank -%}<p class="th__riesgo">{{ section.settings.riesgo }}</p>{%- endif -%}
  </div>
</section>`,
  js: `${PEDIR_JS}
    var ops = root.querySelectorAll('[data-v]'), btn = root.querySelector('[data-of-btn]');
    if (!ops.length) return;
    function marcar(op, url){
      ops.forEach(function(o){ o.setAttribute('aria-checked', o === op ? 'true' : 'false'); });
      if (btn) btn.textContent = root.dataset.texto.replace('[oferta]', op.dataset.t).replace('[precio]', op.dataset.p);
      if (url){ var u = new URL(location.href); u.searchParams.set('variant', op.dataset.v); history.replaceState(history.state, '', u.toString()); }
    }
    var actual = new URL(location.href).searchParams.get('variant'), ini = null;
    ops.forEach(function(o){ if (actual && o.dataset.v === actual) ini = o; });
    if (!ini) ops.forEach(function(o){ if (!ini && o.dataset.pos === root.dataset.inicial) ini = o; });
    marcar(ini || ops[0], true);
    root.addEventListener('click', function(e){ var o = e.target.closest('[data-v]'); if (o) marcar(o, true); });`
});

// 10. Garantía
seccion({
  archivo: 'garantia', nombre: 'Helados · Garantía', raiz: 'th-gar', pad: [40, 40, 56, 56], tam: { titulo: [28, 38], texto: [15, 16], boton: [17, 17], item: [18, 19] },
  colores: { fondo: '#0F223B', fondo_2: '#16355C', texto: '#FFFFFF', acento: '#FFB547' },
  max: 6,
  settings: [{ type: 'inline_richtext', id: 'titulo', label: 'Título', default: 'Compra <em>sin miedo</em>' },
    { type: 'text', id: 'texto_whatsapp', label: 'Texto del botón de WhatsApp', default: 'Escríbenos por WhatsApp' },
    { type: 'text', id: 'whatsapp', label: 'Número de WhatsApp', default: '573232552543', info: 'Con indicativo, sin + ni espacios' },
    { type: 'text', id: 'mensaje', label: 'Mensaje inicial', default: 'Hola, quiero información de la tabla para hacer helados' },
    { type: 'color', id: 'color_whatsapp', label: 'Color de WhatsApp', default: '#25D366' }],
  blocks: [{ type: 'item', name: 'Garantía', settings: [iconoSetting('billete'), { type: 'text', id: 'titulo', label: 'Título', default: 'Pagas cuando te llega' }, { type: 'text', id: 'texto', label: 'Texto', default: 'No pagas nada por adelantado.' }] }],
  preset: [['billete', 'Pagas cuando te llega', 'No pagas nada por adelantado. Pagas en efectivo al recibir.'],
    ['escudo', 'Cambio por defecto de fábrica', 'Si llega con un defecto de fábrica, te lo cambiamos.'],
    ['camion', 'Entrega rápida', 'Ciudades principales: 2 a 3 días hábiles. Resto del país: 3 a 6 días hábiles.']].map(([i, t, x]) => ({ type: 'item', settings: { icono: i, titulo: t, texto: x } })),
  css: (R) => `  ${R}{ background: linear-gradient(160deg, var(--c-fondo), var(--c-fondo-2)) !important; }
  ${R} .th-gar__lista{ display: grid !important; gap: 12px !important; margin: 24px 0 !important; padding: 0 !important; list-style: none !important; }
  ${R} .th-gar__lista li{ display: grid !important; grid-template-columns: 40px minmax(0,1fr) !important; gap: 12px !important; align-items: start !important; margin: 0 !important; }
  ${R} .th-gar__lista svg{ width: 32px !important; height: 32px !important; color: var(--c-acento) !important; }
  ${R} .th-gar__lista b{ display: block !important; font-size: var(--t-item) !important; font-weight: 800 !important; }
  ${R} .th-gar__lista span{ color: color-mix(in srgb, #FFFFFF 78%, transparent) !important; }
  ${R} .th-gar__wa{ display: flex !important; align-items: center !important; justify-content: center !important; gap: 10px !important; width: 100% !important; min-height: 54px !important; border-radius: 999px !important; background: {{ section.settings.color_whatsapp }} !important; color: #FFFFFF !important; font-size: var(--t-boton) !important; font-weight: 800 !important; text-decoration: none !important; }
  ${R} .th-gar__wa svg{ width: 24px !important; height: 24px !important; }
  @media screen and (min-width: 750px){ ${R} .th-gar__lista{ grid-template-columns: repeat(3, minmax(0,1fr)) !important; gap: 24px !important; } ${R} .th-gar__wa{ width: auto !important; min-width: 320px !important; padding-inline: 24px !important; display: inline-flex !important; } }`,
  html: `<section class="th-gar th-gar-{{ section.id }}">
  <div class="th__wrap">
    <h2 class="th__h">{{ section.settings.titulo }}</h2>
    <ul class="th-gar__lista">
      {%- for block in section.blocks -%}
        <li {{ block.shopify_attributes }}>${icono('block.settings.icono')}<div><b>{{ block.settings.titulo }}</b><span>{{ block.settings.texto }}</span></div></li>
      {%- endfor -%}
    </ul>
    {%- if section.settings.whatsapp != blank -%}
      <a class="th-gar__wa" href="https://wa.me/{{ section.settings.whatsapp }}?text={{ section.settings.mensaje | url_encode }}" target="_blank" rel="noopener">${WA}{{ section.settings.texto_whatsapp }}</a>
    {%- endif -%}
  </div>
</section>`
});

// 11. Pedido (reemplaza el formulario propio: abre EasySell)
seccion({
  archivo: 'pedido', nombre: 'Helados · Pedido', raiz: 'th-ped', pad: [40, 40, 56, 56], tam: { titulo: [28, 38], texto: [17, 19], boton: [17, 17] },
  colores: { fondo: '#F5F9F8', fondo_2: '#F5F9F8' },
  settings: [{ type: 'text', id: 'ancla_id', label: 'Ancla de esta sección', default: 'pedido' },
    { type: 'text', id: 'eyebrow', label: 'Etiqueta', default: 'Último paso' },
    { type: 'inline_richtext', id: 'titulo', label: 'Título', default: 'Haz tu pedido, <em>pagas al recibir</em>' },
    { type: 'text', id: 'texto', label: 'Texto', default: 'Solo tus datos de entrega. No pagas nada ahora.' },
    { type: 'text', id: 'texto_boton', label: 'Texto del botón', default: 'CONFIRMAR PEDIDO – PAGO AL RECIBIR' },
    ...accionSettings('formulario'),
    { type: 'text', id: 'nota', label: 'Nota bajo el botón', default: 'Envío gratis · Te escribimos por WhatsApp para confirmar' }],
  css: (R) => `  ${R} .th-ped__caja{ margin-top: 24px !important; padding: 24px 16px !important; border-radius: 18px !important; background: var(--c-tarjeta) !important; border: 1px solid var(--c-linea) !important; box-shadow: 0 18px 40px -28px rgba(16,36,63,.25) !important; text-align: center !important; }
  ${R} .th-ped__txt{ margin-bottom: 16px !important; }
  ${R} .th-ped__cab{ text-align: center !important; }
  @media screen and (min-width: 750px){ ${R} .th-ped__caja{ max-width: 560px !important; margin-inline: auto !important; padding: 32px !important; } ${R} .th__btn{ min-width: 0 !important; width: 100% !important; } }`,
  html: `<section class="th-ped th-ped-{{ section.id }}" id="{{ section.settings.ancla_id }}" ${VAR}>
  <div class="th__wrap">
    <div class="th-ped__cab">
      {%- if section.settings.eyebrow != blank -%}<span class="th__eyebrow">{{ section.settings.eyebrow }}</span>{%- endif -%}
      <h2 class="th__h">{{ section.settings.titulo }}</h2>
    </div>
    <div class="th-ped__caja">
      <p class="th__lead th-ped__txt">{{ section.settings.texto }}</p>
      ${boton()}
      <p class="th__riesgo">{{ section.settings.nota }}</p>
    </div>
  </div>
</section>`,
  js: PEDIR_JS
});

// 12. Preguntas frecuentes
seccion({
  archivo: 'faq', nombre: 'Helados · Preguntas', raiz: 'th-faq', pad: [40, 56, 56, 88], tam: { titulo: [28, 38], texto: [16, 17] }, sinBoton: true,
  max: 12,
  settings: [{ type: 'text', id: 'eyebrow', label: 'Etiqueta', default: 'Preguntas frecuentes' },
    { type: 'inline_richtext', id: 'titulo', label: 'Título', default: 'Lo que más <em>nos preguntan</em>' },
    { type: 'checkbox', id: 'primera_abierta', label: 'Primera pregunta abierta', default: false },
    { type: 'text', id: 'pie', label: 'Texto al final', default: 'Tovelya · Pago contra entrega en Colombia' }],
  blocks: [{ type: 'pregunta', name: 'Pregunta', settings: [{ type: 'text', id: 'pregunta', label: 'Pregunta', default: '¿Cómo pago?' }, { type: 'richtext', id: 'respuesta', label: 'Respuesta', default: '<p>En efectivo, al recibir.</p>' }] }],
  preset: [['¿Cómo pago?', 'En efectivo, cuando el transportador te entrega el pedido. No pagas nada por adelantado.'],
    ['¿Cuánto tarda?', 'En ciudades principales, de 2 a 3 días hábiles. En el resto del país, de 3 a 6 días hábiles. Antes de enviarlo te escribimos por WhatsApp.'],
    ['¿Para qué edad es?', 'La pueden usar niños desde que puedan manejar una espátula, siempre con un adulto cerca. Los grandes también la disfrutan.'],
    ['¿Necesita pilas o electricidad?', 'No. Funciona con frío: la dejas en el congelador y cuando está bien fría ya puedes hacer el helado.'],
    ['¿Qué color me llega?', 'Viene en rosado o verde, según la disponibilidad del día. Si tienes preferencia, dínoslo por WhatsApp y te contamos.'],
    ['¿Y si llega dañada?', 'Si llega con un defecto de fábrica, te la cambiamos. Escríbenos por WhatsApp con una foto.']].map(([q, a]) => ({ type: 'pregunta', settings: { pregunta: q, respuesta: `<p>${a}</p>` } })),
  css: (R) => `  ${R} .th-faq__lista{ display: grid !important; gap: 10px !important; margin-top: 24px !important; }
  ${R} .th-faq__lista details{ border-radius: 12px !important; background: var(--c-tarjeta) !important; border: 1px solid var(--c-linea) !important; }
  ${R} .th-faq__lista summary{ display: flex !important; justify-content: space-between !important; gap: 12px !important; min-height: 44px !important; padding: 16px !important; font-weight: 800 !important; cursor: pointer !important; list-style: none !important; }
  ${R} .th-faq__lista summary::-webkit-details-marker{ display: none !important; }
  ${R} .th-faq__lista summary::after{ content: "+" !important; font-size: 22px !important; line-height: 1 !important; color: var(--c-acento) !important; }
  ${R} .th-faq__lista details[open] summary::after{ content: "–" !important; }
  ${R} .th-faq__r{ padding: 0 16px 16px !important; color: var(--c-texto-suave) !important; }
  ${R} .th-faq__pie{ margin-top: 32px !important; text-align: center !important; font-size: 13px !important; color: var(--c-texto-suave) !important; }
  @media screen and (min-width: 750px){ ${R} .th-faq__lista{ max-width: 760px !important; } }`,
  html: `<section class="th-faq th-faq-{{ section.id }}">
  <div class="th__wrap">
    {%- if section.settings.eyebrow != blank -%}<span class="th__eyebrow">{{ section.settings.eyebrow }}</span>{%- endif -%}
    <h2 class="th__h">{{ section.settings.titulo }}</h2>
    <div class="th-faq__lista">
      {%- for block in section.blocks -%}
        <details {{ block.shopify_attributes }}{% if forloop.first and section.settings.primera_abierta %} open{% endif %}><summary>{{ block.settings.pregunta }}</summary><div class="th-faq__r">{{ block.settings.respuesta }}</div></details>
      {%- endfor -%}
    </div>
    {%- if section.settings.pie != blank -%}<p class="th-faq__pie">{{ section.settings.pie }}</p>{%- endif -%}
  </div>
</section>`
});

// 13. Barra fija abajo + WhatsApp flotante
seccion({
  archivo: 'barra', nombre: 'Helados · Barra fija', raiz: 'th-bar', pad: [0, 0, 0, 0], tam: { boton: [16, 16] },
  settings: [{ type: 'text', id: 'texto_boton', label: 'Texto del botón', default: '✅ PEDIR AHORA – PAGO AL RECIBIR' },
    ...accionSettings('formulario'),
    { type: 'range', id: 'umbral', label: 'Aparece después de bajar', min: 0.5, max: 3, step: 0.1, unit: '×', default: 1.2, info: 'Veces el alto de la pantalla' },
    { type: 'text', id: 'ocultar_en', label: 'Se esconde sobre la sección con ancla', default: 'oferta' },
    { type: 'checkbox', id: 'mostrar_whatsapp', label: 'Botón flotante de WhatsApp', default: true },
    { type: 'text', id: 'whatsapp', label: 'Número de WhatsApp', default: '573232552543' },
    { type: 'text', id: 'mensaje', label: 'Mensaje inicial', default: 'Hola, quiero información de la tabla para hacer helados' },
    { type: 'text', id: 'etiqueta_whatsapp', label: 'Etiqueta accesible de WhatsApp', default: 'Escríbenos por WhatsApp' },
    { type: 'color', id: 'color_whatsapp', label: 'Color de WhatsApp', default: '#25D366' }],
  css: (R) => `  ${R}{ padding: 0 !important; background: none !important; }
  ${R} .th-bar__b{ position: fixed !important; inset-inline: 0 !important; bottom: 0 !important; z-index: 60 !important; display: none !important; align-items: center !important; gap: 10px !important; padding: 10px 14px calc(10px + env(safe-area-inset-bottom)) !important; background: var(--c-tarjeta) !important; border-top: 1px solid var(--c-linea) !important; box-shadow: 0 -6px 24px rgba(16,36,63,.1) !important; transform: translateY(110%) !important; visibility: hidden !important; transition: transform 280ms cubic-bezier(.22,.8,.35,1), visibility 0s 280ms !important; }
  ${R} .th-bar__b.mostrar{ transform: translateY(0) !important; visibility: visible !important; transition: transform 280ms cubic-bezier(.22,.8,.35,1) !important; }
  ${R} .th-bar__b .th__btn{ min-height: 52px !important; }
  ${R} .th-bar__wa{ position: fixed !important; right: 14px !important; bottom: 96px !important; z-index: 65 !important; display: grid !important; place-items: center !important; width: 56px !important; height: 56px !important; border-radius: 50% !important; background: {{ section.settings.color_whatsapp }} !important; color: #FFFFFF !important; box-shadow: 0 8px 22px rgba(0,0,0,.2) !important; }
  ${R} .th-bar__wa svg{ width: 30px !important; height: 30px !important; }
  @media screen and (max-width: 749px){ ${R} .th-bar__b{ display: flex !important; } ${R} .th-bar__espacio{ height: 78px !important; } }
  @media screen and (min-width: 750px){ ${R} .th-bar__wa{ bottom: 24px !important; } }`,
  html: `<div class="th-bar th-bar-{{ section.id }}" data-umbral="{{ section.settings.umbral }}" data-ocultar="{{ section.settings.ocultar_en }}" ${VAR}>
  <div class="th-bar__espacio"></div>
  <div class="th-bar__b" aria-label="{{ section.settings.texto_boton | escape }}">${boton()}</div>
  {%- if section.settings.mostrar_whatsapp and section.settings.whatsapp != blank -%}
    <a class="th-bar__wa" href="https://wa.me/{{ section.settings.whatsapp }}?text={{ section.settings.mensaje | url_encode }}" target="_blank" rel="noopener" aria-label="{{ section.settings.etiqueta_whatsapp | escape }}">${WA}</a>
  {%- endif -%}
</div>`,
  js: `${PEDIR_JS}
    var barra = root.querySelector('.th-bar__b'), a = barra && barra.querySelector('a');
    if (!barra) return;
    var umbral = parseFloat(root.dataset.umbral) || 1.2, visible = null;
    function revisar(){
      var z = root.dataset.ocultar ? document.getElementById(root.dataset.ocultar) : null, encima = false;
      if (z){ var r = z.getBoundingClientRect(); encima = r.top < innerHeight && r.bottom > 0; }
      var ver = scrollY > umbral * innerHeight && !encima;
      if (ver !== visible){ visible = ver; barra.classList.toggle('mostrar', ver); if (a) a.tabIndex = ver ? 0 : -1; }
    }
    addEventListener('scroll', revisar, { passive: true }); addEventListener('resize', revisar); revisar();`
});
console.log('ok');
