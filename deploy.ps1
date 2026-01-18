# GitHub Pages Quick Deploy Script
# Usage: .\deploy.ps1 -Username "YOUR_USERNAME" -RepoName "music-player"

param(
    [Parameter(Mandatory=$true)]
    [string]$Username,
    
    [Parameter(Mandatory=$true)]
    [string]$RepoName
)

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "Starting deployment to GitHub Pages..." -ForegroundColor Green

# Check if Git is initialized
if (-not (Test-Path ".git")) {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
}

# Check for uncommitted changes
$status = git status --porcelain
if ($status) {
    Write-Host "Adding files to Git..." -ForegroundColor Yellow
    git add .
    
    Write-Host "Committing changes..." -ForegroundColor Yellow
    git commit -m "Deploy to GitHub Pages"
} else {
    Write-Host "No changes to commit" -ForegroundColor Green
}

# Check remote repository
$remote = git remote get-url origin 2>$null
if ($remote) {
    Write-Host "Remote repository exists: $remote" -ForegroundColor Yellow
    $update = Read-Host "Update remote repository URL? (y/n)"
    if ($update -eq "y") {
        $remoteUrl = "https://github.com/$Username/$RepoName.git"
        git remote set-url origin $remoteUrl
    }
} else {
    Write-Host "Adding remote repository..." -ForegroundColor Yellow
    $remoteUrl = "https://github.com/$Username/$RepoName.git"
    git remote add origin $remoteUrl
}

# Set main branch
Write-Host "Setting main branch..." -ForegroundColor Yellow
git branch -M main

# Push code
Write-Host "Pushing code to GitHub..." -ForegroundColor Yellow
git push -u origin main

Write-Host ""
Write-Host "Deployment complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
$settingsUrl = "https://github.com/$Username/$RepoName/settings/pages"
Write-Host "1. Visit: $settingsUrl" -ForegroundColor White
Write-Host "2. In Source section, select 'Deploy from a branch'" -ForegroundColor White
Write-Host "3. Select branch 'main', folder '/ (root)'" -ForegroundColor White
Write-Host "4. Click Save" -ForegroundColor White
Write-Host ""
Write-Host "Your website will be available at:" -ForegroundColor Cyan
$siteUrl = "https://$Username.github.io/$RepoName/"
Write-Host "  $siteUrl" -ForegroundColor Yellow
Write-Host ""
