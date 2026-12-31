# Tarkov: misiones por mapa. Servidor local (solo este PC).
# Solo LEE los logs del juego. Escribe unicamente en su carpeta "datos".
# (Sin acentos a proposito: Windows PowerShell 5.1 los lee mal sin BOM.)
param([string]$Logs = '', [int]$Port = 8780, [switch]$NoBrowser)

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
$root = $PSScriptRoot
$data = Join-Path $root 'datos'
if (-not (Test-Path $data)) { New-Item -ItemType Directory $data | Out-Null }
$cacheFile = Join-Path $data 'cache-logs.txt'
$corrFile = Join-Path $data 'correcciones.json'
$pathFile = Join-Path $data 'ruta-logs.txt'
$utf8 = New-Object Text.UTF8Encoding($false)
$url = "http://localhost:$Port/"

# Si ya estaba abierto, solo abre la web
try {
  $ping = Invoke-WebRequest "${url}api/ping" -UseBasicParsing -TimeoutSec 2
  if ($ping.Content -eq 'tarkov-misiones') {
    Write-Host 'Ya estaba abierto.'
    if (-not $NoBrowser) { Start-Process $url }
    exit
  }
} catch {}

function Find-Logs {
  $c = @()
  if ($Logs) { $c += $Logs }
  if (Test-Path $pathFile) { $c += ([IO.File]::ReadAllText($pathFile)).Trim() }
  foreach ($k in 'HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\EscapeFromTarkov',
                 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\EscapeFromTarkov') {
    if (Test-Path $k) {
      $i = (Get-ItemProperty $k).InstallLocation
      if ($i) { $c += (Join-Path $i 'Logs'); $c += (Join-Path $i 'build\Logs') }
    }
  }
  foreach ($d in [IO.DriveInfo]::GetDrives()) {
    if ($d.DriveType -eq 'Fixed' -and $d.IsReady) {
      foreach ($s in 'tarkov\Logs', 'Battlestate Games\EFT\Logs', 'Battlestate Games\Escape from Tarkov\Logs') { $c += ($d.Name + $s) }
    }
  }
  foreach ($p in $c) { if ($p -and (Test-Path -LiteralPath $p)) { return $p } }
  return $null
}

function Open-Shared([string]$p) { [IO.File]::Open($p, 'Open', 'Read', 'ReadWrite,Delete') }
function Read-Shared([string]$p) {
  $sr = New-Object IO.StreamReader((Open-Shared $p), [Text.Encoding]::UTF8)
  try { $sr.ReadToEnd() } finally { $sr.Close() }
}

$ts = '(\d{4}-\d\d-\d\d \d\d:\d\d:\d\d\.\d{3})'
$rxApp = New-Object regex("(?m)^$ts[^\r\n]*?(?:Session mode: (\w+)|SelectedProfile\w* ProfileId:([0-9a-f]{24}))", 'Compiled')
$rxMsg = New-Object regex("(?m)^$ts[^\r\n]*Got notification \| ChatMessageReceived\s*\r?\n(\{[\s\S]*?\r?\n\})", 'Compiled')
$rxType = New-Object regex('"type":\s*(10|11|12)\b', 'Compiled')
$rxTpl = New-Object regex('"templateId":\s*"([0-9a-f]{24})( [^"|\\]*)?"', 'Compiled')

function Get-LogFiles($dir) {
  @($dir.GetFiles() | Where-Object { $_.Name -like '*application_*.log' -or $_.Name -like '*notifications_*.log' })
}

# Una sesion -> lineas "hora|M|modo", "hora|P|perfil", "hora|Q|tipo|mision|sufijo"
function Read-Session($dir) {
  $out = New-Object Collections.Generic.List[string]
  foreach ($f in (Get-LogFiles $dir)) {
    $x = Read-Shared $f.FullName
    if ($f.Name -like '*application_*') {
      $last = ''
      foreach ($m in $rxApp.Matches($x)) {
        if ($m.Groups[2].Success) { $v = 'M|' + $m.Groups[2].Value } else { $v = 'P|' + $m.Groups[3].Value }
        if ($v -ne $last) { $out.Add($m.Groups[1].Value + '|' + $v); $last = $v }
      }
    } else {
      foreach ($m in $rxMsg.Matches($x)) {
        $b = $m.Groups[2].Value
        $y = $rxType.Match($b); $q = $rxTpl.Match($b)
        if ($y.Success -and $q.Success) {
          $out.Add($m.Groups[1].Value + '|Q|' + $y.Groups[1].Value + '|' + $q.Groups[1].Value + '|' + $q.Groups[2].Value.Trim())
        }
      }
    }
  }
  $out.Sort([StringComparer]::Ordinal)
  return , $out.ToArray()
}

$script:sessions = New-Object 'Collections.Generic.SortedDictionary[string,object]' ([StringComparer]::Ordinal)
$script:sizes = @{}
$script:rev = 0
$script:logPath = Find-Logs
$script:logError = ''

function Import-Cache {
  if (-not (Test-Path $cacheFile)) { return }
  $lines = [IO.File]::ReadAllLines($cacheFile)
  if ($lines.Count -lt 1 -or $lines[0] -ne "v1|$($script:logPath)") { return }
  $cur = $null; $buf = $null
  for ($i = 1; $i -lt $lines.Count; $i++) {
    if ($lines[$i].StartsWith('D|')) {
      if ($cur) { $script:sessions[$cur] = $buf.ToArray() }
      $cur = $lines[$i].Substring(2); $buf = New-Object Collections.Generic.List[string]
    } elseif ($cur) { $buf.Add($lines[$i]) }
  }
  if ($cur) { $script:sessions[$cur] = $buf.ToArray() }
}

function Export-Cache($liveNames) {
  $o = New-Object Collections.Generic.List[string]
  $o.Add("v1|$($script:logPath)")
  foreach ($k in $script:sessions.Keys) {
    if ($liveNames -contains $k) { continue }
    $o.Add("D|$k")
    foreach ($l in $script:sessions[$k]) { $o.Add($l) }
  }
  [IO.File]::WriteAllLines($cacheFile, $o, $utf8)
}

function Update-Logs {
  if (-not $script:logPath) { $script:logPath = Find-Logs }
  if (-not $script:logPath) { $script:logError = 'No encuentro la carpeta Logs de Tarkov.'; return }
  try {
    $dirs = @((New-Object IO.DirectoryInfo($script:logPath)).GetDirectories('log_*') | Sort-Object Name)
    $live = @($dirs | Select-Object -Last 2 | ForEach-Object { $_.Name })
    $todo = @($dirs | Where-Object { ($live -contains $_.Name) -or -not $script:sessions.ContainsKey($_.Name) })
    $n = 0; $new = 0
    foreach ($d in $todo) {
      $n++
      if ($todo.Count -gt 20 -and $n % 25 -eq 0) { Write-Host "`r  sesion $n de $($todo.Count)   " -NoNewline }
      # El tamano que da la carpeta no es fiable con el juego abierto: se pregunta al fichero
      $sig = ''
      foreach ($f in (Get-LogFiles $d)) { $fs = Open-Shared $f.FullName; $sig += "$($f.Name):$($fs.Length);"; $fs.Close() }
      if ($script:sizes[$d.Name] -eq $sig) { continue }
      $r = Read-Session $d
      $old = $null
      if ($script:sessions.ContainsKey($d.Name)) { $old = $script:sessions[$d.Name] -join "`n" }
      $script:sizes[$d.Name] = $sig
      if ($null -eq $old) { $new++ }
      if ($null -eq $old -or $old -ne ($r -join "`n")) { $script:sessions[$d.Name] = $r; $script:rev++ }
    }
    if ($todo.Count -gt 20) { Write-Host '' }
    if ($new) { Export-Cache $live }
    $script:logError = ''
  } catch { $script:logError = "No he podido leer los logs: $($_.Exception.Message)" }
}

function ConvertTo-Js([string]$s) {
  '"' + ($s -replace '\\', '\\' -replace '"', '\"' -replace '[\x00-\x1f]', ' ') + '"'
}

function Get-StateJson([string]$known) {
  Update-Logs
  $sb = New-Object Text.StringBuilder
  $rev = "$PID-$($script:rev)"
  [void]$sb.Append('{"rev":').Append((ConvertTo-Js $rev)).Append(',"logs":').Append((ConvertTo-Js "$($script:logPath)"))
  [void]$sb.Append(',"error":').Append((ConvertTo-Js $script:logError)).Append(',"sesiones":').Append($script:sessions.Count)
  if ($known -ne $rev) {
    [void]$sb.Append(',"lineas":['); $first = $true
    foreach ($k in $script:sessions.Keys) {
      if (-not $script:sessions[$k].Count) { continue }
      foreach ($l in (@("D|$k") + $script:sessions[$k])) {
        if (-not $first) { [void]$sb.Append(',') }
        $first = $false
        [void]$sb.Append((ConvertTo-Js $l))
      }
    }
    [void]$sb.Append(']')
  }
  $sb.Append('}').ToString()
}

# Datos de tarkov.dev, guardados 12 h; sin internet se usa la ultima copia
function Get-GameData([string]$mode, [string]$name) {
  $f = Join-Path $data "$mode-$name.json"
  if ((Test-Path $f) -and ((Get-Date) - (Get-Item $f).LastWriteTime).TotalHours -lt 12) { return [IO.File]::ReadAllBytes($f) }
  try {
    $tmp = "$f.tmp"
    Invoke-WebRequest "https://json.tarkov.dev/$mode/$name" -UseBasicParsing -OutFile $tmp -TimeoutSec 60
    Move-Item -LiteralPath $tmp $f -Force
  } catch { if (-not (Test-Path $f)) { throw } }
  [IO.File]::ReadAllBytes($f)
}

# Definicion de los mapas (web de tarkov.dev); si falla, la copia incluida
function Get-MapData {
  $f = Join-Path $data 'mapas.json'
  if (-not (Test-Path $f) -or ((Get-Date) - (Get-Item $f).LastWriteTime).TotalHours -ge 24) {
    try {
      Invoke-WebRequest 'https://raw.githubusercontent.com/the-hideout/tarkov-dev/main/src/data/maps.json' -UseBasicParsing -OutFile "$f.tmp" -TimeoutSec 30
      Move-Item -LiteralPath "$f.tmp" $f -Force
    } catch { if (-not (Test-Path $f)) { $f = Join-Path $root 'mapas-copia.json' } }
  }
  [IO.File]::ReadAllBytes($f)
}

function Send-Bytes($res, [byte[]]$b, [string]$type, [int]$code = 200) {
  $res.StatusCode = $code
  $res.ContentType = $type
  $res.Headers['Cache-Control'] = 'no-store'
  $res.Headers['X-Content-Type-Options'] = 'nosniff'
  $res.ContentLength64 = $b.Length
  $res.OutputStream.Write($b, 0, $b.Length)
}
function Send-Text($res, [string]$t, [string]$type = 'application/json; charset=utf-8', [int]$code = 200) {
  Send-Bytes $res $utf8.GetBytes($t) $type $code
}

Write-Host 'Tarkov: misiones con mapa (version 3)'
if ($script:logPath) { Write-Host "Logs: $($script:logPath)" } else { Write-Host "No encuentro los logs. Escribe la ruta de la carpeta Logs en $pathFile" }
Import-Cache
Write-Host 'Leyendo logs (la primera vez tarda un poco)...'
Update-Logs
if ($script:logError) { Write-Host $script:logError }

$listener = New-Object Net.HttpListener
$listener.Prefixes.Add($url)
try { $listener.Start() } catch { Write-Host "No puedo usar el puerto ${Port}: $($_.Exception.Message)"; exit 1 }
Write-Host "Listo: $url"
Write-Host 'Deja esta ventana abierta mientras lo uses. Cierrala para apagarlo.'
if (-not $NoBrowser) { Start-Process $url }

try {
  while ($listener.IsListening) {
    $task = $listener.GetContextAsync()
    while (-not $task.Wait(500)) {}
    $ctx = $task.Result; $req = $ctx.Request; $res = $ctx.Response
    try {
      $p = $req.Url.AbsolutePath
      if ($req.UserHostName -ne "localhost:$Port") { Send-Text $res '{}' 'application/json' 403 }
      elseif ($req.HttpMethod -eq 'HEAD') { $res.StatusCode = 200 }
      elseif ($req.HttpMethod -eq 'GET' -and $p -eq '/') { Send-Bytes $res ([IO.File]::ReadAllBytes((Join-Path $root 'index.html'))) 'text/html; charset=utf-8' }
      elseif ($req.HttpMethod -eq 'GET' -and $p -match '^/(logica|mapas|fotos|version)\.js$') { Send-Bytes $res ([IO.File]::ReadAllBytes((Join-Path $root ($Matches[1] + '.js')))) 'text/javascript; charset=utf-8' }
      elseif ($req.HttpMethod -eq 'GET' -and $p -eq '/api/mapas') { Send-Bytes $res (Get-MapData) 'application/json; charset=utf-8' }
      elseif ($req.HttpMethod -eq 'GET' -and $p -eq '/api/ping') { Send-Text $res 'tarkov-misiones' 'text/plain' }
      elseif ($req.HttpMethod -eq 'GET' -and $p -eq '/api/estado') { Send-Text $res (Get-StateJson $req.QueryString['rev']) }
      elseif ($req.HttpMethod -eq 'GET' -and $p -match '^/api/datos/(regular|pve|pvp-season)/(tasks|tasks_es|tasks_en|maps_es|traders_es|items_es|items_en)$') {
        Send-Bytes $res (Get-GameData $Matches[1] $Matches[2]) 'application/json; charset=utf-8'
      }
      elseif ($p -eq '/api/correcciones' -and $req.HttpMethod -eq 'GET') {
        if (Test-Path $corrFile) { Send-Bytes $res ([IO.File]::ReadAllBytes($corrFile)) 'application/json; charset=utf-8' } else { Send-Text $res '{}' }
      }
      elseif ($p -eq '/api/correcciones' -and $req.HttpMethod -eq 'POST') {
        # La cabecera propia impide que otra web escriba aqui
        if ($req.Headers['X-Tarkov'] -ne '1' -or $req.ContentLength64 -gt 2MB) { Send-Text $res '{}' 'application/json' 403 }
        else {
          $sr = New-Object IO.StreamReader($req.InputStream, $utf8); $body = $sr.ReadToEnd(); $sr.Close()
          if (-not $body.StartsWith('{')) { throw 'correcciones no validas' }
          $null = $body | ConvertFrom-Json
          [IO.File]::WriteAllText("$corrFile.tmp", $body, $utf8)
          Move-Item -LiteralPath "$corrFile.tmp" $corrFile -Force
          Send-Text $res '{"ok":true}'
        }
      }
      else { Send-Text $res '{}' 'application/json' 404 }
    } catch {
      Write-Host "Error: $($_.Exception.Message)"
      try { Send-Text $res ('{"error":' + (ConvertTo-Js $_.Exception.Message) + '}') 'application/json; charset=utf-8' 500 } catch {}
    } finally { try { $res.Close() } catch {} }
  }
} finally { $listener.Close() }
