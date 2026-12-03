param([string]$ManifestFile = 'verified-manifest.json', [int]$ExpectedCount = 111)
$ErrorActionPreference = 'Stop'
$taskRoot = 'E:\WP Projects Files\Integrity Auto Salon\Exterior Detailing'
$manifestPath = Join-Path 'E:\Projects\nextjs\integrityautocal\compressed-exterior-detailing' $ManifestFile
$resolvedRoot = (Resolve-Path -LiteralPath $taskRoot).ProviderPath.TrimEnd('\')
$resolvedVideoRoot = (Resolve-Path -LiteralPath (Join-Path $resolvedRoot 'Videos')).ProviderPath.TrimEnd('\')
$workspaceOutput = (Resolve-Path -LiteralPath 'E:\Projects\nextjs\integrityautocal\compressed-exterior-detailing').ProviderPath.TrimEnd('\')
$manifest = @(Get-Content -LiteralPath $manifestPath -Raw | ConvertFrom-Json)
if ($manifest.Count -ne $ExpectedCount) { throw "Expected $ExpectedCount verified files; found $($manifest.Count)." }

$backupRoot = Join-Path $resolvedRoot ('Original-media-backup-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
if (Test-Path -LiteralPath $backupRoot) { throw 'Backup path already exists.' }
$plan = foreach ($item in $manifest) {
  $source = (Resolve-Path -LiteralPath $item.source).ProviderPath
  $output = (Resolve-Path -LiteralPath $item.output).ProviderPath
  $sourceDir = [IO.Path]::GetDirectoryName($source).TrimEnd('\')
  if ($sourceDir -ne $resolvedRoot -and $sourceDir -ne $resolvedVideoRoot) { throw "Source outside expected folders: $source" }
  if (-not $output.StartsWith($workspaceOutput + '\', [StringComparison]::OrdinalIgnoreCase)) { throw "Output outside staging folder: $output" }
  if ((Get-Item -LiteralPath $output).Length -ne $item.size) { throw "Staged file changed after verification: $output" }
  $target = Join-Path $sourceDir ([IO.Path]::GetFileName($output))
  if (Test-Path -LiteralPath $target) { throw "Destination already exists: $target" }
  $backupDir = if ($sourceDir -eq $resolvedVideoRoot) { Join-Path $backupRoot 'Videos' } else { Join-Path $backupRoot 'Images' }
  [PSCustomObject]@{ Source = $source; Output = $output; Target = $target; Backup = (Join-Path $backupDir ([IO.Path]::GetFileName($source))) }
}
if ((@($plan | Select-Object -ExpandProperty Target -Unique)).Count -ne $plan.Count) { throw 'Duplicate destination paths detected.' }
if ((@($plan | Select-Object -ExpandProperty Backup -Unique)).Count -ne $plan.Count) { throw 'Duplicate backup paths detected.' }

New-Item -ItemType Directory -Path (Join-Path $backupRoot 'Images') -ErrorAction Stop | Out-Null
New-Item -ItemType Directory -Path (Join-Path $backupRoot 'Videos') -ErrorAction Stop | Out-Null
foreach ($item in $plan) {
  Copy-Item -LiteralPath $item.Output -Destination $item.Target -ErrorAction Stop
  $sourceHash = (Get-FileHash -LiteralPath $item.Output -Algorithm SHA256).Hash
  $targetHash = (Get-FileHash -LiteralPath $item.Target -Algorithm SHA256).Hash
  if ($sourceHash -ne $targetHash) { throw "Copied output failed hash verification: $($item.Target)" }
}
Write-Output "Copied and checked $($plan.Count) converted files. Moving originals to $backupRoot"
foreach ($item in $plan) {
  Move-Item -LiteralPath $item.Source -Destination $item.Backup -ErrorAction Stop
}
Write-Output "Completed: $($plan.Count) converted files; originals retained at $backupRoot"
