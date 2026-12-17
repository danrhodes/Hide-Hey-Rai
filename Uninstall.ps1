# Removes the copied extension files. Remove the extension at edge://extensions first.
$dest = Join-Path $env:LOCALAPPDATA 'HideHeyRai'
if (Test-Path $dest) { Remove-Item $dest -Recurse -Force; Write-Host "Removed $dest" -ForegroundColor Green }
else { Write-Host 'Nothing to remove.' }
