# Script para comprimir el vídeo grande y dejar el repo listo para push
# Uso: abrir PowerShell en la raíz del proyecto y ejecutar: .\scripts\compress-video.ps1

$input = "video\creo-que-la-buena-de-servicios-digitales-.mp4"
$compressed = "video\creo-que-la-buena-compressed.mp4"
$backup = "video\creo-que-la-buena-de-servicios-digitales-.orig.mp4"

Write-Host "Comprobando existencia del archivo: $input" -ForegroundColor Cyan
if (-not (Test-Path $input)) {
    Write-Host "ERROR: No se encontró $input. Asegúrate de ejecutar el script desde la raíz del proyecto." -ForegroundColor Red
    exit 1
}

# comprobar ffmpeg
$ff = Get-Command ffmpeg -ErrorAction SilentlyContinue
if (-not $ff) {
    Write-Host "ffmpeg no está disponible en el PATH." -ForegroundColor Yellow
    Write-Host "Opciones: 1) Instalar ffmpeg (Chocolatey 'choco install ffmpeg -y' o desde https://ffmpeg.org/download.html)" -ForegroundColor Yellow
    Write-Host "Si ya instalaste ffmpeg, reinicia la terminal y vuelve a ejecutar este script." -ForegroundColor Yellow
    exit 2
}

Write-Host "ffmpeg encontrado en: $($ff.Source)" -ForegroundColor Green

# Ejecutar compresión
Write-Host "Iniciando compresión (CRF=28, preset=veryfast). Esto puede tardar dependiendo del tamaño del vídeo." -ForegroundColor Cyan
$ffmpegCmd = "ffmpeg -i `"$input`" -vcodec libx264 -crf 28 -preset veryfast -acodec aac -b:a 128k `"$compressed`""
Write-Host $ffmpegCmd -ForegroundColor Gray

$proc = Start-Process -FilePath ffmpeg -ArgumentList @('-i', $input, '-vcodec', 'libx264', '-crf', '28', '-preset', 'veryfast', '-acodec', 'aac', '-b:a', '128k', $compressed) -NoNewWindow -Wait -PassThru

if (-not (Test-Path $compressed)) {
    Write-Host "La compresión falló o no se generó el archivo comprimido." -ForegroundColor Red
    exit 3
}

# Mostrar tamaños
$origSize = (Get-Item $input).Length / 1MB
$compSize = (Get-Item $compressed).Length / 1MB
Write-Host "Tamaño original: $([math]::Round($origSize,2)) MB" -ForegroundColor Cyan
Write-Host "Tamaño comprimido: $([math]::Round($compSize,2)) MB" -ForegroundColor Cyan

if ($compSize -ge $origSize) {
    Write-Host "El archivo comprimido NO es más pequeño que el original. No se reemplazará." -ForegroundColor Yellow
    Write-Host "Puedes intentar bajar más la calidad (crf mayor que 28) o usar Git LFS." -ForegroundColor Yellow
    exit 4
}

# Hacer backup y reemplazar
Write-Host "Haciendo backup del original a: $backup" -ForegroundColor Cyan
Rename-Item -Path $input -NewName (Split-Path $backup -Leaf)
Rename-Item -Path $compressed -NewName (Split-Path $input -Leaf)

Write-Host "Archivo reemplazado. Preparando commit Git..." -ForegroundColor Green

# git add/commit/push
if (-not (Test-Path .git)) {
    Write-Host "No parece ser un repositorio git en esta carpeta (.git no encontrado). Solo se ha reemplazado el archivo localmente." -ForegroundColor Yellow
    exit 0
}

git add .
$commitMsg = "Comprimir vídeo para permitir push (reduce tamaño)"
git commit -m $commitMsg
Write-Host "Commit creado. Ahora puedes hacer: git push origin main" -ForegroundColor Green

Write-Host "Listo. Si quieres que intente hacer el push automáticamente, reejecuta con privilegios o hazlo manual: git push origin main" -ForegroundColor Green

exit 0
