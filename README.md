# portafolio-jd

Portafolio profesional v4.2 de **Joaquín Andrés Díaz Silva** (Nebuluxe / Jdiaz) — Ingeniero en Informática y Desarrollador Full Stack (`.NET · Rust · TypeScript · SQL Server · PostgreSQL`) en Santiago, Chile.

## Estructura

- `index.html` — HTML semántico puro (sin frameworks ni bundlers).
- `css/vars.css`, `css/base.css`, `css/layout.css`, `css/components.css`, `css/utilities.css` — CSS modular con variables y capas (`@layer`). Tema oscuro único.
- `css/components/pet-companion.css` — estilos de la oficina pixel art en la esquina inferior derecha y del Easter Egg interactivo en pantalla completa.
- `js/site.js` + `js/modules/*.js` — JavaScript modular (ES modules, sin bundler).
- `img/` — assets optimizados del proyecto (iconos de tecnologías, capturas de CondoPlatform, ORUS, API Estimación Peso/Altura, Juegos JS, logos de Duoc UC y FolderSoft, muebles pixel art, sprites de Kuki y Hashi, máquina arcade Nebuluxe y diplomas).
- `files/Joaquin-Diaz-CV.pdf` — CV descargable.

## Características v4.2

- **Tema oscuro único** (`#031016` / `#03131a`) con acento ámbar cálido y contraste AA/AAA (texto oscuro `#031016` sobre botones primarios).
- Hero con titular profesional, descripción orientada a `.NET`, `Rust`, `TypeScript`, plataformas SaaS multi-tenant e integraciones, y terminal Bash animada con efecto typewriter y prompt resaltado.
- **Proyecto destacado `CondoPlatform`** (SaaS multi-tenant en desarrollo: Rust/Axum/Tokio/SQLx, PostgreSQL RLS, Redis, SvelteKit/Svelte 5/TypeScript/Tailwind v4, Docker/Nginx) integrado en una grilla `2×2` de proyectos personales junto a *API Estimación de Peso y Altura*, *ORUS* y *Juegos JS*.
- **Stack Tecnológico actualizado** con iconos SVG inline (cero CDN externo) para Rust, SvelteKit, TypeScript, Tailwind CSS, PostgreSQL, Redis, Docker, Nginx y Playwright.
- **Oficina pixel art en la esquina + Easter Egg isométrico (`mi-oficina.exe` v4.0)**: conserva la escena original fija en la esquina inferior derecha con el monitor `?mini=1` reflejando la landing en vivo. Al hacer clic se abre una habitación isométrica completa con:
  - Piso de madera en diamante con borde 3D y dos paredes traseras con zócalo.
  - **Ventana interactiva** con vista a la Cordillera de los Andes y 4 climas/horas (`Noche`, `Atardecer`, `Lluvia Lo-Fi`, `Día`) con haz de luz ambiental.
  - **2 títulos universitarios Duoc UC** enmarcados en la pared derecha (*Analista Programador Computacional* e *Ingeniero en Informática*, ambos *Aprobados con Dos Votos de Distinción*) con carga bajo demanda y máscara de privacidad sobre `Registro N°`.
  - **Kuki y Hashi** interactivos (cama azul/rosa reubicadas en la esquina frontal sin pisar la silla, platos, arenero, ventana, arcade), **PC con 4 pantallas**, **café dev**, **planta regable**, **máquina Arcade Nebuluxe** integrada con `games-js/embed.html` (10 juegos clásicos jugables dentro de la oficina vía `postMessage`, carga bajo demanda), logro secreto **`★ Visitante VIP` (`8/8`)** y sonidos retro 8-bit opcionales (`🔇` por defecto via Web Audio API).
- Footer alineado a la izquierda y toast en `bottom-left` para evitar colisiones con la escena de la esquina.
- Línea de tiempo de Formación (Duoc UC) y Experiencia (FolderSoft) redactada de forma conservadora y sin exponer datos internos ni catálogos específicos de clientes/proveedores.
- Sección Especialidades & Arquitectura con 4 tarjetas enfocadas en capacidades transferibles y aprendizaje autodidacta.
- Stack Tecnológico con filtros sin race conditions (`Backend`, `Frontend`, `Datos`, `Herramientas`, `Integraciones`).
- Grilla de Proyectos separada en "Proyectos Personales y Académicos" (3) y "Casos de Estudio — Experiencia Empresarial" (3, con diagramas SVG que también se renderizan en el modal).
- Modal de detalle de proyecto accesible (`aria-labelledby` corregido, chips de stack estilizados, cierre con ESC, botón × y clic en backdrop, responsive móvil corregido).
- Sprites y props pixel art optimizados (de ~74 MB a ~1 MB) manteniendo transparencia y nitidez.
- Detección temprana de `?mini=1` en `site.js` para evitar trabajo innecesario y recursión en el monitor en miniatura.
- Accesibilidad: contraste AA/AAA, foco visible por teclado, `prefers-reduced-motion`, navegación semántica, menú móvil con ARIA y enlace "Saltar al contenido".

## Antes de publicar

- Revisa que el archivo `files/Joaquin-Diaz-CV.pdf` sea una versión pública acorde a tus preferencias de privacidad (por ejemplo, sin teléfono personal expuesto si prefieres recibir contactos por email o LinkedIn).
- Los módulos ES requieren servirse por HTTP (GitHub Pages, `python -m http.server`, Live Server). Abrir `index.html` como `file://` puede bloquear los módulos en algunos navegadores.
