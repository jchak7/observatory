# Serves the portfolio on http://127.0.0.1:8787 and opens it in the default browser.
# Usage:  powershell -NoProfile -ExecutionPolicy Bypass -File "c:\ASQS_Updates\portfolio\start-portfolio.ps1"
#         add -Stop to stop the server.
param([switch]$Stop, [int]$Port = 8787)
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$pidFile = Join-Path $root '.server.pid'

if ($Stop) {
  if (Test-Path $pidFile) { $procId = Get-Content $pidFile; Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue; Remove-Item $pidFile -Force; Write-Host "Stopped portfolio server (pid $procId)." }
  else { Write-Host 'No portfolio server recorded.' }
  exit 0
}

$busy = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
if (-not $busy) {
  $p = Start-Process -FilePath python -ArgumentList '-m', 'http.server', "$Port", '--bind', '127.0.0.1' -WorkingDirectory $root -WindowStyle Hidden -PassThru
  Set-Content -Path $pidFile -Value $p.Id
  Start-Sleep -Seconds 1
  Write-Host "Portfolio server started (pid $($p.Id))."
} else {
  Write-Host "Port $Port already in use (pid $($busy.OwningProcess)); reusing it."
}
Start-Process "http://127.0.0.1:$Port/index.html"
Write-Host "Open: http://127.0.0.1:$Port/index.html"
