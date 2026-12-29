# Busca solo archivos .md y .mdx dentro de src\content, ignorando carpetas internas o archivos con _
$archivos = Get-ChildItem -Path ".\src\content" -Recurse -File | Where-Object {
    ($_.Extension -eq ".md" -or $_.Extension -eq ".mdx") -and
    ($_.FullName -notmatch "\\(\.astro|node_modules)\\") -and
    ($_.Name -notmatch "^_")
}

# Tildes definidas via Unicode para evitar errores de codificacion en PowerShell 5.1
$oTilde = [char]0x00F3 # ó
$aTilde = [char]0x00E1 # á
$iTilde = [char]0x00ED # í

# Lista de reglas: conserva mayuscula inicial y sufijos de genero/numero
$reglas = @(
    @{ Patron = '(?<![/\w-])\b(T|t)hylea(n(?:o|a|os|as))?\b'; Base = 'ilea' },
    @{ Patron = '(?<![/\w-])\b(M|m)ytros\b'; Base = 'itros' },
    @{ Patron = '(?<![/\w-])\b(M|m)ytrian(o|a|os|as)\b'; Base = 'itrian' },
    @{ Patron = '(?<![/\w-])\b(S|s)ydon\b'; Base = "id${oTilde}n" },
    @{ Patron = '(?<![/\w-])\b(L|l)utheria\b'; Base = 'uteria' },
    @{ Patron = '(?<![/\w-])\b(V|v)olkan\b'; Base = "olk${aTilde}n" },
    @{ Patron = '(?<![/\w-])\b(T|t)hemis(ian(?:o|a|os|as))?\b'; Base = 'emis' },
    @{ Patron = '(?<![/\w-])\b(K|k)yrah\b'; Base = 'ira' },
    @{ Patron = '(?<![/\w-])\b(P|p)ythor\b'; Base = "${iTilde}tor" },
    @{ Patron = '(?<![/\w-])\b(V|v)allus\b'; Base = 'alus' }
)

# Codificador UTF-8 sin BOM (requerido para Astro)
$utf8SinBom = New-Object System.Text.UTF8Encoding $false

foreach ($archivo in $archivos) {
    $contenidoCompleto = [System.IO.File]::ReadAllText($archivo.FullName, [System.Text.Encoding]::UTF8)
    $modificado = $false
    $aceptarTodoEnArchivo = $false

    # Separar el bloque frontmatter (--- ... ---) del cuerpo del documento
    $frontmatter = ""
    $cuerpo = $contenidoCompleto

    if ($contenidoCompleto -match '(?s)^(\s*---\r?\n.*?\r?\n---\r?\n?)(.*)$') {
        $frontmatter = $matches[1]
        $cuerpo = $matches[2]
    }

    foreach ($regla in $reglas) {
        $cuerpo = [regex]::Replace($cuerpo, $regla.Patron, {
            param($match)

            $original = $match.Value
            $inicial = $match.Groups[1].Value
            $sufijo = $match.Groups[2].Value
            $reemplazo = "${inicial}$($regla.Base)${sufijo}"

            if ($script:aceptarTodoEnArchivo) {
                $script:modificado = $true
                return $reemplazo
            }

            $inicio = [Math]::Max(0, $match.Index - 40)
            $longitud = [Math]::Min($cuerpo.Length - $inicio, $match.Length + 80)
            $contexto = $cuerpo.Substring($inicio, $longitud) -replace "`r?`n", " "

            Write-Host "`n----------------------------------------" -ForegroundColor DarkGray
            Write-Host "Archivo : " -NoNewline; Write-Host $archivo.Name -ForegroundColor Cyan
            Write-Host "Contexto: " -NoNewline; Write-Host "...$contexto..." -ForegroundColor Gray
            Write-Host "Cambio  : " -NoNewline
            Write-Host $original -ForegroundColor Red -NoNewline
            Write-Host "  -->  " -NoNewline
            Write-Host $reemplazo -ForegroundColor Green

            $respuesta = Read-Host "Aplicar este cambio? (S = Si / N = No / T = Todo en este archivo)"

            if ($respuesta -match '^(t|T)$') {
                $script:aceptarTodoEnArchivo = $true
                $script:modificado = $true
                return $reemplazo
            } elseif ($respuesta -match '^(s|S|y|Y)$') {
                $script:modificado = $true
                return $reemplazo
            } else {
                return $original
            }
        })
    }

    if ($modificado) {
        $nuevoContenido = $frontmatter + $cuerpo
        [System.IO.File]::WriteAllText($archivo.FullName, $nuevoContenido, $utf8SinBom)
        Write-Host "[OK] Archivo guardado (UTF-8 sin BOM): $($archivo.Name)" -ForegroundColor Yellow
    }
}

Write-Host "`nRevision completada!" -ForegroundColor Green
