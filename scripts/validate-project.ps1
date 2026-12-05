param()
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$required = @(
    'AGENTS.md', 'README.md', '.gitignore',
    'docs/project-plan.md', 'docs/roles.md', 'docs/workflow.md', 'docs/data-contract.md',
    'docs/weekly-report.md', 'docs/content-factory-run.md',
    'research/travel-data.json', 'research/sources.md', 'research/examples/research.mock.json',
    'templates/research-brief.md', 'templates/handoff.md', 'templates/customer-preferences.json',
    'templates/proposal.md', 'slides/outline.md', 'video/storyboard.md', 'video/prompts.md',
    'site/index.html', 'site/data/mock-plans.json', 'proposals/README.md',
    'qa/acceptance.md', 'content-runs/README.md', 'scripts/validate-project.ps1'
)
function Assert-Rule($condition, [string]$message) {
    if (-not $condition) { throw $message }
}
function Read-ProjectJson([string]$relativePath) {
    Get-Content -LiteralPath (Join-Path $projectRoot $relativePath) -Raw -Encoding UTF8 | ConvertFrom-Json
}
foreach ($relativePath in $required) {
    Assert-Rule (Test-Path -LiteralPath (Join-Path $projectRoot $relativePath) -PathType Leaf) "Missing: $relativePath"
}
$jsonFiles = @(Get-ChildItem -LiteralPath $projectRoot -Recurse -File -Filter '*.json' |
    Where-Object { $_.FullName -notmatch '[\\/](private|node_modules|\.build|\.git)[\\/]' })
foreach ($jsonFile in $jsonFiles) {
    $null = Get-Content -LiteralPath $jsonFile.FullName -Raw -Encoding UTF8 | ConvertFrom-Json
}
$research = Read-ProjectJson 'research/travel-data.json'
Assert-Rule ($research.data_mode -eq 'official_web_research' -and $research.is_mock -eq $false) 'Formal research must be separate from mock data.'
foreach ($record in $research.records) {
    Assert-Rule ($record.is_mock -eq $false) 'Formal record cannot be mock.'
    Assert-Rule ($record.source.url -match '^https?://' -and $record.source.queried_on -match '^\d{4}-\d{2}-\d{2}$') 'Formal record needs source URL and query date.'
}
$mock = Read-ProjectJson 'research/examples/research.mock.json'
Assert-Rule ($mock.data_mode -eq 'mock' -and $mock.is_mock -eq $true -and $mock.mock_notice) 'Mock research needs an explicit notice.'
foreach ($record in $mock.records) {
    Assert-Rule ($record.is_mock -eq $true -and $null -eq $record.source.url -and $record.mock_notice) 'Mock record must be labeled and cannot have a fake source URL.'
}
$preferences = Read-ProjectJson 'templates/customer-preferences.json'
Assert-Rule ($preferences.is_mock -eq $true -and $preferences.mock_notice) 'Preference example must be mock.'
Assert-Rule ($preferences.budget_per_person_twd.currency -eq 'TWD') 'Budget currency must be TWD.'
$plans = Read-ProjectJson 'site/data/mock-plans.json'
Assert-Rule ($plans.data_mode -eq 'mock' -and $plans.is_mock -eq $true -and $plans.mock_notice) 'Mock plans need a notice.'
foreach ($plan in $plans.plans) {
    Assert-Rule ($plan.is_mock -eq $true -and $plan.mock_notice) 'Each demo plan must be labeled.'
}
Write-Output "PASS: $($required.Count) required files; $($jsonFiles.Count) JSON files; formal/mock separation and notices."
Write-Output 'LIMIT: Structural checks only. No source verification, complete secret detection, browser tests or external-service checks.'
