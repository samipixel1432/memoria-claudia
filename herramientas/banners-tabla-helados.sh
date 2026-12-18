#!/bin/bash
# 2026-12-18: tabla BLANCA (Samuel). Uso: banners-tabla-helados.sh /home/user/trabajo/helados-blanca <entrega>
# Banners 4:5 de la tabla para hacer helados (Dropi 2117966), colores originales de Tovelya. 2026-12-15.
# Uso: banners-tabla-helados.sh <carpeta-con-generadas/ y real/> <foto-de-entrega>
C="$1"; ENTREGA="$2"; H=/home/user/memoria-claudia/herramientas; export PALETA=tovelya
g="$C/generadas"; o="$C/banners"; mkdir -p "$o"
convert "$C/subir-real/tovelya-helados-real.jpg" -fuzz 2% -trim +repage -resize 1080x520 -background white -gravity center -extent 1080x520 "$C/ancho-real.jpg"
convert "$g/sabores.png" -resize 1080x -gravity center -crop 1080x520+0+0 +repage "$C/ancho-sabores.jpg"
bash $H/banner.sh "$g/hero.png"     "$o/tovelya-helados-b1-hero.jpg"     "Listo en minutos"  "Helado en rollitos" "hecho en casa"   "Con la fruta que tú escojas." 20
bash $H/banner.sh "$g/hermanos.png" "$o/tovelya-helados-b2-ninos.jpg"    "Plan de tarde"     "Los niños lo"       "hacen solos"     "Raspan, enrollan y se lo comen." 30
bash $H/banner.sh "$g/sabores.png"  "$o/tovelya-helados-b3-sabores.jpg"  "Tú escoges"        "Fresa, mango"       "o chocolate"     "Con lo que haya en la nevera." 50
bash $H/banner-lista.sh "$C/ancho-real.jpg" "$o/tovelya-helados-b4-incluye.jpg" "Lo que recibes" "Tabla y" "2 espátulas" \
  "Superficie de metal que enfría" "2 espátulas para enrollar" "Sin cables ni pilas" "Tabla y espátulas blancas"
bash $H/banner-pasos.sh "$o/tovelya-helados-b5-pasos.jpg" "Cómo se usa" "Helado en" "3 pasos" \
  "$g/congelar.png" "Congélala"         "Desde la noche anterior." \
  "$g/verter.png"   "Vierte la mezcla"  "Leche o yogur con fruta." \
  "$g/enrollar.png" "Raspa y enrolla"   "Y sirve tus rollitos."
bash $H/banner.sh "$g/yogur.png"    "$o/tovelya-helados-b6-yogur.jpg"    "Otra receta"       "Yogur congelado"    "con frutas"      "Lo extiendes, se congela y lo partes." 50
bash $H/banner.sh "$g/servir.png"   "$o/tovelya-helados-b7-servir.jpg"   "La recompensa"     "Hecho por ellos"    "y para ellos"    "Un rato juntos, lejos del celular." 30
bash $H/banner.sh "$g/regalo.png"   "$o/tovelya-helados-b8-regalo.jpg"   "Regalo de Navidad" "El regalo que"      "sí van a usar"   "Llega a tu casa y pagas al recibir." 30
bash $H/banner-lista.sh "$C/ancho-sabores.jpg" "$o/tovelya-helados-b9-packs.jpg" "Packs" "Una para la casa" "otra para regalar" \
  "1 tabla: \$79.900" "2 tablas: \$129.900" "3 tablas: \$179.900" "Envío gratis en todos"
bash $H/banner.sh "$ENTREGA"        "$o/tovelya-helados-b10-pago.jpg"    "Pago contra entrega" "No pagas nada"   "hasta recibirlo" "Envío gratis a toda Colombia." 30
ls "$o"
