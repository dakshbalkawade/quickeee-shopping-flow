$ErrorActionPreference = 'Stop'

$repoUrl = 'https://github.com/dakshbalkawade/quickeee-shopping-flow.git'

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw 'Git is not installed. Install Git for Windows, reopen PowerShell, and run this script again.'
}

$insideRepo = git rev-parse --is-inside-work-tree 2>$null
if ($LASTEXITCODE -ne 0 -or $insideRepo -ne 'true') {
    throw 'Run this script from inside the extracted noir-store project folder.'
}

$branch = (git branch --show-current).Trim()
if ($branch -ne 'main') {
    throw "Expected the project branch to be 'main', but found '$branch'."
}

$existingRemote = git remote get-url origin 2>$null
if ($LASTEXITCODE -eq 0 -and $existingRemote -and $existingRemote.Trim() -ne $repoUrl) {
    throw "The origin remote already points to '$($existingRemote.Trim())'. Review it manually before changing it."
}
if (-not $existingRemote) {
    git remote add origin $repoUrl
    if ($LASTEXITCODE -ne 0) { throw 'Could not add the origin remote.' }
}

Write-Host 'Pushing the existing commit history to GitHub...' -ForegroundColor Cyan
git push -u origin main
if ($LASTEXITCODE -ne 0) {
    throw 'Push failed. Check that the public repository exists, is empty, and that GitHub authentication is configured.'
}

Write-Host ''
Write-Host 'GitHub push completed:' -ForegroundColor Green
Write-Host 'https://github.com/dakshbalkawade/quickeee-shopping-flow'
