# portafolio-jd

Portafolio profesional v2.5 de **Joaquín Andrés Díaz Silva** (Nebuluxe / Jdiaz) — Ingeniero en Informática y Desarrollador Full Stack Senior (.NET / SQL Server) en Santiago, Chile.

## Estructura

- `index.html` — HTML semántico puro (sin frameworks ni bundlers).
- `css/vars.css`, `css/base.css`, `css/layout.css`, `css/components.css`, `css/utilities.css` — CSS modular con variables y capas (`@layer`). Tema oscuro único.
- `js/site.js` + `js/modules/*.js` — JavaScript modular (ES modules, sin bundler).
- `img/` — assets del proyecto (iconos de tecnologías, capturas de ORUS, API Estimación Peso/Altura, Juegos JS, logos de Duoc UC y FolderSoft).
- `img/pet/` — mascotas pixel art: `kuki/idle.png` y `hashi/idle.png`.
- `css/components/pet-companion.css` — estilos de las mascotas.
- `js/modules/pet-companion.js` — controlador de comportamiento de las mascotas.
- `files/Joaquin-Diaz-CV.pdf` — CV.

## Características v2.5

- **Tema oscuro único** (`#031016` / `#03131a`) con acento ámbar cálido (luz de la lámpara). Modo claro eliminado por completo.
- Hero con titular profesional, descripción orientada a arquitectura .NET e integraciones, y terminal Bash animada con efecto typewriter y autoscroll.
- Línea de tiempo de Formación (Duoc UC) y Experiencia (FolderSoft).
- Sección Especialidades & Arquitectura con 4 tarjetas orientadas a capacidades de ingeniería.
- Stack Tecnológico con filtros (Backend, Frontend, Datos, Herramientas, Integraciones), iconos locales y cuadrícula equilibrada (3 columnas desktop, 2 tablet, 1 móvil).
- Grilla de Proyectos separada en "Proyectos Personales y Académicos" (3) y "Casos de Estudio — Experiencia Empresarial" (3, con ilustraciones SVG diferenciadas).
- Modal de detalle de proyecto accesible con contraste WCAG AA (cierre con ESC, botón × y clic en backdrop).
- Contacto con email, GitHub, LinkedIn y portafolio personal (enlaces con texto descriptivo).
- Footer profesional con marca, enlaces directos y copyright.
- Mascotas pixel art (Kuki y Hashi) en la esquina inferior derecha con comportamientos independientes: idle, walk, jump, sleep, stretch, grooming. Respetan `prefers-reduced-motion`.
- Playlist/reproductor musical eliminado por completo.
- Accesibilidad: contraste AA, foco visible por teclado, `prefers-reduced-motion`, navegación semántica, menú móvil con ARIA, enlace "Saltar al contenido".
- Rendimiento: cero dependencias innecesarias, animaciones GPU-friendly (transform/opacity), CSS modular, ES modules sin bundler.

## Antes de publicar

- Confirma el correo real en `js/modules/config.js` (actualmente `jadiazs2003@gmail.com`).
- Los módulos ES requieren servirse por HTTP (GitHub Pages, `python -m http.server`, Live Server). Abrir `index.html` como `file://` puede bloquear los módulos en algunos navegadores.
