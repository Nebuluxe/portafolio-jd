/* --------------------------------------------------------------
   portafolio v2.3 — Terminal Bash animada (typewriter)
   Escribe comandos reales del perfil en la columna derecha del Hero.
-------------------------------------------------------------- */

const CMD_PROMPT = 'nebuluxe@dev:~$ ';
const COMMANDS = [
  { cmd: 'whoami', out: 'Joaquín Andrés Díaz Silva — Ingeniero en Informática, Santiago, Chile' },
  { cmd: 'cat role.txt', out: 'Desarrollador Full Stack .NET · Arquitectura de software · APIs · Integraciones empresariales' },
  { cmd: 'ls integrations/', out: 'Transbank · Getnet · BCI Pagos · Klap · SII DTE · Dynamics GP · ZKTeco · PrestaShop · WooCommerce · VTEX · Mercado Público · WhatsApp Cloud API' },
  { cmd: 'cat stack.txt', out: 'C# · .NET Framework 4.x · .NET 8 · ASP.NET Core · SQL Server · Dapper · ADO.NET · Oracle · MySQL · APIs REST' },
];

export function initTerminal() {
  const output = document.getElementById('terminal-output');
  const btnRepeat = document.querySelector('.repeat-terminal');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!output) return;

  let cursor = null;
  let active = false;

  function ensureCursor() {
    if (!cursor) {
      cursor = document.createElement('span');
      cursor.className = 'terminal-cursor';
      cursor.setAttribute('aria-hidden', 'true');
      cursor.textContent = '█';
    }
    return cursor;
  }

  function clear() {
    output.textContent = '';
    if (cursor) cursor.remove();
    cursor = null;
  }

  function scrollToBottom() {
    output.scrollTop = output.scrollHeight;
  }

  function appendText(text) {
    const span = document.createElement('span');
    span.textContent = text;
    output.appendChild(span);
    if (cursor) output.appendChild(ensureCursor());
    scrollToBottom();
  }

  async function typeLine(cmd, out) {
    // Escribir prompt + comando letra por letra
    const full = CMD_PROMPT + cmd;
    for (let i = 0; i < full.length; i++) {
      appendText(full[i]);
      if (!reduce) await new Promise((r) => setTimeout(r, 28));
    }
    appendText('\n');

    // Mostrar resultado (estático, sin typewriter)
    if (out) {
      const res = document.createElement('div');
      res.className = 'terminal-output';
      res.textContent = out;
      output.appendChild(res);
      if (cursor) output.appendChild(ensureCursor());
      appendText('\n');
      if (!reduce) await new Promise((r) => setTimeout(r, 420));
    }
  }

  async function runSequence() {
    if (active) return;
    active = true;
    clear();
    for (const c of COMMANDS) {
      await typeLine(c.cmd, c.out);
    }
    active = false;
  }

  btnRepeat.addEventListener('click', () => {
    runSequence();
  });

  // Inicio automático
  if (!reduce) {
    runSequence();
  } else {
    // Sin movimiento: mostrar todo estático de una vez
    clear();
    for (const c of COMMANDS) {
      const line = document.createElement('div');
      line.className = 'terminal-line';
      line.innerHTML = `<span class="terminal-prompt">${CMD_PROMPT}</span><span>${c.cmd}</span>`;
      output.appendChild(line);
      if (c.out) {
        const res = document.createElement('div');
        res.className = 'terminal-output';
        res.textContent = c.out;
        output.appendChild(res);
      }
    }
  }
}
