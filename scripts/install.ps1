# acorn (橡果) user-space installer for Windows (zero UAC / HKCU only).
$ErrorActionPreference = "Stop"

$InstallDir = if ($env:ACORN_INSTALL_DIR) { $env:ACORN_INSTALL_DIR } else { Join-Path $env:LOCALAPPDATA "acorn\bin" }
$WithDesktop = if ($env:ACORN_DESKTOP_INSTALL) { $env:ACORN_DESKTOP_INSTALL } else { "1" }

New-Item -ItemType Directory -Force -Path $InstallDir | Out-Null
$TargetExe = Join-Path $InstallDir "acorn.exe"

if (-not (Get-Command lin -ErrorAction SilentlyContinue)) {
    Write-Error "Lin toolchain not found. Install Lin first: irm https://linlang-dev.github.io/lin/install.ps1 | iex"
    exit 1
}

if ((Test-Path ".\lin.toml") -and ((Get-Content ".\lin.toml" -Raw) -match 'name\s*=\s*"acorn"')) {
    lin build --opt speed -o $TargetExe ./cmd/acorn
} else {
    $TmpDir = Join-Path ([System.IO.Path]::GetTempPath()) ("acorn-install-" + [Guid]::NewGuid().ToString("N"))
    New-Item -ItemType Directory -Force -Path $TmpDir | Out-Null
    try {
        git clone --depth 1 https://github.com/lin-community/acorn.git (Join-Path $TmpDir "acorn")
        Push-Location (Join-Path $TmpDir "acorn")
        lin fetch .
        lin build --opt speed -o $TargetExe ./cmd/acorn
        Pop-Location
    } finally {
        Remove-Item -Recurse -Force $TmpDir -ErrorAction SilentlyContinue
    }
}

$UserPath = [Environment]::GetEnvironmentVariable("Path", "User")
if (-not $UserPath) { $UserPath = "" }
if ($UserPath -notlike "*$InstallDir*") {
    $NextPath = if ($UserPath.Length -gt 0) { "$UserPath;$InstallDir" } else { $InstallDir }
    [Environment]::SetEnvironmentVariable("Path", $NextPath, "User")
    Write-Host "Added $InstallDir to User PATH (restart terminal to take effect)."
}

Write-Host ("Installed: " + $TargetExe + " (" + (& $TargetExe --version) + ")")

if ($WithDesktop -eq "1") {
    & $TargetExe desktop install --target windows
}
