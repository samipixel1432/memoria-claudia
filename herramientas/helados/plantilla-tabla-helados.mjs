// Plantilla product.tabla-helados (2026-12-15; fotos v2 con la foto real del proveedor): landing de prueba de la tabla para hacer helados, armada con las
// secciones tovelya-helados-*. Uso: node plantilla-tabla-helados.mjs <salida.json>
import { writeFileSync } from 'node:fs';
const img = (f) => `shopify://shop_images/tovelya-helados-${f}.jpg`;
const t = {
  sections: {
    topbar: { type: 'tovelya-helados-topbar', settings: {} },
    hero: { type: 'tovelya-helados-hero', settings: { imagen: img('hero') } },
    social: { type: 'tovelya-helados-social', blocks: {
      s1: { type: 'item', settings: { icono: 'billete', texto: 'Pagas cuando te llega' } },
      s2: { type: 'item', settings: { icono: 'camion', texto: 'Envío gratis a toda Colombia' } },
      s3: { type: 'item', settings: { icono: 'chat', texto: 'Te confirmamos por WhatsApp' } } }, block_order: ['s1', 's2', 's3'], settings: {} },
    problema: { type: 'tovelya-helados-problema', blocks: {
      p1: { type: 'punto', settings: { texto: 'Todas las tardes lo mismo, y un helado por niño en la tienda ya no sale barato.' } },
      p2: { type: 'punto', settings: { texto: 'Los niños se aburren en la casa y terminan otra vez pegados al celular.' } },
      p3: { type: 'punto', settings: { texto: 'Y uno quisiera saber qué es lo que se están comiendo.' } } }, block_order: ['p1', 'p2', 'p3'], settings: {} },
    solucion: { type: 'tovelya-helados-solucion', blocks: {
      b1: { type: 'beneficio', settings: { icono: 'reloj', titulo: 'Listo en minutos', texto: 'Viertes la mezcla, la extiendes y en poco tiempo ya la estás enrollando.' } },
      b2: { type: 'beneficio', settings: { icono: 'fresa', titulo: 'Tú escoges qué le pones', texto: 'Leche, yogur, fresas, banano, mango o chocolate: lo que haya en la nevera.' } },
      b3: { type: 'beneficio', settings: { icono: 'familia', titulo: 'Un plan de tarde con los niños', texto: 'Ellos raspan y enrollan con sus espátulas. Se divierten y se lo comen.' } },
      b4: { type: 'beneficio', settings: { icono: 'copo', titulo: 'Sin cables ni pilas', texto: 'No es eléctrica: la dejas en el congelador y queda lista para usar.' } } }, block_order: ['b1', 'b2', 'b3', 'b4'], settings: {} },
    demo: { type: 'tovelya-helados-demo', blocks: {
      d1: { type: 'foto', settings: { imagen: img('real'), alt: 'La tabla rosada con sus 2 espátulas, foto real del producto', texto: 'Foto real: tabla + 2 espátulas' } },
      d2: { type: 'foto', settings: { imagen: img('rollos'), alt: 'Vaso con rollitos de helado de fresa y vainilla', texto: 'Rollitos de fresa y vainilla' } },
      d3: { type: 'foto', settings: { imagen: img('sabores'), alt: 'Tres sabores de helado en rollitos con frutas', texto: 'Fresa, chocolate y mango' } },
      d4: { type: 'foto', settings: { imagen: img('hermanos'), alt: 'Dos hermanos haciendo helado juntos', texto: 'Los niños los hacen solos' } },
      d5: { type: 'foto', settings: { imagen: img('servir'), alt: 'Niños comiendo sus rollitos de helado', texto: 'Y después, a comérselos' } },
      d6: { type: 'foto', settings: { imagen: img('yogur'), alt: 'Yogur congelado con frutas hecho en la tabla', texto: 'También: yogur congelado con frutas' } },
      d7: { type: 'foto', settings: { imagen: img('mesa'), alt: 'Mamá mostrando la tabla', texto: 'Se guarda en el congelador' } },
      d8: { type: 'foto', settings: { imagen: img('verde'), alt: 'La tabla en color verde', texto: 'Viene en rosado o verde' } } }, block_order: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8'], settings: {} },
    compara: { type: 'tovelya-helados-compara', blocks: {
      c1: { type: 'fila', settings: { etiqueta: 'Qué lleva', nuestra: 'Lo que tú le pongas', otra: 'Lo que traiga' } },
      c2: { type: 'fila', settings: { etiqueta: 'Cuánto pagas', nuestra: 'Una sola vez, y la usas todo el año', otra: 'Cada vez que se antoja' } },
      c3: { type: 'fila', settings: { etiqueta: 'Los niños', nuestra: 'Lo hacen ellos y se divierten', otra: 'Solo se lo comen' } },
      c4: { type: 'fila', settings: { etiqueta: 'Pantallas', nuestra: 'Un rato lejos del celular', otra: '' } } }, block_order: ['c1', 'c2', 'c3', 'c4'], settings: {} },
    pasos: { type: 'tovelya-helados-pasos', blocks: {
      q1: { type: 'paso', settings: { imagen: img('congelar'), alt: 'Metiendo la tabla al congelador', titulo: 'Congélala', texto: 'Deja la tabla en el congelador desde la noche anterior.' } },
      q2: { type: 'paso', settings: { imagen: img('verter'), alt: 'Vertiendo la mezcla de leche y fresas sobre la tabla', titulo: 'Vierte la mezcla', texto: 'Leche o yogur con la fruta que quieras, y extiéndela delgadita.' } },
      q3: { type: 'paso', settings: { imagen: img('enrollar'), alt: 'Enrollando el helado con la espátula', titulo: 'Raspa y enrolla', texto: 'Con la espátula forma los rollitos y sírvelos.' } } }, block_order: ['q1', 'q2', 'q3'], settings: {} },
    oferta: { type: 'tovelya-helados-oferta', blocks: {
      o1: { type: 'oferta', settings: { variante: 1, titulo: '1 tabla', detalle: 'Tabla + 2 espátulas', badge: '' } },
      o2: { type: 'oferta', settings: { variante: 2, titulo: '2 tablas', detalle: 'Una para la casa y otra para regalar', badge: 'MÁS VENDIDO' } },
      o3: { type: 'oferta', settings: { variante: 3, titulo: '3 tablas', detalle: 'Para la familia', badge: '' } } }, block_order: ['o1', 'o2', 'o3'], settings: {} },
    garantia: { type: 'tovelya-helados-garantia', blocks: {
      g1: { type: 'item', settings: { icono: 'billete', titulo: 'Pagas cuando te llega', texto: 'No pagas nada por adelantado. Pagas en efectivo al recibir.' } },
      g2: { type: 'item', settings: { icono: 'escudo', titulo: 'Cambio por defecto de fábrica', texto: 'Si llega con un defecto de fábrica, te lo cambiamos.' } },
      g3: { type: 'item', settings: { icono: 'camion', titulo: 'Entrega rápida', texto: 'Ciudades principales: 2 a 3 días hábiles. Resto del país: 3 a 6 días hábiles.' } } }, block_order: ['g1', 'g2', 'g3'], settings: {} },
    pedido: { type: 'tovelya-helados-pedido', settings: {} },
    faq: { type: 'tovelya-helados-faq', blocks: Object.fromEntries([
      ['¿Cómo pago?', 'En efectivo, cuando el transportador te entrega el pedido. No pagas nada por adelantado.'],
      ['¿Cuánto tarda?', 'En ciudades principales, de 2 a 3 días hábiles. En el resto del país, de 3 a 6 días hábiles. Antes de enviarlo te escribimos por WhatsApp.'],
      ['¿Para qué edad es?', 'La pueden usar niños desde que puedan manejar una espátula, siempre con un adulto cerca. Los grandes también la disfrutan.'],
      ['¿Necesita pilas o electricidad?', 'No. Funciona con frío: la dejas en el congelador y cuando está bien fría ya puedes hacer el helado.'],
      ['¿Qué color me llega?', 'Viene en rosado o verde, según la disponibilidad del día. Si tienes preferencia, dínoslo por WhatsApp y te contamos.'],
      ['¿Y si llega dañada?', 'Si llega con un defecto de fábrica, te la cambiamos. Escríbenos por WhatsApp con una foto.']
    ].map(([q, a], i) => [`f${i + 1}`, { type: 'pregunta', settings: { pregunta: q, respuesta: `<p>${a}</p>` } }])), block_order: ['f1', 'f2', 'f3', 'f4', 'f5', 'f6'], settings: {} },
    barra: { type: 'tovelya-helados-barra', settings: {} }
  },
  order: ['topbar', 'hero', 'social', 'problema', 'solucion', 'demo', 'compara', 'pasos', 'oferta', 'garantia', 'pedido', 'faq', 'barra']
};
writeFileSync(process.argv[2], JSON.stringify(t) + '\n');
