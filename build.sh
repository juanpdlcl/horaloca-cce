#!/usr/bin/env bash
# Arma la carpeta que Cloudflare Pages publica.
# Solo entra lo que de verdad va al sitio: nada de herramientas,
# documentacion interna, scripts de despliegue ni restos de Vercel.
set -euo pipefail

rm -rf dist
mkdir -p dist

# admin/ NO entra: admin/app.js lleva la lista de precios del negocio y las
# condiciones de pago, y en Pages seria un archivo publico que cualquiera abre
# escribiendo la ruta. El sitio no muestra precios a proposito; el panel va
# aparte, detras de una puerta de verdad.
for d in assets css js cotiza propuesta; do
  cp -r "$d" dist/
done

for f in index.html 404.html sw.js _headers _redirects; do
  cp "$f" dist/
done

# ── Poda: lo que no es del sitio no se publica ──────────────────────────
# apuntes internos (notas de trabajo que quedaban abiertas por URL)
find dist -name '_*.txt' -delete
find dist -name '*.md' -delete

# arte de origen de los catalogos en PDF: solo lo usan los generadores
rm -rf dist/assets/fuentes

# adornos de Navidad que ya nadie carga (los .sec-deco usan nv-campanas.webp)
rm -rf dist/assets/img/navidad-adornos

# PNG originales que ya viven en .webp: ninguna pagina los pide
for o in logo-original.png hero-feathers.png logo-glow.png logo-glow-sm.png \
         logo-full-dark.png logo-dark.png logo-mark.png vegas.jpg hero-bg.jpg; do
  rm -f "dist/assets/img/$o"
done

echo "dist: $(find dist -type f | wc -l) archivos, $(du -sh dist | cut -f1)"
