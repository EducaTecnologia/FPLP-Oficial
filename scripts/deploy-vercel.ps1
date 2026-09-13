# Deploy FPLP na Vercel (conta suporte.appeduca@gmail.com / time appeducas-projects)
#
# No plano Hobby, a Vercel bloqueia deploys cujo autor do commit Git
# (ex.: ale.inconnext@gmail.com) não seja membro do time.
# Por isso usamos --archive=tgz: o deploy fica vinculado à conta Vercel logada,
# não ao e-mail do commit local.
#
# Pré-requisito: npx vercel login  (suporte.appeduca@gmail.com)

$ErrorActionPreference = "Stop"
$scope = "appeducas-projects"

$who = (npx vercel whoami --scope $scope 2>&1 | Select-Object -Last 1).ToString().Trim()
Write-Host "Vercel account: $who"

if ($who -notmatch "appeduca") {
  Write-Host "ERRO: faça login com suporte.appeduca@gmail.com (vercel login)" -ForegroundColor Red
  exit 1
}

npx vercel --prod --yes --scope $scope --archive=tgz
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host ""
Write-Host "Produção: https://fplp-pa.vercel.app" -ForegroundColor Green
