#!/bin/bash
# Banners 4:5 de la funda navideña para silla (Dropi 2279476), colores originales de Tovelya.
# Uso: banners-funda-navidena.sh <carpeta-trabajo> (con ia/<nombre>/generadas/<nombre>.png y prov/<diseño>-f.jpg)
C="$1"; H=/home/user/memoria-claudia/herramientas; export PALETA=tovelya
o="$C/banners"; mkdir -p "$o"; g() { echo "$C/ia/$1/generadas/$1.png"; }
# Recortes previos: el pesebre en cuadrado desde arriba (que se vea el respaldo) y fotos anchas para los banners de lista.
convert "$C/prov/pesebre-f.jpg" -gravity North -crop 1024x1024+0+110 +repage "$C/pesebre-cuadro.jpg"
convert "$(g familia)" -resize 1080x -gravity center -crop 1080x520+0-40 +repage "$C/ancho-familia.jpg"
convert "$(g comedor)" -resize 1080x -gravity center -crop 1080x520+0+60 +repage "$C/ancho-comedor.jpg"
F=/usr/share/fonts/opentype/inter

# Hoja de los 12 diseños (fotos reales del proveedor) en 4:5, con el nombre debajo de cada uno.
t=$(mktemp -d); i=0
for d in chimenea:Chimenea escaleras:"Subiendo escaleras" viejitos:"Papá y Mamá Noel" klaus:"Klaus regalo" \
         reno-galleta:"Reno, copo y galleta" merry:"Merry Christmas" angel:"Ángel" pesebre:Pesebre \
         bienvenido:Bienvenido bambi:"Bambi bufanda roja" copo:"Copo de nieve" tierno:"Papá Noel tierno"; do
  f=${d%%:*}; n=${d#*:}; i=$((i+1))
  convert "$C/prov/$f-f.jpg" -resize 250x330^ -gravity center -extent 250x330 \
    \( -size 250x46 xc:'#FFFFFF' -fill '#10243F' -font "$F/InterDisplay-Bold.otf" -pointsize 27 -gravity center -annotate +0+0 "$n" \) \
    -append \( +clone -alpha extract -draw 'fill black polygon 0,0 0,18 18,0 fill white circle 18,18 18,0' \( +clone -flip \) -compose Multiply -composite \( +clone -flop \) -compose Multiply -composite \) \
    -alpha off -compose CopyOpacity -composite "$t/$(printf %02d $i).png"
done
montage "$t"/*.png -tile 4x3 -geometry +12+12 -background none "$t/grid.png"
convert -size 1080x1350 xc:'#F5F9F8' \
  -fill '#CFF5EE' -draw "roundrectangle 60,52 330,104 26,26" \
  -font "$F/InterDisplay-Bold.otf" -pointsize 28 -fill '#0A7A6E' -annotate +84+89 "12 diseños" \
  -font "$F/InterDisplay-ExtraBold.otf" -pointsize 70 -fill '#10243F' -annotate +60+190 "Escoge el diseño" \
  -fill '#0A7A6E' -annotate +60+266 "que más te guste" \
  \( "$t/grid.png" -resize 1000x1020 \) -gravity north -geometry +0+300 -composite "$o/tovelya-funda-b3-disenos.jpg"
rm -rf "$t"

bash $H/banner.sh "$(g comedor)"  "$o/tovelya-funda-b1-comedor.jpg"  "Navidad en tu comedor" "Viste tus sillas"   "de Navidad"         "Fundas con 12 diseños para escoger." 50
bash $H/banner-antes-despues.sh "$(g antes-despues)" "$o/tovelya-funda-b2-antes.jpg" "Antes y después" "Tu comedor cambia" "en un minuto" "Sin pintar ni comprar sillas nuevas." 50
bash $H/banner.sh "$(g familia)"  "$o/tovelya-funda-b4-familia.jpg"  "Cena de Navidad"     "Una mesa"           "de fiesta"          "La foto familiar más bonita del año." 40
bash $H/banner.sh "$(g poner)"    "$o/tovelya-funda-b5-poner.jpg"    "Fácil de poner"      "Se pone"            "en segundos"        "Tela elástica que se estira sola." 50
bash $H/banner.sh "$(g elastico)" "$o/tovelya-funda-b6-elastico.jpg" "Ajuste firme"        "Elástico"           "por debajo"         "No se corre cuando te sientas." 50
bash $H/banner-lista.sh "$C/ancho-familia.jpg" "$o/tovelya-funda-b7-medidas.jpg" "Medidas" "Le queda a casi" "todas las sillas" \
  "Respaldo de 45 a 65 cm de alto" "Asiento de 40 a 50 cm" "Cubre respaldo y asiento" "Tela poliéster de 190 g"
bash $H/banner-lista.sh "$C/ancho-comedor.jpg" "$o/tovelya-funda-b8-packs.jpg" "Packs" "Entre más sillas," "más ahorras" \
  "1 funda: \$49.900" "2 fundas: \$74.900" "4 fundas: \$109.900" "6 fundas: \$139.900"
bash $H/banner.sh "$(g negocio)"  "$o/tovelya-funda-b9-negocio.jpg"  "Negocios y eventos"  "Restaurantes"       "y eventos"          "Todas tus sillas iguales y de fiesta." 50
bash $H/banner.sh "$(g variedad)" "$o/tovelya-funda-b10-detalle.jpg" "Un detalle que se nota" "Hasta la silla"  "dice Feliz Navidad" "Tus invitados lo van a notar." 50
bash $H/banner.sh "$C/pesebre-cuadro.jpg" "$o/tovelya-funda-b11-pesebre.jpg" "Diseños con fe"  "El pesebre"         "en tu mesa"         "Con el Niño Dios, la Virgen y San José." 0
bash $H/banner.sh "$C/entrega.png" "$o/tovelya-funda-b12-pago.jpg"   "Pago contra entrega" "No pagas nada"      "hasta recibirlo"    "Envío gratis a toda Colombia." 30
ls "$o"
