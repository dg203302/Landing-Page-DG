import { content, type Lang, type Project } from "@/i18n/content";

export const SITE_URL = "https://diegogarcia-dev.com.ar";
export const caseStudySlugs = ["el-lote", "trainer", "zondamov"] as const;
export type CaseStudySlug = (typeof caseStudySlugs)[number];

const names: Record<CaseStudySlug, string> = {
  "el-lote": "Clientes El Lote", trainer: "TrAIner", zondamov: "ZondaMov",
};

export function caseStudyPath(slug: string, lang: Lang) {
  return `${lang === "es" ? "/es" : ""}/projects/${slug}`;
}

export function projectCaseStudySlug(name: string) {
  return caseStudySlugs.find((slug) => names[slug] === name);
}

export const caseStudyCopy = {
  en: {
    back: "Portfolio", label: "Case study", overview: "The challenge", contribution: "My contribution",
    solution: "The product", technologies: "Technologies", results: "Results & evidence",
    sources: "Explore the evidence", gallery: "Product screens", next: "More case studies",
    open: "Enlarge screenshot", previous: "Previous screenshot", following: "Next screenshot",
    role: "Role", context: "Context", team: "Team project · D&JSolutions", personal: "Personal project",
    read: "Read case study", evidence: "Evidence note",
  },
  es: {
    back: "Portfolio", label: "Caso de estudio", overview: "El desafío", contribution: "Mi aporte",
    solution: "El producto", technologies: "Tecnologías", results: "Resultados y evidencia",
    sources: "Explorar la evidencia", gallery: "Pantallas del producto", next: "Más casos de estudio",
    open: "Ampliar captura", previous: "Captura anterior", following: "Captura siguiente",
    role: "Rol", context: "Contexto", team: "Proyecto en equipo · D&JSolutions", personal: "Proyecto personal",
    read: "Ver caso de estudio", evidence: "Nota sobre la evidencia",
  },
};

const narratives = {
  "el-lote": {
    en: {
      title: "El Lote — Real-time loyalty | Diego José García",
      summary: "My backend contribution to a customer loyalty app: cloud data, real-time synchronization and an admin API, with reported production and Google Play results.",
      challenge: "Connect a store's loyalty operations with its customers: purchases earn points, promotions can be redeemed and the catalog and notices need to stay up to date across both sides of the product.",
      contributions: ["Structured the cloud data schema supporting customer loyalty operations.", "Worked on real-time synchronization between the business and the customer app.", "Developed the admin panel API for customer, promotion and announcement management."],
      outcome: "The product is in production for a real business and distributed through Google Play. The customer and administrator repositories document the two sides of the system.",
      evidence: "Historical figures supplied by Diego: 112 active customers, 84 Google Play downloads, 29 acquisitions in the reported 30-day window and a 4.0-star rating. These are not live counters; the original reporting date and window endpoints were not supplied. Google Play and the repositories are linked below; they do not independently expose every private business metric.",
    },
    es: {
      title: "El Lote — Fidelización en tiempo real | Diego José García",
      summary: "Mi aporte backend a una app de fidelización: datos en la nube, sincronización en tiempo real y API de administración, con resultados reportados de producción y Google Play.",
      challenge: "Conectar la fidelización de un comercio con sus clientes: las compras suman puntos, las promociones se canjean y el catálogo y los avisos deben mantenerse actualizados en ambos lados del producto.",
      contributions: ["Estructuré el esquema de datos en la nube para las operaciones de fidelización.", "Trabajé en la sincronización en tiempo real entre el comercio y la app de clientes.", "Desarrollé la API del panel de administración para gestionar clientes, promociones y avisos."],
      outcome: "El producto está en producción para un comercio real y se distribuye en Google Play. Los repositorios de clientes y administración documentan los dos lados del sistema.",
      evidence: "Cifras históricas proporcionadas por Diego: 112 clientes activos, 84 descargas en Google Play, 29 adquisiciones en la ventana reportada de 30 días y una valoración de 4,0 estrellas. No son contadores en vivo; no se proporcionaron la fecha original del informe ni los extremos de la ventana. Google Play y los repositorios están enlazados abajo, pero no exponen de forma independiente todas las métricas privadas del comercio.",
    },
  },
  trainer: {
    en: {
      title: "TrAIner — AI training & nutrition | Diego José García",
      summary: "A full stack personal project combining AI, JavaScript and a PWA to generate personalized training and nutrition plans. Explore my contribution, screens and source code.",
      challenge: "Bring training and nutrition planning into one app, starting from the user's weight, height and age and adapting the plan to their goal, available days and intensity.",
      contributions: ["Integrated AI generation into the training and nutrition workflow.", "Implemented the application logic connecting user inputs and personalized plans.", "Built the user interface as part of the full stack development of this personal project."],
      outcome: "A publicly accessible app generates training and nutrition plans. The product includes a library of more than 10 exercises grouped by muscle group and goal-based nutrition planning. The live app, source repository and desktop/mobile screenshots provide concrete product evidence.",
      evidence: "Results here describe implemented product capabilities, not measured adoption, fitness improvements or clinical effectiveness. No user totals or health outcome measurements were supplied. Generated plans should not be presented as medical advice.",
    },
    es: {
      title: "TrAIner — Entrenamiento y nutrición con IA | Diego José García",
      summary: "Proyecto personal full stack que combina IA, JavaScript y una PWA para generar planes de entrenamiento y nutrición. Mi aporte, capturas y código fuente.",
      challenge: "Reunir la planificación de entrenamiento y nutrición en una app, partiendo del peso, la altura y la edad del usuario y adaptando el plan a su objetivo, días disponibles e intensidad.",
      contributions: ["Integré la generación con IA en el flujo de entrenamiento y nutrición.", "Implementé la lógica que conecta los datos del usuario con los planes personalizados.", "Desarrollé la interfaz como parte del trabajo full stack de este proyecto personal."],
      outcome: "Una app de acceso público genera planes de entrenamiento y nutrición. El producto incluye una biblioteca de más de 10 ejercicios agrupados por zona muscular y planificación nutricional según el objetivo. La app, el repositorio y las capturas de escritorio y móvil aportan evidencia concreta del producto.",
      evidence: "Los resultados describen funcionalidades implementadas, no adopción medida, mejoras físicas ni eficacia clínica. No se proporcionaron cifras de usuarios ni mediciones de resultados de salud. Los planes generados no deben presentarse como asesoramiento médico.",
    },
  },
  zondamov: {
    en: {
      title: "ZondaMov — Public transport planning | Diego José García",
      summary: "My backend contribution to ZondaMov: transport data modeling, APIs and route logic for multimodal search, maps and trip planning. Product screens and source repository.",
      challenge: "Bring lines, stops, places and trip planning together so users can navigate public transport from a map, compare routes and control transfers.",
      contributions: ["Worked on the transport data model.", "Developed transport APIs used by the application.", "Implemented route logic supporting search and trip planning with transfer control."],
      outcome: "The product brings together an OpenStreetMap-based map, multimodal search and route planning. Its published promotional screenshots also present estimated arrivals and configurable live-activity modules. The repository is linked as the source reference.",
      evidence: "The screenshots demonstrate the presented interface and features, not measured arrival-time accuracy or service availability. No verified usage, coverage, latency or time-saved figures were supplied, so no such claims are made here.",
    },
    es: {
      title: "ZondaMov — Planificación de transporte público | Diego José García",
      summary: "Mi aporte backend a ZondaMov: modelo de datos de transporte, APIs y lógica de recorridos para búsqueda multimodal, mapas y planificación de viajes. Capturas y repositorio.",
      challenge: "Reunir líneas, paradas, lugares y planificación de viajes para navegar el transporte público desde un mapa, comparar recorridos y controlar los trasbordos.",
      contributions: ["Trabajé en el modelo de datos de transporte.", "Desarrollé APIs de transporte utilizadas por la aplicación.", "Implementé lógica de recorridos para la búsqueda y la planificación de viajes con control de trasbordos."],
      outcome: "El producto reúne un mapa basado en OpenStreetMap, búsqueda multimodal y planificación de recorridos. Sus capturas promocionales publicadas también presentan llegadas estimadas y módulos configurables de actividad en vivo. El repositorio se enlaza como referencia del código.",
      evidence: "Las capturas muestran la interfaz y las funciones presentadas, no la precisión medida de las llegadas ni la disponibilidad del servicio. No se proporcionaron cifras verificadas de uso, cobertura, latencia o tiempo ahorrado; por eso no se afirman aquí.",
    },
  },
};

export function getCaseStudy(slug: string | undefined, lang: Lang) {
  const key = caseStudySlugs.find((item) => item === slug);
  if (!key) return undefined;
  const projects = content[lang].projects;
  const project = [...projects.items, ...projects.teamItems].find((item) => item.name === names[key]);
  if (!project) return undefined;
  return {
    slug: key, project: project as Project, ...narratives[key][lang],
    personal: key === "trainer",
    metrics: key === "el-lote" ? [
      { value: "112", label: lang === "es" ? "clientes activos" : "active customers" },
      { value: "84", label: lang === "es" ? "descargas en Google Play" : "Google Play downloads" },
      { value: "29", label: lang === "es" ? "adquisiciones · 30 días reportados" : "acquisitions · reported 30 days" },
      { value: lang === "es" ? "4,0 ★" : "4.0 ★", label: lang === "es" ? "valoración en Google Play" : "Google Play rating" },
    ] : [],
  };
}
