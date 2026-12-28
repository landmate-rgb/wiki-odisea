$archivos = Get-ChildItem -Path ".\src\content" -Include *.md,*.mdx -Recurse

# Lista de reglas: cada entrada conserva mayúscula inicial y sufijos de género/número
$reglas = @(
    @{ Patron = '(?<![/\w-])\b(T|t)hylea(n(?:o|a|os|as))?\b'; Base = 'ilea' },
    @{ Patron = '(?<![/\w-])\b(M|m)ytros\b'; Base = 'itros' },
    @{ Patron = '(?<![/\w-])\b(M|m)ytrian(o|a|os|as)\b'; Base = 'itrian' },
    @{ Patron = '(?<![/\w-])\b(S|s)ydon\b'; Base = 'idón' },
    @{ Patron = '(?<![/\w-])\b(L|l)utheria\b'; Base = 'uteria' },
    @{ Patron = '(?<![/\w-])\b(V|v)olkan\b'; Base = 'olkán' },
    @{ Patron = '(?<![/\w-])\b(T|t)hemis(ian(?:o|a|os|as))?\b'; Base = 'emis' },
    @{ Patron = '(?<![/\w-])\b(K|k)yrah\b'; Base = 'ira' },
    @{ Patron = '(?<![/\w-])\b(P|p)ythor\b'; Base = 'ítor' },
    @{ Patron = '(?<![/\w-])\b(V|v)allus\b'; Base = 'alus' }
)

foreach ($archivo in $archivos) {
    $contenido = Get-Content $archivo.FullName -Raw -Encoding UTF8
    $modificado = $false
    $aceptarTodoEnArchivo = $false

    foreach ($regla in $reglas) {
        $contenido = [regex]::Replace($contenido, $regla.Patron, {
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
            $longitud = [Math]::Min($contenido.Length - $inicio, $match.Length + 80)
            $contexto = $contenido.Substring($inicio, $longitud) -replace "`r?`n", " "

            Write-Host "`n----------------------------------------" -ForegroundColor DarkGray
            Write-Host "Archivo : " -NoNewline; Write-Host $archivo.Name -ForegroundColor Cyan
            Write-Host "Contexto: " -NoNewline; Write-Host "...$contexto..." -ForegroundColor Gray
            Write-Host "Cambio  : " -NoNewline
            Write-Host $original -ForegroundColor Red -NoNewline
            Write-Host "  -->  " -NoNewline
            Write-Host $reemplazo -ForegroundColor Green

            $respuesta = Read-Host "¿Aplicar este cambio? (S = Sí / N = No / T = Todo en este archivo)"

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
        Set-Content -Path $archivo.FullName -Value $contenido -Encoding UTF8 -NoNewline
        Write-Host "✔ Archivo guardado: $($archivo.Name)" -ForegroundColor Yellow
    }
}

Write-Host "`n¡Revisión completada!" -ForegroundColor Green