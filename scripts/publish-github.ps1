$ErrorActionPreference = 'Stop'

$repoUrl = 'https://github.com/dakshbalkawade/quickeee-shopping-flow.git'
# These are only the temporary bootstrap commits created while preparing the
# empty repository. The script refuses to overwrite any other remote history.
$allowedScaffoldHeads = @(
    '17ecd7bc40406ff7b9eef773041cf426f1b79548',
    '67e26ef85fbe9800caf788cb05dec1bacf5b0769'
)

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

Write-Host 'Checking the temporary GitHub bootstrap history...' -ForegroundColor Cyan
$remoteLine = git ls-remote origin refs/heads/main
if ($LASTEXITCODE -ne 0) { throw 'Could not read the GitHub main branch. Check your internet connection and GitHub login.' }
$remoteHead = ''
if ($remoteLine) { $remoteHead = ($remoteLine -split '\s+')[0] }
if (-not $remoteHead -or $allowedScaffoldHeads -notcontains $remoteHead) {
    throw "Remote main is not the known temporary scaffold (found '$remoteHead'). No overwrite was attempted; inspect the repository before proceeding."
}

Write-Host 'Uploading the complete project and preserving the original local commit history...' -ForegroundColor Cyan
$lease = "--force-with-lease=refs/heads/main:$remoteHead"
git push $lease -u origin main
if ($LASTEXITCODE -ne 0) {
    throw 'Push failed. Check GitHub authentication and retry. The remote was not force-updated unless the lease matched.'
}

Write-Host ''
Write-Host 'GitHub push completed:' -ForegroundColor Green
Write-Host 'https://github.com/dakshbalkawade/quickeee-shopping-flow'
