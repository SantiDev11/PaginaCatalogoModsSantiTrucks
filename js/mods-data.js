// js/mods-data.js
// Única fuente de datos de la página. Para agregar un mod, copia un bloque de `mods` y edítalo.

export const contacto = {
  whatsapp: "573177762098",          // código de país + número, sin + ni espacios
  whatsappVisible: "317 776 2098",
  email: "kevin.spedraza.ortiz11@gmail.com",
  nequi: "317 776 2098"              // ⚠ confirma que este es tu número de Nequi
};

export const tienda = {
  tasaUSD: 4000                      // pesos por 1 dólar (aprox.). Actualízala cuando quieras.
};

// Categorías para los filtros del catálogo: clave => etiqueta
export const categorias = {
  sonido: "Sonido",
  clima: "Clima",
  mecanica: "Mecánica",
  multimedia: "Multimedia",
  plugin: "Plugins",
  camaras: "Cámaras"
};

export const mods = [
  {
    id: "santi-pack-de-sonidos",
    nombre: "Santi Pack de sonidos",
    descripcion: "Pack de sonidos realistas para tu American Truck Simulator.",
    categoria: "sonido",
    estado: "disponible",
    precio: 8000,
    detalles: { Juego: "American Truck Simulator", Formato: ".scs", Tamaño: "230 KB", Entrega: "Digital" },
    caracteristicas: [],
    imagen: "assets/images/santi-pack-de-sonidos.jpg",
    alt: "Portada de Sonidos Realistas SantiTrucks para camiones SMC y CRM: camión azul con carpa negra"
  },
  {
    id: "santi-mod-de-lluvia",
    nombre: "Santi Mod de lluvia",
    descripcion: "Efectos de lluvia realista para tus recorridos.",
    categoria: "clima",
    estado: "disponible",
    precio: 10000,
    detalles: { Juego: "American Truck Simulator", Entrega: "Digital" },
    caracteristicas: [],
    imagen: "assets/images/santi-mod-de-lluvia.jpg?v=3",
    alt: "Portada de Mod de lluvia SantiTrucks versión 2.2: Kenworth verde con remolque carpado bajo una tormenta con rayos en carretera mojada"
  },
  {
    id: "santi-mod-de-suspension",
    nombre: "Santi Mod de suspensión",
    descripcion: "Suspensión realista para tus camiones.",
    categoria: "mecanica",
    estado: "disponible",
    precio: 5000,
    detalles: { Juego: "American Truck Simulator", Entrega: "Digital" },
    caracteristicas: [],
    imagen: "assets/images/santi-mod-de-suspension.jpg",
    alt: "Portada de Suspensión Realista SantiTruck: camión amarillo con remolque Yang Ming y amortiguadores de suspensión naranja"
  },
  {
    id: "multimedia-santi",
    nombre: "Multimedia Santi",
    descripcion: "Multimedia compacta para camiones Scania, con pantalla de infoentretenimiento dentro de la cabina.",
    categoria: "multimedia",
    estado: "disponible",
    precio: 15000,
    detalles: { Juego: "American Truck Simulator", Entrega: "Digital" },
    caracteristicas: [
      "Pantalla multimedia correcta",
      "Sin inversión ni reflejos",
      "Funciona antes de iniciar el juego",
      "Estabilidad al cerrar ATS"
    ],
    imagen: "assets/images/multimedia-santi.jpg",
    alt: "Portada de Multimedia Compacta Santi para Scania en American Truck Simulator: tablero de la cabina con pantalla multimedia mostrando radio, música, Bluetooth y navegación"
  },
  {
    id: "plugin-suciedad",
    nombre: "Plugin Suciedad",
    descripcion: "Suciedad SantiTrucks: ensucia tu camión de forma rápida, normal o lenta. Compra única.",
    categoria: "plugin",
    estado: "disponible",
    precio: 15000,
    detalles: { Juego: "American Truck Simulator", Licencia: "Compra única", Entrega: "Digital" },
    caracteristicas: [
      "Modo rápido",
      "Modo normal",
      "Modo lento",
      "Compra única, sin mensualidades"
    ],
    imagen: "assets/images/plugin-suciedad.jpg",
    alt: "Portada de Plugin de Suciedad Santi Trucks: Kenworth negro cubierto de barro levantando polvo en una carretera colombiana al atardecer"
  },
  {
    id: "real-cameras-santitrucks",
    nombre: "Real Cameras SantiTrucks",
    descripcion: "Mod de cámaras profesionales: más realismo, perspectivas únicas y movimientos suaves.",
    categoria: "camaras",
    estado: "disponible",
    precio: 10000,
    detalles: { Juego: "American Truck Simulator", Versión: "1.0.0", Entrega: "Digital" },
    caracteristicas: [
      "Más realismo",
      "Perspectivas únicas",
      "Movimientos suaves",
      "Compatible con RealMap"
    ],
    imagen: "assets/images/real-cameras-santitrucks.jpg",
    alt: "Portada de Real Cameras SantiTrucks v1.0.0: International blanco con remolque refrigerado en carretera mojada al atardecer, mod de cámaras profesionales"
  }
];

export const combos = [
  {
    id: "combo-suspension-lluvia",
    nombre: "Combo Suspensión + Lluvia",
    mods: ["santi-mod-de-suspension", "santi-mod-de-lluvia"],
    precio: 12000
  },
  {
    id: "combo-suspension-sonidos",
    nombre: "Combo Suspensión + Sonidos",
    mods: ["santi-mod-de-suspension", "santi-pack-de-sonidos"],
    precio: 10000
  },
  {
    id: "combo-lluvia-sonidos",
    nombre: "Combo Lluvia + Sonidos",
    mods: ["santi-mod-de-lluvia", "santi-pack-de-sonidos"],
    precio: 14000
  },
  {
    id: "combo-completo-santitrucks",
    nombre: "Combo Ruta Completa",
    mods: ["santi-mod-de-suspension", "santi-mod-de-lluvia", "santi-pack-de-sonidos"],
    precio: 17000
  },
  {
    id: "combo-multimedia-suciedad",
    nombre: "Combo Multimedia + Suciedad",
    mods: ["multimedia-santi", "plugin-suciedad"],
    precio: 25000
  },
  {
    id: "combo-camaras-lluvia",
    nombre: "Combo Cámaras + Lluvia",
    mods: ["real-cameras-santitrucks", "santi-mod-de-lluvia"],
    precio: 17000
  },
  {
    id: "combo-camaras-suciedad",
    nombre: "Combo Cámaras + Suciedad",
    mods: ["real-cameras-santitrucks", "plugin-suciedad"],
    precio: 22000
  },
  {
    id: "combo-ruta-completa-camaras",
    nombre: "Combo Ruta Completa + Cámaras",
    mods: ["santi-mod-de-suspension", "santi-mod-de-lluvia", "santi-pack-de-sonidos", "real-cameras-santitrucks"],
    precio: 25000
  }
];

// Opiniones de clientes (con su permiso). Mientras esté vacío, la sección no se muestra.
// Formato: { nombre: "Juan P.", texto: "Excelente mod…" }
export const opiniones = [];
