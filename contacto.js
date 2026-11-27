"use strict";
const emailText = document.getElementById("emailText");
const copyButton = document.getElementById("copyEmail");


// COPIAR EMAIL
copyButton.addEventListener("click", async () => {

    const email = emailText.textContent.trim();

    try {

        await navigator.clipboard.writeText(email);

        copyButton.textContent = "COPIADO ✓";

        setTimeout(() => {
            copyButton.textContent = "COPIAR ⧉";
        }, 1600);

    } catch {

        // Si el navegador no permite copiar,
        // abre el programa de correo
        window.location.href = `mailto:${email}`;
    }

});


