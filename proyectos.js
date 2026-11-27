/* Una ficha por entrada. Las rutas son relativas a proyecto.html.
   No necesita fetch, servidor local ni librerías: funciona también al abrir el HTML.
   Añade nuevas entradas dentro de PROYECTOS conservando su estructura. */
"use strict";
const PROYECTOS = {
  dmz: {
    nombre: "Infraestructura de red segura con DMZ",
    nombreCorto: "DMZ",
    categoria: "REDES · SEGURIDAD",
    seccion: "Sistemas y redes",
    seccionUrl: "sistemas-redes.html",
    introduccion: "Diseño y configuración de una red segmentada para separar los servicios públicos de la red interna.",
    descripcion: "Laboratorio de segmentación de red con pfSense y una zona desmilitarizada (DMZ). Se configuraron servicios de red y un servidor Apache con HTTPS, y se realizaron pruebas de conectividad y documentación técnica.",
    tecnologias: ["pfSense", "Firewall", "NAT", "DNS", "HTTPS"],
    imagen: "images/dmz.png",
    imagenAlt: "Ilustración del laboratorio de infraestructura de red con DMZ",
    pdf: "proyectos/dmz.pdf",
    descarga: "Marta_Bargues_Red_Segura_DMZ.pdf"
  },
  honeypot: {
    nombre: "Honeypot en AWS con Cowrie y Wazuh",
    nombreCorto: "Honeypot",
    categoria: "CLOUD · SEGURIDAD",
    seccion: "Blue Team",
    seccionUrl: "blue-team.html",
    introduccion: "Despliegue de un honeypot en AWS y monitorización de intentos de acceso con Wazuh.",
    descripcion: "Laboratorio con Cowrie en AWS y monitorización con Wazuh para analizar intentos de acceso y alertas de seguridad. La documentación recoge el despliegue del entorno y las pruebas realizadas.",
    tecnologias: ["AWS", "Cowrie", "Wazuh", "SSH", "Logs"],
    imagen: "images/honeypot-lab.png",
    imagenAlt: "Ilustración del laboratorio de honeypot en AWS monitorizado con Wazuh",
    pdf: "proyectos/Honeypot.pdf",
    descarga: "Marta_Bargues_Honeypot_AWS.pdf",
    repositorio: "https://github.com/mabbosch/honeypot-aws-cowrie-wazuh"
  },
  malware: {
    nombre: "Análisis comparativo de malware",
    nombreCorto: "Análisis de malware",
    categoria: "BLUE TEAM · MALWARE",
    seccion: "Blue Team",
    seccionUrl: "blue-team.html",

    introduccion: "Estudio comparativo de malware desde una perspectiva de análisis y seguridad.",

    descripcion: "Documentación del análisis comparativo de malware, con los resultados y las conclusiones del estudio.",

    tecnologias: ["Malware", "Análisis", "Comparativa"],

    imagen: "images/malware.png",
    imagenAlt: "Ilustración del análisis comparativo de malware",

    pdf: "proyectos/analisis.pdf",
    descarga: "Marta_Bargues_Analisis_Malware.pdf"
  },
  auditoria: {
  nombre: "Auditoría de vulnerabilidades",
  nombreCorto: "Auditoría",
  categoria: "RED TEAM · AUDITORÍA",
  seccion: "Red Team",
  seccionUrl: "red-team.html",

  introduccion: "Auditoría de una infraestructura empresarial con análisis de servicios y validación de vulnerabilidades.",

  descripcion: "Trabajo realizado en diciembre de 2024 sobre cuatro activos. Se utilizaron Netdiscover, Nmap, Nessus y Metasploit, y se validó una vía de acceso a VMware vCenter. El informe anonimizado distingue los resultados del escáner de las pruebas confirmadas y recoge recomendaciones y comprobaciones pendientes.",

  tecnologias: [
    "Netdiscover",
    "Nmap",
    "Nessus",
    "Metasploit",
    "VMware vCenter"
  ],

  imagen: "images/auditoria-vulnerabilidades.png",
  imagenAlt: "Servidores y lupa como representación de una auditoría de vulnerabilidades",

  pdf: "proyectos/auditoria-tecnica.pdf",
  descarga: "Marta_Bargues_Auditoria_Tecnica.pdf"
},
phishing: {
  nombre: "Laboratorio de phishing",
  nombreCorto: "Phishing",
  categoria: "RED TEAM · PHISHING",
  seccion: "Red Team",
  seccionUrl: "red-team.html",

  introduccion: "Simulación de campañas de phishing en un entorno de laboratorio controlado.",

  descripcion: "Laboratorio con GoPhish y servicios de correo para simular y analizar campañas de phishing. La documentación recoge la configuración del entorno y las pruebas realizadas.",

  tecnologias: ["GoPhish", "SMTP", "IMAP", "Linux"],

  imagen: "images/phishing-lab.png",
  imagenAlt: "Laboratorio de simulación de phishing",

  pdf: "proyectos/phishing.pdf",
  descarga: "Marta_Bargues_Laboratorio_Phishing.pdf"
},
windows: {
  nombre: "Despliegue automatizado de Windows",
  nombreCorto: "Despliegue de Windows",
  categoria: "SISTEMAS · AUTOMATIZACIÓN",
  seccion: "Sistemas y redes",
  seccionUrl: "sistemas-redes.html",

  introduccion: "Instalación de Windows por red mediante WDS y arranque PXE.",

  descripcion: "Laboratorio de despliegue de Windows con Windows Server, WDS, Active Directory, DNS y DHCP. Se configuró la instalación por red y la incorporación de los equipos al dominio.",

  tecnologias: [
    "Windows Server",
    "WDS",
    "PXE",
    "Active Directory",
    "DNS",
    "DHCP"
  ],

  imagen: "images/despliegue-windows.png",
  imagenAlt: "Laboratorio de despliegue automatizado de Windows",

  pdf: "proyectos/despliegue-windows.pdf",
  descarga: "Marta_Bargues_Despliegue_Windows.pdf"
},
deception: {
  nombre: "Deception en un honeypot web con Wazuh",
  nombreCorto: "Deception",
  categoria: "BLUE TEAM · DETECCIÓN",
  seccion: "Blue Team",
  seccionUrl: "blue-team.html",

  introduccion: "Creación de señuelos web para observar actividad real de Internet y detectar las interacciones con Wazuh.",

  descripcion: "Ampliación del honeypot en AWS con un archivo .env falso, un panel de administración ficticio y una falsa webshell. Se configuraron reglas personalizadas de Wazuh, se comprobaron las alertas y se adaptaron los señuelos al tráfico observado.",

  tecnologias: [
    "AWS",
    "Nginx",
    "Flask",
    "Wazuh",
    "Deception",
    "Análisis de logs"
  ],

  imagen: "images/deception.png",
  imagenAlt: "Laboratorio de señuelos web y detección con Wazuh",

  pdf: "proyectos/Deception.pdf",
  descarga: "Marta_Bargues_Deception_Wazuh.pdf"
},
aws: {
  nombre: "Infraestructura segura en AWS con WireGuard",
  nombreCorto: "AWS y WireGuard",
  categoria: "CLOUD · SISTEMAS",
  seccion: "Sistemas y redes",
  seccionUrl: "sistemas-redes.html",

  introduccion: "Despliegue de una infraestructura en AWS con acceso remoto mediante VPN WireGuard.",

  descripcion: "Creación de una VPC y una instancia EC2 con medidas de seguridad mediante UFW y Fail2ban. Se configuró WireGuard para el acceso remoto, se desplegó Nginx con Docker y se incorporó monitorización con CloudWatch.",

  tecnologias: [
    "AWS",
    "VPC",
    "EC2",
    "WireGuard",
    "UFW",
    "Fail2ban",
    "Docker",
    "CloudWatch"
  ],

  imagen: "images/vpn.png",
  imagenAlt: "Infraestructura cloud con acceso remoto mediante VPN",

  pdf: "proyectos/aws-wireguard.pdf",
  descarga: "Marta_Bargues_AWS_WireGuard.pdf"
}
};

function mostrarProyecto() {
  const id = new URLSearchParams(window.location.search).get("id") || "dmz";
  if (!Object.hasOwn(PROYECTOS, id)) {
    document.title = "Proyecto no encontrado | Marta Bargués";
    document.getElementById("error-proyecto").hidden = false;
    return;
  }
  const proyecto = PROYECTOS[id];
  const elemento = (id) => document.getElementById(id);
  // textContent evita interpretar texto como HTML.
  const textos = {
    "nombre-proyecto": proyecto.nombre,
    "nombre-corto": proyecto.nombreCorto,
    categoria: proyecto.categoria,
    introduccion: proyecto.introduccion,
    descripcion: proyecto.descripcion,
    "categoria-enlace": proyecto.seccion,
    "volver-categoria": "← Volver a " + proyecto.seccion
  };
  for (const [id, texto] of Object.entries(textos)) elemento(id).textContent = texto;
  document.title = proyecto.nombre + " | Marta Bargués";
  document.querySelector('meta[name="description"]').content = proyecto.introduccion;
  for (const id of ["categoria-enlace", "volver-categoria"]) elemento(id).href = proyecto.seccionUrl;
  elemento("imagen-proyecto").src = proyecto.imagen;
  elemento("imagen-proyecto").alt = proyecto.imagenAlt;
  for (const tecnologia of proyecto.tecnologias) {
    const etiqueta = document.createElement("li");
    etiqueta.textContent = tecnologia;
    elemento("tecnologias").append(etiqueta);
  }
  for (const id of ["abrir-pdf", "descargar-pdf", "alternativa-pdf"]) elemento(id).href = proyecto.pdf;
  elemento("descargar-pdf").download = proyecto.descarga;
  elemento("visor-pdf").title = "Documentación: " + proyecto.nombre;
  elemento("visor-pdf").src = proyecto.pdf + "#view=FitH";
  if (proyecto.repositorio) {
    elemento("repositorio").href = proyecto.repositorio;
    elemento("repositorio-fila").hidden = false;
  }
  elemento("ficha-proyecto").hidden = false;
}
mostrarProyecto();
