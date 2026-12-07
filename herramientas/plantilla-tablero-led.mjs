// Plantilla product.tablero-led (2026-12-07): tablero mágico LED para dibujar (Dropi 2239277).
// Estándar de Tovelya: fotos deslizables, selector de cantidad (1, 2 o 3 tableros), confianza, 10 banners con un botón
// cada 2, formulario, cierre y barra. Los botones bajan al selector (#cantidad); el selector cambia ?variant= para EasySell.
// Uso: node plantilla-tablero-led.mjs <salida.json>
import { writeFileSync } from 'node:fs';
const img = (f) => `shopify://shop_images/${f}`;
const P = '$59.900';
const V = '52392235565303';
const banner = (f, alt) => ({ type: 'imagen', settings: { imagen: img(f), alt } });
const boton = (texto, nota) => ({ type: 'boton', settings: { texto, precio: 'desde ' + P, nota, enlace: '#cantidad' } });
const PACKS = '1 por $59.900 · 2 por $89.900 · 3 por $119.900';
const t = {
  sections: {
    topbar: {
      type: 'tovelya-cepillo-v2-topbar',
      blocks: {
        t1: { type: 'mensaje', settings: { texto: '<strong>No pagas nada ahora</strong> · Pagas cuando te llega', solo_escritorio: false } },
        t2: { type: 'mensaje', settings: { texto: 'Envío gratis a toda Colombia', solo_escritorio: true } },
        t3: { type: 'mensaje', settings: { texto: 'Confirmamos tu pedido por WhatsApp', solo_escritorio: true } }
      },
      block_order: ['t1', 't2', 't3'],
      settings: {}
    },
    cabecera: { type: 'tovelya-cepillo-v2-cabecera', settings: { logo: img('tovelya-logo-horizontal.png'), tamano_logo: 32, tamano_logo_movil: 28, texto_boton: 'Pedir', precio_boton: P, variant_id: V, url_boton: '#cantidad', color_fondo: '#FFFFFF' } },
    hero: {
      type: 'tovelya-cepillo-v2-hero',
      blocks: {
        h1: { type: 'check', settings: { texto: 'Los dibujos brillan como neón' } },
        h2: { type: 'check', settings: { texto: 'Trae 7 marcadores y paño para borrar' } },
        h3: { type: 'check', settings: { texto: 'Para dibujar, aprender letras y números' } }
      },
      block_order: ['h1', 'h2', 'h3'],
      settings: {
        carrusel: true, etiqueta_carrusel: 'Fotos del tablero mágico LED',
        imagen: img('tovelya-tablero-nina.jpg'), miniatura_1: img('tovelya-tablero-catalogo.jpg'), miniatura_2: img('tovelya-tablero-hermanos.jpg'),
        miniatura_3: img('tovelya-tablero-regalo.jpg'), miniatura_4: img('tovelya-tablero-letras.jpg'), miniatura_5: img('tovelya-tablero-noche.jpg'), miniatura_6: img('tovelya-tablero-kit.jpg'),
        eyebrow: 'Tablero mágico LED · 20 × 30 cm', titulo: 'Dibuja con luz, <em>borra y vuelve a crear</em>', mostrar_valoracion: false,
        etiqueta_ahorro: '', etiqueta_confianza: 'Pagas al recibir',
        entradilla: 'Tablero de acrílico con luz LED. El regalo de Navidad que sí van a usar.',
        precio: P, precio_anterior: '', aria_precio_anterior: '', ahorro: '', nota_precio: PACKS,
        texto_boton: 'Pedir contra entrega', precio_boton: '', variant_id: V, url_boton: '#cantidad', texto_boton_2: '',
        riesgo_1: 'Pagas al recibir', riesgo_2: 'Envío gratis a toda Colombia', riesgo_3: 'Confirmamos por WhatsApp', metodos_pago: 'Contraentrega, Efectivo',
        tamano_titulo: 56, tamano_titulo_movil: 34
      }
    },
    cantidad: { type: 'tovelya-selector-cantidad', settings: { titulo: '¿Cuántos tableros quieres?', ancla: 'cantidad' } },
    confianza: {
      type: 'tovelya-cepillo-v2-confianza',
      blocks: {
        c1: { type: 'item', settings: { icono: 'billete', titulo: 'Pago al recibir', subtitulo: 'Cero pago adelantado' } },
        c2: { type: 'item', settings: { icono: 'camion', titulo: 'Envío gratis', subtitulo: 'A toda Colombia' } },
        c3: { type: 'item', settings: { icono: 'chat', titulo: 'Te confirmamos', subtitulo: 'Por WhatsApp antes de enviar' } },
        c4: { type: 'item', settings: { icono: 'escudo', titulo: 'Compra respaldada', subtitulo: 'Según nuestras políticas' } }
      },
      block_order: ['c1', 'c2', 'c3', 'c4'],
      settings: {}
    },
    imagenes: {
      type: 'tovelya-imagenes',
      blocks: {
        img_1: banner('tovelya-tablero-b1-nina.jpg', 'Sus dibujos brillan como neón'),
        img_2: banner('tovelya-tablero-b2-hermanos.jpg', 'Horas de juego sin pantallas'),
        btn_1: boton('Lo quiero', 'Pagas al recibir · Envío gratis'),
        img_3: banner('tovelya-tablero-b3-letras.jpg', 'Letras, números y figuras'),
        img_4: banner('tovelya-tablero-b4-borrar.jpg', 'Borras con el paño y vuelves a empezar'),
        btn_2: boton('Pedir mi tablero', 'No pagas nada ahora'),
        img_5: banner('tovelya-tablero-b5-incluye.jpg', 'Incluye tablero acrílico de 20 × 30 cm, base con luz LED y cable USB, 7 marcadores y paño'),
        img_6: banner('tovelya-tablero-b6-pasos.jpg', 'Cómo se usa en 3 pasos'),
        btn_3: boton('Lo quiero', 'Pagas al recibir · Envío gratis'),
        img_7: banner('tovelya-tablero-b7-noche.jpg', 'También sirve de lámpara de noche'),
        img_8: banner('tovelya-tablero-b8-regalo.jpg', 'El regalo de Navidad que van a usar'),
        btn_4: boton('Pedir mi tablero', 'No pagas nada ahora'),
        img_9: banner('tovelya-tablero-b9-packs.jpg', 'Packs: 1 tablero $59.900, 2 tableros $89.900, 3 tableros $119.900'),
        img_10: banner('tovelya-tablero-b10-pago.jpg', 'No pagas nada hasta recibirlo'),
        btn_5: boton('Elegir cuántos', 'Pagas al recibir · Envío gratis · Te confirmamos por WhatsApp')
      },
      block_order: ['img_1', 'img_2', 'btn_1', 'img_3', 'img_4', 'btn_2', 'img_5', 'img_6', 'btn_3', 'img_7', 'img_8', 'btn_4', 'img_9', 'img_10', 'btn_5'],
      settings: { color_fondo: '#F5F9F8', color_cta_texto: '#0F223B', color_nota: '#52637A' }
    },
    pedido: {
      type: 'tovelya-cepillo-v2-pedido',
      settings: { eyebrow: 'No pagas nada ahora', titulo: 'Pídelo hoy y págalo cuando llegue', texto: 'Solo tu nombre, celular y dirección. Te escribimos por WhatsApp para confirmar antes de enviarlo y pagas en efectivo cuando lo tengas en la mano.', texto_boton: 'Pedir contra entrega' }
    },
    ctafinal: {
      type: 'tovelya-cepillo-v2-ctafinal',
      settings: { eyebrow: 'Envío gratis a toda Colombia', titulo: 'Que sus dibujos <em>brillen esta Navidad</em>', precio: P, precio_anterior: '', aria_precio_anterior: '', ahorro: '', nota_precio: PACKS, texto_boton: 'Elegir cuántos', precio_boton: '', variant_id: V, url_boton: '#cantidad', riesgo_1: 'Pagas al recibir', riesgo_2: 'Envío gratis', riesgo_3: 'Confirmamos por WhatsApp', metodos_pago: 'Contraentrega, Efectivo' }
    },
    footer: {
      type: 'tovelya-cepillo-v2-footer',
      blocks: {
        f1: { type: 'enlace', settings: { texto: 'Privacidad', enlace: '/policies/privacy-policy' } },
        f2: { type: 'enlace', settings: { texto: 'Términos', enlace: '/policies/terms-of-service' } },
        f3: { type: 'enlace', settings: { texto: 'Garantía y devoluciones', enlace: '/policies/refund-policy' } }
      },
      block_order: ['f1', 'f2', 'f3'],
      settings: { logo: img('tovelya-logo-white.png') }
    },
    barracompra: { type: 'tovelya-cepillo-v2-barracompra', settings: { etiqueta: 'Desde · pagas al recibir', precio: P, precio_anterior: '', aria_precio_anterior: '', texto_boton: 'Elegir cuántos', variant_id: V, url_boton: '#cantidad' } }
  },
  order: ['topbar', 'cabecera', 'hero', 'cantidad', 'confianza', 'imagenes', 'pedido', 'ctafinal', 'footer', 'barracompra']
};
writeFileSync(process.argv[2], JSON.stringify(t, null, 2) + '\n');
