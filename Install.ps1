# Installs or updates the Hide Hey Rai extension for Microsoft Edge (current user).
$ErrorActionPreference = 'Stop'
$src  = Join-Path $PSScriptRoot 'extension'
$dest = Join-Path $env:LOCALAPPDATA 'HideHeyRai'
$manifest = Join-Path $src 'manifest.json'

if (-not (Test-Path $manifest)) {
    Write-Host 'ERROR: extension\manifest.json not found. Extract the full zip first.' -ForegroundColor Red
    exit 1
}
$newVer = (Get-Content $manifest -Raw | ConvertFrom-Json).version
$update = Test-Path (Join-Path $dest 'manifest.json')
if ($update) {
    $oldVer = (Get-Content (Join-Path $dest 'manifest.json') -Raw | ConvertFrom-Json).version
    Write-Host "Updating $oldVer -> $newVer"
    Remove-Item $dest -Recurse -Force
}
New-Item -ItemType Directory -Path $dest | Out-Null
Copy-Item (Join-Path $src '*') $dest -Recurse -Force
Set-Clipboard -Value $dest
Write-Host "Installed v$newVer to: $dest" -ForegroundColor Green
Write-Host 'Path copied to clipboard.'
Write-Host ''
if ($update) {
    Write-Host 'In edge://extensions click Reload on "Hide Hey Rai Launcher".'
} else {
    Write-Host 'In edge://extensions: enable Developer mode > Load unpacked > Ctrl+V > Select Folder.'
}

$edge = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($edge) { Start-Process $edge 'edge://extensions' } else { Start-Process 'msedge' 'edge://extensions' }
