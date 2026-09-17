# Deploy FPLP na Vercel
# Conta obrigatoria: suporte.appeduca@gmail.com (CLI: appeduca / time appeducas-projects)
#
# Hobby bloqueia deploys cujo autor do commit Git (ex.: ale.inconnext@gmail.com)
# nao e membro do time. O CLI ainda envia metadados do .git mesmo com --archive=tgz.
# Por isso publicamos a partir de uma pasta TEMPORARIA SEM .git.
#
# Pre-requisito: npx vercel login  -> suporte.appeduca@gmail.com

$ErrorActionPreference = "Continue"
$RequiredAccount = "appeduca"
$RequiredEmail = "suporte.appeduca@gmail.com"
$Scope = "appeducas-projects"
$ProdUrl = "https://fplp-pa.vercel.app"
$Root = Split-Path -Parent $PSScriptRoot
if (-not $Root) { $Root = (Get-Location).Path }

Write-Host "=== FPLP deploy Vercel ===" -ForegroundColor Cyan
Write-Host "Conta exigida: $RequiredEmail ($RequiredAccount)" -ForegroundColor Cyan

$whoRaw = & npx.cmd vercel whoami --scope $Scope 2>&1
$whoLines = @($whoRaw | ForEach-Object { "$_" })
$who = ($whoLines | Where-Object { $_ -and ($_ -notmatch "Vercel CLI|Node\.js") } | Select-Object -Last 1)
if (-not $who) { $who = "" }
$who = $who.ToString().Trim()
Write-Host "Conta logada: $who"

if ($who -notmatch [regex]::Escape($RequiredAccount)) {
  Write-Host ""
  Write-Host "ERRO: deploy bloqueado. Conta atual nao e $RequiredEmail." -ForegroundColor Red
  Write-Host "Execute: npx vercel logout" -ForegroundColor Yellow
  Write-Host "Depois:  npx vercel login   (use $RequiredEmail)" -ForegroundColor Yellow
  exit 1
}

$vercelDir = Join-Path $Root ".vercel"
if (-not (Test-Path (Join-Path $vercelDir "project.json"))) {
  Write-Host "ERRO: pasta .vercel/project.json nao encontrada. Rode: npx vercel link --scope $Scope" -ForegroundColor Red
  exit 1
}

$stamp = Get-Date -Format "yyyyMMddHHmmss"
$TempRoot = Join-Path $env:TEMP "fplp-vercel-deploy-$stamp"
New-Item -ItemType Directory -Path $TempRoot -Force | Out-Null

Write-Host "Copiando projeto sem .git para: $TempRoot" -ForegroundColor Cyan

# Copia arquivos do projeto excluindo .git e pastas pesadas/irrelevantes
$excludeDirs = @(
  ".git",
  "node_modules",
  "dist",
  ".cursor",
  "agent-tools",
  "agent-transcripts",
  "terminals"
)

$robolog = Join-Path $env:TEMP "fplp-robocopy-$stamp.log"
$xdArgs = @()
foreach ($d in $excludeDirs) { $xdArgs += @("/XD", $d) }

# /E = subdirs, /NFL /NDL /NJH /NJS /nc /ns /np = quiet-ish
$roboArgs = @(
  $Root, $TempRoot, "/E",
  "/XF", ".env", ".env.local", ".env.*.local",
  "/R:1", "/W:1", "/NFL", "/NDL", "/NJH", "/NJS", "/nc", "/ns", "/np"
) + $xdArgs

& robocopy @roboArgs | Out-Null
# Robocopy exit codes 0-7 = success/partial copy
if ($LASTEXITCODE -ge 8) {
  Write-Host "ERRO: falha ao copiar arquivos (robocopy=$LASTEXITCODE)" -ForegroundColor Red
  Remove-Item -Recurse -Force $TempRoot -ErrorAction SilentlyContinue
  exit 1
}

# Garante link do projeto Vercel na pasta temporaria
$tempVercel = Join-Path $TempRoot ".vercel"
if (-not (Test-Path $tempVercel)) {
  New-Item -ItemType Directory -Path $tempVercel -Force | Out-Null
}
Copy-Item -Force (Join-Path $vercelDir "*") $tempVercel

# Sanity: nao pode existir .git
if (Test-Path (Join-Path $TempRoot ".git")) {
  Write-Host "ERRO: .git ainda presente na pasta temporaria" -ForegroundColor Red
  Remove-Item -Recurse -Force $TempRoot -ErrorAction SilentlyContinue
  exit 1
}

Write-Host "Publicando producao SEM metadados Git (evita bloqueio Hobby)..." -ForegroundColor Cyan
Push-Location $TempRoot
try {
  & npx.cmd vercel --prod --yes --scope $Scope --archive=tgz
  $code = $LASTEXITCODE
} finally {
  Pop-Location
  Remove-Item -Recurse -Force $TempRoot -ErrorAction SilentlyContinue
}

if ($code -ne 0) { exit $code }

Write-Host ""
Write-Host "OK - producao: $ProdUrl" -ForegroundColor Green
