const projects = [

    /* =====================================================
       01 - HONEYPOT AWS
       ===================================================== */

    {
        number: "01",

        title: `Honeypot en AWS<br>con Cowrie y Wazuh`,

        tags: [
            "AWS",
            "LINUX",
            "WIREGUARD",
            "NGINX",
            "WAZUH",
            "NETWORKING"
        ],

        link: "#",

        architecture: `
            <img src="images/honeypot-aws.png"
                alt="Honeypot desplegado en AWS con Cowrie, WireGuard y Wazuh"
         class="project-image">
`

      
      

    },


    /* =====================================================
       02 - INFRAESTRUCTURA AWS
       ===================================================== */

    /* =====================================================
   02 - DESPLIEGUE WINDOWS
   ===================================================== */

{
    number: "02",

    title: `Despliegue automatizado<br>de Windows`,

    status: "EN CURSO",

    tags: [
        "WINDOWS SERVER",
        "ACTIVE DIRECTORY",
        "DNS",
        "DHCP",
        "WDS",
        "PXE"
    ],

    link: "#",

    architecture: `
        <img src="images/windows-deployment.png"
             alt="Despliegue automatizado de Windows mediante Windows Server, WDS y PXE"
             class="project-image">
    `
},
  /* =====================================================
   03 - PFSENSE / DMZ
   ===================================================== */

{
    number: "03",

    title: `Segmentación de red<br>con pfSense`,

    tags: [
        "PFSENSE",
        "FIREWALL",
        "DMZ",
        "LAN",
        "NAT",
        "NETWORKING"
    ],

    link: "#",

    architecture: `
        <img src="images/pfsense-dmz.png"
             alt="Segmentación de red con pfSense, DMZ y red LAN interna"
             class="project-image project-image-contain">
    `
},
/* =====================================================
   04 - RED EMPRESARIAL / PACKET TRACER
   ===================================================== */

{
    number: "04",

    title: `Red empresarial<br>con Packet Tracer`,

    tags: [
        "PACKET TRACER",
        "VLAN",
        "OSPF",
        "DHCP",
        "DHCP RELAY",
        "NAT"
    ],

    link: "#",

    architecture: `
        <img src="images/packet-tracer-network.png"
             alt="Red empresarial con VLAN, OSPF, DHCP Relay y NAT"
             class="project-image project-image-contain">
    `
},

/* =====================================================
   05 - PRÓXIMAMENTE
   ===================================================== */

{
    number: "05",

    title: `Próximo proyecto<br>en construcción...`,

    status: "PRÓXIMAMENTE",

    tags: [
        "LOADING...",
        "NEW PROJECT"
    ],

    link: "#",

    architecture: `
        <div class="coming-soon">
            <span class="coming-prompt">marta@portfolio:~/projects$</span>
            <span class="coming-command"> ./next_project.sh</span>

            <div class="coming-output">
                > Preparando nuevo laboratorio...<br>
                > Estado: <strong>EN DESARROLLO</strong><span class="terminal-cursor"></span>
            </div>
        </div>
    `
}

];   


/* =========================================================
   CARRUSEL
   ========================================================= */



/* =========================================================
   CARRUSEL
   ========================================================= */

let currentProject = 0;


const projectCounter =
    document.getElementById("projectCounter");

const projectNumber =
    document.getElementById("projectNumber");

const projectTitle =
    document.getElementById("projectTitle");

const projectTags =
    document.getElementById("projectTags");

const projectLink =
    document.getElementById("projectLink");

const projectArchitecture =
    document.getElementById("projectArchitecture");

const prevProject =
    document.getElementById("prevProject");

const nextProject =
    document.getElementById("nextProject");

const projectStatus =
    document.getElementById("projectStatus");
/* =========================================================
   MOSTRAR PROYECTO
   ========================================================= */

function showProject(index) {

    const project = projects[index];

    projectCounter.textContent =
        `${project.number} / ${String(projects.length).padStart(2, "0")}`;

    projectNumber.textContent =
        project.number;

    projectTitle.innerHTML =
        project.title;

    projectTags.innerHTML =
        project.tags
            .map(tag => `<span>${tag}</span>`)
            .join("");

    projectLink.href =
        project.link;

    projectArchitecture.innerHTML =
        project.architecture;
    if (project.status) {
        projectStatus.textContent = "● " + project.status;
        projectStatus.style.display = "inline-block";
}   else {
    projectStatus.style.display = "none";
}
}


/* =========================================================
   SIGUIENTE
   ========================================================= */

nextProject.addEventListener("click", () => {

    currentProject++;

    if (currentProject >= projects.length) {
        currentProject = 0;
    }

    showProject(currentProject);

});


/* =========================================================
   ANTERIOR
   ========================================================= */

prevProject.addEventListener("click", () => {

    currentProject--;

    if (currentProject < 0) {
        currentProject = projects.length - 1;
    }

    showProject(currentProject);

});