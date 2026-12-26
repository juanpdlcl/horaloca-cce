# ============================================================================
# publicar.ps1 - Publica la pagina de CC Entertainment en Cloudflare Pages
# ----------------------------------------------------------------------------
# Arma una carpeta limpia "dist" SOLO con lo que el sitio sirve de verdad
# (nada de scripts, documentacion, fuentes de los PDF ni restos de Vercel) y
# la sube con wrangler al proyecto de Pages "cc-entertainment":
#   https://cc-entertainment.pages.dev/
#
# Requisitos: Node (npx) y haber hecho una vez  npx wrangler login
# Uso:        .\publicar.ps1
# ============================================================================
$ErrorActionPreference = "Stop"
$raiz = Split-Path -Parent $MyInvocation.MyCommand.Path
$dist = Join-Path $raiz "dist"
$proyecto = "cc-entertainment"

if (Test-Path $dist) { Remove-Item -Recurse -Force $dist }
New-Item -ItemType Directory -Path $dist | Out-Null

# Lo que SI va publicado
$carpetas = @("assets", "css", "js", "cotiza", "admin", "propuesta")
$archivos = @("index.html", "sw.js", "_headers", "_redirects",
              "CC-Entertainment-Catalogo-Tematicas.pdf",
              "CC-Entertainment-Catalogo-Navidad.pdf")

foreach ($c in $carpetas) {
  Copy-Item (Join-Path $raiz $c) -Destination (Join-Path $dist $c) -Recurse
}
foreach ($a in $archivos) {
  $origen = Join-Path $raiz $a
  if (Test-Path $origen) { Copy-Item $origen (Join-Path $dist $a) }
}

# Las fuentes .ttf solo las usan los generadores de PDF: no son del sitio
$fuentes = Join-Path $dist "assets\fuentes"
if (Test-Path $fuentes) { Remove-Item -Recurse -Force $fuentes }

$peso = "{0:N1}" -f ((Get-ChildItem $dist -Recurse -File | Measure-Object Length -Sum).Sum / 1MB)
$cuantos = (Get-ChildItem $dist -Recurse -File).Count
Write-Host "dist listo: $cuantos archivos, $peso MB"

# Los avisos de npm salen por stderr y con "Stop" PowerShell los toma como
# error: aqui se juzga solo por el codigo de salida.
$ErrorActionPreference = "Continue"
npx -y wrangler pages deploy $dist --project-name $proyecto --branch main --commit-dirty=true
if ($LASTEXITCODE -ne 0) { throw "wrangler termino con codigo $LASTEXITCODE" }
