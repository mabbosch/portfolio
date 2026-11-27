"use strict";
const terminal = document.getElementById("terminal-output");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const terminalSequence = [
    { type: "command", text: "whoami" },
    { type: "output", text: "Estudiante ASIR · Cybersecurity" },
    { type: "command", text: "cat interests.txt" },
    { type: "output", text: "Cybersecurity" },
    { type: "output", text: "Offensive & Defensive Security" },
    { type: "output", text: "Networks & Infrastructure" },
    { type: "output", text: "Cloud" },
    { type: "command", text: "status" },
    { type: "status", text: "● learning_by_doing" }
];

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

function addCursor() {
    const line = document.createElement("p");
    line.className = "terminal-prompt-final";
    const prompt = document.createElement("b");
    prompt.textContent = "›";
    const cursor = document.createElement("span");
    cursor.className = "terminal-cursor";
    cursor.setAttribute("aria-hidden", "true");
    line.append(prompt, document.createTextNode(" "), cursor);
    terminal.appendChild(line);
}

async function typeCommand(text) {
    const line = document.createElement("p");
    const prompt = document.createElement("b");
    prompt.textContent = "›";
    const typed = document.createElement("span");
    typed.className = "typed-command";
    line.append(prompt, document.createTextNode(" "), typed);
    terminal.appendChild(line);

    for (const char of text) {
        typed.textContent += char;
        await wait(32 + Math.random() * 28);
    }
    await wait(180);
}

async function runTerminal() {
    if (reduceMotion) {
        terminalSequence.forEach(item => {
            const line = document.createElement("p");
            if (item.type === "command") {
                const prompt = document.createElement("b");
                prompt.textContent = "›";
                line.append(prompt, document.createTextNode(" "));
                line.append(document.createTextNode(item.text));
            } else {
                line.className = item.type === "status" ? "output status" : "output";
                line.textContent = item.text;
            }
            terminal.appendChild(line);
        });
        addCursor();
        return;
    }

    await wait(450);
    for (const item of terminalSequence) {
        if (item.type === "command") {
            await typeCommand(item.text);
        } else {
            const line = document.createElement("p");
            line.className = item.type === "status" ? "output status terminal-reveal" : "output terminal-reveal";
            line.textContent = item.text;
            terminal.appendChild(line);
            await wait(105);
        }
    }
    addCursor();
}

runTerminal();
