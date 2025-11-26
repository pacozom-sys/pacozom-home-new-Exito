$root = Get-Location
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://127.0.0.1:8000/")
$listener.Start()
Write-Host "Servidor iniciado en http://localhost:8000"
Write-Host "Presiona Ctrl+C para detener"

while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response
    
    $path = $request.RawUrl -replace "^/", "" -replace "\?.*", ""
    if ([string]::IsNullOrEmpty($path)) { $path = "paginahome.html" }
    
    $filePath = Join-Path $root $path
    
    if (Test-Path $filePath -PathType Leaf) {
        $content = [System.IO.File]::ReadAllBytes($filePath)
        $response.ContentType = [System.Net.Mime.MediaTypeNames+Application]::Octet
        if ($filePath -match "\.html$") { $response.ContentType = "text/html; charset=utf-8" }
        elseif ($filePath -match "\.css$") { $response.ContentType = "text/css" }
        elseif ($filePath -match "\.js$") { $response.ContentType = "application/javascript" }
        elseif ($filePath -match "\.(png|jpg|jpeg|gif)$") { $response.ContentType = "image/" + [System.IO.Path]::GetExtension($filePath).TrimStart(".") }
        
        $response.ContentLength64 = $content.Length
        $response.OutputStream.Write($content, 0, $content.Length)
    } else {
        $response.StatusCode = 404
        $response.ContentType = "text/html"
        $notFound = "<h1>404 - Archivo no encontrado</h1>"
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($notFound)
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
    }
    
    $response.OutputStream.Close()
}

$listener.Stop()
