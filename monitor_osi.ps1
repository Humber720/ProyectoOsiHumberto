
# ==========================================================
# OSI NETWORK LAB - VERSION 3.0
# MONITOREO, DIAGNOSTICO Y AUDITORIA DE RED
# Compatible con Windows PowerShell 5.1
# ==========================================================

$ErrorActionPreference = "Continue"

$puerto = 8765
$direccion = "http://127.0.0.1:$puerto/"

# ==========================================================
# FUNCION: CONVERTIR RESULTADO A JSON
# ==========================================================

function Enviar-JSON {
    param(
        $Respuesta,
        $Datos,
        [int]$Estado = 200
    )

    $json = $Datos | ConvertTo-Json -Depth 10
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)

    $Respuesta.StatusCode = $Estado
    $Respuesta.ContentType = "application/json; charset=utf-8"
    $Respuesta.ContentLength64 = $bytes.Length

    $Respuesta.OutputStream.Write($bytes, 0, $bytes.Length)
}

# ==========================================================
# FUNCION: OBTENER CONEXIONES TCP
# ==========================================================


function Obtener-ConexionesTCP {

    $conexiones = @(
        Get-NetTCPConnection -ErrorAction SilentlyContinue |
        Where-Object {

            $_.State -ne "Listen" -and
            $_.State -ne "Bound" -and
            $_.RemotePort -gt 0 -and
            $_.RemoteAddress -ne "0.0.0.0" -and
            $_.RemoteAddress -ne "::"

        } |
        Select-Object -First 150 |
        ForEach-Object {

            $conexion = $_

            $proceso = Get-Process -Id $conexion.OwningProcess `
                -ErrorAction SilentlyContinue

            $nombreProceso = "Desconocido"

            if ($proceso) {
                $nombreProceso = $proceso.ProcessName
            }

            [PSCustomObject]@{
                Protocolo = "TCP"
                IPOrigen = $conexion.LocalAddress
                PuertoOrigen = $conexion.LocalPort
                IPDestino = $conexion.RemoteAddress
                PuertoDestino = $conexion.RemotePort
                Estado = $conexion.State.ToString()
                PID = $conexion.OwningProcess
                Aplicacion = $nombreProceso
            }
        }
    )

    return $conexiones
}

# ==========================================================
# FUNCION: MONITOREO GENERAL
# ==========================================================
function Obtener-MonitorOSI {

    # CAPA 1, 2 Y 3: ADAPTADORES E IP

    $adaptadores = @(
        Get-NetAdapter -ErrorAction SilentlyContinue |
        ForEach-Object {

            $adaptador = $_

            $configuracion = Get-NetIPConfiguration `
                -InterfaceIndex $adaptador.ifIndex `
                -ErrorAction SilentlyContinue

            $ips = @(
                $configuracion.IPv4Address |
                ForEach-Object { $_.IPAddress }
            )

            $detalleIP = @(
                $configuracion.IPv4Address |
                ForEach-Object {
                    [PSCustomObject]@{
                        IP = $_.IPAddress
                        Prefijo = $_.PrefixLength
                        MascaraCIDR = "/" + $_.PrefixLength
                    }
                }
            )

            $gateway = $null
            $macGateway = $null

            if ($configuracion.IPv4DefaultGateway) {

                $gateway = $configuracion.IPv4DefaultGateway[0].NextHop

                $vecino = Get-NetNeighbor `
                    -InterfaceIndex $adaptador.ifIndex `
                    -AddressFamily IPv4 `
                    -ErrorAction SilentlyContinue |
                    Where-Object { $_.IPAddress -eq $gateway } |
                    Select-Object -First 1

                if ($vecino) {
                    $macGateway = $vecino.LinkLayerAddress
                }
            }

            [PSCustomObject]@{
                Nombre = $adaptador.Name
                Descripcion = $adaptador.InterfaceDescription
                Estado = $adaptador.Status.ToString()
                DireccionMAC = $adaptador.MacAddress
                Velocidad = $adaptador.LinkSpeed
                DireccionesIPv4 = $ips
                DireccionesIPv4Detalle = $detalleIP
                PuertaEnlace = $gateway
                MACGateway = $macGateway
                Tipo = $adaptador.MediaType.ToString()
            }
        }
    )

    # CAPA 2: TABLA DE VECINOS
    $vecinos = @(

        Get-NetNeighbor -AddressFamily IPv4 `
            -ErrorAction SilentlyContinue |
        Where-Object {
            $_.State -notin @("Unreachable", "Incomplete")
        } |
        ForEach-Object {
            [PSCustomObject]@{
                Interfaz = $_.InterfaceAlias
                DireccionIP = $_.IPAddress
                DireccionMAC = $_.LinkLayerAddress
                Estado = $_.State.ToString()
            }
        }
    )

    # CAPA 3: TABLA DE RUTAS

    $rutas = @(
        Get-NetRoute -AddressFamily IPv4 `
            -ErrorAction SilentlyContinue |
        Select-Object -First 100 |
        ForEach-Object {
            [PSCustomObject]@{
                Destino = $_.DestinationPrefix
                PuertaEnlace = $_.NextHop
                Interfaz = $_.InterfaceAlias
                Metrica = $_.RouteMetric
            }
        }
    )

    # CAPA 4: CONEXIONES TCP

    $conexiones = @(Obtener-ConexionesTCP)

    # RESULTADO GENERAL

    return [PSCustomObject]@{
        Sistema = "OSI NETWORK LAB"
        Version = "3.0"
        FechaHora = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        Computadora = $env:COMPUTERNAME

        Adaptadores = $adaptadores
        Vecinos = $vecinos
        Rutas = $rutas
        ConexionesTCP = $conexiones

        TotalAdaptadores = $adaptadores.Count
        TotalVecinos = $vecinos.Count
        TotalRutas = $rutas.Count
        TotalConexiones = $conexiones.Count
    }
}

# ==========================================================
# FUNCION: DESCUBRIMIENTO MEJORADO DE EQUIPOS DE RED
# ==========================================================

function Obtener-Descubrimiento {

    # 1. Obtener el adaptador Wi-Fi activo con IPv4 y puerta de enlace
    $adaptadorActivo = Get-NetIPConfiguration -ErrorAction SilentlyContinue |
        Where-Object {
            $_.NetAdapter.Status -eq "Up" -and
            $_.IPv4Address -and
            $_.IPv4DefaultGateway
        } |
        Select-Object -First 1

    if (-not $adaptadorActivo) {
        return [PSCustomObject]@{
            Estado = "ERROR"
            Mensaje = "No se encontró un adaptador activo con IPv4 y puerta de enlace."
            Equipos = @()
            TotalEquipos = 0
        }
    }

    $ipLocal = $adaptadorActivo.IPv4Address[0].IPAddress
    $prefijo = [int]$adaptadorActivo.IPv4Address[0].PrefixLength
    $gateway = $adaptadorActivo.IPv4DefaultGateway[0].NextHop
    $nombreAdaptador = $adaptadorActivo.InterfaceAlias
    $indiceInterfaz = $adaptadorActivo.InterfaceIndex

    # 2. Limitar el descubrimiento a subredes /24 o menores
    if ($prefijo -lt 24 -or $prefijo -gt 30) {
        return [PSCustomObject]@{
            Estado = "LIMITADO"
            Mensaje = "La subred no está dentro del rango admitido para este escaneo."
            Adaptador = $nombreAdaptador
            DireccionLocal = $ipLocal
            Prefijo = $prefijo
            PuertaEnlace = $gateway
            Equipos = @()
            TotalEquipos = 0
        }
    }

    # 3. Calcular la dirección de red
    $ipBytes = [System.Net.IPAddress]::Parse($ipLocal).GetAddressBytes()
    $mascara = @()

    for ($i = 0; $i -lt 4; $i++) {
        $bits = $prefijo - ($i * 8)

        if ($bits -ge 8) {
            $mascara += 255
        }
        elseif ($bits -le 0) {
            $mascara += 0
        }
        else {
            $mascara += [int](256 - [math]::Pow(2, 8 - $bits))
        }
    }

    $red = @()

    for ($i = 0; $i -lt 4; $i++) {
        $red += ($ipBytes[$i] -band $mascara[$i])
    }
    # Calcular automáticamente la dirección broadcast
    $octetosBroadcast = for ($i = 0; $i -lt 4; $i++) {
        [int]($red[$i] -bor (255 - $mascara[$i]))
    }

    $direccionBroadcast = $octetosBroadcast -join "."

    $redNumero = [BitConverter]::ToUInt32(
        [byte[]]@($red[3], $red[2], $red[1], $red[0]),
        0
    )

    $cantidadHosts = [int]([math]::Pow(2, 32 - $prefijo) - 2)

    # 4. Diccionario para reunir los dispositivos encontrados
    $dispositivos = @{}

    # 5. Consultar vecinos conocidos por Windows en la interfaz activa
    $vecinos = @(
        Get-NetNeighbor -InterfaceIndex $indiceInterfaz `
            -AddressFamily IPv4 `
            -ErrorAction SilentlyContinue |
        Where-Object {

            $_.IPAddress -ne $ipLocal -and
            $_.IPAddress -notlike "169.254.*" -and          
            $_.IPAddress -ne $direccionBroadcast -and
            $_.IPAddress -ne "255.255.255.255" -and
            $_.IPAddress -notmatch '^(22[4-9]|23[0-9])\.' -and
            $_.LinkLayerAddress -and
            $_.LinkLayerAddress -ne "00-00-00-00-00-00" -and
            $_.State.ToString() -notin @("Unreachable", "Incomplete")

        }
    )

    foreach ($vecino in $vecinos) {

        $ip = $vecino.IPAddress

        $dispositivos[$ip] = [PSCustomObject]@{
            DireccionIP = $ip
            DireccionMAC = $vecino.LinkLayerAddress
            EstadoICMP = "No comprobado"
            EstadoARP = $vecino.State.ToString()
            Estado = "Vecino conocido por Windows"
            Metodo = "Tabla de vecinos"
            Tipo = if ($ip -eq $gateway) { "Puerta de enlace" } else { "Dispositivo de red" }
        }
    }

    Write-Host "Iniciando descubrimiento ICMP..." -ForegroundColor Cyan

    # 6. Comprobar las direcciones de la subred
    for ($i = 1; $i -le $cantidadHosts; $i++) {

        $numero = [uint32]($redNumero + $i)
        $bytes = [BitConverter]::GetBytes($numero)

        $ipDestino = "$($bytes[3]).$($bytes[2]).$($bytes[1]).$($bytes[0])"

        if ($ipDestino -eq $ipLocal) {
            continue
        }

        $ping = New-Object System.Net.NetworkInformation.Ping

        try {
            $respuestaPing = $ping.Send($ipDestino, 250)

            if ($respuestaPing.Status -eq "Success") {

                # Actualizar o crear el registro del dispositivo
                if (-not $dispositivos.ContainsKey($ipDestino)) {

                    $dispositivos[$ipDestino] = [PSCustomObject]@{
                        DireccionIP = $ipDestino
                        DireccionMAC = $null
                        EstadoICMP = "Respondió"
                        EstadoARP = "No disponible"
                        Estado = "Activo"
                        Metodo = "Respuesta ICMP"
                        Tipo = if ($ipDestino -eq $gateway) { "Puerta de enlace" } else { "Dispositivo de red" }
                    }
                }
                else {
                    $dispositivos[$ipDestino].EstadoICMP = "Respondió"
                    $dispositivos[$ipDestino].Estado = "Activo"
                    $dispositivos[$ipDestino].Metodo = "ICMP + tabla de vecinos"
                }

                # Actualizar la información MAC después de la prueba
                $registro = Get-NetNeighbor `
                    -InterfaceIndex $indiceInterfaz `
                    -AddressFamily IPv4 `
                    -IPAddress $ipDestino `
                    -ErrorAction SilentlyContinue |
                    Select-Object -First 1

                if ($registro) {
                    $dispositivos[$ipDestino].DireccionMAC = $registro.LinkLayerAddress
                    $dispositivos[$ipDestino].EstadoARP = $registro.State.ToString()
                }
            }
        }
        catch {
            # Continuar con la siguiente dirección
        }
        finally {
            $ping.Dispose()
        }
    }

    # 7. Preparar resultados ordenados
    $equipos = @(
        $dispositivos.Values |
        Sort-Object DireccionIP
    )

    Write-Host "Descubrimiento finalizado." -ForegroundColor Green

    return [PSCustomObject]@{
        Estado = "COMPLETADO"
        FechaHora = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        Adaptador = $nombreAdaptador
        DireccionLocal = $ipLocal
        Prefijo = $prefijo
        PuertaEnlace = $gateway
        TotalEquipos = $equipos.Count
        TotalConRespuestaICMP = @($equipos | Where-Object { $_.EstadoICMP -eq "Respondió" }).Count
        TotalVecinosARP = @($equipos | Where-Object { $_.EstadoARP -ne "No disponible" }).Count
        Equipos = $equipos
        Nota = "Se combinan las respuestas ICMP y los vecinos conocidos por Windows. No representa un inventario completo de la red."
    }
}


# ==========================================================
# FUNCION: DIAGNOSTICO DE RED
# ==========================================================

function Obtener-Diagnostico {

    $config = Get-NetIPConfiguration -ErrorAction SilentlyContinue |
        Where-Object {
            $_.IPv4Address -and $_.IPv4DefaultGateway
        } |
        Select-Object -First 1

    $resultadoGateway = "No disponible"
    $direccionGateway = $null
    $resultadoDNS = "No comprobado"
    $resultadoTCP = "No comprobado"

    if ($config) {

        $direccionGateway = $config.IPv4DefaultGateway[0].NextHop

        try {
            $ping = New-Object System.Net.NetworkInformation.Ping
            $prueba = $ping.Send($direccionGateway, 2000)

            $resultadoGateway = $prueba.Status.ToString()
            $ping.Dispose()
        }
        catch {
            $resultadoGateway = "Error en la prueba"
        }
    }

    try {
        $resolucion = [System.Net.Dns]::GetHostAddresses("www.microsoft.com")

        if ($resolucion.Count -gt 0) {
            $resultadoDNS = "Correcto"
        }
    }
    catch {
        $resultadoDNS = "Error de resolución DNS"
    }

    try {
        $cliente = New-Object System.Net.Sockets.TcpClient
        $cliente.Connect("www.microsoft.com", 443)

        if ($cliente.Connected) {
            $resultadoTCP = "Puerto 443 accesible"
        }

        $cliente.Close()
    }
    catch {
        $resultadoTCP = "No se pudo conectar al puerto 443"
    }

    return [PSCustomObject]@{
        Sistema = "OSI NETWORK LAB"
        FechaHora = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        PuertaEnlace = $direccionGateway
        PruebaPuertaEnlace = $resultadoGateway
        ResolucionDNS = $resultadoDNS
        ConexionTCP443 = $resultadoTCP
        Observacion = "Las pruebas dependen de la conectividad y de las políticas de la red."
    }
}

# ==========================================================
# FUNCION: PRUEBA TLS Y HTTPS
# CAPAS 6 Y 7: METADATOS DE NEGOCIACION
# ==========================================================

function Obtener-PruebaTLS {

    $cliente = $null
    $flujo = $null

    try {

        $servidor = "www.microsoft.com"

        $cliente = New-Object System.Net.Sockets.TcpClient
        $cliente.Connect($servidor, 443)

        $flujo = New-Object System.Net.Security.SslStream(
            $cliente.GetStream(),
            $false
        )

        $flujo.AuthenticateAsClient($servidor)

        $certificado = New-Object System.Security.Cryptography.X509Certificates.X509Certificate2(
            $flujo.RemoteCertificate
        )

        return [PSCustomObject]@{
            Estado = "Correcto"
            Servidor = $servidor
            ProtocoloTLS = $flujo.SslProtocol.ToString()
            AlgoritmoCifrado = $flujo.CipherAlgorithm.ToString()
            FuerzaCifrado = $flujo.CipherStrength
            Certificado = $certificado.Subject
            Emisor = $certificado.Issuer
            VigenciaDesde = $certificado.NotBefore
            VigenciaHasta = $certificado.NotAfter
            Nota = "Se observan metadatos de la negociación TLS; no se descifra el contenido HTTPS."
        }
    }
    catch {

        return [PSCustomObject]@{
            Estado = "Error"
            Mensaje = $_.Exception.Message
            Nota = "La prueba requiere acceso al servidor externo y puede depender de la red."
        }
    }
    finally {

        if ($flujo) {
            $flujo.Dispose()
        }

        if ($cliente) {
            $cliente.Close()
        }
    }
}

# ==========================================================
# FUNCION: AUDITORIA BASICA
# ==========================================================

function Obtener-Auditoria {

    $monitor = Obtener-MonitorOSI
    $observaciones = @()

    $activos = @(
        $monitor.Adaptadores |
        Where-Object { $_.Estado -eq "Up" }
    )

    if ($activos.Count -eq 0) {
        $observaciones += "No se detectaron adaptadores de red activos."
    }

    if ($monitor.TotalConexiones -gt 100) {
        $observaciones += "Se observa un número elevado de conexiones TCP."
    }

    if ($monitor.TotalVecinos -eq 0) {
        $observaciones += "La tabla de vecinos IPv4 está vacía."
    }

    foreach ($adaptador in $activos) {

        if (-not $adaptador.DireccionesIPv4 -or
            $adaptador.DireccionesIPv4.Count -eq 0) {

            $observaciones += "El adaptador $($adaptador.Nombre) no presenta dirección IPv4."
        }

        if (-not $adaptador.PuertaEnlace) {
            $observaciones += "El adaptador $($adaptador.Nombre) no presenta puerta de enlace IPv4."
        }
    }

    if ($observaciones.Count -eq 0) {
        $observaciones += "No se detectaron anomalías básicas en las comprobaciones realizadas."
    }

    return [PSCustomObject]@{
        Sistema = "OSI NETWORK LAB"
        FechaHora = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        Computadora = $env:COMPUTERNAME
        AdaptadoresActivos = $activos.Count
        TotalAdaptadores = $monitor.TotalAdaptadores
        TotalVecinos = $monitor.TotalVecinos
        TotalRutas = $monitor.TotalRutas
        TotalConexionesTCP = $monitor.TotalConexiones
        Observaciones = $observaciones
        TipoAuditoria = "Auditoria basica de configuracion y actividad de red"
        Nota = "No sustituye una auditoría de seguridad especializada ni un análisis de paquetes."
    }
}

# ==========================================================
# INICIAR SERVIDOR LOCAL
# ==========================================================

$servidor = New-Object System.Net.HttpListener
$servidor.Prefixes.Add($direccion)

try {

    $servidor.Start()

    Clear-Host

    Write-Host "============================================" -ForegroundColor Cyan
    Write-Host "             OSI NETWORK LAB" -ForegroundColor Cyan
    Write-Host "       MONITOREO REAL DE WINDOWS" -ForegroundColor Cyan
    Write-Host "============================================" -ForegroundColor Cyan

    Write-Host ""
    Write-Host "Servidor iniciado correctamente." -ForegroundColor Green
    Write-Host "Direccion: $direccion" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "API de monitoreo: /api/monitor"
    Write-Host "Diagnostico:      /api/diagnostico"
    Write-Host "Descubrimiento:   /api/descubrimiento"
    Write-Host "Prueba TLS:       /api/tls"
    Write-Host "Auditoria:        /api/auditoria"
    Write-Host ""
    Write-Host "Para detener: CTRL + C" -ForegroundColor Gray
    Write-Host ""

    while ($servidor.IsListening) {

        $contexto = $servidor.GetContext()

        $solicitud = $contexto.Request
        $respuesta = $contexto.Response

        $respuesta.Headers.Add("Access-Control-Allow-Origin", "*")
        $respuesta.Headers.Add("Access-Control-Allow-Methods", "GET, OPTIONS")
        $respuesta.Headers.Add("Access-Control-Allow-Headers", "Content-Type")

        if ($solicitud.HttpMethod -eq "OPTIONS") {
            $respuesta.StatusCode = 204
            $respuesta.Close()
            continue
        }

        if ($solicitud.HttpMethod -ne "GET") {

            Enviar-JSON $respuesta @{
                error = "Metodo no permitido"
            } 405

            $respuesta.Close()
            continue
        }

        try {

            switch ($solicitud.Url.AbsolutePath) {

                "/api/monitor" {
                    $datos = Obtener-MonitorOSI
                    Enviar-JSON $respuesta $datos
                }

                "/api/diagnostico" {
                    $datos = Obtener-Diagnostico
                    Enviar-JSON $respuesta $datos
                }

                "/api/descubrimiento" {
                    $datos = Obtener-Descubrimiento
                    Enviar-JSON $respuesta $datos
                }

                "/api/tls" {
                    $datos = Obtener-PruebaTLS
                    Enviar-JSON $respuesta $datos
                }

                "/api/auditoria" {
                    $datos = Obtener-Auditoria
                    Enviar-JSON $respuesta $datos
                }

                "/health" {
                    Enviar-JSON $respuesta @{
                        estado = "activo"
                        sistema = "OSI NETWORK LAB"
                        version = "3.0"
                    }
                }

                default {
                    Enviar-JSON $respuesta @{
                        sistema = "OSI NETWORK LAB"
                        error = "Ruta no encontrada"
                    } 404
                }
            }

            Write-Host "Solicitud: $($solicitud.Url.AbsolutePath) - $(Get-Date -Format 'HH:mm:ss')" -ForegroundColor Green
        }
        catch {

            Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red

            if (-not $respuesta.OutputStream.CanWrite) {
                continue
            }

            try {
                Enviar-JSON $respuesta @{
                    error = $_.Exception.Message
                } 500
            }
            catch {
                # La conexión pudo haberse cerrado.
            }
        }

        $respuesta.Close()
    }
}
catch {

    Write-Host ""
    Write-Host "No se pudo iniciar el servidor." -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Yellow
}
finally {

    if ($servidor.IsListening) {
        $servidor.Stop()
    }

    $servidor.Close()

    Write-Host ""
    Write-Host "Servidor OSI NETWORK LAB detenido." -ForegroundColor Yellow
}
