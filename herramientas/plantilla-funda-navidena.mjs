// Plantilla product.funda-navidena: landing de la funda navideña para silla (Dropi 2279476), 12 diseños × packs de 1, 2, 4 y 6.
// Estándar de Tovelya: fotos deslizables arriba, selector de diseño y cantidad, confianza, 12 banners con un botón cada 2,
// formulario, cierre y barra. Los botones de los banners bajan al selector (#disenos) para que escojan diseño y cantidad;
// el selector cambia ?variant= y EasySell abre el formulario con esa variante.
// Uso: node plantilla-funda-navidena.mjs <salida.json>
import { writeFileSync } from 'node:fs';
const img = (f) => `shopify://shop_images/${f}`;
const PRECIO = '$49.900';
const VARIANTE = '52359618953463';
const banner = (f, alt) => ({ type: 'imagen', settings: { imagen: img(f), alt } });
const boton = (texto, nota) => ({ type: 'boton', settings: { texto, precio: 'desde ' + PRECIO, nota, enlace: '#disenos' } });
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
    cabecera: {
      type: 'tovelya-cepillo-v2-cabecera',
      settings: { logo: img('tovelya-logo-horizontal.png'), tamano_logo: 32, tamano_logo_movil: 28, texto_boton: 'Pedir', precio_boton: PRECIO, variant_id: VARIANTE, url_boton: '#disenos', color_fondo: '#FFFFFF' }
    },
    hero: {
      type: 'tovelya-cepillo-v2-hero',
      blocks: {
        h1: { type: 'check', settings: { texto: '12 diseños navideños para escoger' } },
        h2: { type: 'check', settings: { texto: 'Cubre respaldo y asiento, se pone en segundos' } },
        h3: { type: 'check', settings: { texto: 'Entre más sillas, más barato cada una' } }
      },
      block_order: ['h1', 'h2', 'h3'],
      settings: {
        carrusel: true,
        etiqueta_carrusel: 'Fotos de las fundas navideñas',
        imagen: img('tovelya-funda-comedor.jpg'),
        miniatura_1: img('tovelya-funda-familia.jpg'),
        miniatura_2: img('tovelya-funda-variedad.jpg'),
        miniatura_3: img('tovelya-funda-antes-despues.jpg'),
        miniatura_4: img('tovelya-funda-negocio.jpg'),
        miniatura_5: img('tovelya-funda-poner.jpg'),
        miniatura_6: img('tovelya-funda-elastico.jpg'),
        eyebrow: 'Funda navideña para silla · 12 diseños',
        titulo: 'Viste tus sillas <em>de Navidad</em>',
        mostrar_valoracion: false,
        etiqueta_ahorro: '',
        etiqueta_confianza: 'Pagas al recibir',
        entradilla: 'Fundas elásticas que cubren respaldo y asiento. Tu comedor listo para la cena en un minuto.',
        precio: PRECIO,
        precio_anterior: '',
        aria_precio_anterior: '',
        ahorro: '',
        nota_precio: 'Precio de 1 funda · 2 por $74.900 · 4 por $109.900 · 6 por $139.900',
        texto_boton: 'Escoger mi diseño',
        precio_boton: '',
        variant_id: VARIANTE,
        url_boton: '#disenos',
        texto_boton_2: '',
        riesgo_1: 'Pagas al recibir',
        riesgo_2: 'Envío gratis a toda Colombia',
        riesgo_3: 'Confirmamos por WhatsApp',
        metodos_pago: 'Contraentrega, Efectivo',
        tamano_titulo: 56,
        tamano_titulo_movil: 34
      }
    },
    selector: {
      type: 'tovelya-selector-funda',
      settings: {
        titulo: 'Escoge tu diseño',
        titulo_cantidad: '¿Cuántas sillas tienes?',
        etiqueta_3: 'Más pedido',
        etiqueta_ultimo: 'Mejor precio',
        texto_boton: 'Pedir y pagar al recibir',
        nota: '¿Quieres diseños diferentes en el mismo pedido? Escríbelo en el formulario y te lo confirmamos por WhatsApp.',
        ancla: 'disenos',
        color_fondo: '#F5F9F8'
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
    imagenes: {
      type: 'tovelya-imagenes',
      blocks: {
        img_1: banner('tovelya-funda-b1-comedor.jpg', 'Viste tus sillas de Navidad: fundas con 12 diseños'),
        img_2: banner('tovelya-funda-b2-antes.jpg', 'Antes y después: tu comedor cambia en un minuto'),
        btn_1: boton('Escoger mi diseño', 'Pagas al recibir · Envío gratis'),
        img_3: banner('tovelya-funda-b3-disenos.jpg', 'Los 12 diseños: Chimenea, Subiendo escaleras, Papá y Mamá Noel, Klaus regalo, Reno copo y galleta, Merry Christmas, Ángel, Pesebre, Bienvenido, Bambi bufanda roja, Copo de nieve y Papá Noel tierno'),
        img_4: banner('tovelya-funda-b4-familia.jpg', 'Una mesa de fiesta para la cena de Navidad'),
        btn_2: boton('Lo quiero', 'No pagas nada ahora'),
        img_5: banner('tovelya-funda-b5-poner.jpg', 'Se pone en segundos: tela elástica'),
        img_6: banner('tovelya-funda-b6-elastico.jpg', 'Elástico por debajo: no se corre cuando te sientas'),
        btn_3: boton('Escoger mi diseño', 'Pagas al recibir · Envío gratis'),
        img_7: banner('tovelya-funda-b7-medidas.jpg', 'Medidas: respaldo de 45 a 65 cm, asiento de 40 a 50 cm, cubre respaldo y asiento, tela poliéster de 190 g'),
        img_8: banner('tovelya-funda-b8-packs.jpg', 'Packs: 1 funda $49.900, 2 fundas $74.900, 4 fundas $109.900, 6 fundas $139.900'),
        btn_4: boton('Elegir mi pack', 'No pagas nada ahora'),
        img_9: banner('tovelya-funda-b9-negocio.jpg', 'Para restaurantes y eventos'),
        img_10: banner('tovelya-funda-b10-detalle.jpg', 'Hasta la silla dice Feliz Navidad'),
        btn_5: boton('Lo quiero', 'Pagas al recibir · Envío gratis'),
        img_11: banner('tovelya-funda-b11-pesebre.jpg', 'Diseño del pesebre con el Niño Dios, la Virgen y San José'),
        img_12: banner('tovelya-funda-b12-pago.jpg', 'No pagas nada hasta recibirlo'),
        btn_6: boton('Escoger mi diseño', 'Pagas al recibir · Envío gratis · Te confirmamos por WhatsApp')
      },
      block_order: ['img_1', 'img_2', 'btn_1', 'img_3', 'img_4', 'btn_2', 'img_5', 'img_6', 'btn_3', 'img_7', 'img_8', 'btn_4', 'img_9', 'img_10', 'btn_5', 'img_11', 'img_12', 'btn_6'],
      settings: { color_fondo: '#F5F9F8', color_cta_texto: '#0F223B', color_nota: '#52637A' }
    },
    pedido: {
      type: 'tovelya-cepillo-v2-pedido',
      settings: {
        eyebrow: 'No pagas nada ahora',
        titulo: 'Pídelas hoy y págalas cuando lleguen',
        texto: 'Solo tu nombre, celular y dirección. Te escribimos por WhatsApp para confirmar el diseño y la cantidad antes de enviarlo, y pagas en efectivo cuando lo tengas en la mano.',
        texto_boton: 'Pedir contra entrega'
      }
    },
    ctafinal: {
      type: 'tovelya-cepillo-v2-ctafinal',
      settings: {
        eyebrow: 'Envío gratis a toda Colombia',
        titulo: 'Tu comedor listo <em>para Navidad</em>',
        precio: PRECIO,
        precio_anterior: '',
        aria_precio_anterior: '',
        ahorro: '',
        nota_precio: '1 funda $49.900 · 2 por $74.900 · 4 por $109.900 · 6 por $139.900',
        texto_boton: 'Escoger mi diseño',
        precio_boton: '',
        variant_id: VARIANTE,
        url_boton: '#disenos',
        riesgo_1: 'Pagas al recibir',
        riesgo_2: 'Envío gratis',
        riesgo_3: 'Confirmamos por WhatsApp',
        metodos_pago: 'Contraentrega, Efectivo'
      }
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
    barracompra: {
      type: 'tovelya-cepillo-v2-barracompra',
      settings: { etiqueta: 'Desde · pagas al recibir', precio: PRECIO, precio_anterior: '', aria_precio_anterior: '', texto_boton: 'Escoger diseño', variant_id: VARIANTE, url_boton: '#disenos' }
    }
  },
  order: ['topbar', 'cabecera', 'hero', 'selector', 'confianza', 'imagenes', 'pedido', 'ctafinal', 'footer', 'barracompra']
};
writeFileSync(process.argv[2], JSON.stringify(t, null, 2) + '\n');
