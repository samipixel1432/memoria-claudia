// Plantilla product.tabla-helados v2 (2026-12-15): Samuel pidió el formato del cepillo (el que más le convierte):
// fotos deslizables arriba, selector de 1/2/3 tablas, confianza, 10 banners con un botón cada 2, formulario, cierre y barra.
// Versión mezcla (2026-12-15, Samuel: "haz una combinación entre ambas... la landing se acaba de una"): entre cada grupo de 2 banners
// van las secciones de texto de la v1 (problema, beneficios, fotos, comparación, garantía y preguntas) con colores de Tovelya.
// Sin topbar ni cabecera propias (Samuel, 2026-12-15: le gusta más el encabezado normal de la tienda, con la canasta).
// OJO: la sección tovelya-cepillo-v2-topbar ESCONDE el encabezado del tema; por eso no va.
// Reemplaza la v1 rosada (secciones tovelya-helados-*, que siguen en el tema sin usarse). Uso: node plantilla-tabla-helados-v2.mjs <salida.json>
import { writeFileSync } from 'node:fs';
const img = (f) => `shopify://shop_images/tovelya-helados-${f}.jpg`;
const P = '$79.900', V = '52563322011895';
const PACKS = '1 por $79.900 · 2 por $129.900 · 3 por $179.900';
const banner = (f, alt) => ({ type: 'imagen', settings: { imagen: img(f), alt } });
const boton = (texto, nota) => ({ type: 'boton', settings: { texto, precio: 'desde ' + P, nota, enlace: '#cantidad' } });
const B = {
  img_1: banner('b1-hero', 'Helado en rollitos hecho en casa'),
  img_2: banner('b2-ninos', 'Los niños lo hacen solos'),
  btn_1: boton('Lo quiero', 'Pagas al recibir · Envío gratis'),
  img_3: banner('b3-sabores', 'Fresa, mango o chocolate'),
  img_4: banner('b4-incluye', 'Lo que recibes: tabla y 2 espátulas, sin cables ni pilas, rosado o verde según haya'),
  btn_2: boton('Pedir mi tabla', 'No pagas nada ahora'),
  img_5: banner('b5-pasos', 'Cómo se usa en 3 pasos: congélala, vierte la mezcla, raspa y enrolla'),
  img_6: banner('b6-yogur', 'Yogur congelado con frutas'),
  btn_3: boton('Lo quiero', 'Pagas al recibir · Envío gratis'),
  img_7: banner('b7-servir', 'Hecho por ellos y para ellos'),
  img_8: banner('b8-verde', 'Rosado o verde, según haya'),
  btn_4: boton('Pedir mi tabla', 'No pagas nada ahora'),
  img_9: banner('b9-packs', 'Packs: 1 tabla $79.900, 2 tablas $129.900, 3 tablas $179.900'),
  img_10: banner('b10-pago', 'No pagas nada hasta recibirlo'),
  btn_5: boton('Elegir cuántas', 'Pagas al recibir · Envío gratis · Te confirmamos por WhatsApp')
};
const clip = (f, nombre, detalle) => ({ type: 'clip', settings: { video: `shopify://files/videos/${f}`, nombre, detalle, sonido: false } });
const grupo = (ids) => ({ type: 'tovelya-imagenes', blocks: Object.fromEntries(ids.map((k) => [k, B[k]])), block_order: ids,
  settings: { color_fondo: '#F5F9F8', color_cta_texto: '#0F223B', color_nota: '#52637A' } });
const t = {
  sections: {
    anuncio: { type: 'tovelya-barra-anuncio', blocks: {
      a1: { type: 'mensaje', settings: { texto: '<strong>No pagas nada ahora</strong> · Pagas cuando te llega', solo_escritorio: false } },
      a2: { type: 'mensaje', settings: { texto: 'Envíos rápidos y confiables', solo_escritorio: false } },
      a3: { type: 'mensaje', settings: { texto: 'Envío gratis a toda Colombia', solo_escritorio: true } },
      a4: { type: 'mensaje', settings: { texto: 'Confirmamos tu pedido por WhatsApp', solo_escritorio: true } } }, block_order: ['a1', 'a2', 'a3', 'a4'], settings: {} },
    topbar: { type: 'tovelya-cepillo-v2-topbar', blocks: {
      t1: { type: 'mensaje', settings: { texto: '🎄 <strong>Llega antes del 24</strong> · Pide hasta el 18 de diciembre', solo_escritorio: false } },
      t2: { type: 'mensaje', settings: { texto: 'No pagas nada ahora · Pagas cuando te llega', solo_escritorio: true } },
      t3: { type: 'mensaje', settings: { texto: 'Confirmamos tu pedido por WhatsApp', solo_escritorio: true } } }, block_order: ['t1', 't2', 't3'], settings: {} },
    cabecera: { type: 'tovelya-cepillo-v2-cabecera', settings: { logo: 'shopify://shop_images/tovelya-logo-horizontal.png', tamano_logo: 32, tamano_logo_movil: 28, texto_boton: 'Pedir', precio_boton: P, variant_id: V, url_boton: '#cantidad', color_fondo: '#FFFFFF' } },
    hero: { type: 'tovelya-cepillo-v2-hero', blocks: {
      h1: { type: 'check', settings: { texto: 'Helado en rollitos en pocos minutos' } },
      h2: { type: 'check', settings: { texto: 'Sin cables ni pilas: va al congelador' } },
      h3: { type: 'check', settings: { texto: 'Viene en rosado o en verde' } } }, block_order: ['h1', 'h2', 'h3'],
      settings: { carrusel: true, etiqueta_carrusel: 'Fotos de la tabla para hacer helados',
        imagen: img('hero'), miniatura_1: img('real'), miniatura_2: img('verde'), miniatura_3: img('rollos'),
        miniatura_4: img('hermanos'), miniatura_5: img('sabores'), miniatura_6: img('yogur'),
        eyebrow: 'Tabla para hacer helados · Rosado o verde', titulo: 'Helado en rollitos <em>hecho en casa</em>', mostrar_valoracion: false,
        etiqueta_ahorro: '', etiqueta_confianza: 'Pagas al recibir',
        entradilla: 'Viene en rosado o en verde, con 2 espátulas. La congelas, viertes leche o yogur con fruta y la enrollas. Un plan de tarde con los niños.',
        precio: P, precio_anterior: '', aria_precio_anterior: '', ahorro: '', nota_precio: PACKS,
        texto_boton: 'Pedir contra entrega', precio_boton: '', variant_id: V, url_boton: '#cantidad', texto_boton_2: '',
        riesgo_1: 'Pagas al recibir', riesgo_2: 'Envío gratis a toda Colombia', riesgo_3: 'Llega antes del 24 de diciembre', metodos_pago: 'Contraentrega, Efectivo',
        tamano_titulo: 56, tamano_titulo_movil: 34 } },
    cantidad: { type: 'tovelya-packs', blocks: {
      k1: { type: 'oferta', settings: { variante: 1, imagen: img('pack-1').replace('.jpg', '.png'), titulo: '1 tabla', detalle: 'Para empezar la diversión 🍦', badge: '✅ Envío gratis', color_badge: '#0EA5E9' } },
      k2: { type: 'oferta', settings: { variante: 2, imagen: img('pack-2').replace('.jpg', '.png'), titulo: '2 tablas', detalle: 'Para hermanos y primos', badge: '🔥 Más elegida', color_badge: '#E8507A' } },
      k3: { type: 'oferta', settings: { variante: 3, imagen: img('pack-3').replace('.jpg', '.png'), titulo: '3 tablas', detalle: 'Para toda la familia o regalar', badge: '🎁 Mejor precio', color_badge: '#7C3AED' } } },
      block_order: ['k1', 'k2', 'k3'],
      settings: { ancla: 'cantidad', titulo: '¿Cuántas tablas quieres?', inicial: 2, fecha_limite: '2026-12-18T23:59:00-05:00',
        urgencia: '🎄 Pide antes de que se acabe el tiempo y te llega antes del 24',
        texto_boton: '✅ Pedir [oferta] · [precio]', nota: 'No pagas nada ahora · Pagas en efectivo al recibir',
        sellos: '🚚 Envío gratis | ⚡ Envíos rápidos y confiables | 💬 Confirmamos por WhatsApp' } },
    confianza: { type: 'tovelya-cepillo-v2-confianza', blocks: {
      c1: { type: 'item', settings: { icono: 'billete', titulo: 'Pago al recibir', subtitulo: 'Cero pago adelantado' } },
      c2: { type: 'item', settings: { icono: 'camion', titulo: 'Envío gratis', subtitulo: 'A toda Colombia' } },
      c3: { type: 'item', settings: { icono: 'chat', titulo: 'Te confirmamos', subtitulo: 'Por WhatsApp antes de enviar' } },
      c4: { type: 'item', settings: { icono: 'escudo', titulo: 'Compra respaldada', subtitulo: 'Según nuestras políticas' } } }, block_order: ['c1', 'c2', 'c3', 'c4'], settings: {} },
    videos: { type: 'tovelya-cepillo-v2-encasa', blocks: {
      v1: clip('tovelya-helados-video-rosada.mp4', 'Así se hacen', 'Vierte, raspa y enrolla'),
      v2: clip('tovelya-helados-video-sabores.mp4', 'Con fruta', 'Banano, moras o lo que haya'),
      v3: clip('tovelya-helados-video-rollos.mp4', 'Rollitos perfectos', 'Vainilla con galleta'),
      v4: clip('tovelya-helados-video-regalo.mp4', 'Regalo de Navidad', 'Uno que sí se usa') },
      block_order: ['v1', 'v2', 'v3', 'v4'],
      settings: { eyebrow: 'Míralo en video', titulo: 'Así se hace <em>el helado en rollitos</em>', entradilla: 'Videos de la tabla en uso.',
        etiqueta_carrusel: 'Videos de la tabla para hacer helados', reproducir_todos: true, mostrar_barra: false,
        ancho_tarjeta: 220, ancho_tarjeta_movil: 168, padding_superior_movil: 48, padding_inferior_movil: 48 } },
    img_a: grupo(['img_1', 'img_2', 'btn_1']),
    problema: { type: 'tovelya-helados-problema', blocks: {
      p1: { type: 'punto', settings: { texto: 'Todas las tardes lo mismo, y un helado por niño en la tienda ya no sale barato.' } },
      p2: { type: 'punto', settings: { texto: 'Los niños se aburren en la casa y terminan otra vez pegados al celular.' } },
      p3: { type: 'punto', settings: { texto: 'Y uno quisiera saber qué es lo que se están comiendo.' } } }, block_order: ['p1', 'p2', 'p3'], settings: {} },
    solucion: { type: 'tovelya-helados-solucion', blocks: {
      s1: { type: 'beneficio', settings: { icono: 'reloj', titulo: 'Listo en minutos', texto: 'Viertes la mezcla, la extiendes y en poco tiempo ya la estás enrollando.' } },
      s2: { type: 'beneficio', settings: { icono: 'fresa', titulo: 'Tú escoges qué le pones', texto: 'Leche, yogur, fresas, banano, mango o chocolate: lo que haya en la nevera.' } },
      s3: { type: 'beneficio', settings: { icono: 'familia', titulo: 'Un plan de tarde con los niños', texto: 'Ellos raspan y enrollan con sus espátulas. Se divierten y se lo comen.' } },
      s4: { type: 'beneficio', settings: { icono: 'copo', titulo: 'Sin cables ni pilas', texto: 'No es eléctrica: la dejas en el congelador y queda lista para usar.' } } }, block_order: ['s1', 's2', 's3', 's4'], settings: {} },
    img_b: grupo(['img_3', 'img_4', 'btn_2']),
    demo: { type: 'tovelya-helados-demo', blocks: Object.fromEntries([
      ['real', 'La tabla rosada con sus 2 espátulas, foto real del producto', 'Foto real: tabla + 2 espátulas'],
      ['rollos', 'Vaso con rollitos de helado de fresa y vainilla', 'Rollitos de fresa y vainilla'],
      ['sabores', 'Tres sabores de helado en rollitos con frutas', 'Fresa, chocolate y mango'],
      ['hermanos', 'Dos hermanos haciendo helado juntos', 'Los niños los hacen solos'],
      ['servir', 'Niños comiendo sus rollitos de helado', 'Y después, a comérselos'],
      ['yogur', 'Yogur congelado con frutas hecho en la tabla', 'También: yogur congelado con frutas'],
      ['mesa', 'Mamá mostrando la tabla', 'Se guarda en el congelador'],
      ['verde', 'La tabla en color verde', 'Viene en rosado o verde']
    ].map(([f, alt, texto], i) => [`d${i + 1}`, { type: 'foto', settings: { imagen: img(f), alt, texto } }])), block_order: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8'], settings: {} },
    img_c: grupo(['img_5', 'img_6', 'btn_3']),
    compara: { type: 'tovelya-helados-compara', blocks: {
      c1: { type: 'fila', settings: { etiqueta: 'Qué lleva', nuestra: 'Lo que tú le pongas', otra: 'Lo que traiga' } },
      c2: { type: 'fila', settings: { etiqueta: 'Cuánto pagas', nuestra: 'Una sola vez, y la usas todo el año', otra: 'Cada vez que se antoja' } },
      c3: { type: 'fila', settings: { etiqueta: 'Los niños', nuestra: 'Lo hacen ellos y se divierten', otra: 'Solo se lo comen' } },
      c4: { type: 'fila', settings: { etiqueta: 'Pantallas', nuestra: 'Un rato lejos del celular', otra: '' } } }, block_order: ['c1', 'c2', 'c3', 'c4'], settings: {} },
    img_d: grupo(['img_7', 'img_8', 'btn_4']),
    garantia: { type: 'tovelya-helados-garantia', blocks: {
      g1: { type: 'item', settings: { icono: 'billete', titulo: 'Pagas cuando te llega', texto: 'No pagas nada por adelantado. Pagas en efectivo al recibir.' } },
      g2: { type: 'item', settings: { icono: 'escudo', titulo: 'Cambio por defecto de fábrica', texto: 'Si llega con un defecto de fábrica, te lo cambiamos.' } },
      g3: { type: 'item', settings: { icono: 'camion', titulo: 'Entrega rápida', texto: 'Ciudades principales: 2 a 3 días hábiles. Resto del país: 3 a 6 días hábiles.' } } }, block_order: ['g1', 'g2', 'g3'], settings: {} },
    img_e: grupo(['img_9', 'img_10', 'btn_5']),
    faq: { type: 'tovelya-helados-faq', blocks: Object.fromEntries([
      ['¿Cómo pago?', 'En efectivo, cuando el transportador te entrega el pedido. No pagas nada por adelantado.'],
      ['¿Cuánto tarda?', 'En ciudades principales, de 2 a 3 días hábiles. En el resto del país, de 3 a 6 días hábiles. Antes de enviarlo te escribimos por WhatsApp.'],
      ['¿Para qué edad es?', 'La pueden usar niños desde que puedan manejar una espátula, siempre con un adulto cerca. Los grandes también la disfrutan.'],
      ['¿Necesita pilas o electricidad?', 'No. Funciona con frío: la dejas en el congelador y cuando está bien fría ya puedes hacer el helado.'],
      ['¿Qué color me llega?', 'Viene en rosado o verde, según la disponibilidad del día. Si tienes preferencia, dínoslo por WhatsApp y te contamos.'],
      ['¿Y si llega dañada?', 'Si llega con un defecto de fábrica, te la cambiamos. Escríbenos por WhatsApp con una foto.']
    ].map(([q, a], i) => [`f${i + 1}`, { type: 'pregunta', settings: { pregunta: q, respuesta: `<p>${a}</p>` } }])), block_order: ['f1', 'f2', 'f3', 'f4', 'f5', 'f6'], settings: { pie: '', padding_inferior_movil: 40, padding_inferior: 56 } },
    pedido: { type: 'tovelya-cepillo-v2-pedido', settings: { eyebrow: 'No pagas nada ahora', titulo: 'Pídela hoy y págala cuando llegue', texto: 'Solo tu nombre, celular y dirección. Te escribimos por WhatsApp para confirmar antes de enviarla y pagas en efectivo cuando la tengas en la mano.', texto_boton: 'Pedir contra entrega' } },
    ctafinal: { type: 'tovelya-cepillo-v2-ctafinal', settings: { eyebrow: 'Pide hasta el 18 de diciembre · Llega antes del 24', titulo: 'Helado en casa <em>con los niños</em>', precio: P, precio_anterior: '', aria_precio_anterior: '', ahorro: '', nota_precio: PACKS, texto_boton: 'Elegir cuántas', precio_boton: '', variant_id: V, url_boton: '#cantidad', riesgo_1: 'Pagas al recibir', riesgo_2: 'Envío gratis', riesgo_3: 'Confirmamos por WhatsApp', metodos_pago: 'Contraentrega, Efectivo' } },
    footer: { type: 'tovelya-cepillo-v2-footer', blocks: {
      f1: { type: 'enlace', settings: { texto: 'Privacidad', enlace: '/policies/privacy-policy' } },
      f2: { type: 'enlace', settings: { texto: 'Términos', enlace: '/policies/terms-of-service' } },
      f3: { type: 'enlace', settings: { texto: 'Garantía y devoluciones', enlace: '/policies/refund-policy' } } }, block_order: ['f1', 'f2', 'f3'], settings: { logo: 'shopify://shop_images/tovelya-logo-white.png' } },
    espera: { type: 'tovelya-espera', settings: { activa: false } },
    barracompra: { type: 'tovelya-cepillo-v2-barracompra', settings: { etiqueta: 'Desde · pagas al recibir', precio: P, precio_anterior: '', aria_precio_anterior: '', texto_boton: 'Elegir cuántas', variant_id: V, url_boton: '#cantidad' } }
  },
  order: ['anuncio', 'hero', 'cantidad', 'confianza', 'videos', 'img_a', 'problema', 'solucion', 'img_b', 'demo', 'img_c', 'compara', 'img_d', 'garantia', 'img_e', 'faq', 'pedido', 'ctafinal', 'footer', 'barracompra', 'espera']
};
writeFileSync(process.argv[2], JSON.stringify(t) + '\n');
