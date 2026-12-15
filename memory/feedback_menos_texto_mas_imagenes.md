---
name: feedback-menos-texto-mas-imagenes
description: Samuel wants landings with little text and many images that carry the text inside them (stacked banners with order buttons in between)
metadata:
  type: feedback
---

On 2026-10-22, looking at the coffee landing, Samuel said "hay demasiado texto" and asked for less text and more images "con texto", "bien bacano".

He approved the result the same day ("perfecto hermoso") and asked that it **always** be done this way. It is now the standard for every landing (summary in `CLAUDE.md`).

**Why:** his buyers scroll on mobile and read images, not paragraphs. Long text sections (benefits, comparisons, FAQs) lose them.
**How to apply:** keep a short hero (title, 3 checks, price, button), then a column of 4:5 banners (1080×1350) with one idea each: photo on top and a cream panel with a tag, a big two-line title and one small line. Make them with `herramientas/banner.sh` (real font, so no misspellings). Show them with the `tovelya-imagenes` section and put an order button every 2–3 images. Hide the text-heavy sections. On 2026-10-29 Samuel asked for "antes y después" and benefits "pero en imágenes" too. Every landing should now include 2 or 3 before/after banners (`herramientas/banner-antes-despues.sh` on a single split photo), one benefits banner with checks (`banner-lista.sh`) and one 3-step how-to banner (`banner-pasos.sh`). See [[feedback-landing-clara-y-simple]] and [[feedback-landing-add-ctas-dont-remove]].

**2026-12-15:** Samuel probó una landing de mucho texto (brief nuevo, tabla de helados) y pidió volver al formato del cepillo: "esta me ha convertido mucho, prefiero que sea más de imágenes que texto". El formato del cepillo (fotos deslizables arriba + banners con texto adentro) es el que se usa siempre.
El mismo día, al ver la de solo banners, pidió una mezcla: "haz una combinación entre ambas, texto e imágenes, porque la landing se acaba de una". Quedó así: arriba el formato del cepillo, y abajo se alternan 2 banners + botón con una sección corta de texto (problema, beneficios, carrusel de fotos, comparación, garantía, preguntas). Ejemplo: `herramientas/plantilla-tabla-helados-v2.mjs`.
También el 2026-12-15: a Samuel le gusta más el encabezado normal de la tienda (menú, buscar, cuenta y canasta) que la cabecera propia con el botón "Pedir". En las landings nuevas no se usan `tovelya-cepillo-v2-topbar` ni `tovelya-cepillo-v2-cabecera` (la barra esconde el encabezado del tema). Para la barra oscura de arriba se usa `tovelya-barra-anuncio`, que la deja encima del encabezado normal y lleva "Envíos rápidos y confiables".
