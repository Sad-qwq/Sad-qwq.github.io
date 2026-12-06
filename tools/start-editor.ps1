[CmdletBinding()]
param([switch]$NoBrowser)

$ErrorActionPreference = 'Stop'
$projectRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$editorUrl = 'http://127.0.0.1:4000/editor/'
$editorMarker = 'cyanotype-local-editor'
$startedProcess = $null
$stdoutLog = $null
$stderrLog = $null

function Test-BlogServerProcess {
    param([Parameter(Mandatory = $true)][int]$ProcessId)

    $serverProcess = Get-CimInstance Win32_Process -Filter "ProcessId=$ProcessId"
    if (-not $serverProcess -or -not $serverProcess.CommandLine) {
        return $false
    }

    $commandLine = $serverProcess.CommandLine.Replace('/', '\')
    $projectModules = Join-Path $projectRoot 'node_modules\'
    $isNode = [System.IO.Path]::GetFileName($serverProcess.ExecutablePath) -ieq 'node.exe'
    $belongsToProject = $commandLine.IndexOf($projectModules, [System.StringComparison]::OrdinalIgnoreCase) -ge 0
    $isHexo = $commandLine.IndexOf('\hexo\bin\hexo', [System.StringComparison]::OrdinalIgnoreCase) -ge 0
    return $isNode -and $belongsToProject -and $isHexo -and $commandLine -match '\sserver(?:\s|$)'
}

try {
    $hexoEntryPoint = Join-Path $projectRoot 'node_modules\hexo\bin\hexo'
    if (-not (Test-Path -LiteralPath $hexoEntryPoint -PathType Leaf)) {
        throw 'Blog dependencies are missing. Ask Codex to restore them before opening the editor.'
    }

    $listeners = @(Get-NetTCPConnection -LocalPort 4000 -State Listen -ErrorAction SilentlyContinue)
    foreach ($listener in $listeners) {
        if ($listener.LocalAddress -ne '127.0.0.1') {
            throw "Port 4000 is listening on $($listener.LocalAddress) (PID $($listener.OwningProcess)). The editor must listen only on 127.0.0.1. Close that server and try again. Nothing was stopped."
        }
        if (-not (Test-BlogServerProcess -ProcessId $listener.OwningProcess)) {
            throw "Port 4000 is already occupied by another application (PID $($listener.OwningProcess)). Close that application or ask Codex for help. Nothing was stopped."
        }
    }

    if ($listeners.Count -eq 0) {
        $nodeExecutable = (Get-Command node.exe -CommandType Application -ErrorAction Stop | Select-Object -First 1).Source
        $logDirectory = Join-Path $projectRoot '.local\editor-logs'
        New-Item -ItemType Directory -Path $logDirectory -Force | Out-Null
        $logStamp = Get-Date -Format 'yyyyMMdd-HHmmss-fff'
        $stdoutLog = Join-Path $logDirectory "editor-$logStamp.stdout.log"
        $stderrLog = Join-Path $logDirectory "editor-$logStamp.stderr.log"

        # Start-Process joins ArgumentList into a command line, so quote the path explicitly.
        $nodeArguments = @(('"' + $hexoEntryPoint + '"'), 'server', '--ip', '127.0.0.1', '--port', '4000', '--draft')
        $startedProcess = Start-Process -FilePath $nodeExecutable -ArgumentList $nodeArguments `
            -WorkingDirectory $projectRoot -WindowStyle Hidden -PassThru `
            -RedirectStandardOutput $stdoutLog -RedirectStandardError $stderrLog
        Write-Host 'Starting the Cyanotype editor...'
    }

    $deadline = [DateTime]::UtcNow.AddSeconds(45)
    $ready = $false
    $lastFailure = 'The editor did not respond.'
    while ([DateTime]::UtcNow -lt $deadline) {
        if ($startedProcess) {
            $startedProcess.Refresh()
            if ($startedProcess.HasExited) {
                throw "The blog server exited before the editor was ready. See logs: $stdoutLog and $stderrLog"
            }
        }

        try {
            $response = Invoke-WebRequest -Uri $editorUrl -UseBasicParsing -TimeoutSec 2 -MaximumRedirection 0
            if ($response.StatusCode -eq 200 -and $response.Content.Contains($editorMarker)) {
                $ready = $true
                break
            }
            $lastFailure = 'A server responded, but the Cyanotype editor entry could not be verified.'
        }
        catch {
            $lastFailure = $_.Exception.Message
        }
        Start-Sleep -Milliseconds 500
    }

    if (-not $ready) {
        $logHint = if ($stderrLog) { " Logs: $stdoutLog and $stderrLog" } else { ' Restart the existing blog preview, then try again.' }
        throw "The editor was not ready within 45 seconds. $lastFailure$logHint"
    }

    if (-not $NoBrowser) {
        Start-Process -FilePath $editorUrl
        Write-Host 'Cyanotype editor opened. The local server will keep running in the background.'
    }
    else {
        Write-Host "Cyanotype editor ready at $editorUrl"
    }
}
catch {
    Write-Host ("Could not open the blog editor: " + $_.Exception.Message) -ForegroundColor Red
    exit 1
}
