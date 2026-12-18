/* --------------------------------------------------------------
   portafolio v2 — Datos de proyectos (detalle del diálogo)
   Sin métricas inventadas ni código confidencial.
-------------------------------------------------------------- */

export const PROJECTS = [
  /* ── Proyectos personales y académicos ── */
  {
    id: 'api-body-scanner',
    type: 'personal',
    title: 'API Estimación de Peso y Altura',
    image: 'img/APiBodyScanner.png',
    alt: 'Captura de la API de estimación de peso y altura',
    stack: ['Python', 'TensorFlow', 'Flask'],
    problema:
      'Estimar la estatura y el peso de una persona a partir de una imagen, sin depender de sensores físicos ni básculas conectadas.',
    enfoque:
      'Modelo de visión por computadora entrenado con TensorFlow, expuesto como API REST en Flask para ejecución en entorno local.',
    links: [
      { label: 'Código', url: 'https://github.com/Nebuluxe/API-Body-Sacenner', type: 'code' },
    ],
  },
  {
    id: 'orus',
    type: 'personal',
    title: 'ORUS — Vigilancia Perimetral con IA',
    image: 'img/ProyectoOrusIA.png',
    alt: 'Captura de ORUS, vigilancia perimetral con IA',
    stack: ['Python', 'OpenCV', 'YOLOv8'],
    problema:
      'Detectar personas en zonas perimetrales restringidas y distinguir residentes autorizados de intrusos, con alertas en tiempo real.',
    enfoque:
      'Detección de objetos con YOLOv8 y OpenCV, reconocimiento facial de residentes autorizados y envío de alertas con evidencia fotográfica a Telegram.',
    links: [
      { label: 'Código', url: 'https://github.com/Nebuluxe/Proyecto-ORUS-IA', type: 'code' },
    ],
  },
  {
    id: 'juegos-js',
    type: 'personal',
    title: 'Juegos JS',
    image: 'img/games-js.png',
    alt: 'Captura de Juegos JS',
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    problema:
      'Practicar lógica de programación y manipulación del DOM con proyectos pequeños y autónomos.',
    enfoque:
      'Clones de juegos sencillos construidos con JavaScript, HTML y CSS vanilla; algunos títulos aún en desarrollo.',
    links: [
      { label: 'Código', url: 'https://github.com/Nebuluxe/games-js', type: 'code' },
      { label: 'Demo', url: 'https://nebuluxe.github.io/games-js/', type: 'demo' },
    ],
  },
  /* ── Casos de estudio — experiencia empresarial (sin confidencialidad) ── */
  {
    id: 'integracion-pos-erp',
    type: 'enterprise',
    title: 'Integración POS ↔ ERP',
    image: 'img/sql-server.png',
    alt: 'Diagrama de integración POS con ERP',
    stack: ['C#', '.NET', 'SQL Server', 'APIs REST'],
    problema:
      'Sincronizar información de ventas, inventarios y clientes entre puntos de venta (POS) y el sistema ERP central, evitando duplicación de datos y procesos manuales.',
    enfoque:
      'Arquitectura de integración basada en APIs REST con .NET y SQL Server, permitiendo la comunicación bidireccional entre sistemas de punto de venta y la plataforma empresarial central.',
    links: [],
  },
  {
    id: 'apis-empresariales',
    type: 'enterprise',
    title: 'Arquitectura de APIs Empresariales',
    image: 'img/dotnet-core.png',
    alt: 'Arquitectura de APIs con .NET',
    stack: ['C#', 'ASP.NET Core', 'SQL Server', 'Dapper'],
    problema:
      'Exponer lógica de negocio y servicios de datos de forma segura y escalable para consumo por múltiples aplicaciones internas y externas.',
    enfoque:
      'Diseño de APIs RESTful con ASP.NET Core, acceso a datos optimizado con Dapper y ADO.NET sobre SQL Server, bajo arquitectura multicapa.',
    links: [],
  },
  {
    id: 'medios-de-pago',
    type: 'enterprise',
    title: 'Integración con Medios de Pago',
    image: 'img/sql-server.png',
    alt: 'Integración con pasarelas de pago',
    stack: ['C#', '.NET', 'APIs REST', 'SQL Server'],
    problema:
      'Conectar sistemas de gestión comercial con pasarelas de pago y servicios fiscales, asegurando procesamiento confiable de transacciones.',
    enfoque:
      'Implementación de integraciones con proveedores de pago y servicios de facturación electrónica, con manejo de respuestas, reintentos y trazabilidad de operaciones.',
    links: [],
  },
];
