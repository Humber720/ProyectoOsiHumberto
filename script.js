
// ======================================
// 1. INFORMACION DE LAS SIETE CAPAS OSI
// ======================================

const capasOSI = {
    1: {
        nombre: "Física",
        funcion: "Transmite bits mediante señales eléctricas, ópticas o inalámbricas.",
        protocolos: "Ethernet físico, USB y Bluetooth.",
        ejemplo: "Cable de red, fibra óptica y ondas Wi-Fi.",
        unidad: "Bits",
        comandos: [
            {
                codigo: "Get-NetAdapter",
                descripcion: "Consulta los adaptadores de red y su estado.",
                resultado: [
                    "Name          Status",
                    "Ethernet      Disconnected",
                    "Wi-Fi         Up",
                    "Bluetooth     Disconnected"
                ]
            }
        ]
    },

    2: {
        nombre: "Enlace de datos",
        funcion: "Organiza los datos en tramas y permite la comunicación local mediante direcciones MAC.",
        protocolos: "Ethernet IEEE 802.3, Wi-Fi IEEE 802.11 y PPP.",
        ejemplo: "Dirección MAC de una tarjeta de red.",
        unidad: "Tramas",
        comandos: [
            {
                codigo: "getmac",
                descripcion: "Muestra las direcciones físicas MAC.",
                resultado: [
                    "Physical Address    Transport Name",
                    "C8-94-02-2D-36-9B    Wi-Fi"
                ]
            },
            {
                codigo: "arp -a",
                descripcion: "Muestra la tabla de direcciones IP y MAC conocidas.",
                resultado: [
                    "Interface: 192.168.1.10",
                    "Internet Address    Physical Address",
                    "192.168.1.1         AA-BB-CC-DD-EE-FF"
                ]
            }
        ]
    },

    3: {
        nombre: "Red",
        funcion: "Identifica los dispositivos mediante direcciones IP y determina las rutas para enviar los paquetes.",
        protocolos: "IPv4, IPv6 e ICMP.",
        ejemplo: "Dirección IP 192.168.1.10.",
        unidad: "Paquetes",
        comandos: [
            {
                codigo: "ipconfig /all",
                descripcion: "Muestra la configuración completa de red.",
                resultado: [
                    "Configuración IP de Windows",
                    "Adaptador Wi-Fi:",
                    "Dirección IPv4: 192.168.1.10",
                    "Máscara: 255.255.255.0",
                    "Puerta de enlace: 192.168.1.1"
                ]
            },
            {
                codigo: "ping 8.8.8.8",
                descripcion: "Comprueba la conectividad con una dirección IP.",
                resultado: [
                    "Haciendo ping a 8.8.8.8",
                    "Respuesta desde 8.8.8.8",
                    "Paquetes: enviados = 4, recibidos = 4, perdidos = 0"
                ]
            },
            {
                codigo: "tracert google.com",
                descripcion: "Muestra los saltos que siguen los paquetes hasta el destino.",
                resultado: [
                    "Traza a la dirección google.com",
                    "1    192.168.1.1",
                    "2    10.0.0.1",
                    "3    Destino de la ruta"
                ]
            },
            {
                codigo: "route print",
                descripcion: "Muestra la tabla de enrutamiento del equipo.",
                resultado: [
                    "Tabla de enrutamiento IPv4",
                    "Destino de red: 0.0.0.0",
                    "Máscara: 0.0.0.0",
                    "Puerta de enlace: 192.168.1.1"
                ]
            }
        ]
    },

    4: {
        nombre: "Transporte",
        funcion: "Transporta los datos entre aplicaciones utilizando protocolos TCP y UDP y números de puerto.",
        protocolos: "TCP y UDP.",
        ejemplo: "Puerto 80 HTTP y puerto 443 HTTPS.",
        unidad: "Segmentos (TCP) y datagramas (UDP)",
        comandos: [
            {
                codigo: "netstat -an",
                descripcion: "Muestra conexiones y puertos TCP y UDP.",
                resultado: [
                    "Proto   Local Address     Foreign Address",
                    "TCP     0.0.0.0:443       LISTENING",
                    "TCP     192.168.1.10:80  ESTABLISHED",
                    "UDP     0.0.0.0:53"
                ]
            },
            {
                codigo: "netstat -ano",
                descripcion: "Muestra conexiones, puertos y PID de procesos.",
                resultado: [
                    "Proto   Local Address    State        PID",
                    "TCP     0.0.0.0:443      LISTENING    1200",
                    "TCP     127.0.0.1:80    ESTABLISHED  2500"
                ]
            },
            {
                codigo: "netstat -b",
                descripcion: "Muestra los ejecutables asociados a conexiones.",
                resultado: [
                    "TCP Connections",
                    "Executable: browser.exe",
                    "State: ESTABLISHED"
                ]
            }
        ]
    },

    5: {
        nombre: "Sesión",
        funcion: "Establece, administra y finaliza sesiones de comunicación entre aplicaciones.",
        protocolos: "RPC y NetBIOS como tecnologías relacionadas.",
        ejemplo: "Administración de una sesión de comunicación.",
        unidad: "Datos",
        comandos: [
            {
                codigo: "netstat -ano",
                descripcion: "Permite observar conexiones y sus estados.",
                resultado: [
                    "Active Connections",
                    "TCP 192.168.1.10:5000",
                    "Foreign Address: 192.168.1.20:5000",
                    "State: ESTABLISHED"
                ]
            }
        ]
    },

    6: {
        nombre: "Presentación",
        funcion: "Se encarga de la representación, codificación, compresión y cifrado de los datos.",
        protocolos: "Formatos JPEG, PNG, ASCII y tecnologías de cifrado.",
        ejemplo: "Codificar o cifrar información antes de transmitirla.",
        unidad: "Datos",
        comandos: [
            {
                codigo: "certutil -encode",
                descripcion: "Demuestra la codificación de un archivo en Base64.",
                resultado: [
                    "Comando de demostración:",
                    "certutil -encode archivo.txt archivo_base64.txt",
                    "El archivo se codifica en formato Base64."
                ]
            },
            {
                codigo: "certutil -decode",
                descripcion: "Demuestra la decodificación de un archivo Base64.",
                resultado: [
                    "Comando de demostración:",
                    "certutil -decode archivo_base64.txt archivo.txt",
                    "Se recupera el contenido original."
                ]
            }
        ]
    },

    7: {
        nombre: "Aplicación",
        funcion: "Proporciona servicios de red utilizados directamente por las aplicaciones del usuario.",
        protocolos: "HTTP, HTTPS, FTP, DNS y SMTP.",
        ejemplo: "Navegar por Internet y consultar nombres de dominio.",
        unidad: "Datos",
        comandos: [
            {
                codigo: "nslookup google.com",
                descripcion: "Consulta la dirección IP asociada a un dominio.",
                resultado: [
                    "Servidor: DNS",
                    "Nombre: google.com",
                    "Address: 142.250.0.0"
                ]
            },
            {
                codigo: "curl -I https://google.com",
                descripcion: "Consulta las cabeceras de una respuesta HTTP.",
                resultado: [
                    "HTTP/2 200",
                    "Content-Type: text/html",
                    "Server: gws"
                ]
            }
        ]
    }
};



 // ======================================
 // MOSTRAR Y OCULTAR INFORMACION DE CAPAS
 // ======================================

let capaActiva = null;

function mostrarCapa(numero) {

    const panel = document.getElementById("panelCapa");

    // Buscar todos los botones del menú
    const botones = document.querySelectorAll(".menu button");

    // Si se vuelve a presionar la misma capa
    if (capaActiva === numero) {

        // Ocultar ventana
        panel.hidden = true;

        // Quitar color del botón
        botones.forEach(boton => {
            boton.classList.remove("activo");
        });

        // Restablecer selección
        capaActiva = null;

        return;
    }

    // Obtener información de la capa
    const capa = capasOSI[numero];

    if (!capa) return;

    // Mostrar ventana
    panel.hidden = false;

    // Actualizar información
    document.getElementById("numeroCapa").textContent =
        "CAPA 0" + numero;

    document.getElementById("tituloCapa").textContent =
        capa.nombre;

    document.getElementById("descripcion").textContent =
        capa.funcion;

    document.getElementById("protocolos").textContent =
        capa.protocolos;

    document.getElementById("ejemplo").textContent =
        capa.ejemplo;

    document.getElementById("unidad").textContent =
        capa.unidad;

    // Actualizar comandos
    mostrarComandos(capa.comandos);
    // Mostrar información relacionada con los datos reales de Windows
mostrarDatosRealesCapa(numero);

    // Quitar selección de todos los botones
    botones.forEach(boton => {
        boton.classList.remove("activo");
    });

    // Pintar el botón seleccionado
    const botonSeleccionado = document.querySelector(
        `.menu button[onclick="mostrarCapa(${numero})"]`
    );

    if (botonSeleccionado) {
        botonSeleccionado.classList.add("activo");
    }

    // Guardar capa seleccionada
    capaActiva = numero;
}



// ======================================
// 3. MOSTRAR LOS COMANDOS
// ======================================

function mostrarComandos(comandos) {
    const lista = document.getElementById("listaComandos");

    lista.innerHTML = "";

    comandos.forEach((comando) => {
        const tarjeta = document.createElement("div");

        tarjeta.className = "comando-card";

        const titulo = document.createElement("strong");

        titulo.textContent = comando.codigo;

        const descripcion = document.createElement("p");

        descripcion.textContent = comando.descripcion;

        const boton = document.createElement("button");

        boton.textContent = "Ver resultado";

        boton.addEventListener("click", function() {
            ejecutarComando(comando.codigo);
        });

        tarjeta.appendChild(titulo);
        tarjeta.appendChild(descripcion);
        tarjeta.appendChild(boton);

        lista.appendChild(tarjeta);
    });
}


// ======================================
// 4. TERMINAL SIMULADA
// ======================================

function ejecutarComando(texto) {
    const salida = document.getElementById("resultado");

    const comando = texto.trim().toLowerCase();

    let encontrado = null;

    Object.values(capasOSI).forEach(capa => {
        capa.comandos.forEach(item => {
            if (item.codigo.toLowerCase() === comando) {
                encontrado = item;
            }
        });
    });

    salida.innerHTML = "";

    const linea = document.createElement("p");

    linea.className = "verde";

    linea.textContent = "C:\\Users\\Estudiante> " + texto;

    salida.appendChild(linea);

    if (encontrado) {
        encontrado.resultado.forEach(textoResultado => {
            const lineaResultado = document.createElement("p");

            lineaResultado.textContent = textoResultado;

            salida.appendChild(lineaResultado);
        });

        const aviso = document.createElement("p");

        aviso.className = "verde";

        aviso.textContent = "[Resultado de demostración]";

        salida.appendChild(aviso);

    } else {
        const error = document.createElement("p");

        error.style.color = "#f87171";

        error.textContent =
            "Comando no registrado. Selecciona un comando de las capas.";

        salida.appendChild(error);
    }
}


// ======================================
// 5. INGRESAR COMANDOS MANUALMENTE
// ======================================

document.getElementById("formularioTerminal")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const entrada = document.getElementById("comando");

    if (entrada.value.trim() !== "") {
        ejecutarComando(entrada.value);

        entrada.value = "";
    }
});


// ======================================
// 6. SIMULADOR DE TRANSMISION OSI
// ======================================

const pasosEmisor = [
    {
        capa: 7,
        nombre: "Aplicación",
        unidad: "Datos",
        explicacion: "La aplicación genera el mensaje que el usuario desea enviar.",
        campo: "Mensaje original"
    },
    {
        capa: 6,
        nombre: "Presentación",
        unidad: "Datos codificados",
        explicacion: "Se representa el texto mediante una codificación de caracteres UTF-8.",
        campo: "Representación"
    },
    {
        capa: 5,
        nombre: "Sesión",
        unidad: "Datos",
        explicacion: "Se representa la administración de la sesión de comunicación entre los equipos.",
        campo: "Identificador didáctico de sesión"
    },
    {
        capa: 4,
        nombre: "Transporte",
        unidad: "Segmento TCP",
        explicacion: "Se agrega información de transporte, como puertos de origen y destino.",
        campo: "Encabezado TCP ilustrativo"
    },
    {
        capa: 3,
        nombre: "Red",
        unidad: "Paquete",
        explicacion: "Se incorporan las direcciones IP de origen y destino.",
        campo: "Encabezado IP ilustrativo"
    },
    {
        capa: 2,
        nombre: "Enlace de datos",
        unidad: "Trama",
        explicacion: "Se incorporan direcciones MAC de ejemplo y datos de control de enlace.",
        campo: "Encabezado y tráiler ilustrativos"
    },
    {
        capa: 1,
        nombre: "Física",
        unidad: "Bits",
        explicacion: "La trama se representa como una secuencia de bits que, en una red real, se transmite mediante señales.",
        campo: "Secuencia binaria"
    }
];

const pasosReceptor = [
    {
        capa: 1,
        nombre: "Física",
        explicacion: "El equipo receptor recibe señales y recupera la secuencia de bits."
    },
    {
        capa: 2,
        nombre: "Enlace de datos",
        explicacion: "Se interpreta la trama y se procesa la información de enlace."
    },
    {
        capa: 3,
        nombre: "Red",
        explicacion: "Se revisa la información IP para entregar el paquete al destino correspondiente."
    },
    {
        capa: 4,
        nombre: "Transporte",
        explicacion: "Se procesa la información TCP y se entrega el contenido a la aplicación correspondiente."
    },
    {
        capa: 5,
        nombre: "Sesión",
        explicacion: "Se representa la gestión de la sesión de comunicación."
    },
    {
        capa: 6,
        nombre: "Presentación",
        explicacion: "Se interpreta la representación de los datos para recuperar el texto."
    },
    {
        capa: 7,
        nombre: "Aplicación",
        explicacion: "La aplicación receptora presenta el mensaje al usuario."
    }
];


// ======================================
// 7. FUNCIONES AUXILIARES DEL SIMULADOR
// ======================================

function obtenerValor(id) {
    return document.getElementById(id).value.trim();
}


function crearTarjetaCapa(contenedor, titulo, explicacion, dato, activa) {
    const tarjeta = document.createElement("article");

    tarjeta.className = "capa-paso" + (activa ? " activa" : "");

    const encabezado = document.createElement("h4");

    encabezado.textContent = titulo;

    const texto = document.createElement("p");

    texto.textContent = explicacion;

    const detalle = document.createElement("p");

    detalle.className = "dato-capa";

    detalle.textContent = dato;

    tarjeta.appendChild(encabezado);
    tarjeta.appendChild(texto);
    tarjeta.appendChild(detalle);

    contenedor.appendChild(tarjeta);
}


function convertirABinario(mensaje) {
    const bytes = new TextEncoder().encode(mensaje);

    return {
        bytes: Array.from(bytes),

        binario: Array.from(bytes)
            .map(byte => byte.toString(2).padStart(8, "0"))
            .join(" ")
    };
}


function convertirAHexadecimal(bytes) {
    return bytes
        .map(byte => byte.toString(16).padStart(2, "0").toUpperCase())
        .join(" ");
}


function validarConfiguracion(
    mensaje,
    ipOrigen,
    ipDestino,
    puertoOrigen,
    puertoDestino
) {
    if (!mensaje) {
        alert("Escribe un mensaje antes de iniciar la transmisión.");

        return false;
    }

    if (!ipOrigen || !ipDestino) {
        alert("Completa las direcciones IP de origen y destino.");

        return false;
    }

    const p1 = Number(puertoOrigen);

    const p2 = Number(puertoDestino);

    if (
        !Number.isInteger(p1) ||
        p1 < 1 ||
        p1 > 65535 ||
        !Number.isInteger(p2) ||
        p2 < 1 ||
        p2 > 65535
    ) {
        alert("Los puertos deben ser números entre 1 y 65535.");

        return false;
    }

    return true;
}


function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


// ======================================
// 8. INICIAR TRANSMISION
// ======================================

async function iniciarTransmision() {
    const boton = document.getElementById("btnTransmitir");

    const mensaje = obtenerValor("mensajeOSI");

    const ipOrigen = obtenerValor("ipOrigen");

    const ipDestino = obtenerValor("ipDestino");

    const puertoOrigen = obtenerValor("puertoOrigen");

    const puertoDestino = obtenerValor("puertoDestino");

    if (!validarConfiguracion(
        mensaje,
        ipOrigen,
        ipDestino,
        puertoOrigen,
        puertoDestino
    )) {
        return;
    }

    boton.disabled = true;

    boton.textContent = "TRANSMITIENDO...";

    reiniciarVistaTransmision(false);

    const emisor = document.getElementById("capasEmisor");

    const receptor = document.getElementById("capasReceptor");

    const binario = convertirABinario(mensaje);

    const hexadecimal = convertirAHexadecimal(binario.bytes);

    const macOrigen = "AA-BB-CC-DD-EE-10";

    const macDestino = "AA-BB-CC-DD-EE-20";

    document.getElementById("estadoEmisor").textContent =
        "Preparando mensaje...";

    document.getElementById("estadoReceptor").textContent =
        "Esperando datos...";

    document.getElementById("estadoMedio").textContent =
        "ENCAPSULACIÓN EN CURSO";

    document.getElementById("lineaRed").classList.add("transmitiendo");


    // ----------------------------------
    // RECORRIDO DESCENDENTE: CAPA 7 A 1
    // ----------------------------------

    for (let i = 0; i < pasosEmisor.length; i++) {
        const paso = pasosEmisor[i];

        let dato = "";

        switch (paso.capa) {
            case 7:
                dato = mensaje;
                break;

            case 6:
                dato = "UTF-8 · " + binario.bytes.length + " bytes";
                break;

            case 5:
                dato = "Sesión didáctica: SES-001";
                break;

            case 4:
                dato = "TCP · " + puertoOrigen + " → " + puertoDestino;
                break;

            case 3:
                dato = "IP origen: " + ipOrigen + " | destino: " + ipDestino;
                break;

            case 2:
                dato = "MAC origen: " + macOrigen + " | destino: " + macDestino;
                break;

            case 1:
                dato = binario.binario;
                break;
        }

        crearTarjetaCapa(
            emisor,
            "CAPA " + paso.capa + " · " + paso.nombre + " — " + paso.unidad,
            paso.explicacion,
            paso.campo + ": " + dato,
            true
        );

        document.getElementById("tituloProgreso").textContent =
            "ENCAPSULACIÓN · CAPA " +
            paso.capa +
            " " +
            paso.nombre.toUpperCase();

        document.getElementById("contadorProgreso").textContent =
            (i + 1) + " / 7 capas";

        document.getElementById("barraProgreso").style.width =
            ((i + 1) / 7 * 50) + "%";

        await esperar(550);
    }


    // ----------------------------------
    // TRANSMISION ENTRE LOS EQUIPOS
    // ----------------------------------

    document.getElementById("estadoEmisor").textContent =
        "Datos preparados para transmitir";

    document.getElementById("estadoMedio").textContent =
        "TRANSMITIENDO BITS...";

    document.getElementById("barraProgreso").style.width = "50%";

    await esperar(1200);

    document.getElementById("estadoReceptor").textContent =
        "Señal recibida";

    document.getElementById("estadoMedio").textContent =
        "DATOS RECIBIDOS · DESENCAPSULACIÓN";

    document.getElementById("lineaRed").classList.remove("transmitiendo");


    // ----------------------------------
    // RECORRIDO ASCENDENTE: CAPA 1 A 7
    // ----------------------------------

    for (let i = 0; i < pasosReceptor.length; i++) {
        const paso = pasosReceptor[i];

        let dato = "";

        switch (paso.capa) {
            case 1:
                dato = binario.binario;
                break;

            case 2:
                dato = "Trama recibida · MAC destino: " + macDestino;
                break;

            case 3:
                dato = "IP destino: " + ipDestino;
                break;

            case 4:
                dato = "TCP · Puerto destino: " + puertoDestino;
                break;

            case 5:
                dato = "Sesión didáctica SES-001";
                break;

            case 6:
                dato = "Interpretación UTF-8";
                break;

            case 7:
                dato = "Mensaje recuperado: " + mensaje;
                break;
        }

        crearTarjetaCapa(
            receptor,
            "CAPA " + paso.capa + " · " + paso.nombre,
            paso.explicacion,
            dato,
            true
        );

        document.getElementById("tituloProgreso").textContent =
            "DESENCAPSULACIÓN · CAPA " +
            paso.capa +
            " " +
            paso.nombre.toUpperCase();

        document.getElementById("contadorProgreso").textContent =
            (i + 1) + " / 7 capas";

        document.getElementById("barraProgreso").style.width =
            (50 + ((i + 1) / 7 * 50)) + "%";

        await esperar(550);
    }


    // ----------------------------------
    // FINALIZAR TRANSMISION
    // ----------------------------------

    document.getElementById("estadoReceptor").textContent =
        "Mensaje entregado a la aplicación";

    document.getElementById("estadoMedio").textContent =
        "TRANSMISIÓN COMPLETADA";

    document.getElementById("tituloProgreso").textContent =
        "PROCESO COMPLETADO";

    mostrarResultadoTransmision(mensaje, binario, hexadecimal);

    boton.disabled = false;

    boton.textContent = "▶ INICIAR TRANSMISIÓN";
}


// ======================================
// 9. MOSTRAR RESULTADO DE TRANSMISION
// ======================================

function mostrarResultadoTransmision(mensaje, binario, hexadecimal) {
    const resultado = document.getElementById("resultadoTransmision");

    resultado.innerHTML = "";

    const titulo = document.createElement("h3");

    titulo.textContent = "✓ TRANSMISIÓN COMPLETADA";

    const texto = document.createElement("p");

    texto.textContent =
        "Mensaje recuperado en la computadora B: " + mensaje;

    const bytes = document.createElement("p");

    bytes.textContent =
        "Bytes UTF-8: " +
        binario.bytes.length +
        " · Valores hexadecimales: " +
        hexadecimal;

    const bits = document.createElement("p");

    bits.className = "binario";

    bits.textContent =
        "Representación binaria: " + binario.binario;

    resultado.appendChild(titulo);

    resultado.appendChild(texto);

    resultado.appendChild(bytes);

    resultado.appendChild(bits);
}


// ======================================
// 10. REINICIAR LA VISTA DE TRANSMISION
// ======================================

function reiniciarVistaTransmision(limpiarMensaje = true) {
    document.getElementById("capasEmisor").innerHTML =
        '<p class="mensaje-vacio">Inicia la transmisión para observar el recorrido por las siete capas.</p>';

    document.getElementById("capasReceptor").innerHTML =
        '<p class="mensaje-vacio">Aquí se mostrará cómo el receptor procesa los datos.</p>';

    document.getElementById("estadoEmisor").textContent =
        "Preparado para enviar";

    document.getElementById("estadoReceptor").textContent =
        "Esperando datos";

    document.getElementById("estadoMedio").textContent =
        "MEDIO DE TRANSMISIÓN";

    document.getElementById("tituloProgreso").textContent =
        "ESPERANDO INICIO";

    document.getElementById("contadorProgreso").textContent =
        "0 / 7 capas";

    document.getElementById("barraProgreso").style.width = "0%";

    document.getElementById("lineaRed").classList.remove("transmitiendo");

    const resultado = document.getElementById("resultadoTransmision");

    resultado.innerHTML =
        "<h3>RESULTADO DE LA TRANSMISIÓN</h3>" +
        "<p>El mensaje original y su representación binaria aparecerán aquí.</p>";

    if (limpiarMensaje) {
        document.getElementById("mensajeOSI").value = "";
    }

    const boton = document.getElementById("btnTransmitir");

    boton.disabled = false;

    boton.textContent = "▶ INICIAR TRANSMISIÓN";
}


// ======================================
// 11. EVENTOS DEL SIMULADOR
// ======================================

document.getElementById("btnTransmitir")
    .addEventListener("click", iniciarTransmision);

document.getElementById("btnLimpiar")
    .addEventListener("click", function() {
        reiniciarVistaTransmision(true);
    });


// ======================================
// 12. CONFIGURACION INICIAL
// ======================================

// Mantener oculta la información de las capas
document.getElementById("panelCapa").hidden = true;

// Cargar los comandos de la capa 7 sin mostrar su información
mostrarComandos(capasOSI[7].comandos);

// ================================================
// CONEXIÓN CON EL BACKEND REAL DE WINDOWS
// ================================================

const URL_MONITOR = "http://127.0.0.1:8765/api/monitor";
const URL_DIAGNOSTICO = "http://127.0.0.1:8765/api/diagnostico";
const URL_DESCUBRIMIENTO = "http://127.0.0.1:8765/api/descubrimiento";
const URL_TLS = "http://127.0.0.1:8765/api/tls";
const URL_AUDITORIA = "http://127.0.0.1:8765/api/auditoria";

// Datos reales recibidos desde Windows
let datosMonitorWindows = null;
let datosDiagnosticoWindows = null;
let datosDescubrimientoWindows = null;
let datosTLSWindows = null;
let datosAuditoriaWindows = null;


// Elementos HTML del panel de monitoreo
const monitorElementos = {
    estado: document.getElementById("monitorEstado"),
    estadoTexto: document.getElementById("monitorEstadoTexto"),
    computadora: document.getElementById("monitorComputadora"),
    totalAdaptadores: document.getElementById("monitorTotalAdaptadores"),
    totalConexiones: document.getElementById("monitorTotalConexiones"),
    tablaAdaptadores: document.getElementById("monitorTablaAdaptadores"),
    tablaConexiones: document.getElementById("monitorTablaConexiones"),
    fecha: document.getElementById("monitorFecha"),
    boton: document.getElementById("btnActualizarMonitor")
};


// -----------------------------------------------
// 9.1. PROTEGER LOS DATOS ANTES DE MOSTRARLOS
// -----------------------------------------------

function escaparHTML(valor) {
    return String(valor ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


// -----------------------------------------------
// 9.2. INDICADOR DE CONEXIÓN
// -----------------------------------------------

function cambiarEstadoMonitor(conectado, mensaje) {

    if (!monitorElementos.estado || !monitorElementos.estadoTexto) {
        return;
    }

    monitorElementos.estado.classList.remove("conectado", "error");

    if (conectado) {
        monitorElementos.estado.classList.add("conectado");
    } else {
        monitorElementos.estado.classList.add("error");
    }

    monitorElementos.estadoTexto.textContent = mensaje;
}


// -----------------------------------------------
// 9.3. MOSTRAR ADAPTADORES DE RED
// -----------------------------------------------

function mostrarAdaptadores(adaptadores) {

    const tabla = monitorElementos.tablaAdaptadores;

    if (!tabla) return;

    if (!Array.isArray(adaptadores) || adaptadores.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="5">No se encontraron adaptadores de red.</td>
            </tr>
        `;
        return;
    }

    tabla.innerHTML = adaptadores.map(adaptador => {

        const nombre = escaparHTML(adaptador.Nombre || "Sin nombre");
        const estado = String(adaptador.Estado || "Desconocido");
        const estadoSeguro = escaparHTML(estado);

        const claseEstado =
            estado.toLowerCase() === "up"
                ? "estado-up"
                : "estado-down";

        const direcciones = Array.isArray(adaptador.DireccionesIPv4)
            ? adaptador.DireccionesIPv4.join(", ")
            : (adaptador.DireccionesIPv4 || "No disponible");

        const ip = escaparHTML(direcciones);
        const mac = escaparHTML(adaptador.DireccionMAC || "No disponible");
        const velocidad = escaparHTML(adaptador.Velocidad || "No disponible");

        return `
            <tr>
                <td>${nombre}</td>
                <td><span class="${claseEstado}">${estadoSeguro}</span></td>
                <td>${ip}</td>
                <td>${mac}</td>
                <td>${velocidad}</td>
            </tr>
        `;

    }).join("");
}


// -----------------------------------------------
// 9.4. MOSTRAR CONEXIONES TCP
// -----------------------------------------------

function mostrarConexiones(conexiones) {

    const tabla = monitorElementos.tablaConexiones;

    if (!tabla) return;

    if (!Array.isArray(conexiones) || conexiones.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="6">No hay conexiones TCP establecidas.</td>
            </tr>
        `;
        return;
    }

    tabla.innerHTML = conexiones.map(conexion => {

        const aplicacion = escaparHTML(conexion.Aplicacion || "Desconocida");
        const ipOrigen = escaparHTML(conexion.IPOrigen || "No disponible");
        const puertoOrigen = escaparHTML(conexion.PuertoOrigen ?? "-");
        const ipDestino = escaparHTML(conexion.IPDestino || "No disponible");
        const puertoDestino = escaparHTML(conexion.PuertoDestino ?? "-");
        const estado = escaparHTML(conexion.Estado || "Desconocido");

        return `
            <tr>
                <td>${aplicacion}</td>
                <td>${ipOrigen}</td>
                <td>${puertoOrigen}</td>
                <td>${ipDestino}</td>
                <td>${puertoDestino}</td>
                <td><span class="estado-tcp">${estado}</span></td>
            </tr>
        `;

    }).join("");
}


// -----------------------------------------------
// 9.5. ACTUALIZAR TODA LA INFORMACIÓN
// -----------------------------------------------

function mostrarDatosMonitor(datos) {
    datosMonitorWindows = datos;

    const adaptadores = Array.isArray(datos.Adaptadores)
        ? datos.Adaptadores
        : [];

    const conexiones = Array.isArray(datos.ConexionesTCP)
        ? datos.ConexionesTCP
        : [];

    if (monitorElementos.computadora) {
        monitorElementos.computadora.textContent =
            datos.Computadora || "No identificado";
    }

    if (monitorElementos.totalAdaptadores) {
        monitorElementos.totalAdaptadores.textContent =
            adaptadores.length;
    }

    if (monitorElementos.totalConexiones) {
        monitorElementos.totalConexiones.textContent =
            conexiones.length;
    }

    if (monitorElementos.fecha) {
        monitorElementos.fecha.textContent =
            datos.FechaHora
                ? new Date(datos.FechaHora).toLocaleString()
                : new Date().toLocaleString();
    }

    mostrarAdaptadores(adaptadores);
    mostrarConexiones(conexiones);
}


// -----------------------------------------------
// 9.6. CONSULTAR EL SERVIDOR DE POWERSHELL
// -----------------------------------------------

async function consultarMonitorWindows() {

    const boton = monitorElementos.boton;

    if (boton) {
        boton.disabled = true;
        boton.textContent = "CONSULTANDO...";
    }

    try {

        const respuesta = await fetch(URL_MONITOR, {
            method: "GET",
            cache: "no-store"
        });

        if (!respuesta.ok) {
            throw new Error(
                "El servidor respondió con el código " + respuesta.status
            );
        }

        const datos = await respuesta.json();

        mostrarDatosMonitor(datos);

        cambiarEstadoMonitor(true, "WINDOWS CONECTADO");

        console.log("MONITOREO REAL DE WINDOWS");
        console.log("Computadora:", datos.Computadora);
        console.log("Adaptadores:", datos.Adaptadores);
        console.log("Conexiones TCP:", datos.ConexionesTCP);

        return datos;

    } catch (error) {

        console.error("Error en el monitoreo de Windows:", error);

        cambiarEstadoMonitor(false, "SERVIDOR DESCONECTADO");

        if (monitorElementos.computadora) {
            monitorElementos.computadora.textContent = "Sin conexión";
        }

        if (monitorElementos.tablaAdaptadores) {
            monitorElementos.tablaAdaptadores.innerHTML = `
                <tr>
                    <td colspan="5">
                        No se pudo obtener información.
                        Verifica que monitor_osi.ps1 esté ejecutándose.
                    </td>
                </tr>
            `;
        }

        if (monitorElementos.tablaConexiones) {
            monitorElementos.tablaConexiones.innerHTML = `
                <tr>
                    <td colspan="6">
                        No se pudieron consultar las conexiones TCP.
                    </td>
                </tr>
            `;
        }

        return null;

    } finally {

        if (boton) {
            boton.disabled = false;
            boton.textContent = "↻ ACTUALIZAR DATOS";
        }
    }
}


// -----------------------------------------------
// 9.7. BOTÓN PARA ACTUALIZAR MANUALMENTE
// -----------------------------------------------

if (monitorElementos.boton) {
    monitorElementos.boton.addEventListener("click", function () {
        iniciarMonitoreoOSI();
    });
}



// -----------------------------------------------
// 9.8. PRIMERA CONSULTA AL ABRIR LA PÁGINA
// -----------------------------------------------


async function iniciarMonitoreoOSI() {

    await consultarMonitorWindows();

    await consultarDatosComplementarios();

}

iniciarMonitoreoOSI();




// ============================================
// CONSULTAR SERVICIOS COMPLEMENTARIOS DEL BACKEND
// ============================================
async function consultarDatosComplementarios() {

    console.log("INICIANDO CONSULTA DE SERVICIOS COMPLEMENTARIOS...");

    const consultas = [
        {
            nombre: "DIAGNÓSTICO",
            url: URL_DIAGNOSTICO,
            guardar: datos => datosDiagnosticoWindows = datos
        },
        {
            nombre: "DESCUBRIMIENTO",
            url: URL_DESCUBRIMIENTO,
            guardar: datos => datosDescubrimientoWindows = datos
        },
        {
            nombre: "TLS",
            url: URL_TLS,
            guardar: datos => datosTLSWindows = datos
        },
        {
            nombre: "AUDITORÍA",
            url: URL_AUDITORIA,
            guardar: datos => datosAuditoriaWindows = datos
        }
    ];

    // Consultar los servicios uno por uno
    for (const consulta of consultas) {

        try {

            console.log("Consultando:", consulta.nombre);

            const respuesta = await fetch(consulta.url, {
                method: "GET",
                cache: "no-store"
            });

            if (!respuesta.ok) {
                throw new Error("Error HTTP " + respuesta.status);
            }

            const datos = await respuesta.json();

            consulta.guardar(datos);

            console.log(
                "SERVICIO CONECTADO:",
                consulta.nombre,
                datos
            );

        } catch (error) {

            console.error(
                "ERROR EN SERVICIO:",
                consulta.nombre,
                error
            );

        }
    }

    console.log("CONSULTA DE SERVICIOS COMPLEMENTARIOS FINALIZADA.");

    // Actualizar la capa que esté abierta
    if (capaActiva !== null) {
        mostrarDatosRealesCapa(capaActiva);
    }
}

// ================================================
// INFORMACION REAL RELACIONADA CON LAS CAPAS OSI
// ================================================

function mostrarDatosRealesCapa(numero) {

    const panel = document.getElementById("panelCapa");

    if (!panel) return;

    let bloque = document.getElementById("datosRealesCapa");

    // Crear el espacio dentro de la ventana de información
    if (!bloque) {

        bloque = document.createElement("section");

        bloque.id = "datosRealesCapa";

        bloque.className = "datos-reales-capa";

        panel.appendChild(bloque);
    }

    bloque.replaceChildren();

    // Título
    const titulo = document.createElement("h3");

    titulo.textContent = "INFORMACIÓN DEL MONITOREO REAL";

    bloque.appendChild(titulo);

    // Introducción
    const introduccion = document.createElement("p");

    introduccion.textContent =
        "Datos obtenidos de la computadora mediante PowerShell.";

    bloque.appendChild(introduccion);

    // Datos recibidos desde Windows
    const datos = datosMonitorWindows;

    // Función para mostrar información sin interpretar HTML
    function agregarDato(etiqueta, valor) {

        const fila = document.createElement("div");

        fila.className = "dato-real-item";

        const nombre = document.createElement("strong");

        nombre.textContent = etiqueta + ": ";

        const contenido = document.createElement("span");

        contenido.textContent =
            valor === undefined || valor === null || valor === ""
                ? "No disponible"
                : String(valor);

        fila.appendChild(nombre);

        fila.appendChild(contenido);

        bloque.appendChild(fila);
    }

    // Si todavía no hay información
    if (!datos) {

        agregarDato(
            "Estado",
            "Esperando información del monitor de Windows"
        );

        return;
    }

    const adaptadores = Array.isArray(datos.Adaptadores)
        ? datos.Adaptadores
        : [];

    const conexiones = Array.isArray(datos.ConexionesTCP)
        ? datos.ConexionesTCP
        : [];

    // ==========================================
    // CAPA 1 - FÍSICA
    // ==========================================

    if (numero === 1) {

        agregarDato("Computadora", datos.Computadora);

        agregarDato("Total de adaptadores", adaptadores.length);

        adaptadores.forEach(adaptador => {

            const tarjeta = document.createElement("article");

            tarjeta.className = "dato-real-item";

            const nombre = document.createElement("h4");

            nombre.textContent = adaptador.Nombre || "Adaptador";

            tarjeta.appendChild(nombre);

            const detalle = document.createElement("p");

            detalle.textContent =
                "Estado: " + (adaptador.Estado || "Desconocido") +
                " | Velocidad: " + (adaptador.Velocidad || "No disponible");

            tarjeta.appendChild(detalle);

            bloque.appendChild(tarjeta);
        });
    }

    // ==========================================
    // CAPA 2 - ENLACE DE DATOS
    // ==========================================

    else if (numero === 2) {

        agregarDato("Total de interfaces", adaptadores.length);

        adaptadores.forEach(adaptador => {

            agregarDato(
                "Interfaz",
                adaptador.Nombre
            );

            agregarDato(
                "Dirección MAC local",
                adaptador.DireccionMAC
            );

            agregarDato(
                "MAC de la puerta de enlace",
                adaptador.MACGateway
            );
        });

        const nota = document.createElement("p");

        nota.textContent =
            "La dirección MAC identifica la interfaz de red en el enlace local. " +
            "La MAC de la puerta de enlace corresponde al equipo de salida, " +
            "cuando Windows puede obtenerla.";

        bloque.appendChild(nota);
    }

    // ==========================================
    // CAPA 3 - RED
    // ==========================================

    else if (numero === 3) {

        adaptadores.forEach(adaptador => {

            const direcciones = Array.isArray(adaptador.DireccionesIPv4)
                ? adaptador.DireccionesIPv4.join(", ")
                : adaptador.DireccionesIPv4;

            agregarDato(
                "Adaptador",
                adaptador.Nombre
            );

            agregarDato(
                "Dirección IPv4",
                direcciones
            );

            agregarDato(
                "Puerta de enlace",
                adaptador.PuertaEnlace
            );
        });

        agregarDato(
            "Interfaces encontradas",
            adaptadores.length
        );
    }

    // ==========================================
    // CAPA 4 - TRANSPORTE
    // ==========================================

    else if (numero === 4) {

        agregarDato(
            "Protocolo consultado",
            "TCP"
        );

        agregarDato(
            "Total de conexiones",
            conexiones.length
        );

        conexiones.slice(0, 12).forEach(conexion => {

            const tarjeta = document.createElement("article");

            tarjeta.className = "conexion-real-item";

            const aplicacion = document.createElement("h4");

            aplicacion.textContent =
                conexion.Aplicacion || "Aplicación desconocida";

            tarjeta.appendChild(aplicacion);

            const detalle = document.createElement("p");

            detalle.textContent =
                "Origen: " + conexion.IPOrigen +
                ":" + conexion.PuertoOrigen;

            tarjeta.appendChild(detalle);

            const destino = document.createElement("p");

            destino.textContent =
                "Destino: " + conexion.IPDestino +
                ":" + conexion.PuertoDestino;

            tarjeta.appendChild(destino);

            const estado = document.createElement("p");

            estado.textContent =
                "Estado: " + conexion.Estado;

            tarjeta.appendChild(estado);

            bloque.appendChild(tarjeta);
        });

        if (conexiones.length > 12) {

            agregarDato(
                "Nota",
                "Se muestran 12 de " + conexiones.length +
                " conexiones TCP."
            );
        }
    }

    // ==========================================
    // CAPA 5 - SESIÓN
    // ==========================================

    else if (numero === 5) {

        agregarDato(
            "Función",
            "Establecer, administrar y finalizar sesiones de comunicación."
        );

        agregarDato(
            "Información del monitor",
            "Windows no proporciona directamente una sesión OSI independiente."
        );
    }

    // ==========================================
    // CAPA 6 - PRESENTACIÓN
    // ==========================================

    else if (numero === 6) {

        agregarDato(
            "Función",
            "Representación, codificación, compresión y cifrado de datos."
        );

        agregarDato(
            "Información del monitor",
            "El monitor actual no captura el contenido ni la transformación de los datos."
        );
    }

    // ==========================================
    // CAPA 7 - APLICACIÓN
    // ==========================================

    else if (numero === 7) {

        agregarDato(
            "Función",
            "Servicios de red utilizados por las aplicaciones."
        );

        agregarDato(
            "Aplicaciones detectadas",
            [...new Set(
                conexiones.map(c => c.Aplicacion).filter(Boolean)
            )].join(", ") || "No identificadas"
        );

        agregarDato(
            "Información disponible",
            "Nombre del proceso asociado a conexiones TCP."
        );

        const nota = document.createElement("p");

        nota.textContent =
            "El monitor identifica procesos y conexiones, pero no inspecciona " +
            "el contenido de las páginas web ni los mensajes transmitidos.";

        bloque.appendChild(nota);
    }
}

function mostrarDatosRealesCapa(numero) {

    const panel = document.getElementById("panelCapa");
    if (!panel) return;

    let bloque = document.getElementById("datosRealesCapa");

    if (!bloque) {
        bloque = document.createElement("section");
        bloque.id = "datosRealesCapa";
        bloque.className = "datos-reales-capa";
        panel.appendChild(bloque);
    }

    bloque.replaceChildren();

    // Título e introducción
    const titulo = document.createElement("h3");
    titulo.textContent = "INFORMACIÓN DEL MONITOREO REAL";
    bloque.appendChild(titulo);

    const introduccion = document.createElement("p");
    introduccion.textContent =
        "Información obtenida mediante consultas reales al sistema Windows.";
    bloque.appendChild(introduccion);

    // Datos del backend
    const datos = datosMonitorWindows;
    const diagnostico = datosDiagnosticoWindows;
    const descubrimiento = datosDescubrimientoWindows;
    const tls = datosTLSWindows;
    const auditoria = datosAuditoriaWindows;

    // Mostrar un dato
    function agregarDato(etiqueta, valor) {

        const fila = document.createElement("div");
        fila.className = "dato-real-item";

        const nombre = document.createElement("strong");
        nombre.textContent = etiqueta + ": ";

        const contenido = document.createElement("span");

        contenido.textContent =
            valor === undefined || valor === null || valor === ""
                ? "No disponible"
                : String(valor);

        fila.appendChild(nombre);
        fila.appendChild(contenido);
        bloque.appendChild(fila);
    }

    // Mostrar una tarjeta
    function agregarTarjeta(tituloTarjeta, detalles) {

        const tarjeta = document.createElement("article");
        tarjeta.className = "conexion-real-item";

        const encabezado = document.createElement("h4");
        encabezado.textContent = tituloTarjeta;
        tarjeta.appendChild(encabezado);

        detalles.forEach(detalle => {

            const parrafo = document.createElement("p");
            parrafo.textContent = detalle;
            tarjeta.appendChild(parrafo);

        });

        bloque.appendChild(tarjeta);
    }

    // Verificar disponibilidad del monitor
    if (!datos) {

        agregarDato(
            "Estado",
            "Esperando información del monitor de Windows."
        );

        return;
    }

    const adaptadores = Array.isArray(datos.Adaptadores)
        ? datos.Adaptadores
        : [];

    const conexiones = Array.isArray(datos.ConexionesTCP)
        ? datos.ConexionesTCP
        : [];

    const vecinosMonitor = Array.isArray(datos.Vecinos)
        ? datos.Vecinos
        : [];

    const rutas = Array.isArray(datos.Rutas)
        ? datos.Rutas
        : [];

    // ==========================================
    // CAPA 1 - FÍSICA
    // ==========================================

    if (numero === 1) {

        agregarDato("Computadora", datos.Computadora);
        agregarDato("Fecha de consulta", datos.FechaHora);
        agregarDato("Total de adaptadores", adaptadores.length);

        adaptadores.forEach(adaptador => {

            agregarTarjeta(
                adaptador.Nombre || "Adaptador de red",
                [
                    "Estado: " + (adaptador.Estado || "Desconocido"),
                    "Velocidad: " + (adaptador.Velocidad || "No disponible"),
                    "Dirección MAC: " + (adaptador.DireccionMAC || "No disponible")
                ]
            );

        });

        agregarDato(
            "Información técnica",
            "Se consultan las interfaces de red reconocidas por Windows. " +
            "No se realiza captura directa de señales eléctricas."
        );
    }

    // ==========================================
    // CAPA 2 - ENLACE DE DATOS
    // ==========================================

    else if (numero === 2) {

        agregarDato("Total de interfaces", adaptadores.length);

        adaptadores.forEach(adaptador => {

            agregarTarjeta(
                adaptador.Nombre || "Interfaz de red",
                [
                    "Dirección MAC local: " +
                    (adaptador.DireccionMAC || "No disponible"),

                    "MAC de la puerta de enlace: " +
                    (adaptador.MACGateway || "No disponible")
                ]
            );

        });

        const equipos = descubrimiento &&
            Array.isArray(descubrimiento.Equipos)
                ? descubrimiento.Equipos
                : [];

        agregarDato("Equipos que respondieron al descubrimiento", equipos.length);

        equipos.forEach(equipo => {

            agregarTarjeta(
                equipo.DireccionIP || "Equipo de red",
                [
                    "Dirección MAC: " + (equipo.DireccionMAC || "No disponible"),
                    "Estado: " + (equipo.Estado || "No disponible"),
                    "Método: " + (equipo.Metodo || "No disponible")
                ]
            );

        });

        agregarDato(
            "Vecinos registrados por Windows",
            vecinosMonitor.length
        );

        agregarDato(
            "Nota técnica",
            "El descubrimiento muestra equipos que respondieron a ICMP. " +
            "No representa necesariamente todos los dispositivos conectados."
        );
    }

    // ==========================================
    // CAPA 3 - RED
    // ==========================================

    else if (numero === 3) {

        adaptadores.forEach(adaptador => {

            const direcciones = Array.isArray(adaptador.DireccionesIPv4)
                ? adaptador.DireccionesIPv4.join(", ")
                : adaptador.DireccionesIPv4;

            agregarTarjeta(
                adaptador.Nombre || "Adaptador",
                [
                    "Dirección IPv4: " + (direcciones || "No disponible"),
                    "Puerta de enlace: " + (adaptador.PuertaEnlace || "No disponible")
                ]
            );

        });

        agregarDato("Total de rutas de Windows", rutas.length);
        agregarDato("Total de vecinos registrados", vecinosMonitor.length);

        if (rutas.length > 0) {

            rutas.slice(0, 10).forEach(ruta => {

                agregarTarjeta(
                    "Ruta de red",
                    [
                        JSON.stringify(ruta)
                    ]
                );

            });

        }

        if (diagnostico) {

            agregarDato(
                "Prueba de puerta de enlace",
                diagnostico.PruebaPuertaEnlace
            );

            agregarDato(
                "Puerta de enlace consultada",
                diagnostico.PuertaEnlace
            );

        }

        if (descubrimiento) {

            agregarDato(
                "Estado del descubrimiento",
                descubrimiento.Estado
            );

            agregarDato(
                "Dirección local utilizada",
                descubrimiento.DireccionLocal
            );

            agregarDato(
                "Equipos encontrados",
                descubrimiento.TotalEquipos
            );
        }
    }

    // ==========================================
    // CAPA 4 - TRANSPORTE
    // ==========================================

    else if (numero === 4) {

        agregarDato("Protocolo consultado", "TCP");
        agregarDato("Total de conexiones registradas", conexiones.length);

        conexiones.slice(0, 15).forEach(conexion => {

            agregarTarjeta(
                conexion.Aplicacion || "Aplicación desconocida",
                [
                    "Protocolo: " + (conexion.Protocolo || "TCP"),

                    "Origen: " +
                    (conexion.IPOrigen || "No disponible") +
                    ":" + (conexion.PuertoOrigen ?? "No disponible"),

                    "Destino: " +
                    (conexion.IPDestino || "No disponible") +
                    ":" + (conexion.PuertoDestino ?? "No disponible"),

                    "Estado: " + (conexion.Estado || "No disponible"),

                    "PID: " + (conexion.PID ?? "No disponible")
                ]
            );

        });

        if (conexiones.length > 15) {

            agregarDato(
                "Nota",
                "Se muestran 15 de " + conexiones.length +
                " registros de conexiones."
            );

        }
    }

    // ==========================================
    // CAPA 5 - SESIÓN
    // ==========================================

    else if (numero === 5) {

        agregarDato(
            "Función OSI",
            "Establecer, administrar y finalizar sesiones de comunicación."
        );

        agregarDato(
            "Conexiones TCP consultadas",
            conexiones.length
        );

        const estados = {};

        conexiones.forEach(conexion => {

            const estado = conexion.Estado || "Sin estado";

            estados[estado] = (estados[estado] || 0) + 1;

        });

        agregarDato(
            "Estados de conexión registrados",
            Object.keys(estados).length
        );

        Object.entries(estados).forEach(([estado, cantidad]) => {

            agregarDato(
                "Estado " + estado,
                cantidad + " conexión(es)"
            );

        });

        agregarDato(
            "Interpretación",
            "Los estados TCP permiten observar parte del ciclo de vida " +
            "de las conexiones, pero no equivalen a una captura directa " +
            "de sesiones independientes del modelo OSI."
        );
    }

    // ==========================================
    // CAPA 6 - PRESENTACIÓN
    // ==========================================

    else if (numero === 6) {

        agregarDato(
            "Función OSI",
            "Codificación, representación, compresión y cifrado de datos."
        );

        if (tls) {

            agregarDato("Estado de la prueba TLS", tls.Estado);
            agregarDato("Servidor consultado", tls.Servidor);
            agregarDato("Protocolo TLS", tls.ProtocoloTLS);
            agregarDato("Algoritmo de cifrado", tls.AlgoritmoCifrado);
            agregarDato("Fuerza del cifrado", tls.FuerzaCifrado + " bits");
            agregarDato("Certificado", tls.Certificado);
            agregarDato("Emisor del certificado", tls.Emisor);
            agregarDato("Válido desde", tls.VigenciaDesde);
            agregarDato("Válido hasta", tls.VigenciaHasta);
            agregarDato("Observación TLS", tls.Nota);

        } else {

            agregarDato(
                "Estado TLS",
                "Esperando resultado de la prueba de seguridad."
            );

        }

        agregarDato(
            "Interpretación",
            "Se consultan metadatos de la negociación TLS. " +
            "No se descifra ni se captura el contenido HTTPS."
        );
    }

    // ==========================================
    // CAPA 7 - APLICACIÓN
    // ==========================================

    else if (numero === 7) {

        agregarDato(
            "Función OSI",
            "Servicios de red utilizados por las aplicaciones."
        );

        const aplicaciones = [
            ...new Set(
                conexiones
                    .map(conexion => conexion.Aplicacion)
                    .filter(Boolean)
            )
        ];

        agregarDato(
            "Aplicaciones identificadas",
            aplicaciones.join(", ") || "No identificadas"
        );

        agregarDato(
            "Cantidad de aplicaciones",
            aplicaciones.length
        );

        if (diagnostico) {

            agregarDato(
                "Resolución DNS",
                diagnostico.ResolucionDNS
            );

            agregarDato(
                "Conexión TCP al puerto 443",
                diagnostico.ConexionTCP443
            );

            agregarDato(
                "Puerta de enlace",
                diagnostico.PuertaEnlace
            );

        }

        agregarDato(
            "Conexiones relacionadas con aplicaciones",
            conexiones.length
        );

        agregarDato(
            "Interpretación",
            "Se identifican procesos asociados a conexiones y se prueban " +
            "servicios de red. No se inspecciona el contenido de páginas " +
            "web ni de mensajes transmitidos."
        );
    }

    // ==========================================
    // INFORMACIÓN GENERAL DE AUDITORÍA
    // ==========================================

    if (auditoria) {

        const separador = document.createElement("hr");
        bloque.appendChild(separador);

        const tituloAuditoria = document.createElement("h4");
        tituloAuditoria.textContent = "RESUMEN DE AUDITORÍA DEL SISTEMA";
        bloque.appendChild(tituloAuditoria);

        agregarDato(
            "Adaptadores activos",
            auditoria.AdaptadoresActivos
        );

        agregarDato(
            "Total de adaptadores",
            auditoria.TotalAdaptadores
        );

        agregarDato(
            "Vecinos registrados",
            auditoria.TotalVecinos
        );

        agregarDato(
            "Rutas registradas",
            auditoria.TotalRutas
        );

        agregarDato(
            "Conexiones TCP",
            auditoria.TotalConexionesTCP
        );

        agregarDato(
            "Tipo de auditoría",
            auditoria.TipoAuditoria
        );

        if (Array.isArray(auditoria.Observaciones)) {

            auditoria.Observaciones.forEach(observacion => {

                agregarDato("Observación", observacion);

            });

        } else {

            agregarDato(
                "Observaciones",
                auditoria.Observaciones
            );

        }

        agregarDato("Nota de auditoría", auditoria.Nota);
    }
}

if (capaActiva !== null) {
    mostrarDatosRealesCapa(capaActiva);
}


