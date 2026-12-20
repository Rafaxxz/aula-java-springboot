# Servidor local minimo para el aula virtual (no necesita instalar nada).
# Sirve la carpeta "aula" en http://localhost:5500 y abre el navegador.
# Se detiene cerrando esta ventana.

$ErrorActionPreference = "Stop"
$puerto = 5500
$raiz = Join-Path $PSScriptRoot "aula"
$prefijo = "http://localhost:$puerto/"

$tipos = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".ico"  = "image/x-icon"
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefijo)
try {
  $listener.Start()
} catch {
  Write-Host "No se pudo usar el puerto $puerto. Puede que el aula ya este abierta en otra ventana." -ForegroundColor Yellow
  Start-Process $prefijo
  Read-Host "Pulsa Enter para cerrar"
  exit
}

Write-Host ""
Write-Host "  Aula virtual corriendo en $prefijo" -ForegroundColor Cyan
Write-Host "  No cierres esta ventana mientras uses el aula."
Write-Host ""
Start-Process $prefijo

while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $res = $ctx.Response
  try {
    $ruta = [System.Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart("/")
    if ([string]::IsNullOrEmpty($ruta)) { $ruta = "index.html" }
    $archivo = [System.IO.Path]::GetFullPath((Join-Path $raiz $ruta))
    if ($archivo.StartsWith([System.IO.Path]::GetFullPath($raiz)) -and (Test-Path $archivo -PathType Leaf)) {
      $ext = [System.IO.Path]::GetExtension($archivo).ToLower()
      $res.ContentType = if ($tipos.ContainsKey($ext)) { $tipos[$ext] } else { "application/octet-stream" }
      $res.Headers.Add("Cache-Control", "no-cache")
      $bytes = [System.IO.File]::ReadAllBytes($archivo)
      $res.ContentLength64 = $bytes.Length
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $res.StatusCode = 404
    }
  } catch {
    $res.StatusCode = 500
  } finally {
    $res.OutputStream.Close()
  }
}
