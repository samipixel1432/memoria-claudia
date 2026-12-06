#!/bin/bash
# Banners 4:5 de la almohada ortopédica cervical (colores originales de Tovelya). Sin promesas de salud: comodidad y forma.
# Uso: banners-almohada-cervical.sh <carpeta-con-generadas/> <foto-de-entrega>
C="$1"; ENTREGA="$2"; H=/home/user/memoria-claudia/herramientas; export PALETA=tovelya
g="$C/generadas"; o="$C/banners"; mkdir -p "$o"
convert "$g/catalogo.png" -resize 1080x -gravity center -crop 1080x520+0+0 +repage "$C/ancho-catalogo.jpg"
bash $H/banner.sh "$g/lado.png"   "$o/tovelya-almohada-b1-lado.jpg"   "Si duermes de lado" "Tu hombro"   "tiene su espacio" "Recortes a los lados para el hombro." 50
bash $H/banner-antes-despues.sh "$g/split.png" "$o/tovelya-almohada-b2-antes.jpg" "Antes y después" "La cabeza" "bien alineada" "Almohada plana vs. almohada cervical." 50
bash $H/banner.sh "$g/arriba.png" "$o/tovelya-almohada-b3-arriba.jpg" "Si duermes boca arriba" "La cabeza" "en el centro" "Y el cuello apoyado en la curva." 50
bash $H/banner.sh "$g/mano.png"   "$o/tovelya-almohada-b4-espuma.jpg" "Espuma viscoelástica" "Se acomoda" "a tu cabeza" "Y vuelve a su forma cada mañana." 50
bash $H/banner-lista.sh "$C/ancho-catalogo.jpg" "$o/tovelya-almohada-b5-tiene.jpg" "Lo que tiene" "Pensada para" "tu cuello" \
  "Forma de mariposa" "Dos alturas: 8 y 12 cm" "Medidas: 62 × 37 cm" "Funda suave con malla"
bash $H/banner-pasos.sh "$o/tovelya-almohada-b6-pasos.jpg" "Cómo se usa" "Lista en" "3 pasos" \
  "$g/caja.png" "Sácala y deja que se airee" "Unas horas fuera del empaque." \
  "$g/mano.png" "Escoge la altura" "El lado de 8 o el de 12 cm." \
  "$g/lado.png" "Acomoda el cuello" "La cabeza en el centro."
bash $H/banner.sh "$g/pareja.png" "$o/tovelya-almohada-b7-pareja.jpg" "Para tu cama"   "Cómoda de lado"  "y boca arriba"   "Una para cada uno." 40
bash $H/banner.sh "$g/manana.png" "$o/tovelya-almohada-b8-manana.jpg" "Cada mañana"    "Despierta"       "más descansado"  "Una almohada que se adapta a ti." 40
bash $H/banner.sh "$g/caja.png"   "$o/tovelya-almohada-b9-caja.jpg"   "Lo que recibes" "Tu almohada"     "lista para usar" "Sácala, deja que se airee y a dormir." 50
bash $H/banner.sh "$ENTREGA"      "$o/tovelya-almohada-b10-pago.jpg"  "Pago contra entrega" "No pagas nada" "hasta recibirla" "Envío gratis a toda Colombia." 30
ls "$o"
