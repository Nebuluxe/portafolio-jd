/* --------------------------------------------------------------
   portafolio v3.0 — Terminal Bash animada (typewriter)
   Escribe comandos concisos del perfil en la columna derecha del Hero.
-------------------------------------------------------------- */

const CMD_PROMPT = 'nebuluxe@dev:~$ ';
const COMMANDS = [
  { cmd: 'whoami', out: 'Joaquín Andrés Díaz Silva — Ingeniero en Informática, Santiago, Chile' },
  { cmd: 'cat role.txt', out: 'Desarrollador Full Stack (.NET · Rust · TypeScript) · Arquitectura & APIs' },
  { cmd: 'ls focus/', out: 'dotnet/  rust-axum/  sveltekit/  postgres-rls/  docker/  computer-vision/' },
  { cmd: 'cat stack.txt', out: 'C# · .NET 8 · Rust · TypeScript · SvelteKit · SQL Server · PostgreSQL · Redis · Docker' },
];

export function renderStaticTerminal(output) {
  if (!output) return;
  output.textContent = '';
  for (const c of COMMANDS) {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    const prompt = document.createElement('span');
    prompt.className = 'terminal-prompt';
    prompt.textContent = CMD_PROMPT;
    const cmdSpan = document.createElement('span');
    cmdSpan.textContent = c.cmd;
    line.append(prompt, cmdSpan);
    output.appendChild(line);
    if (c.out) {
      const res = document.createElement('div');
      res.className = 'terminal-output';
      res.textContent = c.out;
      output.appendChild(res);
    }
  }
}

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
    }
    return cursor;
  }

  function clear() {
    output.textContent = '';
    if (cursor) cursor.remove();
    cursor = null;
  }

  function scrollToBottom() {
    const body = output.parentElement;
    if (body) body.scrollTop = body.scrollHeight;
  }

  async function typeLine(cmd, out, isLast) {
    const line = document.createElement('div');
    line.className = 'terminal-line';

    const promptSpan = document.createElement('span');
    promptSpan.className = 'terminal-prompt';
    line.appendChild(promptSpan);

    const cmdSpan = document.createElement('span');
    line.appendChild(cmdSpan);
    line.appendChild(ensureCursor());
    output.appendChild(line);

    for (let i = 0; i < CMD_PROMPT.length; i++) {
      promptSpan.textContent += CMD_PROMPT[i];
      scrollToBottom();
      if (!reduce) await new Promise((r) => setTimeout(r, 14));
    }

    for (let i = 0; i < cmd.length; i++) {
      cmdSpan.textContent += cmd[i];
      scrollToBottom();
      if (!reduce) await new Promise((r) => setTimeout(r, 34));
    }

    if (out) {
      const res = document.createElement('div');
      res.className = 'terminal-output';
      res.textContent = out;
      output.appendChild(res);
      output.appendChild(ensureCursor());
      scrollToBottom();
      if (!reduce && !isLast) await new Promise((r) => setTimeout(r, 380));
    }
  }

  async function runSequence() {
    if (active) return;
    active = true;
    clear();
    for (let i = 0; i < COMMANDS.length; i++) {
      await typeLine(COMMANDS[i].cmd, COMMANDS[i].out, i === COMMANDS.length - 1);
    }
    active = false;
  }

  if (btnRepeat) {
    btnRepeat.addEventListener('click', () => {
      runSequence();
    });
  }

  if (!reduce) {
    runSequence();
  } else {
    renderStaticTerminal(output);
  }
}
