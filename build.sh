#!/usr/bin/env bash
# Arma la carpeta que Cloudflare Pages publica.
# Solo entra lo que de verdad va al sitio: nada de herramientas,
# documentacion interna, scripts de despliegue ni restos de Vercel.
set -euo pipefail

rm -rf dist
mkdir -p dist

for d in assets css js cotiza admin propuesta; do
  cp -r "$d" dist/
done

for f in index.html sw.js _headers _redirects \
         CC-Entertainment-Catalogo-Tematicas.pdf \
         CC-Entertainment-Catalogo-Navidad.pdf; do
  cp "$f" dist/
done

# fuera los apuntes internos que no son del sitio
find dist -name '_*.txt' -delete

echo "dist: $(find dist -type f | wc -l) archivos"
