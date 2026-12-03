# Builds the Major app: a signed APK to install or share, and an AAB for Google Play.
#
# Everything it needs is downloaded into the .buildtools folder next to this
# script. Nothing is installed into Windows, nothing needs administrator
# rights, and deleting this folder removes every trace.

$ErrorActionPreference = 'Stop'
$ProgressPreference    = 'SilentlyContinue'   # makes downloads much faster

$Root    = Split-Path -Parent $MyInvocation.MyCommand.Path
$Tools   = Join-Path $Root '.buildtools'
$Log     = Join-Path $Root 'build-log.txt'
$Desktop = [Environment]::GetFolderPath('Desktop')

"=== Major build started $(Get-Date) ===" | Out-File $Log -Encoding utf8

function Say($msg)  { Write-Host $msg -ForegroundColor Gray; $msg | Out-File $Log -Append -Encoding utf8 }
function Note($msg) { $msg | Out-File $Log -Append -Encoding utf8 }
function Step($n, $msg) {
  Write-Host ''
  Write-Host "[$n of 8] $msg" -ForegroundColor Cyan
  "[$n of 8] $msg" | Out-File $Log -Append -Encoding utf8
}

# Runs an external program. PowerShell 5.1 can abort on ordinary progress
# output from such programs, so error handling is relaxed just for the call
# and the exit code is checked instead.
function Run-Tool {
  param([string]$Exe, [string[]]$ToolArgs, [string]$StdIn, [switch]$Show, [switch]$Secret)
  if ($Secret) { Note "RUN: $Exe (arguments hidden)" } else { Note "RUN: $Exe $($ToolArgs -join ' ')" }
  $old = $ErrorActionPreference
  $ErrorActionPreference = 'Continue'
  try {
    if ($StdIn) {
      $StdIn | & $Exe @ToolArgs 2>&1 | ForEach-Object { Note ([string]$_) }
    } else {
      & $Exe @ToolArgs 2>&1 | ForEach-Object {
        $line = [string]$_
        Note $line
        if ($Show -and $line -match '^> Task |^BUILD |error:|FAILURE|Installing|Unzipping') {
          Write-Host "        $line" -ForegroundColor DarkGray
        }
      }
    }
    return $LASTEXITCODE
  } finally { $ErrorActionPreference = $old }
}

function Get-File($url, $dest, $what) {
  Say "        downloading $what ..."
  Note "        from $url"
  try {
    Invoke-WebRequest -Uri $url -OutFile $dest -UseBasicParsing -TimeoutSec 3600
  } catch {
    throw "Could not download $what.`r`n   Check your internet connection, then run this file again.`r`n   Technical detail: $($_.Exception.Message)"
  }
  Say ("        done (" + [math]::Round((Get-Item $dest).Length / 1MB, 1) + " MB)")
}

# Deletes a file or folder. Build folders can hold paths longer than Windows' usual
# 260-character limit, which Remove-Item cannot delete, so folders go through rd
# with the long-path prefix.
function Remove-Path($path) {
  if (-not (Test-Path -LiteralPath $path)) { return }
  if (Test-Path -LiteralPath $path -PathType Container) {
    $old = $ErrorActionPreference; $ErrorActionPreference = 'Continue'
    & cmd.exe /c "rd /s /q ""\\?\$path""" 2>&1 | ForEach-Object { Note ([string]$_) }
    $ErrorActionPreference = $old
  } else {
    Remove-Item -LiteralPath $path -Force
  }
  if (Test-Path -LiteralPath $path) { throw "Could not replace $path. Close any window or program using it, then run this file again." }
}

function Unzip($zip, $dest) {
  Remove-Path $dest
  New-Item -ItemType Directory -Path $dest -Force | Out-Null
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  [System.IO.Compression.ZipFile]::ExtractToDirectory($zip, $dest)
}

try {
  Write-Host ''
  Write-Host '  MAJOR - building your Android app' -ForegroundColor White
  Write-Host '  ---------------------------------' -ForegroundColor DarkGray
  Write-Host '  The first run takes 10-25 minutes and downloads about 600 MB; later runs are quicker.' -ForegroundColor Gray
  Write-Host '  Leave this window open. You can close it any time and start again later -' -ForegroundColor Gray
  Write-Host '  it carries on from where it stopped, and never downloads the same thing twice.' -ForegroundColor Gray

  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  New-Item -ItemType Directory -Path $Tools -Force | Out-Null

  # ------------------------------------------------------ 1. Unpack the app
  Step 1 'Unpacking the app'
  # A newer app-source.zip replaces the app files. The signing-key folder and the
  # downloaded tools are never touched.
  $src   = Join-Path $Root 'app-source.zip'
  $stamp = Join-Path $Tools 'source-stamp.txt'
  if (-not (Test-Path $src)) {
    if (-not (Test-Path (Join-Path $Root 'android\gradlew.bat'))) { throw "app-source.zip is missing from this folder. Please ask me to send it again." }
    Say '        no new app-source.zip, using the files already here'
  } else {
    $hash = (Get-FileHash $src -Algorithm SHA256).Hash
    $have = if (Test-Path $stamp) { (Get-Content $stamp -Raw).Trim() } else { '' }
    if ($have -eq $hash -and (Test-Path (Join-Path $Root 'android\gradlew.bat'))) {
      Say '        already unpacked, skipping'
    } else {
      Say '        extracting ...'
      $tmp = Join-Path $Root '.unpack'
      Unzip $src $tmp
      if (-not (Test-Path (Join-Path $tmp 'android\gradlew.bat'))) { throw 'The app files did not unpack correctly.' }
      foreach ($item in Get-ChildItem $tmp) {
        $dest = Join-Path $Root $item.Name
        Remove-Path $dest
        Move-Item $item.FullName $dest
      }
      Remove-Path $tmp
      $hash | Out-File $stamp -Encoding ascii
      Say '        done'
    }
  }

  # ----------------------------------------------------------------- 1. Java
  Step 2 'Getting Java (the build needs it)'
  $JdkHome = Get-ChildItem -Path $Tools -Filter 'jdk-*' -Directory -ErrorAction SilentlyContinue |
             Where-Object { Test-Path (Join-Path $_.FullName 'bin\javac.exe') } |
             Select-Object -First 1 -ExpandProperty FullName
  if ($JdkHome) {
    Say '        already here, skipping'
  } else {
    $jdkZip = Join-Path $Tools 'jdk.zip'
    Get-File 'https://api.adoptium.net/v3/binary/latest/21/ga/windows/x64/jdk/hotspot/normal/eclipse?project=jdk' $jdkZip 'Java 21 (about 190 MB)'
    Say '        unpacking ...'
    $tmp = Join-Path $Tools 'jdk-tmp'
    Unzip $jdkZip $tmp
    $inner = Get-ChildItem $tmp -Directory | Select-Object -First 1
    $JdkHome = Join-Path $Tools $inner.Name
    Remove-Path $JdkHome
    Move-Item $inner.FullName $JdkHome
    Remove-Path $tmp
    Remove-Item $jdkZip -Force
  }
  $env:JAVA_HOME = $JdkHome
  $env:Path      = (Join-Path $JdkHome 'bin') + ';' + $env:Path
  Say "        using $JdkHome"

  # -------------------------------------------------- 2. Android build tools
  Step 3 'Getting the Android build tools'
  $Sdk        = Join-Path $Tools 'android-sdk'
  $SdkManager = Join-Path $Sdk 'cmdline-tools\latest\bin\sdkmanager.bat'
  if (Test-Path $SdkManager) {
    Say '        already here, skipping'
  } else {
    Say '        looking up the current version ...'
    $ctUrl = $null
    # Google's own machine-readable package index lists the exact file name.
    foreach ($idx in @('https://dl.google.com/android/repository/repository2-3.xml',
                       'https://dl.google.com/android/repository/repository2-2.xml',
                       'https://dl.google.com/android/repository/repository2-1.xml')) {
      try {
        $r  = Invoke-WebRequest -Uri $idx -UseBasicParsing -TimeoutSec 600
        $ms = [regex]::Matches([string]$r.Content, 'commandlinetools-win-(\d+)_latest\.zip')
        if ($ms.Count -gt 0) {
          $best  = ($ms | Sort-Object { [int]$_.Groups[1].Value } | Select-Object -Last 1).Value
          $ctUrl = 'https://dl.google.com/android/repository/' + $best
          Note "        found $best in $idx"
          break
        }
      } catch { Note "        index $idx did not answer: $($_.Exception.Message)" }
    }
    if (-not $ctUrl) {
      $ctUrl = 'https://dl.google.com/android/repository/commandlinetools-win-11076708_latest.zip'
      Say '        using a known older version instead'
    }
    $ctZip = Join-Path $Tools 'cmdline-tools.zip'
    Get-File $ctUrl $ctZip 'Android tools (about 150 MB)'
    Say '        unpacking ...'
    $tmp = Join-Path $Tools 'ct-tmp'
    Unzip $ctZip $tmp
    New-Item -ItemType Directory -Path (Join-Path $Sdk 'cmdline-tools') -Force | Out-Null
    Move-Item (Join-Path $tmp 'cmdline-tools') (Join-Path $Sdk 'cmdline-tools\latest')
    Remove-Path $tmp
    Remove-Item $ctZip -Force
  }
  $env:ANDROID_HOME     = $Sdk
  $env:ANDROID_SDK_ROOT = $Sdk

  # ------------------------------------------------------------ 3. Android SDK
  Step 4 'Accepting Google licences and getting the Android SDK'
  Say '        this part downloads a few hundred MB, please be patient ...'
  $yes = ('y' + [Environment]::NewLine) * 200
  Run-Tool $SdkManager @("--sdk_root=$Sdk", '--licenses') -StdIn $yes | Out-Null
  # Package names contain a semicolon, which the Windows command processor treats
  # as an argument separator - so each name is passed with its own quotes.
  foreach ($pkg in @('platform-tools', 'platforms;android-36', 'build-tools;36.0.0')) {
    Say "        installing $pkg"
    $arg = if ($pkg -like '*;*') { '"' + $pkg + '"' } else { $pkg }
    Run-Tool $SdkManager @("--sdk_root=$Sdk", $arg) -Show | Out-Null
  }
  if (Test-Path (Join-Path $Sdk 'platforms\android-36')) {
    Say '        done'
  } else {
    Say '        the SDK pieces will be fetched by the build itself instead'
  }

  # ------------------------------------------------------- 5. Signing key
  Step 5 'Checking your signing key'
  $KeyDir = Join-Path $Root 'signing-key'
  $Props  = Join-Path $KeyDir 'keystore.properties'
  $Jks    = Join-Path $KeyDir 'major-upload.jks'
  $NewKey = $false
  if (Test-Path $Props) {
    if (-not (Test-Path $Jks)) { throw "signing-key\keystore.properties is here but major-upload.jks is missing. Put your backup copy of major-upload.jks back into the signing-key folder." }
    Say '        found, using your existing key'
  } else {
    Say '        making your permanent signing key (first time only) ...'
    New-Item -ItemType Directory -Path $KeyDir -Force | Out-Null
    $bytes = New-Object byte[] 24
    [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
    $pw = ([Convert]::ToBase64String($bytes)) -replace '[^A-Za-z0-9]', 'x'
    $keytool = Join-Path $JdkHome 'bin\keytool.exe'
    $code = Run-Tool $keytool @('-genkeypair', '-noprompt', '-storetype', 'PKCS12', '-keystore', $Jks,
      '-alias', 'major', '-keyalg', 'RSA', '-keysize', '2048', '-validity', '10000',
      '-dname', 'CN=Major, O=LamriRaid', '-storepass', $pw, '-keypass', $pw) -Secret
    if ($code -ne 0 -or -not (Test-Path $Jks)) { throw 'Could not make the signing key. Please send me build-log.txt.' }
    @("storeFile=major-upload.jks", "storePassword=$pw", "keyAlias=major", "keyPassword=$pw") |
      Out-File $Props -Encoding ascii
    @('THIS FOLDER IS YOUR APP''S SIGNING KEY. KEEP IT SAFE AND PRIVATE.',
      '',
      'Every update of Major must be signed with this exact key. Without it, phones',
      'refuse to install updates and Google Play will not accept new versions.',
      '',
      '- Copy this whole folder to a USB stick AND to a private cloud drive.',
      '- Never upload it to GitHub and never send it to anyone.',
      '- keystore.properties holds the password. Do not change either file.') |
      Out-File (Join-Path $KeyDir 'READ-ME-KEEP-SAFE.txt') -Encoding ascii
    $NewKey = $true
    Say '        done'
  }

  # ---------------------------------------------------------------- 6. Build
  Step 6 'Building the app - this is the long step, please wait'
  $androidDir = Join-Path $Root 'android'
  Push-Location $androidDir
  try {
    # A dropped internet connection during a download is retried automatically.
    for ($attempt = 1; $attempt -le 4; $attempt++) {
      $before = (Get-Item $Log).Length
      $code = Run-Tool (Join-Path $androidDir 'gradlew.bat') @('assembleRelease', 'bundleRelease', '--no-daemon', '--console=plain') -Show
      if ($code -eq 0) { break }
      $fs = [IO.File]::Open($Log, 'Open', 'Read', 'ReadWrite')
      try { $null = $fs.Seek($before, 'Begin'); $tail = (New-Object IO.StreamReader($fs)).ReadToEnd() } finally { $fs.Close() }
      if ($tail -notmatch 'Could not GET|Could not download|No such host|timed out|Connection reset|Connection refused') { break }
      if ($attempt -lt 4) {
        Say "        the internet connection dropped - waiting 30 seconds and trying again ($($attempt + 1) of 4)"
        Start-Sleep -Seconds 30
      }
    }
  } finally { Pop-Location }
  if ($code -ne 0) {
    throw "The build did not finish (code $code).`r`n   Please send me the file build-log.txt from this folder and I will fix it."
  }

  # -------------------------------------------------------------- 7. Collect
  Step 7 'Collecting your app files'
  $gradle  = Get-Content (Join-Path $Root 'android\app\build.gradle') -Raw
  $version = if ($gradle -match 'versionName\s+"([^"]+)"') { $Matches[1] } else { 'release' }
  $apk = Join-Path $Root 'android\app\build\outputs\apk\release\app-release.apk'
  $aab = Join-Path $Root 'android\app\build\outputs\bundle\release\app-release.aab'
  if (-not (Test-Path $apk) -or -not (Test-Path $aab)) { throw "The app files were not produced. Please send me build-log.txt from this folder." }
  $RelDir = Join-Path $Desktop 'Major release'   # (PowerShell names ignore case, so not $Out)
  New-Item -ItemType Directory -Path $RelDir -Force | Out-Null
  $out    = Join-Path $RelDir "Major-$version.apk"
  $outAab = Join-Path $RelDir "Major-$version.aab"
  Copy-Item $apk $out -Force
  Copy-Item $aab $outAab -Force
  $size = [math]::Round((Get-Item $out).Length / 1MB, 1)

  # ----------------------------------------------------------------- 8. Done
  Step 8 'Finished'
  Write-Host ''
  Write-Host '  ============================================================' -ForegroundColor Green
  Write-Host "   DONE - version $version is in the 'Major release' folder on your Desktop." -ForegroundColor Green
  Write-Host '  ============================================================' -ForegroundColor Green
  Write-Host ''
  Write-Host "    Major-$version.apk  ($size MB)  install on a phone, or attach to a GitHub release" -ForegroundColor White
  Write-Host "    Major-$version.aab              upload to Google Play" -ForegroundColor White
  Write-Host ''
  if ($NewKey) {
    Write-Host '  IMPORTANT: a signing key was just made in the signing-key folder.' -ForegroundColor Yellow
    Write-Host '  Copy that folder to a USB stick and to a private cloud drive now.' -ForegroundColor Yellow
    Write-Host '  Without it you can never publish an update of this app.' -ForegroundColor Yellow
    Write-Host ''
  }
  Note "SUCCESS: $out"
}
catch {
  Write-Host ''
  Write-Host '  ============================================================' -ForegroundColor Red
  Write-Host '   IT STOPPED - nothing on your computer was changed or broken.' -ForegroundColor Red
  Write-Host '  ============================================================' -ForegroundColor Red
  Write-Host ''
  Write-Host "  $($_.Exception.Message)" -ForegroundColor Yellow
  Write-Host ''
  Write-Host '  You can run this file again - it continues where it stopped.' -ForegroundColor Gray
  Write-Host '  If it keeps stopping, send me build-log.txt from this folder.' -ForegroundColor Gray
  "ERROR: $($_.Exception.Message)" | Out-File $Log -Append -Encoding utf8
  $_.ScriptStackTrace | Out-File $Log -Append -Encoding utf8
}

Write-Host ''
Write-Host '  Press any key to close this window.' -ForegroundColor DarkGray
try { $null = $Host.UI.RawUI.ReadKey('NoEcho,IncludeKeyDown') } catch { Start-Sleep -Seconds 30 }
