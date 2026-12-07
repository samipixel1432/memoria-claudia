#!/bin/bash
# Banners 4:5 del tablero mágico LED (Dropi 2239277), colores originales de Tovelya.
# Uso: banners-tablero-led.sh <carpeta-con-generadas/> <foto-de-entrega>
C="$1"; ENTREGA="$2"; H=/home/user/memoria-claudia/herramientas; export PALETA=tovelya
g="$C/generadas"; o="$C/banners"; mkdir -p "$o"
convert "$g/kit.png" -resize 1080x -gravity center -crop 1080x520+0+0 +repage "$C/ancho-kit.jpg"
convert "$g/catalogo.png" -resize 1080x -gravity center -crop 1080x520+0+0 +repage "$C/ancho-catalogo.jpg"
bash $H/banner.sh "$g/nina.png"     "$o/tovelya-tablero-b1-nina.jpg"     "Dibuja con luz"     "Sus dibujos"        "brillan como neón"  "Tablero acrílico con luz LED." 50
bash $H/banner.sh "$g/hermanos.png" "$o/tovelya-tablero-b2-hermanos.jpg" "Para compartir"     "Horas de juego"     "sin pantallas"      "Para dibujar solos o entre hermanos." 50
bash $H/banner.sh "$g/letras.png"   "$o/tovelya-tablero-b3-letras.jpg"   "Aprende jugando"    "Letras, números"    "y figuras"          "Practica y repasa cuantas veces quiera." 50
bash $H/banner.sh "$g/borrar.png"   "$o/tovelya-tablero-b4-borrar.jpg"   "Fácil de limpiar"   "Borras con el paño" "y vuelves a empezar" "Los marcadores son borrables." 50
bash $H/banner-lista.sh "$C/ancho-kit.jpg" "$o/tovelya-tablero-b5-incluye.jpg" "Lo que incluye" "Todo en" "la caja" \
  "Tablero acrílico de 20 × 30 cm" "Base con luz LED y cable USB" "7 marcadores de colores" "Paño para borrar"
bash $H/banner-pasos.sh "$o/tovelya-tablero-b6-pasos.jpg" "Cómo se usa" "Listo en" "3 pasos" \
  "$g/kit.png"    "Conéctalo por USB"  "Y se enciende la luz." \
  "$g/letras.png" "Dibuja"             "Con los 7 marcadores." \
  "$g/borrar.png" "Borra con el paño"  "Y dibuja otra vez."
bash $H/banner.sh "$g/noche.png"    "$o/tovelya-tablero-b7-noche.jpg"    "De noche"           "También sirve"      "de lámpara"         "Su luz suave acompaña en la habitación." 50
bash $H/banner.sh "$g/regalo.png"   "$o/tovelya-tablero-b8-regalo.jpg"   "Regalo de Navidad"  "El regalo"          "que van a usar"     "Llega a tu casa, pagas al recibir." 40
bash $H/banner-lista.sh "$C/ancho-catalogo.jpg" "$o/tovelya-tablero-b9-packs.jpg" "Packs" "Uno para cada" "niño" \
  "1 tablero: \$59.900" "2 tableros: \$89.900" "3 tableros: \$119.900" "Envío gratis en todos"
bash $H/banner.sh "$ENTREGA"        "$o/tovelya-tablero-b10-pago.jpg"    "Pago contra entrega" "No pagas nada"     "hasta recibirlo"    "Envío gratis a toda Colombia." 30
ls "$o"
