// Plantilla product.almohada-cervical (2026-12-05): la misma landing que ya existía (hecha el 2026-10-28), con:
// - fila de videos (encasa con reproducir_todos) después de la confianza, con los clips limpios que mandó Samuel;
// - quitadas las secciones ocultas que eran restos del cepillo (packs y preguntas del cepillo).
// Uso: node plantilla-almohada-cervical.mjs <salida.json>
import { writeFileSync } from 'node:fs';
const img = (f) => `shopify://shop_images/${f}`;
const P = '$119.900';
const V = '51434050289911';
const clip = (f, nombre, detalle) => ({ type: 'clip', settings: { video: `shopify://files/videos/${f}`, nombre, detalle, sonido: false } });
const t = {
  sections: {
    topbar: {
      type: 'tovelya-cepillo-v2-topbar',
      blocks: {
        topbar_1: { type: 'mensaje', settings: { texto: '<strong>No pagas nada ahora</strong> · Pagas cuando te llega', solo_escritorio: false } },
        topbar_2: { type: 'mensaje', settings: { texto: 'Envío gratis a toda Colombia', solo_escritorio: true } },
        topbar_3: { type: 'mensaje', settings: { texto: 'Confirmamos tu pedido por WhatsApp', solo_escritorio: true } }
      },
      block_order: ['topbar_1', 'topbar_2', 'topbar_3'],
      settings: {}
    },
    cabecera: { type: 'tovelya-cepillo-v2-cabecera', settings: { logo: img('tovelya-logo-horizontal.png'), precio_boton: P, variant_id: V, url_boton: '#pedido', tamano_logo: 32, tamano_logo_movil: 28 } },
    hero: {
      type: 'tovelya-cepillo-v2-hero',
      blocks: {
        hero_1: { type: 'check', settings: { texto: 'Espuma viscoelástica que toma la forma de tu cabeza' } },
        hero_2: { type: 'check', settings: { texto: 'Curva para el cuello y bordes para los hombros' } },
        hero_3: { type: 'check', settings: { texto: 'Dos alturas: 8 y 12 cm, la volteas según prefieras' } }
      },
      block_order: ['hero_1', 'hero_2', 'hero_3'],
      settings: {
        imagen: img('tovelya-almohada-cuello-01.jpg'), miniatura_1: img('tovelya-almohada-cuello-01.jpg'), miniatura_2: img('tovelya-almohada-cuello-02.jpg'),
        eyebrow: 'Almohada cervical · Espuma viscoelástica', titulo: 'Duerme con el cuello <em>bien apoyado.</em>', mostrar_valoracion: false,
        etiqueta_ahorro: '', etiqueta_confianza: 'Pagas al recibir',
        entradilla: 'Forma de mariposa en espuma viscoelástica que se acomoda a tu cabeza y a tu cuello, para dormir de lado o boca arriba.',
        precio: P, precio_anterior: '', aria_precio_anterior: '', ahorro: '', nota_precio: 'No pagas nada ahora · Pagas en efectivo cuando te llega',
        texto_boton: 'Pedir contra entrega', precio_boton: P, variant_id: V, url_boton: '#pedido', texto_boton_2: '',
        riesgo_1: 'Pagas al recibir', riesgo_2: 'Envío gratis a toda Colombia', riesgo_3: 'Confirmamos por WhatsApp', metodos_pago: 'Contraentrega, Efectivo'
      }
    },
    confianza: {
      type: 'tovelya-cepillo-v2-confianza',
      blocks: {
        confianza_1: { type: 'item', settings: { icono: 'billete', titulo: 'Pago al recibir', subtitulo: 'Cero pago adelantado' } },
        confianza_2: { type: 'item', settings: { icono: 'camion', titulo: 'Envío nacional', subtitulo: 'A toda Colombia' } },
        confianza_3: { type: 'item', settings: { icono: 'chat', titulo: 'Confirmación personal', subtitulo: 'Te escribimos antes de despachar' } },
        confianza_4: { type: 'item', settings: { icono: 'escudo', titulo: 'Respaldo por fallas de fábrica', subtitulo: 'Según política de devoluciones' } }
      },
      block_order: ['confianza_1', 'confianza_2', 'confianza_3', 'confianza_4'],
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
    beneficios: {
      type: 'tovelya-cepillo-v2-beneficios',
      blocks: {
        beneficios_1: { type: 'beneficio', settings: { icono: 'espalda', titulo: 'Cuello apoyado', texto: 'La curva sostiene tu cuello mientras la cabeza descansa en el centro.' } },
        beneficios_2: { type: 'beneficio', settings: { icono: 'capas', titulo: 'Se adapta a ti', texto: 'La espuma viscoelástica toma la forma de tu cabeza y vuelve a su forma.' } },
        beneficios_3: { type: 'beneficio', settings: { icono: 'estirar', titulo: 'De lado o boca arriba', texto: 'Los recortes laterales dejan espacio para el hombro cuando duermes de lado.' } },
        beneficios_4: { type: 'beneficio', settings: { icono: 'check', titulo: 'Dos alturas', texto: 'Un lado de 8 cm y otro de 12 cm: escoges el que se sienta mejor.' } },
        beneficios_5: { type: 'beneficio', settings: { icono: 'reloj', titulo: 'Lista para usar', texto: 'Sacas, dejas que se airee y esa misma noche la estrenas.' } },
        beneficios_6: { type: 'beneficio', settings: { icono: 'gota', titulo: 'Funda suave', texto: 'Funda de poliéster suave al tacto, con malla en los costados.' } }
      },
      block_order: ['beneficios_1', 'beneficios_2', 'beneficios_3', 'beneficios_4', 'beneficios_5', 'beneficios_6'],
      settings: { eyebrow: 'Por qué cambiar de almohada', titulo: 'Tu cuello merece <em>algo mejor que una almohada plana.</em>' }
    },
    datos: {
      type: 'tovelya-cepillo-v2-datos',
      blocks: {
        datos_1: { type: 'dato', settings: { numero: '62', texto: 'cm de largo por 37 cm de ancho' } },
        datos_2: { type: 'dato', settings: { numero: '2', texto: 'alturas: 8 cm y 12 cm' } },
        datos_3: { type: 'dato', settings: { numero: '1 kg', texto: 'de espuma viscoelástica' } },
        datos_4: { type: 'dato', settings: { numero: '$0', texto: 'por adelantado: pagas cuando la recibes' } }
      },
      block_order: ['datos_1', 'datos_2', 'datos_3', 'datos_4'],
      settings: { eyebrow: 'Lo que recibes', titulo: 'Una almohada, <em>pensada para tu cuello.</em>', entradilla: 'Las medidas reales de la almohada.' }
    },
    cabezales: {
      type: 'tovelya-cepillo-v2-cabezales',
      blocks: {
        cabezales_1: { type: 'cabezal', settings: { numero: '01', titulo: 'Centro hundido', texto: 'Donde descansa la cabeza, boca arriba.' } },
        cabezales_2: { type: 'cabezal', settings: { numero: '02', titulo: 'Curva cervical', texto: 'Rellena el espacio entre el cuello y el colchón.' } },
        cabezales_3: { type: 'cabezal', settings: { numero: '03', titulo: 'Alas laterales', texto: 'Apoyo para la cabeza cuando duermes de lado.' } },
        cabezales_4: { type: 'cabezal', settings: { numero: '04', titulo: 'Recortes', texto: 'Espacio para el hombro y el brazo.' } }
      },
      block_order: ['cabezales_1', 'cabezales_2', 'cabezales_3', 'cabezales_4'],
      settings: { eyebrow: 'Cómo está hecha', titulo: 'Cada parte <em>tiene su función</em>', entradilla: 'Así trabaja la forma de mariposa.', etiqueta_carrusel: 'Partes de la almohada cervical', etiqueta_anterior: 'Parte anterior', etiqueta_siguiente: 'Parte siguiente' }
    },
    pasos: {
      type: 'tovelya-cepillo-v2-pasos',
      blocks: {
        pasos_1: { type: 'paso', settings: { etiqueta: 'Paso 1', titulo: 'Sácala y deja que se airee', texto: 'La espuma toma su forma completa después de unas horas fuera del empaque.' } },
        pasos_2: { type: 'paso', settings: { etiqueta: 'Paso 2', titulo: 'Escoge la altura', texto: 'Prueba el lado de 8 cm y el de 12 cm, y quédate con el que te acomode.' } },
        pasos_3: { type: 'paso', settings: { etiqueta: 'Paso 3', titulo: 'Acomoda el cuello en la curva', texto: 'La cabeza va en el centro y el cuello sobre la curva.' } }
      },
      block_order: ['pasos_1', 'pasos_2', 'pasos_3'],
      settings: { eyebrow: 'Cómo se usa', titulo: 'Lista en <em>3 pasos</em>', mostrar_cta: false, variant_id: V, url_boton: '#pedido', riesgo_1: 'Pagas al recibir', riesgo_2: 'Confirmación por WhatsApp' }
    },
    comparativa: {
      type: 'tovelya-cepillo-v2-comparativa',
      blocks: {
        comparativa_1: { type: 'item', settings: { columna: 'si', texto: 'Curva que sostiene el cuello' } },
        comparativa_2: { type: 'item', settings: { columna: 'si', texto: 'Espuma que vuelve a su forma' } },
        comparativa_3: { type: 'item', settings: { columna: 'si', texto: 'Espacio para el hombro de lado' } },
        comparativa_4: { type: 'item', settings: { columna: 'si', texto: 'Dos alturas para escoger' } },
        comparativa_5: { type: 'item', settings: { columna: 'no', texto: 'Plana: el cuello queda en el aire' } },
        comparativa_6: { type: 'item', settings: { columna: 'no', texto: 'Se aplasta con los meses' } },
        comparativa_7: { type: 'item', settings: { columna: 'no', texto: 'El hombro queda presionado' } },
        comparativa_8: { type: 'item', settings: { columna: 'no', texto: 'Una sola altura' } }
      },
      block_order: ['comparativa_1', 'comparativa_2', 'comparativa_3', 'comparativa_4', 'comparativa_5', 'comparativa_6', 'comparativa_7', 'comparativa_8'],
      settings: { eyebrow: 'Antes y ahora', titulo: 'Almohada cervical vs. <em>almohada normal</em>', titulo_si: 'Almohada cervical Tovelya', titulo_no: 'Almohada normal', texto_boton: 'Quiero dormir mejor', precio_boton: P, variant_id: V, url_boton: '#pedido', riesgo_1: 'Pagas al recibir', riesgo_2: 'Envío gratis a toda Colombia' }
    },
    garantia: {
      type: 'tovelya-cepillo-v2-garantia',
      settings: { entradilla: 'Te escribimos por WhatsApp para confirmar, la recibes en tu puerta y pagas ahí. Si llega con una falla de fábrica, te respondemos según nuestra política de devoluciones.', sello_numero: '$0', sello_linea_1: 'pago', sello_linea_2: 'adelantado', precio_boton: P, variant_id: V, url_boton: '#pedido' }
    },
    ctafinal: {
      type: 'tovelya-cepillo-v2-ctafinal',
      settings: { eyebrow: 'Envío gratis a toda Colombia', titulo: 'Esta noche, <em>duerme mejor apoyado.</em>', precio: P, precio_anterior: '', aria_precio_anterior: '', ahorro: '', nota_precio: 'Pago único · Almohada cervical de espuma viscoelástica', texto_boton: 'Pedir contra entrega', precio_boton: P, variant_id: V, url_boton: '#pedido', riesgo_1: 'Pagas al recibir', riesgo_2: 'Envío gratis', riesgo_3: 'Confirmamos por WhatsApp', metodos_pago: 'Contraentrega, Efectivo' }
    },
    footer: {
      type: 'tovelya-cepillo-v2-footer',
      blocks: {
        footer_1: { type: 'enlace', settings: { texto: 'Privacidad', enlace: '/policies/privacy-policy' } },
        footer_2: { type: 'enlace', settings: { texto: 'Términos', enlace: '/policies/terms-of-service' } },
        footer_3: { type: 'enlace', settings: { texto: 'Garantía y devoluciones', enlace: '/policies/refund-policy' } }
      },
      block_order: ['footer_1', 'footer_2', 'footer_3'],
      settings: { logo: img('tovelya-logo-white.png') }
    },
    barracompra: { type: 'tovelya-cepillo-v2-barracompra', settings: { etiqueta: 'Precio final · pagas al recibir', precio: P, precio_anterior: '', aria_precio_anterior: '', variant_id: V, url_boton: '#pedido' } },
    pedido: {
      type: 'tovelya-cepillo-v2-pedido',
      settings: { eyebrow: 'No pagas nada ahora', titulo: 'Pídela hoy y págala cuando llegue', texto: 'Solo tu nombre, celular y dirección. Te escribimos por WhatsApp para confirmar antes de enviarla y pagas en efectivo cuando la tengas en la mano.', texto_boton: `Pedir contra entrega · ${P}` }
    },
    pago: { type: 'tovelya-cepillo-v2-pago', settings: { precio_anticipado: P, variant_id: V, precio_contraentrega: P } },
    oferta: {
      type: 'tovelya-cepillo-v2-ctafinal',
      settings: { eyebrow: 'Todo esto llega en tu caja', titulo: 'Almohada cervical <em>de espuma viscoelástica</em>', precio: P, precio_anterior: '', aria_precio_anterior: '', ahorro: '', nota_precio: 'Envío gratis · Pagas en efectivo cuando te llega', texto_boton: 'La quiero', precio_boton: P, url_boton: '#pedido', riesgo_1: 'Envío gratis', riesgo_2: 'Sin pago adelantado', riesgo_3: 'Confirmamos por WhatsApp', metodos_pago: 'Contraentrega, Efectivo' }
    },
    comopedir: {
      type: 'tovelya-cepillo-v2-pasos',
      blocks: {
        comopedir_1: { type: 'paso', settings: { imagen: img('tovelya-almohada-cuello-01.jpg'), etiqueta: 'Paso 1', titulo: 'Llenas tus datos', texto: 'Nombre, celular y dirección. No pagas nada en este momento.' } },
        comopedir_2: { type: 'paso', settings: { imagen: img('tovelya-almohada-cuello-02.jpg'), etiqueta: 'Paso 2', titulo: 'Te confirmamos por WhatsApp', texto: 'Revisamos contigo la dirección y te contamos cuándo llega a tu ciudad.' } },
        comopedir_3: { type: 'paso', settings: { imagen: img('tovelya-cepillo-electrico-08-pago-contra-entrega.jpg'), etiqueta: 'Paso 3', titulo: 'Recibes y pagas', texto: 'Pagas en efectivo al transportador cuando tienes la almohada en la mano.' } }
      },
      block_order: ['comopedir_1', 'comopedir_2', 'comopedir_3'],
      settings: { eyebrow: 'Así de fácil es pedir', titulo: 'Pedirla te toma <em>un minuto</em>', mostrar_cta: true, texto_boton: 'Hacer mi pedido', precio_boton: P, url_boton: '#pedido', riesgo_1: 'Sin pago adelantado', riesgo_2: 'Envío gratis' }
    }
  },
  order: ['topbar', 'cabecera', 'hero', 'pedido', 'pago', 'confianza', 'videos', 'beneficios', 'datos', 'cabezales', 'oferta', 'pasos', 'comopedir', 'comparativa', 'garantia', 'ctafinal', 'footer', 'barracompra']
};
writeFileSync(process.argv[2], JSON.stringify(t, null, 2) + '\n');
