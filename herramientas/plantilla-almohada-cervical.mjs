// Plantilla product.almohada-cervical (2026-12-06): landing completa con el estándar de Tovelya.
// Fotos deslizables arriba, confianza, fila de videos (clips limpios de Samuel), 10 banners con un botón cada 2,
// formulario, cierre y barra. Sin secciones de texto largo. Sin promesas de salud: habla de comodidad y de la forma.
// Uso: node plantilla-almohada-cervical.mjs <salida.json>
import { writeFileSync } from 'node:fs';
const img = (f) => `shopify://shop_images/${f}`;
const P = '$119.900';
const V = '51434050289911';
const banner = (f, alt) => ({ type: 'imagen', settings: { imagen: img(f), alt } });
const boton = (texto, nota) => ({ type: 'boton', settings: { texto, precio: P, nota } });
const clip = (f, nombre, detalle) => ({ type: 'clip', settings: { video: `shopify://files/videos/${f}`, nombre, detalle, sonido: false } });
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
    cabecera: { type: 'tovelya-cepillo-v2-cabecera', settings: { logo: img('tovelya-logo-horizontal.png'), tamano_logo: 32, tamano_logo_movil: 28, texto_boton: 'Pedir', precio_boton: P, variant_id: V, url_boton: '#pedido', color_fondo: '#FFFFFF' } },
    hero: {
      type: 'tovelya-cepillo-v2-hero',
      blocks: {
        h1: { type: 'check', settings: { texto: 'Forma de mariposa: curva para el cuello' } },
        h2: { type: 'check', settings: { texto: 'Espuma viscoelástica que se acomoda a ti' } },
        h3: { type: 'check', settings: { texto: 'Para dormir de lado o boca arriba' } }
      },
      block_order: ['h1', 'h2', 'h3'],
      settings: {
        carrusel: true, etiqueta_carrusel: 'Fotos de la almohada cervical',
        imagen: img('tovelya-almohada-lado.jpg'), miniatura_1: img('tovelya-almohada-arriba.jpg'), miniatura_2: img('tovelya-almohada-catalogo.jpg'),
        miniatura_3: img('tovelya-almohada-mano.jpg'), miniatura_4: img('tovelya-almohada-pareja.jpg'), miniatura_5: img('tovelya-almohada-manana.jpg'), miniatura_6: img('tovelya-almohada-cuello-02.jpg'),
        eyebrow: 'Almohada cervical · Espuma viscoelástica', titulo: 'Duerme con el cuello <em>bien apoyado</em>', mostrar_valoracion: false,
        etiqueta_ahorro: '', etiqueta_confianza: 'Pagas al recibir',
        entradilla: 'La cabeza va en el centro y el cuello sobre la curva. Dos alturas para escoger.',
        precio: P, precio_anterior: '', aria_precio_anterior: '', ahorro: '', nota_precio: 'No pagas nada ahora · Pagas en efectivo cuando te llega',
        texto_boton: 'Pedir contra entrega', precio_boton: P, variant_id: V, url_boton: '#pedido', texto_boton_2: '',
        riesgo_1: 'Pagas al recibir', riesgo_2: 'Envío gratis a toda Colombia', riesgo_3: 'Confirmamos por WhatsApp', metodos_pago: 'Contraentrega, Efectivo',
        tamano_titulo: 56, tamano_titulo_movil: 34
      }
    },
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
    // Clips sin audio, recortados de los videos que mandó Samuel el 2026-12-05 (sin dibujos de columna ni pantallazos de reseñas).
    videos: {
      type: 'tovelya-cepillo-v2-encasa',
      blocks: {
        v1: clip('tovelya-almohada-video-nueva.mp4', 'De lado y boca arriba', 'La almohada en uso'),
        v2: clip('tovelya-almohada-video-forma.mp4', 'La forma de mariposa', 'Curva para el cuello'),
        v3: clip('tovelya-almohada-video-boca-arriba.mp4', 'Boca arriba', 'La cabeza en el centro'),
        v4: clip('tovelya-almohada-video-de-lado.mp4', 'De lado', 'Espacio para el hombro'),
        v5: clip('tovelya-almohada-video-hombro.mp4', 'El brazo cabe', 'En los recortes laterales')
      },
      block_order: ['v1', 'v2', 'v3', 'v4', 'v5'],
      settings: {
        eyebrow: 'Mírala', titulo: 'Así se duerme <em>con ella</em>', entradilla: 'Videos reales de la almohada en uso.',
        etiqueta_carrusel: 'Videos de la almohada cervical', reproducir_todos: true, mostrar_barra: false,
        ancho_tarjeta: 220, ancho_tarjeta_movil: 168, padding_superior_movil: 48, padding_inferior_movil: 48
      }
    },
    imagenes: {
      type: 'tovelya-imagenes',
      blocks: {
        img_1: banner('tovelya-almohada-b1-lado.jpg', 'Si duermes de lado, tu hombro tiene su espacio'),
        img_2: banner('tovelya-almohada-b2-antes.jpg', 'Antes y después: almohada plana vs. almohada cervical'),
        btn_1: boton('La quiero', 'Pagas al recibir · Envío gratis'),
        img_3: banner('tovelya-almohada-b3-arriba.jpg', 'Si duermes boca arriba, la cabeza va en el centro'),
        img_4: banner('tovelya-almohada-b4-espuma.jpg', 'Espuma viscoelástica que se acomoda a tu cabeza'),
        btn_2: boton('Pedir mi almohada', 'No pagas nada ahora'),
        img_5: banner('tovelya-almohada-b5-tiene.jpg', 'Forma de mariposa, dos alturas de 8 y 12 cm, 62 × 37 cm, funda suave con malla'),
        img_6: banner('tovelya-almohada-b6-pasos.jpg', 'Cómo se usa en 3 pasos'),
        btn_3: boton('La quiero', 'Pagas al recibir · Envío gratis'),
        img_7: banner('tovelya-almohada-b7-pareja.jpg', 'Cómoda de lado y boca arriba'),
        img_8: banner('tovelya-almohada-b8-manana.jpg', 'Una almohada que se adapta a ti'),
        btn_4: boton('Pedir mi almohada', 'No pagas nada ahora'),
        img_9: banner('tovelya-almohada-b9-caja.jpg', 'Tu almohada lista para usar'),
        img_10: banner('tovelya-almohada-b10-pago.jpg', 'No pagas nada hasta recibirla'),
        btn_5: boton('Pedir contra entrega', 'Pagas al recibir · Envío gratis · Te confirmamos por WhatsApp')
      },
      block_order: ['img_1', 'img_2', 'btn_1', 'img_3', 'img_4', 'btn_2', 'img_5', 'img_6', 'btn_3', 'img_7', 'img_8', 'btn_4', 'img_9', 'img_10', 'btn_5'],
      settings: { color_fondo: '#F5F9F8', color_cta_texto: '#0F223B', color_nota: '#52637A' }
    },
    pedido: {
      type: 'tovelya-cepillo-v2-pedido',
      settings: { eyebrow: 'No pagas nada ahora', titulo: 'Pídela hoy y págala cuando llegue', texto: `Solo tu nombre, celular y dirección. Te escribimos por WhatsApp para confirmar antes de enviarla y pagas ${P} en efectivo cuando la tengas en la mano.`, texto_boton: `Pedir contra entrega · ${P}` }
    },
    ctafinal: {
      type: 'tovelya-cepillo-v2-ctafinal',
      settings: { eyebrow: 'Envío gratis a toda Colombia', titulo: 'Esta noche, <em>duerme bien apoyado</em>', precio: P, precio_anterior: '', aria_precio_anterior: '', ahorro: '', nota_precio: 'Almohada cervical de espuma viscoelástica · 62 × 37 cm', texto_boton: 'Pedir contra entrega', precio_boton: P, variant_id: V, url_boton: '#pedido', riesgo_1: 'Pagas al recibir', riesgo_2: 'Envío gratis', riesgo_3: 'Confirmamos por WhatsApp', metodos_pago: 'Contraentrega, Efectivo' }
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
    barracompra: { type: 'tovelya-cepillo-v2-barracompra', settings: { etiqueta: 'Precio final · pagas al recibir', precio: P, precio_anterior: '', aria_precio_anterior: '', texto_boton: 'Pedir · pago al recibir', variant_id: V, url_boton: '#pedido' } }
  },
  order: ['topbar', 'cabecera', 'hero', 'confianza', 'videos', 'imagenes', 'pedido', 'ctafinal', 'footer', 'barracompra']
};
writeFileSync(process.argv[2], JSON.stringify(t, null, 2) + '\n');
