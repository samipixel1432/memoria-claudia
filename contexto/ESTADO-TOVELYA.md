# Estado de Tovelya (actualizado 2026-10-23)

## La tienda
- Shopify: `tovelya-store.myshopify.com` (dominio permanente `kh0tp1-dp.myshopify.com`). Pago contra entrega (COD) en Colombia.
- Formulario de pedido: **EasySell COD Form** (ventana emergente). Releasit se desinstaló.
  - La página abre el formulario con `window.openTysloForm()`; el formulario lee `?variant=` de la URL.
  - La configuración vive en el metafield de tienda `_es_cod_form.config_json`. El 2026-10-19 se cambió por API (script `shopify/update-easysell-form.py`): título "No pagas nada ahora: solo tus datos de entrega", apellido opcional, botón naranja "PEDIR Y PAGAR AL RECIBIR". **Si Samuel guarda el formulario desde la app de EasySell, esos cambios se pierden.**
  - El formulario muestra **envío gratis**; total del cepillo $129.900.
- Proveedor principal: Premier (API de catálogo en `premier.optimalabsconsulting.com/api/zapatos`).
- Fórmula de precio (de `shopify/sync-premier-catalog.ps1`): `(costo + 22000 + 18000 + 2000) / 0.75`, redondeado hacia arriba a …9.900.
- WhatsApp oficial: **+57 323 255 2543** (confirmado por Samuel el 2026-10-21). Ya está en el inicio, en la landing del cepillo y en Meta. Pendiente: las políticas todavía tienen el +57 322 601 8352; hay que cambiarlo por el 323.

## Cómo se trabaja la tienda (desde el proyecto local)
- Carpeta del proyecto: `C:\Users\PC\OneDrive\Documentos\ChatGPT\1proyecto_shopifu` (repositorio git local, **sin remoto en GitHub**).
- Scripts Python en `shopify/` que usan la Admin API con credenciales de `shopify/.env` (nunca leer ni mostrar ese archivo).
- Tema publicado (MAIN) **desde el 2026-10-23**: `Tovelya - café colágeno con bono (prueba)`, `gid://shopify/OnlineStoreTheme/181906309367` (lo publicó Samuel; trae la principal v3, las sub-landings de categoría, el café visual y la landing nueva del CarPlay). El anterior, `Tovelya - cepillo fotos nuevas 2026-10-21` (`181838774519`), quedó en la biblioteca sin publicar, igual que "Horizon" (`180673806583`).
- Temas de prueba sin publicar:
  - `Tovelya - packs café (prueba)` (`181911585015`, copia del MAIN del 2026-10-23) con los packs del café. Seguía sin publicar el 2026-10-29.
  - `Tovelya - cepillo imágenes (prueba)` (`182115893495`, copia del MAIN del 2026-10-29) con la landing nueva del cepillo. **No trae los packs del café.** Si Samuel quiere las dos cosas, hay que pasar la plantilla `product.cafe-colageno.json` de los packs (`respaldos/2026-10-23-product.cafe-colageno-packs.json`) a este tema antes de publicar. Como el conector no deja escribir en el MAIN, cada cambio nuevo se hace en una copia y Samuel la publica. Si un script del PC tiene el id viejo, hay que cambiarlo. Antes de editar, bajar el archivo en vivo y comparar; otras sesiones también lo modifican.
- La llave de la app no tiene `read_publications`: para publicar un producto se usa REST `PUT /products/{id}.json {"published":true}`. Páginas y blogs se editan con el conector MCP de Shopify (la app local no tiene ese permiso).
- Commits: `git -c user.name="Samuel" -c user.email="<su correo>" commit`, con la línea `Co-Authored-By: Claude`.
- En el computador hay un hook (plugin matriz-viralidad) que bloquea comandos con `.env`, `.*` en regex, `python -c`, `node -e`, `env` o `printenv`: escribir scripts en archivos.

## Cómo se trabaja la tienda desde la nube
Ver la nota `memory/reference_shopify_desde_nube.md`: subir imágenes, editar plantillas en una copia del tema (el conector no deja escribir en el tema en vivo) y revisar en celular con `herramientas/captura.mjs`.

## Categorías (las 4 que eligió Samuel el 2026-10-23)
Cada una tiene su propia página ("sub-landing") con la plantilla `collection.<sufijo>` (ver abajo). Todas son automáticas por etiqueta, salvo Hogar.
| Categoría | URL | id | Regla | Plantilla | Productos activos |
|---|---|---|---|---|---|
| Hogar y limpieza | `/collections/hogar` | 505565315319 | ya existía (tipo de producto) | `collection.hogar` | 6: cepillo 7 en 1, cepillo de cocina, robot, hidrolavadora, trapero, bomba de vacío |
| Salud y bienestar | `/collections/salud` | 507579269367 | etiqueta `Salud` | `collection.salud` | 8: café, hombro, chaleco, báscula, faja, camisilla, trampolín, Happy Cleaner (desde el 2026-11-01) |
| Carro y moto | `/collections/carro-y-moto` | 507580907767 | etiqueta `Carro y moto` | `collection.carro-moto` | 6: CarPlay moto, TPMS, inflador 4 en 1, compresor, traje impermeable, limpiador de vidrios (desde el 2026-10-29) |
| Entretenimiento | `/collections/entretenimiento` | 507580940535 | etiqueta `Entretenimiento` | `collection.entretenimiento` | 1: mini proyector (el peluche de Jesús entra cuando tenga fotos; hoy no tiene ninguna) |
- **Lo más pedido** (`/collections/lo-mas-pedido`, 507581497591, etiqueta `Lo mas pedido`): cepillo 7 en 1, café, proyector, CarPlay, compresor y chaleco. La usa la página principal. Se creó nueva para no tocar la etiqueta vieja "Tovelya destacado", que usa la principal en vivo.
- Ya existían y no se usan en el diseño nuevo: Tecnologia, Belleza, Bienestar, Mascotas, Mas vendidos.

## Fotos limpias de catálogo (2026-10-23, en vivo)
- Los 18 productos activos tienen de **primera foto** una foto de catálogo nueva: fondo crema `#F6F1EA`, producto al 70 %, sin texto, hecha con Codex desde su foto real y revisada contra ella (`tovelya-<nombre>-catalogo.jpg`). El café usa `tovelya-cafe-tarro-estudio.jpg`. Las fotos viejas siguen en la galería, detrás.
- Esto cambia la foto principal en la tienda, Meta y TikTok.
- Cómo se hacen: `herramientas/generar-packshots.sh <carpeta>` con `lista.txt` (`nombre|descripción`) y `ref/<nombre>.jpg`. Ver `herramientas/packshots-lista-2026-10-23.txt`. Se rehicieron el inflador (le faltaba la pantalla encendida) y el cepillo de cocina (salió cortado).

## Página principal
- **Versión actual (v3, 2026-10-23, en vivo desde que Samuel publicó el tema `181906309367` ese mismo día)**:
  - **Lo que pidió Samuel:**
    - Dijo que la principal estaba "re pailas": foto del proyector con el logo pegado y unos caimanes rojos.
    - Pidió una sub-landing por categoría.
  - **Primer intento descartado:** una principal blanco/crema estilo café. Dijo que "quedó muy sencilla".
  - **Lo que quiere:**
    - **Toda la información de la original, con sus colores** (azul marino y verde azulado).
    - Las categorías como **un botón para cada una**.
    - **El café/crema es SOLO para el café con colágeno.**
  - **Cómo está hecha:**
    - Es la sección original copiada como `sections/tovelya-home-v3.liquid`. Copia en `herramientas/seccion-tovelya-home-v3.liquid`.
    - La original `tovelya-home.liquid` quedó intacta. Respaldo en `respaldos/2026-10-23-seccion-tovelya-home-ORIGINAL.liquid`.
    - `templates/index.json` usa `tovelya-home-v3`.
  - **Cambios frente a la original:**
    - Portada nueva `tovelya-home-v3-portada.jpg`: estudio azul marino con proyector, cepillo, café y CarPlay, sin logo pegado ni caimanes. La misma foto va en el cierre.
    - Bloque nuevo **"Entra a la sección que buscas"**, justo después de la confianza: 4 botones con foto (Hogar y limpieza, Salud y bienestar, Carro y moto, Entretenimiento).
    - El catálogo trae las 4 categorías nuevas con todos sus productos y un botón naranja "Entrar a …" que lleva a cada sub-landing.
    - Enlace "Categorías" en el menú.
  - Lo demás quedó igual: manifiesto, pasos, "vida real", opiniones, preguntas, cierre y pie.
  - **Para volver a la original:** subir `respaldos/2026-10-23-index-ANTES-original.json` como `templates/index.json`.
- **Sub-landings de categoría** (mismo tema de prueba, **colores originales**; portada `tovelya-cat-<cat>-portada-v2.jpg` hecha con `PALETA=tovelya herramientas/banner.sh`, banner de pago `tovelya-pago-v2.jpg`): portada con texto adentro → **Qué hay en esta sección** (4 subgrupos con foto) → **¿Cuál es para ti?** (pregunta de necesidad → producto con foto y precio) → **Todos los productos** → **Te recomendamos** (1 producto con 3 checks) → confianza → banner de pago + WhatsApp → **Otras categorías** → pie. Entretenimiento, con 1 solo producto, lleva un banner de "Partidos y series" en vez de subgrupos y lista.
  - Recomendados: Hogar → cepillo 7 en 1; Salud → café; Carro y moto → CarPlay; Entretenimiento → proyector.
  - El `templateSuffix` ya quedó puesto en las 4 categorías y el tema ya está publicado, así que las sub-landings están en vivo.
  - Las 4 plantillas se arman con `herramientas/plantillas-categorias.mjs` (`node … <carpeta>` genera las 4 `collection.*.json`). Respaldos en `respaldos/2026-10-23-*.json`.
- **Antes** (en vivo hasta que Samuel publique): `templates/index.json` usa una sola sección grande, `sections/tovelya-home.liquid`, con todo escrito a mano: título "Lo útil también puede sentirse especial", 3 categorías fijas (Hogar, Entretenimiento y movimiento, Bienestar) con productos por handle, pasos, opiniones, preguntas y cierre.
- **2026-10-22: Samuel pidió dejar la página principal "como estaba antes".** Se devolvió `templates/index.json` del tema de prueba `181906309367` a la versión original (igual a la que está en vivo, se comprobó con la huella del archivo) y se quitó la etiqueta "Tovelya destacado" que se había puesto a 6 productos. La categoría Salud **sí se dejó**. Las secciones `tovelya-imagenes`/`tovelya-productos` y los banners `tovelya-home-b*.jpg` siguen guardados por si se retoma, junto con este diseño que **no** se usó:
- Diseño descartado (respaldo en `respaldos/2026-10-22-index-nueva.json`), en el tema de prueba `181906309367`. Estructura: barra superior → cabecera ("Ver productos") → banner de inicio ("Lo útil para tu casa y para tu día", foto con café + proyector + cepillo) → confianza → **"Lo más pedido"** (sección `tovelya-productos`, categoría Mas vendidos, 8) → banner Hogar → **banners de Salud** (rutina con báscula, café y chaleco; mujer con chaleco postural) → productos de **Salud** (6) → banner Tecnología (familia con el mini proyector) → banner "No pagas nada hasta recibirlo" con botón de WhatsApp → pie. Fotos hechas con Codex desde las fotos reales (`herramientas/generar-home.sh`), banners `tovelya-home-b1…b6.jpg`. Respaldo en `respaldos/2026-10-22-index-nueva.json`. La página vieja (`sections/tovelya-home.liquid`) sigue en el tema, solo que ya no se usa.
- (Ojo: la categoría "Mas vendidos" solo tiene 2 productos activos —bomba de vacío y trapero—; el resto son borradores.)
- Secciones nuevas reutilizables: `tovelya-imagenes` (ahora con enlace opcional en imagen y botón; sin enlace, el botón abre el formulario de pedido), `tovelya-productos` (tarjetas de una categoría; si no se elige categoría usa la de la página) y `tovelya-categoria` (2026-10-23: subgrupos, necesidad → producto y recomendado; con ancla opcional). Copias en `herramientas/`.

## Landings
- Sistema v2: plantillas `templates/product.<sufijo>.json` hechas con secciones `sections/tovelya-cepillo-v2-*`. Antes de editar una landing, revisar el `templateSuffix` del producto.
- **Cepillo eléctrico** (`cepillo-electrico-recargable-7-en-1`, plantilla `cepillo-v2`). Reformada el 2026-10-19 con `shopify/deploy-cepillo-landing-v3.py`:
  - Título "Limpia el baño sin arrodillarte" (igual al anuncio ganador del video en la ducha).
  - Orden: inicio → video → pedido → confianza → beneficios → antes/ahora → lo que recibes → cabezales → **oferta** (nueva) → cómo se usa → **cómo pedir en 3 pasos** (nueva) → $0 pago adelantado → cierre. Hay 8 botones de pedir.
  - Las preguntas frecuentes y el pack de 2 quedaron ocultos (no borrados). Samuel dijo que las preguntas distraen y pidió más llamados a la acción, **no quitar secciones**.
  - Falta: testimonios reales de clientes (no inventar reseñas).
  - **Fotos nuevas (2026-10-21, desde la nube)**: 15 fotos hechas con Codex/ChatGPT a partir de la foto real del kit, sin texto horneado, todas cuadradas (archivos `tovelya-cepillo-v3-*.jpg` en Shopify Files). La foto principal ya no se corta en celular (en celular el hero se ve en 4:3). Los 7 cabezales ahora tienen su nombre real (cerdas largas, domo, cerdas cortas, fibra verde, fibra azul, esponja, fibra gris) y su propia foto; antes decían "Juntas", "Esquinas", etc. y repetían fotos.
  - Texto más simple (2026-10-21, porque a Samuel le dijeron que solo compran si ven que es lo que quieren): título "Limpia baño y cocina sin agacharte ni frotar"; la sección de los 7 usos subió justo después de los videos, y los cabezales se titulan por el uso ("Piso de la ducha", "Ollas con grasa"...). Ver la nota `feedback_landing_clara_y_simple.md`.
  - Foto principal (2026-10-21, pedida por Samuel "que llame la atención"): de 3 opciones (antes/después, producto con salpicadura sobre azul marino de la marca, mujer con café) se eligió la de **salpicadura** (`tovelya-cepillo-v3-hero-impacto.jpg`), porque combina con el fondo oscuro del hero. La de antes/después quedó como primera miniatura (`tovelya-cepillo-v3-antes-despues.jpg`). La foto de la mujer de pie (`tovelya-cepillo-v3-hero.jpg`) quedó sin usar en el hero.
  - **En vivo desde el 2026-10-21**: Samuel publicó el tema `181838774519` y se comprobó en la tienda. Respaldo del antes/después en `respaldos/`.
  - **Versión v4, estilo café (2026-10-29), en el tema de prueba `182115893495`, sin publicar.**
    - Samuel pidió organizarla como la del café, con imágenes una debajo de la otra. Como tenía demasiado contenido, pidió que la parte de arriba "se pueda mover" e imágenes nuevas, y que los videos quedaran en una fila donde "se reproducen todos".
    - Arriba: **7 fotos que se pasan con el dedo**, con puntos y un contador "1/7". En computador lleva flechas.
      - Fotos: hero-impacto, de-pie, kit, antes-después, juntas, estufa y esponja.
      - Se activa con la opción nueva `carrusel` de la sección `tovelya-cepillo-v2-hero`, más `miniatura_5` y `miniatura_6`. Viene apagada por defecto, así que las otras landings no cambian.
    - Después: confianza, y luego la **fila de 5 videos que se reproducen todos a la vez** (sin sonido; cada uno tiene botón de sonido) con tarjetas angostas de 168 px.
      - Usa la opción nueva `reproducir_todos` de `tovelya-cepillo-v2-encasa`, también apagada por defecto.
    - **8 banners 4:5** con colores originales (`PALETA=tovelya`) y un botón cada 2 imágenes.
      - Banners: `tovelya-cepillo-b1-de-pie` … `b8-pago`.
      - 6 fotos nuevas con Codex desde la foto real del kit: `tovelya-cepillo-v4-de-pie`, `-kit`, `-juntas`, `-estufa`, `-recargable` y `-entrega`. Prompts en `herramientas/prompts-cepillo-2026-10-29.md`, banners con `herramientas/banners-cepillo-2026-10-29.sh`.
    - Al final: formulario, cierre, pie y barra.
    - Quedaron ocultas, no borradas: cabezales, beneficios, comparativa, datos, oferta, pasos, cómo pedir, garantía, packs y preguntas.
    - Se arma con `herramientas/plantilla-cepillo-v4.mjs`. Las secciones modificadas están en `herramientas/seccion-tovelya-cepillo-v2-hero.liquid` y `-encasa.liquid`. Respaldos del antes y del después en `respaldos/2026-10-29-product.cepillo-v2-*.json`.
    - Probado en celular el 2026-10-29: el carrusel se desliza, los 5 videos se reproducen y el formulario de EasySell carga.
    - **Pendiente de decidir con Samuel:** el precio sigue mostrando "-28%", tachado $179.900 y "Ahorra $50.000" (valores por defecto de la sección, igual que en vivo). Según la regla de no inventar descuentos, solo se puede dejar si el cepillo de verdad se vendió a $179.900.
  - Galería del producto (en vivo): se agregaron 7 fotos v3 y se quitó la `10-oferta-final` porque decía "$119.900 pago anticipado", que contradice "no pagas nada ahora" (el archivo sigue en Files).
- **Café con colágeno (nuevo, 2026-10-21)**: producto de **Dropi** (ID 2214172), no de Premier. Dropi pide inicio de sesión; Samuel mandó la foto del proveedor: **Natura Trends "Coffee + Colágeno", tarro de 400 g, ~13 porciones**, "alimento en polvo a base de crema de coco adicionado con vitaminas y minerales con colágeno y café soluble". La foto del proveedor dice "+ Obsequio" pero no se sabe qué regalo es: no se promete.
  - Producto en Shopify: `gid://shopify/Product/10157413269751` (handle `cafe-con-colageno-coffee-colageno-400-g`), variante `51377169793271`, SKU `TOV-CAFE-COLAGENO-400`. **ACTIVO y publicado desde el 2026-10-21** (lo pidió Samuel) en Tienda online, Facebook & Instagram y TikTok: https://tovelya-store.myshopify.com/products/cafe-con-colageno-coffee-colageno-400-g. Se comprobó que el botón de pedir abre el formulario de EasySell. Costos en Dropi (2026-10-21): x1 $23.900 (ID 2326220), x2 $47.800 (2326221), x3 $71.700 (2326222), x5 $119.500 (2326223). Samuel pidió calcular con **$30.000 de envío y $15.000 de publicidad por pedido** (+$2.000 de otros, como en la fórmula de la tienda, sobre 0,75). Resultado: x1 **$99.900** (se deja igual; ganancia ≈ $29.000), x2 $129.900 (≈ $35.100), x3 $159.900 (≈ $41.200), x5 $229.900 (≈ $63.400). Esa propuesta quedó reemplazada por los packs de abajo. Si cambia el precio, hay que cambiarlo también en la plantilla (el texto "$99.900" y "unos $7.700 por taza" están escritos a mano).
  - 12 fotos `tovelya-cafe-*.jpg` en Files: 6 con el tarro real (de referencia la foto del proveedor; la etiqueta salió fiel) y 6 de estilo de vida sin empaque. Las 6 del tarro están en la galería del producto.
  - Landing: plantilla `product.cafe-colageno` (en el tema publicado `181838774519`, en vivo), hecha con las mismas secciones `tovelya-cepillo-v2-*` cambiando los colores a blanco, café y caramelo (estilo Apple, pedido por Samuel). Botones naranja y confianza azul como en las demás. No tiene precio tachado inventado: el ancla es "unos $7.700 por taza". No tiene preguntas frecuentes.  - **Versión visual (2026-10-22, sin publicar)** en el tema `Tovelya - café colágeno con bono (prueba)` (`gid://shopify/OnlineStoreTheme/181906309367`). Samuel dijo que había "demasiado texto" y pidió más imágenes con texto. Quedó: cabecera, inicio corto, confianza, **7 banners** con el texto dentro (`tovelya-cafe-b1…b7.jpg`, hechos con `herramientas/banner.sh`: foto arriba y panel crema con Inter Display) con 3 botones de pedido entre ellos (sección nueva `sections/tovelya-imagenes.liquid`, copia en `herramientas/`), pedido, cierre y barra. Se quitaron las secciones de texto (datos, beneficios, bono, pasos, momentos, comparativa, cómo pedir, garantía, preguntas).
  - Ese tema de prueba lo creó **otra sesión** el 2026-10-22 con un **"bono de $20.000"** y el precio tachado "$119.900" (precio sin bono). Se quitó, porque el tarro nunca se vendió a $119.900 y un descuento inventado se puede ver como publicidad engañosa. Respaldo completo de esa versión en `respaldos/2026-10-22-product.cafe-colageno-con-bono-otra-sesion.json`. El tema de prueba también tiene el cepillo igual al que está en vivo, así que publicarlo no lo daña.
  - **Packs por cantidad (2026-10-23, pedidos por Samuel: "si llevas 2 o 3… cada vez más económico")**:
    - Variantes en Shopify, **en vivo**, con la opción "Cantidad":

      | Pack | Precio | Costo Dropi | Variante | Ganancia aprox. |
      |---|---|---|---|---|
      | 1 tarro | $99.900 | $23.900 | 51377169793271 | ≈ $29.000 |
      | 2 tarros | $139.900 | $47.800 | 51389326754039 | ≈ $45.100 |
      | 3 tarros | $169.900 | $71.700 | 51389326786807 | ≈ $51.200 |
      | 5 tarros | $239.900 | $119.500 | 51389326819575 | ≈ $73.400 |

      Las ganancias son con $30k de envío, $15k de publicidad y $2k de otros; el envío de 5 tarros puede salir más caro. Dropi no tiene pack de 4.
    - SKUs `TOV-CAFE-COLAGENO-400`, `-X2`, `-X3` y `-X5`, sin control de inventario.
    - Fotos: `tovelya-cafe-pack-x2/x3/x5.jpg`, hechas con Codex desde la foto real del tarro (`herramientas/generar-packs-cafe.sh`).
    - Landing: en el tema de prueba `181911585015` se agregó la sección `packs` (`tovelya-cepillo-v2-packs`, ancla `#packs`) antes del formulario.
      - Muestra el precio "por separado" y "Ahorras": es el precio real de 1 tarro × cantidad, no un descuento inventado. El 3 dice "Recomendado" y el 5 "Mejor precio".
      - Los botones del inicio, los banners y la barra dicen "Elegir mi pack" y llevan a `#packs`.
      - Se arma con `herramientas/plantilla-packs-cafe.mjs`. Respaldo en `respaldos/2026-10-23-product.cafe-colageno-packs.json`.
      - **Sin publicar.**
    - **Ojo:** el formulario de EasySell no muestra selector de variante, así que cada botón de pack abre el formulario con 1 tarro. Para que el pedido llegue con el pack correcto, Samuel tiene que crear en EasySell las ofertas por cantidad con los mismos precios. Si no, la cantidad hay que confirmarla por WhatsApp.
  - Es alimento: no prometer resultados de salud ni de belleza (INVIMA y Meta lo prohíben). El texto habla de sabor, preparación, rendimiento y lo que dice la etiqueta.
- **Pantalla CarPlay para moto** (`/products/pantalla-carplay-para-moto`, variante 51219372933367, plantilla `product.carplay-para-moto`).
  - **Precio, cambiado en vivo el 2026-10-23:** pasó de $229.900 a **$179.900** (Samuel: "me sale a 100, ponlo en 180").
    - Costo registrado en Shopify: $100.000.
    - Con $30.000 de envío y $15.000 de publicidad quedan unos $35.000 por venta.
    - No tiene precio tachado.
  - **Landing nueva, en el tema `181906309367` (en vivo desde el 2026-10-23):**
    - Mismo estándar que el café, con los **colores originales** (azul marino y verde azulado).
    - Estructura:
      - Inicio con la foto `tovelya-carplay-v2-hero.jpg`, 3 checks, precio y botón.
      - Confianza.
      - **6 banners** `tovelya-carplay-b1…b6.jpg`, hechos con `PALETA=tovelya herramientas/banner.sh`, con 3 botones de pedido entre ellos.
      - Formulario de pedido, cierre, pie y barra fija.
    - El botón abre EasySell (probado).
    - **Videos (2026-10-23)**: 3 videos reales que mandó Samuel, comprimidos con ffmpeg y subidos como archivos de Shopify: `tovelya-carplay-video-funciones.mp4`, `-llamadas-gps.mp4` e `-instalacion.mp4`.
      - En la landing van en un carrusel (sección `tovelya-cepillo-v2-encasa`, "Así se ve en la moto") justo después de la confianza.
      - También quedaron en la galería del producto, ya en vivo.
      - Se suben con `stagedUploadsCreate` resource VIDEO + POST multipart (GoogleAccessId, key, policy, signature, file) y luego `fileCreate` contentType VIDEO.
      - Uno es de un creador ("Yahir Arévalo"): ojo con los derechos si se usa en anuncios.
    - La plantilla vieja (sección `tovelya-landing` con las fotos `tovelya-carplay-moto-*.webp`) sigue en el tema en vivo hasta que se publique.
    - Se hace con `herramientas/plantilla-carplay-v2.mjs`; las fotos, con `herramientas/generar-carplay.sh`.
    - Respaldo de la plantilla: `respaldos/2026-10-23-product.carplay-para-moto-v2.json`.
  - **Textos:**
    - Siempre "con la moto detenida".
    - No se promete resistencia al agua.
    - Se ofrece confirmar por WhatsApp la compatibilidad con el celular y la moto.
- **Dropi no está conectado a Shopify** (revisado el 2026-10-30).
  - Los pedidos entran por EasySell, no hay ninguna app de Dropi ni bodega de Dropi en Shopify, y Samuel los mueve a mano ("en curso" o "en espera" desde el celular).
  - Los productos de Dropi en Shopify (café, `Dropi 2214172`, y limpiador, `Dropi 1918768`) se crearon a mano. Cuando se conecte la integración hay que **vincularlos**, no importarlos otra vez, para no duplicarlos.
  - La conexión se hace desde la cuenta de Dropi de Samuel (Integraciones → Shopify) y él aprueba la app en Shopify. Desde la nube no se puede, porque el inicio de sesión de Dropi tiene captcha.
- **Happy Cleaner, mix de frutas sabor sandía (nuevo, 2026-11-01, para una campaña)**: producto de Dropi (ID 2228763, proveedor NutraNova Labs, bodega Bogotá).
  - **Costo y precio:** costo $15.100 (Dropi sugiere $35.000). Precio inicial $79.900, hoy **$89.900** (ver abajo), con la fórmula de la tienda. Con $30k de envío, $15k de publicidad y $2k de otros quedan unos $17.800 por venta. Conviene ofrecer packs de 2 o 3.
  - **Producto:** tarro de 250 g, unas 25 porciones, con copa dosificadora de 10 g. Sabor artificial sandía. La etiqueta dice "fibra e inulina".
  - **Producto en Shopify:** `gid://shopify/Product/10180394582263` (handle `happy-cleaner-sabor-sandia`), variante `51858274550007`, SKU `TOV-HAPPY-CLEANER-250`.
    - Etiquetas: `Salud`, `Dropi`, `Dropi 2228763`, `NutraNova Labs`, `Pago contra entrega`, `Tovelya`.
    - ACTIVO y publicado en Tienda online, Facebook & Instagram y TikTok.
    - Galería: 7 fotos.
  - **Promesas:** el proveedor lo vende como "detox": reduce la hinchazón, mejora la digestión, equilibra la microbiota, probióticos, enzimas. **Nada de eso va en la landing ni en los anuncios.**
    - Es un alimento: INVIMA y Meta no permiten prometer salud, y Meta rechaza antes/después de cuerpo, "detox" y adelgazar.
    - La landing habla solo de sabor, preparación, porciones y lo que dice la etiqueta.
    - Lleva el aviso "Este producto no es un medicamento…".
    - Por eso **no tiene antes y después**. En su lugar va "Lo que trae cada tarro" (lista) y "Cómo se prepara en 3 pasos".
  - **Fotos:** 7 hechas con Codex desde el tarro real: `tovelya-happy-catalogo`, `-vaso`, `-manana`, `-preparar`, `-porciones`, `-oficina` y `-mezclar`. Ninguna muestra cuerpos ni cinturas.
  - **Banners:** 8, `tovelya-happy-b1-sabor` … `b8-pago`, hechos con `herramientas/banners-happy-cleaner.sh`.
  - **Landing:** plantilla `product.happy-cleaner` en el tema de prueba `182115893495`, hecha con `herramientas/plantilla-happy-cleaner.mjs`. **Sin publicar.**
  - **2026-11-01, segunda vuelta:**
    - **Precio:** Samuel lo subió $10.000 y quedó en **$89.900** (ganancia aprox. $27.800).
    - **Tarro, no sobres:** se queda el tarro, como en Dropi. Los videos del proveedor muestran la versión vieja (caja con sobres, marca Newellme, sabor frutos rojos), y uno dice "nueva versión en tarro".
    - **4 fotos nuevas más llamativas:** `-splash`, `-verano`, `-amigas` y `-termo`, con sus banners `b9`–`b12`. La landing quedó con 12 banners y 6 botones, y arriba abre con la foto splash.
  - **Videos de Samuel (4, del proveedor):** casi todos traen cosas prohibidas para un alimento.
    - Textos de salud quemados: "alivia la hinchazón", "mejora la digestión", "menos abdomen".
    - Un señor de bata diciendo "en 4 semanas ves resultados".
    - Mujeres mostrando la cintura.
    - Una demostración de "aceite" en un vaso de laboratorio.
    - La caja vieja con sobres.
    - **Lo que se usó:** Samuel aprobó recortar. Solo sirvieron 3 tramos del video `785c…`: el vaso con hielo (5,9–8 s), la muchacha tomando (8–11 s) y el polvo en la copa (13,2–14,9 s).
      - Se recortaron en vertical y **sin audio** con `herramientas/clip-vertical.sh`.
      - En Shopify: `tovelya-happy-video-vaso`, `-tomando` y `-polvo`.
      - En la landing van en la sección de videos (`encasa` con `reproducir_todos`) después de la confianza.
    - **Para anuncios** se le entregaron:
      - 2 videos verticales de unos 15 s, sin audio para que él les ponga música, con texto en franja abajo y sin promesas: `happy-anuncio-1.mp4` y `-2.mp4`. Se hacen con `herramientas/anuncio-vertical.sh` y un guion.
      - Los 3 clips sueltos en 1080×1920.
      - Copias locales en `entregas/happy-cleaner/`, que no se suben a git.
    - **Quinto video (`07c18c66…`), el mejor porque muestra el TARRO real:** un influencer con subtítulos de "probióticos", "ayuda a dormir" y "pastillas", que no se usan. Sirvieron 2 tramos:
      - El tarro en la mano (2,9–5,5 s).
      - La copa del tarro al vaso (8,9–12,45 s).
      - En Shopify: `tovelya-happy-video-tarro` y `-preparando`.
      - La fila de videos de la landing quedó así: tarro, preparando, vaso, tomando. El del polvo suelto salió.
      - Se le entregó un tercer anuncio con estos tramos, `happy-anuncio-3.mp4` (guion en `herramientas/happy-anuncio-guion3.txt`), más los clips sueltos.
    - **Animados (Remotion), 2026-11-01:** `happy-animado-{tarro,verano}-{vertical,feed-4x5}.mp4`, sin audio. Ver [[reference-motion-remotion-nube]].
    - **2 videos UGC con voz nueva (2026-11-01).** Samuel dijo que lo animado "es pura foto"; pidió los 2 mejores videos con un audio parecido al original pero sin promesas.
      - `happy-ugc-senor.mp4` (17 s): el influencer del tarro solo en el gancho (0–2,65 s, para que no se note que la boca no cuadra), luego el tarro, la copa al vaso, la foto de porciones y el cierre animado. Voz de ElevenLabs "Lizardo". Guion: "Si buscas algo rico y fácil para tu rutina, chécate este: el Happy Cleaner, mix de frutas sabor sandía. Le echas una copita al agua fría, revuelves y listo. Trae fibra e inulina, y el tarro te rinde como veinticinco porciones. Pídelo hoy: lo pagas al recibir y el envío es gratis."
      - `happy-ugc-muchacha.mp4` (19,7 s): video `4104ffaa…` de la muchacha preparándolo y tomándolo, con los letreros de salud difuminados. El final, donde ella muestra la cintura, se cambió por el tarro en la mano y el cierre animado. Voz "Catalina". Guion: "Les cuento cuál es mi bebida favorita de la mañana: el Happy Cleaner sabor sandía. Echas una porción en agua fría, revuelves... ¡y miren ese color! Sabe delicioso, súper refrescante. Ahora viene en tarro: rinde más y ahorras más. Y lo pagas cuando te llega, con envío gratis."
      - Los subtítulos nuevos son cajas blancas fijas que tapan los subtítulos viejos quemados (`herramientas/subtitulo-png.sh`).
      - Se arman con `herramientas/happy-ugc-senor.sh` y `happy-ugc-muchacha.sh` (ffmpeg). Los originales y las voces quedan solo en la sesión; para rehacerlos hay que volver a subir los videos y generar las voces.
      - **Riesgos:** los videos son de otros creadores (pueden reclamar derechos) y en el del señor los labios no cuadran del todo con la voz nueva.
    - **Para más videos** se le sugirió pedirle al proveedor los videos sin subtítulos y de la versión en tarro, o grabar uno propio cuando llegue el producto.
- **Conector de Dropi (desde 2026-12-04):** `list_products` solo muestra unos 89 productos de un proveedor (Premier); los demás no aparecen. Pero `quote_shipping` sí cotiza cualquier producto por su ID, y si tiene diseños hay que pasarle el ID de la variación (sale en la tabla de variaciones de Dropi). Las fotos y el costo hay que pedírselos a Samuel.
- **Espejo retrovisor con doble cámara DVR (2026-11-19, landing rehecha el 2026-11-28)**: producto de Dropi (ID 1077944, proveedor "Tienda de Clicks", bodega Bogotá).
  - **Costo y precio:** costo $45.000 (Dropi sugiere $80.000). Precio **$119.900**, sacado con la fórmula de la tienda.
    - La otra IA lo había puesto en $109.900.
    - El 2026-11-19 lo subí, y entre el 2026-11-19 y el 2026-11-28 volvió a $109.900 sin saber quién lo cambió. El 2026-11-28 lo volví a poner en $119.900.
  - **Producto en Shopify:** `gid://shopify/Product/10233010487543` (handle `espejo-retrovisor-doble-camara-dvr`), variante `52225356628215`, SKU `TOV-ESPEJO-DVR`.
    - Etiquetas: `Carro y moto`, `Dropi`, `Dropi 1077944`, `Pago contra entrega`, `Tovelya`.
    - Publicado en Tienda online, Facebook & Instagram y TikTok.
  - **Primera landing:** la hizo otra IA (Shopify o el Claude del navegador) el 2026-11-19, directamente en el tema en vivo `181906309367`, plantilla `product.espejo-retrovisor`. Estaba mal:
    - Mucho texto.
    - Fotos del proveedor con letras en inglés y chino.
    - Videos y preguntas del cepillo.
  - **Landing nueva (estándar):** 12 fotos hechas con Codex desde la foto real (`herramientas/prompts-espejo-dvr-2026-11-19.md`), 12 banners (`herramientas/banners-espejo-dvr.sh`) y plantilla de `herramientas/plantilla-espejo-dvr.mjs`.
    - Respaldo en `respaldos/2026-11-19-product.espejo-retrovisor.json`.
    - Está en el tema `Tovelya - espejo DVR (prueba)` (`182890463479`), copia del tema en vivo del 2026-11-19. **Samuel lo publicó el 2026-11-28: es el tema en vivo (MAIN).**
    - Sin videos: el proveedor no mandó ninguno.
    - La galería del producto quedó con 7 fotos nuevas. Se quitaron las del proveedor, pero los archivos siguen en Shopify.
  - **Ojo:** otra IA escribe en el tema en vivo; el 2026-11-19 cambió `AGENTS.md` y la plantilla del espejo. Antes de publicar una copia, revisar que no se pierda nada nuevo del tema en vivo.
- **Funda navideña para silla (nueva, 2026-12-05)**: producto de Dropi (ID 2279476), poliéster de 190 g, respaldo de 45 a 65 cm y asiento de 40 a 50 cm.
  - **Costo:** $9.500 por funda, cualquier diseño.
  - **Flete real cotizado en Dropi (2026-12-05, contra entrega, el más caro de Bogotá, Medellín y Barranquilla):** 1 funda ≈ $21.730, 4 ≈ $26.448 y 6 ≈ $29.187.
  - **Precio pedido por Samuel:** sacar el flete y ganar el 30 %. Se calculó (costo + flete) ÷ 0,70, redondeado a …9.900:

    | Pack | Precio | Ganancia aprox. antes de publicidad |
    |---|---|---|
    | 1 funda | $49.900 | $18.400 |
    | 2 fundas | $69.900 | $26.900 |
    | 4 fundas | $99.900 | $35.400 |
    | 6 fundas | $129.900 | $43.700 |

  - **Producto en Shopify:** `gid://shopify/Product/10263858577655` (handle `funda-navidena-para-silla`), plantilla `product.funda-navidena`.
    - Tipo `Hogar`. Etiquetas: `Hogar`, `Navidad`, `Dropi`, `Dropi 2279476`, `Pago contra entrega`, `Tovelya`.
    - Publicado en Tienda online, FB&IG y TikTok.
    - 48 variantes: opción **Diseño** (12) × **Cantidad** (1, 2, 4 y 6). SKU `TOV-FUNDA-<DISEÑO>-<n>`. Cada variante lleva la foto de su diseño.
  - **Variaciones de Dropi para despachar** (Shopify → Dropi):

    | Diseño en Shopify | ID de variación en Dropi |
    |---|---|
    | Chimenea | 2385649 |
    | Subiendo escaleras | 2550859 (stock bajo: 41) |
    | Papá y Mamá Noel | 2385655 |
    | Klaus regalo | 2512902 (stock 131) |
    | Reno, copo y galleta | 2476953 |
    | Merry Christmas | 2385652 |
    | Ángel | 2385656 |
    | Pesebre | 2385651 |
    | Bienvenido | 2385650 |
    | Bambi bufanda roja | 2385653 |
    | Copo de nieve | 2385654 |
    | Papá Noel tierno | 2477634 |

  - **Fotos:**
    - Las 12 del proveedor (una por diseño) van como foto de variante: `tovelya-funda-diseno-*`.
    - 7 hechas con Codex desde la foto real: `tovelya-funda-{comedor,familia,antes-despues,poner,elastico,negocio,variedad}`. Prompts en `/home/user/trabajo/funda/preparar-codex.sh`; esa carpeta no está en git.
    - 12 banners con `herramientas/banners-funda-navidena.sh`.
  - **Landing:** tema **`Tovelya - funda navideña (prueba)` (`183460331767`)**, copia del tema en vivo del 2026-12-05. **Sin publicar.**
    - Plantilla hecha con `herramientas/plantilla-funda-navidena.mjs`.
    - **Sección nueva `tovelya-selector-funda`** (copia en `herramientas/seccion-tovelya-selector-funda.liquid`): cuadrícula de diseños con foto y botones de pack con precio y precio por unidad. Cambia `?variant=` y su botón abre EasySell.
    - Todos los botones de la página bajan al selector (`#disenos`).
    - Probado el 2026-12-05: al escoger Pesebre + 4 fundas la URL quedó con la variante `52359619936503` y el formulario abrió. No alcancé a ver el total dentro del formulario porque Cloudflare bloqueó el navegador automático.
- **Limpiador de vidrios con líquido (nuevo, 2026-10-29)**: producto de Dropi (ID 1918768, proveedor "Impulsa").
  - **Costo:** $6.375, precio de liquidación; antes costaba $8.500, así que puede volver a subir.
  - **Precio:** $69.900, con la fórmula de la tienda. Con $30k de envío, $15k de publicidad y $2k de otros quedan unos $16.500 por venta, poco. Conviene ofrecer packs de 2 o 3.
  - Es un bloque rojo de 10,5 × 7,2 cm con esponja blanca y 120 ml de líquido adentro: se presiona, se frota el vidrio y se enjuaga.
  - **Producto en Shopify:** `gid://shopify/Product/10174771921143` (handle `limpiador-de-vidrios-con-liquido`), variante `51602091278583`, SKU `TOV-LIMPIA-VIDRIO-120`.
    - Etiquetas: `Carro y moto`, `Dropi`, `Dropi 1918768`, `Pago contra entrega`, `Tovelya`. Por la etiqueta entra a la categoría Carro y moto.
    - ACTIVO y publicado en Tienda online, Facebook & Instagram y TikTok.
    - Galería: 7 fotos nuevas.
  - **Fotos:** las de Dropi traen texto, "LIQUIDACIÓN" y la marca del proveedor, y Samuel pidió no usarlas. Se hicieron 7 fotos nuevas con Codex tomando como referencia el producto real: `tovelya-vidrio-catalogo`, `-parabrisas`, `-antes-despues`, `-retrovisor`, `-boton`, `-noche` y `-mano`. Los prompts están en `herramientas/prompts-limpiador-vidrio-2026-10-29.md`.
  - **Banners:** 7, `tovelya-vidrio-b1-claro` … `b7-pago`, hechos con `herramientas/banners-limpiador-vidrio.sh`. El b7 reutiliza la foto de entrega del cepillo.
  - **Segunda tanda (2026-10-29):** Samuel pidió más imágenes, con antes y después y los beneficios en imágenes. Se agregaron 5 banners y quedaron 12 en total, con 6 botones de pedir.
    - **3 de antes y después:** `b8-antes-parabrisas`, `b9-antes-retrovisor` y `b10-antes-ventana`.
      - Cada uno sale de una sola foto de Codex dividida a la mitad, para que las dos partes sean la misma escena: `split-*`.
      - Las cápsulas "ANTES" y "DESPUÉS" se ponen con `herramientas/banner-antes-despues.sh`.
    - **1 de beneficios:** `b11-beneficios`, con 4 checks verdes y la foto de catálogo. Se hace con `herramientas/banner-lista.sh`.
    - **1 de cómo se usa en 3 pasos:** `b12-pasos` (presiona, frota y enjuaga), con foto, número naranja y texto. Se hace con `herramientas/banner-pasos.sh`. La foto del paso 3 es nueva: `enjuague`.
    - Estas 3 herramientas sirven para cualquier landing.
  - **Landing:** plantilla `product.limpiador-vidrio` en el tema de prueba `182115893495` (el mismo del cepillo v4), hecha con `herramientas/plantilla-limpiador-vidrio.mjs`. **Sin publicar.**
    - Mientras no se publique, la tienda en vivo muestra el producto con la plantilla normal.
    - Orden: 7 fotos deslizables, confianza, 7 banners con un botón cada 2, formulario, cierre y barra.
    - Sin precio tachado.
    - **No tiene videos:** el proveedor tiene creativos en Google Drive, pero esta sesión no llega a drive.google.com.
  - **Textos:** solo lo que hace (quitar la película grasosa y las manchas de agua). No se promete repelente de lluvia ni "hidrofobicidad".
- Otros productos activos con landing: trapero, bomba de vacío, compresor/arrancador, mini proyector, inflador 4 en 1, hidrolavadora, camisilla térmica, faja, soporte térmico de hombro, chaleco postural, CarPlay para moto, traje impermeable, báscula, trampolín, robot limpiador, cepillo de cocina, monitor TPMS, peluche de Jesús (rojo/azul).
- Peluche de Jesús: las imágenes nuevas se generan con los prompts de `assets/products/peluche-jesus/landing/PROMPTS-CODEX.md`. Cuando estén en `.../landing/generated/`, se suben con `shopify/deploy-peluche-jesus-images.py`.

## Campaña de Meta del cepillo
- Cuenta "Tovelya Ads". Campaña `TOV | Ventas | Cepillo eléctrico | Prueba`, presupuesto de campaña $20.000/día, Advantage+.
- **Apagada desde el 2026-10-13**: la cuenta tiene **saldo pendiente sin pagar** y Meta dejó de entregar. Samuel tiene que pagarlo.
- El conector de Meta (MCP) todavía no está habilitado para esa cuenta. Se volvió a revisar el 2026-10-23: Meta responde "se está habilitando poco a poco". Ese mismo día la cuenta salía ACTIVA y con método de pago. Las otras dos cuentas que ve el conector no son de Tovelya: `2193609430978035` es la personal, con publicaciones de Marketplace, y `AllDrop`. No crear campañas de Tovelya ahí.
- 2026-10-23: Samuel pidió una campaña CBO de $20.000/día para la pantalla CarPlay, copiando la estructura de la del cepillo, desde el 2026-10-24 a las 5. No se pudo crear desde la nube porque el conector no tiene permiso en Tovelya Ads y la extensión Claude in Chrome no está conectada a la sesión. Se le dieron los pasos para duplicarla él mismo en el Administrador de anuncios. Chrome no tenía la sesión de Facebook abierta.
- Datos de Shopify del 1 al 19 de octubre: 478 visitas a la landing → 87 empezaron el pedido → 9 pedidos → 6 válidos (3 anulados). Del 5 al 8 de octubre hubo 214 visitas de anuncios y 0 pedidos (causa sin revisar).
- Anuncio ganador según los UTM: `cepillo-video-ducha`.
- **Resultados en Shopify del 2026-10-24 al 2026-10-28** (revisado el 2026-10-28; Meta sigue sin dar acceso a la cuenta, así que el gasto no se vio):

  | Producto | Visitas desde redes | Pedidos | Fechas | Precio |
  |---|---|---|---|---|
  | Cepillo | 72 | 6 | #1017–#1020, #1022, #1023 | $129.900 |
  | Pantalla CarPlay | 40 | 3 | #1021, #1024, #1025; tres clientes distintos | $179.900 |

  - Las 9 llegaron por el formulario de EasySell, todas el 24 y el 25 de octubre.
  - El #1016 (2026-10-23) fue la prueba y quedó anulado.
  - **Desde el 2026-10-26 no hay ni una visita desde redes ni un pedido.** Hay que revisar si los anuncios se frenaron por el pago o por otra cosa.
  - Lo máximo que se puede gastar en publicidad por cada pedido que entra, aproximado: cepillo unos $27.000 (meta ≤ $18.000) y CarPlay unos $30.000 (meta ≤ $20.000).
- Plan completo: `assets/ads/cepillo/PLAN-ESTRATEGIA.md` (en el proyecto local). Costo máximo por pedido ≈ $27.000; meta ≤ $18.000.

## SEO (2026-10-19)
- Auditoría claude-seo-ai: SEO 67,6 (D) e IA 62 (D), medidos **antes** de los arreglos.
- Arreglado con `shopify/deploy-seo-fixes.py`, `deploy-seo-fixes-2.py` y `deploy-product-seo.py`:
  - Títulos y descripciones del inicio, las colecciones, Contacto, el blog, el catálogo y los productos.
  - Datos de producto y ruta de navegación para Google; la organización identificada.
  - Imagen por defecto para cuando se comparte un enlace.
  - Un solo título principal por página; se quitaron los títulos que cambiaba el código; textos en español.
  - Imágenes livianas en el inicio; productos asignados a sus categorías.
- Pendiente: una página "Quiénes somos", razón social/NIT, garantía y especificaciones por producto, testimonios.

## Herramientas instaladas
- En la nube (desde 2026-10-21): los 7 plugins de Hainrixz se instalan solos en cualquier sesión abierta sobre este repositorio (`.claude/settings.json`). Las skills de Moni Makers todavía no están en la nube.
- En el computador: plugins de Hainrixz: claude-ads, creative-architect, claude-seo-ai, motion-architect, jarvis-architect, the-architect, matriz-viralidad (ver la nota `reference_hainrixz_skills.md`).
- **Codex para terminal** (`@openai/codex` 0.163.0), instalado el 2026-10-19 para generar imágenes con la cuenta de ChatGPT Plus de Samuel. En PowerShell se usa `codex.cmd`, porque Windows bloquea los `.ps1`. Al cerrar la sesión, el inicio de sesión (`codex.cmd login`) estaba en curso y sin confirmar.

## Preguntas abiertas para Samuel
1. Bomba de vacío: la landing vende solo BLANCO a $119.900, pero en Shopify existen NEGRO y "Única" a $109.900, con precio tachado de $149.900. ¿Cuál es la oferta real?
2. La landing de la bomba muestra "Ref. Premier 1454" al cliente: ¿se quita?
3. El peluche y el traje impermeable no están en ninguna categoría.
4. Precio del peluche: $99.900 (el mercado está entre $55.000 y $69.900).
5. Confirmar con Premier el stock y el costo del TPMS (ref 1633) y del compresor (ref 1581).

## Almohada ortopédica cervical (videos, 2026-12-05)
- **Producto:** `/products/almohada-ortopedica-cervical`, `gid://shopify/Product/10169175212279`, variante `51434050289911`, $119.900, plantilla `product.almohada-cervical`. La landing es la vieja con texto, del 2026-10-28.
- **Videos (2026-12-05):** Samuel mandó 5 videos de influencers (y dijo que manda 3 más).
  - Se recortaron 5 tramos limpios, sin audio, en 360×640, con `clip-vertical.sh`: `tovelya-almohada-video-{nueva,forma,boca-arriba,de-lado,hombro}.mp4`.
  - Se dejaron por fuera los dibujos de columna, las radiografías y los pantallazos de reseñas.
  - Van en la fila de videos (`encasa` con `reproducir_todos`), después de la confianza.
- **Plantilla:** `herramientas/plantilla-almohada-cervical.mjs`. Respaldo en `respaldos/2026-12-05-product.almohada-cervical.json`.
  - Se quitaron las secciones ocultas que eran restos del cepillo (packs y preguntas).
  - Está en el tema **`183460331767`** (el mismo de la funda). **Sin publicar.**
- **Ojo:** en los videos la almohada es gris o blanca, y la de las fotos de la tienda es blanca con los lados negros. La forma es la misma.
- **Landing completada (2026-12-06), a pedido de Samuel ("completarla"):** ahora tiene el estándar completo.
  - Arriba, 7 fotos deslizables: 6 hechas con Codex desde la foto real (`tovelya-almohada-{lado,arriba,catalogo,mano,pareja,manana}`) y la original `cuello-02`.
  - Después vienen la confianza, la fila de 5 videos y 10 banners (`herramientas/banners-almohada-cervical.sh`) con un botón cada 2.
  - Al final: formulario, cierre y barra. Se quitaron todas las secciones de texto largo.
  - Prompts en `herramientas/prompts-almohada-cervical-2026-12-06.md`. Plantilla en `herramientas/plantilla-almohada-cervical.mjs`. Respaldo en `respaldos/2026-12-06-product.almohada-cervical.json`.
  - Las 6 fotos nuevas también se agregaron a la galería del producto.
  - Revisada en celular. Está en el tema `183460331767`, **sin publicar**.
- **Fotos rehechas (2026-12-06), por pedido de Samuel:**
  1. En las primeras fotos la almohada salía parada o girada.
  2. Samuel mandó la foto real: **parte de arriba gris oscuro con un botón hundido en el centro y costados de malla crema** (como en los videos). La blanca con negro no es la que llega.
  3. Se rehicieron las 8 fotos con esa referencia y con un cuadro de los videos como guía de cómo se usa: la almohada **acostada plana** y la cabeza encima.
  4. Se rehicieron los banners. Los archivos se reemplazaron en Shopify con el mismo nombre (`fileUpdate originalSource`).
  5. Se quitaron de la galería del producto las fotos viejas blancas con negro (`tovelya-almohada-cuello-01/02`); los archivos siguen en Shopify. Se agregó `tovelya-almohada-caja`.
  - Prompts en `herramientas/prompts-almohada-cervical-gris-2026-12-06.txt`.

## Tablero mágico LED para dibujar (nuevo, 2026-12-07)
- **Dropi:** ID 2239277, proveedor Tienda Oshop, bodega Bogotá, stock 620.
  - Costo $15.900 (Dropi sugiere $29.900).
  - Acrílico de 20 × 30 cm con base LED USB, 7 marcadores y paño.
- **Flete real (contra entrega, el más caro, Barranquilla):** 1 = $21.730, 2 = $23.159 y 3 = $25.079.
- **Precios:** Samuel pidió ganar más en los packs, porque vendió 6 fundas y solo le quedaron unos $20.000, pero sin dejar de ser económicos:

  | Pack | Precio | Ganancia aprox. antes de publicidad |
  |---|---|---|
  | 1 | $59.900 | $22.300 |
  | 2 | $89.900 | $34.900 |
  | 3 | $119.900 | $47.100 |

- **Producto en Shopify:** `gid://shopify/Product/10270019518711` (handle `tablero-magico-led-para-dibujar`), plantilla `product.tablero-led`.
  - Opción "Cantidad". Variantes: 1 → `52392235565303`, 2 → `52392235598071`, 3 → `52392235630839`. SKU `TOV-TABLERO-LED-<n>`.
  - Tipo `Entretenimiento`. Publicado en los 3 canales.
- **Fotos:** 8 hechas con Codex a partir de las fotos de Dropi (`herramientas/prompts-tablero-led-2026-12-07.md`). 10 banners con `herramientas/banners-tablero-led.sh`.
- **Plantilla:** `herramientas/plantilla-tablero-led.mjs`. Respaldo en `respaldos/2026-12-07-product.tablero-led.json`.
- **Sección nueva `tovelya-selector-cantidad`** (`herramientas/seccion-tovelya-selector-cantidad.liquid`), para productos con una sola opción de packs:
  - Muestra botones con el precio total y el precio por unidad (redondeado a 100).
  - Cambia `?variant=` para EasySell.
  - Los botones de la página bajan a `#cantidad`.
- **Dónde está:** tema `183460331767` (el de la funda y la almohada), **sin publicar**.
- **Pendiente:** Samuel no ha respondido si sube los packs de las fundas a $74.900 / $109.900 / $139.900. No se cambiaron.
- **Aviso "Llega antes del 24" (2026-12-07, lo pidió Samuel):** se puso en las landings del tablero y de la funda navideña:
  - en la barra de arriba, en la etiqueta de la foto principal y en las garantías del inicio;
  - en la nota del selector y en el cierre.
  - El texto completo es "Pide hasta el 18 de diciembre y te llega antes del 24": se dejó un plazo para que la promesa se pueda cumplir, porque la entrega tarda 2 a 5 días hábiles.
  - ~~Después del 18 de diciembre hay que quitarlo o cambiarlo.~~ **2026-12-18: Samuel decidió dejar los avisos así** (helados, tablero y funda). No volver a preguntar; si después pide quitarlos, hay respaldos con fecha 2026-12-07 en `respaldos/`. El contador de helados se esconde solo.
- **Fundas: packs más caros (2026-12-07, aprobado por Samuel):** 1 funda $49.900 (igual), 2 → **$74.900**, 4 → **$109.900**, 6 → **$139.900**. Ganancia aproximada antes de publicidad: $31.900, $45.400 y $53.700.
  - Se cambiaron las 36 variantes en vivo, el banner `tovelya-funda-b8-packs` (mismo archivo, reemplazado) y los textos de la plantilla.
  - El selector toma los precios de Shopify solo.

## Tabla para hacer helados — landing de prueba con el brief nuevo (2026-12-15)
- **Dropi:** ID 2117966, proveedor Gold Stone, bodega Bogotá.
  - Costo $19.000 (Dropi sugiere $35.000).
  - Colores: rosado (variación 2070380) y verde (2070381); el blanco está agotado. El proveedor dice que no se escoge color.
- **Flete real:** 1 = $21.730, 2 = $23.159 y 3 = $25.079.
- **Precios con la regla de packs:**

  | Pack | Precio | Ganancia aprox. antes de publicidad |
  |---|---|---|
  | 1 | $59.900 | $19.200 |
  | 2 | $94.900 | $33.700 |
  | 3 | $129.900 | $47.800 |

  El "ahorras" se calcula contra comprar cada unidad suelta. Es real, no un descuento inventado.
- **El brief:** Samuel mandó un PDF ("Landing de prueba: libro bilingüe") con otra forma de hacer landings:
  - Un solo archivo HTML, móvil primero.
  - 12 secciones en orden: barra fija, hero, prueba social sin inventar, problema, solución, demostración, comparación, cómo se usa, oferta por cantidad, garantía, formulario propio con departamento y ciudad, y preguntas.
  - Barra de pedir abajo y botón flotante de WhatsApp.
  - Sin enviar datos a un servidor (queda comentado dónde se conecta).
- **Cómo se hizo:** se aplicó el brief a la tabla de helados con la skill `landing-cro`.
  - Archivo: `herramientas/landing-prueba-helados.html`. Para reutilizarlo con otro producto se cambia el objeto `CONFIG` y los textos.
  - 8 fotos con Codex (`herramientas/prompts-helados-2026-12-15.md`), subidas a Shopify Files (`tovelya-helados-*.jpg`) y enlazadas desde el CDN.
- **Prueba en celular (Playwright):** el total cambia con la oferta, la ciudad depende del departamento y sale la pantalla de gracias. No hay errores ni scroll de lado.
- El HTML suelto tiene un formulario propio que NO manda el pedido a ningún lado. Por eso se pasó a Shopify (abajo).
- **Ya está en Shopify (2026-12-15), Samuel dijo "Pasarla a Shopify":**
  - Producto: Product/10296830787831, handle `tabla-para-hacer-helados`, plantilla `product.tabla-helados`, tipo Cocina, publicado en los 3 canales, con las 8 fotos.
  - Variantes (opción Cantidad): 1 tabla 52563322011895 ($59.900), 2 tablas 52563322044663 ($94.900), 3 tablas 52563322077431 ($129.900). Costo $19.000 por tabla.
  - 13 secciones `tovelya-helados-*` en el tema 183460331767 (barra arriba, inicio, confianza, problema, beneficios, fotos, comparación, pasos, ofertas, garantía, pedido, preguntas, barra fija con WhatsApp). Diseño rosado del brief, no el azul de Tovelya.
  - El formulario propio se cambió por **EasySell**: las ofertas cambian `?variant=` (arranca marcada la de 2 tablas) y los botones de ofertas, pedido y barra fija abren `openTysloForm()`. Los del inicio y pasos bajan a las ofertas. Probado: al marcar 3 tablas el botón dice "PEDIR 3 TABLAS – $129.900" y abre el formulario.
  - Los precios salen del producto (si se cambian en Shopify, la landing se actualiza sola).
  - Archivos: `herramientas/helados/generar-secciones.mjs` (genera las secciones) y `herramientas/helados/plantilla-tabla-helados.mjs` (la plantilla).
  - Subida sin pegar archivos grandes: se suben como .txt con `stagedUploadsCreate` y `themeFilesUpsert` los toma con `body {type: URL}`. Un `text` con `default: ''` hace fallar la sección sin avisar.
  - **Fotos v2 (2026-12-15, Samuel: "pon fotos reales y más fotos"):** Samuel mandó 3 fotos del proveedor. La rosada es la nuestra; la blanca no se muestra (está agotada) y la crema con ranuras es de otra marca, no se usa.
    - Detalle real: el marco es muy grueso y redondeado, y las espátulas tienen un mango largo que termina en un **aro alargado abierto**. Las fotos de IA v1 no lo tenían, así que se rehicieron las 8 con la foto real como guía (`herramientas/prompts-helados-v2-2026-12-15.md`) y se reemplazaron con `fileUpdate originalSource` (mismos nombres).
    - 4 fotos nuevas: `verde`, `yogur` (yogur congelado con frutas, como la foto pequeña del proveedor), `servir` (niños comiendo) y `mesa` (mamá mostrando la tabla). Más la foto real `tovelya-helados-real.jpg`, que va de primera en la galería del producto y en el carrusel "Míralo" (8 fotos).
    - El inicio tiene un ajuste "Encuadre vertical de la foto" (25 %) para que no corte las caras.
  - **v2 de la landing (2026-12-15, Samuel: "acomódalo para que quede así [como el cepillo]... prefiero que sea más de imágenes que texto"):** la plantilla `product.tabla-helados` ahora usa el formato estándar de Tovelya (como el cepillo y el tablero) y no las secciones rosadas:
    - Fotos deslizables arriba (7: hero, real, rollos, hermanos, sabores, yogur, verde), selector de 1/2/3 tablas, confianza, 10 banners 4:5 con un botón cada 2, formulario, cierre y barra fija. Incluye "Llega antes del 24".
    - Banners: `herramientas/banners-tabla-helados.sh` (`tovelya-helados-b1…b10`). Plantilla: `herramientas/plantilla-tabla-helados-v2.mjs`.
    - Las secciones rosadas `tovelya-helados-*` quedan en el tema sin usarse (la v1 se regenera con `herramientas/helados/plantilla-tabla-helados.mjs`).
  - **v3, mezcla (2026-12-15, Samuel: "haz una combinación entre ambas, texto e imágenes, porque la landing se acaba de una"):** misma parte de arriba (fotos deslizables, packs, confianza) y después se alternan 2 banners + botón con una sección de texto:
    - orden: banners 1-2 → problema (azul oscuro) → beneficios → banners 3-4 → carrusel "Míralo" (8 fotos) → banners 5-6 → comparación → banners 7-8 → garantía con WhatsApp → banners 9-10 → preguntas → formulario → cierre → pie → barra fija.
    - Las secciones `tovelya-helados-*` se pasaron a colores (azul marino, verde azulado, naranja) y letras (Inter/Manrope) de Tovelya, así que se ven igual que el resto. Cada grupo de banners es una sección `tovelya-imagenes` aparte.
    - **Este es el formato recomendado para las próximas landings largas.**
    - 2026-12-15, Samuel: "lo que había acá de la anterior con la canasta me gustaba más": se quitaron la barra de anuncio y la cabecera propias (`tovelya-cepillo-v2-topbar` ESCONDE el encabezado del tema). Ahora sale el encabezado normal de la tienda: menú, buscar, cuenta y canasta.
    - 2026-12-15, Samuel: "acomoda esta línea para que quede así [barra oscura del cepillo] y también que envíos rápidos y confiables": nueva sección `tovelya-barra-anuncio` (copia en `herramientas/seccion-tovelya-barra-anuncio.liquid`). Es la barra oscura con la cápsula amarilla, pero NO esconde el encabezado: esconde solo la barrita blanca de anuncios del tema y se sube encima del menú y la canasta. Mensajes: "No pagas nada ahora · Pagas cuando te llega", "Envíos rápidos y confiables" (los dos se ven en el celular), "Envío gratis a toda Colombia" y "Confirmamos tu pedido por WhatsApp" (solo en el computador).
    - **Precios nuevos (2026-12-15, Samuel: "ganándole el 30% toca venderla a 80 mil con gastos ya incluidos" y que cada pack salga más barato por unidad pero gane más):** 1 = $79.900, 2 = $129.900 ($64.950 c/u), 3 = $179.900 ($59.967 c/u). Ganancia antes de publicidad ≈ $39.170 / $68.741 / $97.821. Se cambiaron las variantes, el banner de packs (`b9`, mismo archivo) y los textos de la plantilla. Los precios viejos ($59.900 / $94.900 / $129.900) ya no van.
    - Se arregló `tovelya-selector-cantidad`: el precio por unidad ahora redondea al peso (antes cortaba: salía $59.966). También corrige el tablero.
    - **Ofertas llamativas (2026-12-15, Samuel mandó de ejemplo onstokcolombia.com "más elegidos, que rebote, más interactivo"):** nueva sección `tovelya-packs` (copia en `herramientas/seccion-tovelya-packs.liquid`) en lugar de `tovelya-selector-cantidad`:
      - Tarjetas con foto pequeña de 1, 2 y 3 tablas (`tovelya-helados-pack-1/2/3.png`, hechas de la foto real).
      - Etiquetas que rebotan ("✅ Envío gratis", "🔥 Más elegida", "🎁 Mejor precio"), "Sale a $X c/u", precio de las sueltas tachado con "Ahorras $X" (real) y la tarjeta elegida en amarillo con ✓.
      - Botón que late ("✅ Pedir 3 tablas · $179.900") que abre EasySell, y sellos debajo.
      - Contador REAL hasta el 18 de diciembre 23:59 (hora Colombia); cuando pasa la fecha se esconde solo junto con el texto de urgencia.
      - NO se copiaron "1.225 vendidos · solo 15 disponibles" ni el "antes $115.000": son inventados.
      - Reutilizable en otros productos con packs (los precios salen de las variantes).
    - **Subida de $5.000 (2026-12-18, Samuel: "nos subieron el precio"):** 1 = $84.900, 2 = $134.900 ($67.450 c/u), 3 = $184.900 ($61.633 c/u). Se cambiaron las variantes, el banner de packs `b9` (mismo archivo) y los textos de la plantilla. El costo en Shopify sigue en $19.000 por tabla porque Samuel no dijo el costo nuevo: actualizarlo cuando lo diga.
    - **Videos (2026-12-16, Samuel mandó 5):** el 2.º y el 5.º eran el mismo video, así que se subieron 4: `tovelya-helados-video-rosada/sabores/rollos/regalo.mp4`. Van en un carrusel `tovelya-cepillo-v2-encasa` ("Así se hace el helado en rollitos", se reproducen solos y sin sonido), justo después de la confianza y antes de los banners. Ojo: en algunos videos salen tablas de otros colores (morada, verde agua, blanca) y traen textos de otras tiendas.
    - **Ventana "¡Espera!" del 5% (2026-12-16):** Samuel la pidió igual a la de onstokcolombia, "que esté pero que no funcione" mientras coordina el presupuesto del descuento. Sección `tovelya-espera` (copia en `herramientas/seccion-tovelya-espera.liquid`), al final de la plantilla, con `activa: false`: los clientes NO la ven. Samuel la ve agregando `&ver_espera=1` al link de vista previa (sale con un aviso rojo de "vista previa"). El botón solo abre el formulario y NO aplica descuento.
      - **PENDIENTE:** cuando Samuel apruebe el 5%, crear un descuento real (código o descuento automático que EasySell respete), probarlo y recién ahí marcar "Activa". Nunca prenderla sin descuento real (sería prometer algo falso).
      - Cuando esté activa sale una vez por visita: en el computador al sacar el mouse por arriba y en el celular al subir rápido después de bajar, pasados 10 segundos.
    - 2026-12-15, Samuel: "pon que también hay verde": el inicio dice "Rosado o verde" (etiqueta, texto y un check) y la foto verde va de 3.ª en las fotos de arriba y de 2.ª en la galería. El color sigue siendo según disponibilidad (el proveedor no deja escoger).
  - Falta que Samuel toque **Publicar** en el tema 183460331767.
