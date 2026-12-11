import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Demo seed — second brain of a product builder / lifelong learner.
 * Stable UUIDs so local demos and docs stay deterministic.
 * Original R0 trio (…101–103) kept for continuity with docs and fixtures.
 */

type SeedNota = {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
};

type SeedEnlace = {
  id: string;
  notaId: string;
  url: string;
};

type SeedBacklink = {
  origenId: string;
  destinoId: string;
};

const d = (iso: string): Date => new Date(iso);

const SEED_NOTAS: SeedNota[] = [
  {
    id: "11111111-1111-1111-1111-111111111101",
    title: "Ideas de proyecto",
    content: `Hipótesis central: la gente no necesita otro Notion; necesita un segundo cerebro ligero que no friccione.

Oportunidades a explorar:
1. Captura en ≤ 2 interacciones (móvil + escritorio).
2. Etiquetas emergentes en lugar de taxonomías rígidas.
3. Búsqueda que priorice título sobre cuerpo (relevancia percibida).
4. Backlinks como “hilos de pensamiento”, no como grafo obligatorio.

Nombre provisional del producto: MindVault.
Siguiente paso: validar con 5 entrevistas (ver nota Investigación de mercado).`,
    createdAt: d("2026-06-12T10:00:00.000Z"),
    updatedAt: d("2026-07-20T09:15:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111102",
    title: "Lista de la compra",
    content: `Semana del 21 jul:
- Café de especialidad (250 g, tueste medio)
- Avena, yogur griego, arándanos
- Huevos camperos, espinacas baby
- Pan de masa madre
- Aceite de oliva virgen extra
- Chocolate negro 85 % (para el ritual de revisión semanal)

Tip: comprar solo lo de la lista evita el “scroll infinito” del supermercado.`,
    createdAt: d("2026-06-11T10:00:00.000Z"),
    updatedAt: d("2026-07-21T18:40:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111103",
    title: "Referencias técnicas",
    content: `Stack del Organizador de Conocimiento (alcance núcleo):

Frontend
- React + Vite + TypeScript estricto
- Diseño editorial MindVault (tipografía expresiva, sin dashboard genérico)

Backend
- Express + Zod (validación en frontera)
- Capas: routes → controllers → services → repositories → Prisma

Datos
- PostgreSQL 16
- Prisma 5/6, UUID, timestamps TIMESTAMPTZ
- Índices en created_at, updated_at y title para listado/búsqueda

API REST bajo /api/v1. Sin auth multi-usuario en el alcance núcleo.`,
    createdAt: d("2026-06-10T10:00:00.000Z"),
    updatedAt: d("2026-07-18T14:22:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111104",
    title: "Investigación de mercado",
    content: `Síntesis de 5 entrevistas (junio 2026):

Perfil A — estudiante de máster
Dolor: apuntes en 4 apps; pierde el hilo entre clases.
Cita: “Si tardo más de 10 segundos en guardar, no lo guardo.”

Perfil B — freelance
Dolor: propuestas y referencias técnicas mezcladas con notas personales.
Quiere filtrar por etiqueta sin montar un CRM.

Perfil C — investigador junior
Dolor: PDF + highlights + notas sueltas. Valora enlaces externos y backlinks.

Insight clave: el valor percibido no es “más features”, sino recuperar una idea en < 5 s.
Competidores observados: Notion (pesado), Obsidian (curva alta), Apple Notes (pobre en estructura).`,
    createdAt: d("2026-06-14T08:30:00.000Z"),
    updatedAt: d("2026-07-15T11:00:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111105",
    title: "Decisiones de arquitectura R0",
    content: `ADR vivos (resumen operativo):

1. Monolito modular — un deploy, límites claros entre módulos.
2. PostgreSQL + Prisma — integridad M:N de etiquetas sin reinventar ORM.
3. Single-user por instancia — sin JWT en alcance núcleo; reduce superficie de ataque.
4. Búsqueda ILIKE — suficiente < 500 notas; full-text diferido.
5. Backlinks como tabla dedicada — no parsear [[wiki]] en MVP.

Anti-decisión: no microservicios. El coste de coordinación supera el beneficio en un proyecto académico de alcance núcleo.`,
    createdAt: d("2026-06-16T16:00:00.000Z"),
    updatedAt: d("2026-07-10T10:45:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111106",
    title: "Plan Q3 — foco producto",
    content: `Objetivos del trimestre (alineados con Objetivos anuales):

Julio
- Cerrar R0: CRUD, etiquetas, búsqueda.
- Seed de demo rico para demos y defensa.

Agosto
- R1: estados vacíos, validación de formularios, quitar etiqueta.
- Pulir UX del listado (ordenación, persistencia de preferencias).

Septiembre
- R2: catálogo de etiquetas + backlinks.
- Ensayo de demo de 8 minutos: captura → organizar → recuperar → relacionar.

KPI interno: demo sin pantallas vacías; siempre hay datos semilla.`,
    createdAt: d("2026-06-20T09:00:00.000Z"),
    updatedAt: d("2026-07-22T08:10:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111107",
    title: "Objetivos anuales",
    content: `2026 — Norte personal / profesional

1. Entregar un producto usable de punta a punta (no solo slides).
2. Demostrar trazabilidad IA → artefactos → código (OpenSpec + agents).
3. Publicar portfolio con caso de estudio del Organizador de Conocimiento.
4. Mantener ritmo sostenible: 4 pomodoros de deep work / día laborable.
5. Leer 12 libros (mínimo 4 de diseño de sistemas / producto).

Revisión: último viernes de cada mes. Ver también Ritual de revisión semanal.`,
    createdAt: d("2026-01-05T12:00:00.000Z"),
    updatedAt: d("2026-07-01T19:00:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111108",
    title: "Ritual de revisión semanal",
    content: `Domingo 18:00–18:40 (timer visible)

1. Inbox zero de notas sin etiqueta (máx. 10 min).
2. Marcar 3 notas “activas” de la semana con etiqueta foco.
3. Archivar lo que ya no necesita atención (etiqueta archivo).
4. Elegir 1 pregunta abierta para la semana (p. ej. “¿Qué fricción mató más captura?”).
5. Celebrar un win pequeño — escribirlo en Retrospectiva del sprint.

Si salto dos semanas seguidas: reducir el ritual a 15 min, no abandonarlo.`,
    createdAt: d("2026-03-02T17:00:00.000Z"),
    updatedAt: d("2026-07-19T17:30:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111109",
    title: "Patrones de diseño en React",
    content: `Patrones que estamos usando (y por qué):

Compound components — NoteForm + campos especializados (tags, links, backlink picker).
Custom hooks — useNote, useSearch, useNotesList: la UI no habla HTTP directo.
Controlled forms — validación inmediata alineada con Zod del backend.
Empty states — primera impresión; nunca un listado mudo.

Evitar por defecto:
- useMemo/useCallback “por si acaso”.
- Prop drilling de DTOs crudos; mapear a view-models en el borde.

Lectura recomendada: docs oficiales de React sobre composition y effects.`,
    createdAt: d("2026-05-08T11:20:00.000Z"),
    updatedAt: d("2026-07-12T15:00:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111110",
    title: "Prompt engineering para agentes Cursor",
    content: `Reglas que funcionan en este repo:

1. Apuntar a la skill correcta (openspec-apply-change, verify, archive).
2. Una task por turno; no mezclar US de distintos releases.
3. Leer base-standards.md antes de tocar código.
4. Commits solo si el humano lo pide; mensaje por capa (feat/fix/docs).
5. Español en docs de producto; inglés en código y OpenSpec.

Anti-patrón: “implementa todo R0”. Mejor: “aplica la siguiente task backlog de la queue”.

Plantilla corta:
Contexto → Artefacto de verdad → Criterio de done → Fuera de alcance.`,
    createdAt: d("2026-04-18T13:45:00.000Z"),
    updatedAt: d("2026-07-16T10:05:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111111",
    title: "Checklist de defensa del TFM",
    content: `Guión de 10 minutos:

0:00 — Problema: dispersión de conocimiento personal.
1:00 — Solución: Organizador de Conocimiento / MindVault.
2:30 — Demo en vivo: crear nota → etiquetar → buscar → backlink.
5:00 — Arquitectura: monolito modular, HLD + LLD + ADRs.
6:30 — Proceso con IA: agents, OpenSpec, trazabilidad en 04-prompts.
8:00 — Lecciones: Definition of Done, seeds para demos, no over-engineering.
9:00 — Preguntas.

Material de apoyo: PRD-v1, HLD-v1, roadmap, evidencias en 03-delivery.`,
    createdAt: d("2026-07-05T09:00:00.000Z"),
    updatedAt: d("2026-07-25T20:00:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111112",
    title: "Recetas — batch cooking domingo",
    content: `Menú base (4 días):

- Garbanzos al curry con espinacas (olla + 35 min).
- Bowl de quinoa, roasted veggies y tahini.
- Tortilla de patata en freidora / horno (versión ligera).
- Sopa miso express: caldo, tofu, wakame, cebolleta.

Técnica: cocinar granos y legumbres el domingo; ensamblar en 10 min entre semana.
Relacionado con Lista de la compra — no improvisar el martes a las 21:00.`,
    createdAt: d("2026-05-25T19:10:00.000Z"),
    updatedAt: d("2026-07-13T12:00:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111113",
    title: "Notas de la reunión de kickoff",
    content: `Fecha: 2026-06-03 · Asistentes: mentor, estudiante

Acuerdos:
- Alcance núcleo = CRUD + etiquetas + búsqueda (entregado en R0).
- Releases R0/R1/R2 con semver en 03-delivery.
- Diferido: grafo visual, plugins, auth multi-usuario.
- Backlinks en R2 (no diferido).

Riesgos apuntados:
- Scope creep hacia “mini-Notion”.
- Demo con BD vacía → mitigación: seed creativo y estable.

Follow-up: enriquecer historias INVEST y queue de implementación.`,
    createdAt: d("2026-06-03T15:30:00.000Z"),
    updatedAt: d("2026-06-03T17:00:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111114",
    title: "Glosario vivo del dominio",
    content: `Nota — unidad de conocimiento con título + contenido + fechas.
Etiqueta — taxonomía libre; nombre único en instancia single-user.
Enlace — URL externa asociada 1:N a una nota.
Backlink — relación dirigida nota→nota (saliente / entrante).
Alcance núcleo — capacidades mínimas de producto (CRUD, tags, search).
Release — corte de entrega (R0, R1, R2), no confundir con “MVP” como nombre de release.

Mantener sincronizado con 01-knowledge/glossary.md cuando cambie el lenguaje del producto.`,
    createdAt: d("2026-06-08T10:00:00.000Z"),
    updatedAt: d("2026-07-08T09:30:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111115",
    title: "Cómo hacer una buena demo",
    content: `Principios:

1. Historia, no tour de botones. “Soy Ana, pierdo ideas entre apps…”
2. Datos semilla siempre visibles — nunca empezar en vacío.
3. Mostrar filtrado por etiqueta trabajo y búsqueda de “backlink”.
4. Abrir detalle con enlaces reales y panel de backlinks.
5. Cerrar con una frase de valor: “capturar, organizar, recuperar”.

Errores comunes: hablar de Prisma mid-demo; disculparse por UI; improvisar datos.`,
    createdAt: d("2026-07-08T07:45:00.000Z"),
    updatedAt: d("2026-07-24T21:10:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111116",
    title: "Lecturas en cola",
    content: `Cola de lectura (prioridad):

1. “The Design of Everyday Things” — Norman (usabilidad de captura).
2. “Building a Second Brain” — Forte (filosofía PKM; no copiar features).
3. “Staff Engineer” — Larson (límites de sistema y comunicación).
4. Docs Prisma: migrations & seeding (operativa diaria).
5. Article: “Local-first software” — para contrastar con nuestro monolito + Postgres.

Regla: no añadir un 6.º libro hasta terminar uno de los cinco.`,
    createdAt: d("2026-02-14T20:00:00.000Z"),
    updatedAt: d("2026-07-17T22:00:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111117",
    title: "Retrospectiva del sprint",
    content: `Sprint cerrado: US-011 catálogo + pulido UI

Went well
- Seeds E2E aislados por modo (filter, search, backlinks).
- OpenSpec verify antes de archive evitó drift.

Improve
- No dejar pantallas de demo con 3 notas mínimas.
- Documentar “cómo reseedar” en getting-started.

Try next
- Seed de demo narrativo (esta nota forma parte de ello).
- Ensayar demo completa con temporizador.`,
    createdAt: d("2026-07-11T18:00:00.000Z"),
    updatedAt: d("2026-07-23T16:20:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111118",
    title: "Mapa de etiquetas — convenciones",
    content: `Convención personal (no es regla del producto):

ideas — hipótesis y brainstorms
trabajo — entregables del TFM / producto
personal — vida cotidiana
tecnología — stack, snippets, referencias
investigación — entrevistas, mercado, lecturas
producto — roadmap, demo, métricas
aprendizaje — cursos, patrones, prompts
foco — máximo 3 notas activas por semana
archivo — frío; no aparece en ritual diario
urgente — excepción; caduca en 72 h

Si una nota acumula > 4 etiquetas, probablemente son dos notas.`,
    createdAt: d("2026-06-22T12:15:00.000Z"),
    updatedAt: d("2026-07-14T11:40:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111119",
    title: "Snippet — query de búsqueda por relevancia",
    content: `Pseudológica alineada con RF-012 / RF-013:

1. Match en title → relevancia 1
2. Match solo en content → relevancia 2
3. Orden secundario: updated_at DESC
4. LIMIT 50

En Postgres MVP: ILIKE '%' || term || '%' sobre title y content.
Índice btree en title ayuda al listado; para 500 notas el RNF-002 (< 300 ms) es alcanzable sin tsvector.

Cuando duela: migrar a tsvector + GIN (candidato R1+/evolución).`,
    createdAt: d("2026-06-25T14:00:00.000Z"),
    updatedAt: d("2026-07-09T13:15:00.000Z"),
  },
  {
    id: "11111111-1111-1111-1111-111111111120",
    title: "Inspiración de naming — MindVault",
    content: `Por qué MindVault y no “NotesApp”:

Mind — enfatiza conocimiento, no archivos.
Vault — sensación de cuidado y persistencia (sin paranoia de seguridad multi-tenant).

Alternativas descartadas:
- SecondBrain Lite (demasiado genérico)
- NotaNova (suena a startup vaporware)
- AtlasPKM (acronym soup)

En UI: el nombre debe ser hero-level en la home, no solo texto de nav.`,
    createdAt: d("2026-05-01T10:30:00.000Z"),
    updatedAt: d("2026-07-06T09:00:00.000Z"),
  },
];

const SEED_ETIQUETAS = [
  { id: "22222222-2222-2222-2222-222222222201", name: "ideas" },
  { id: "22222222-2222-2222-2222-222222222202", name: "personal" },
  { id: "22222222-2222-2222-2222-222222222203", name: "trabajo" },
  { id: "22222222-2222-2222-2222-222222222204", name: "tecnología" },
  { id: "22222222-2222-2222-2222-222222222205", name: "investigación" },
  { id: "22222222-2222-2222-2222-222222222206", name: "producto" },
  { id: "22222222-2222-2222-2222-222222222207", name: "aprendizaje" },
  { id: "22222222-2222-2222-2222-222222222208", name: "foco" },
  { id: "22222222-2222-2222-2222-222222222209", name: "archivo" },
  { id: "22222222-2222-2222-2222-222222222210", name: "urgente" },
] as const;

const SEED_ENLACES: SeedEnlace[] = [
  {
    id: "33333333-3333-3333-3333-333333333301",
    notaId: "11111111-1111-1111-1111-111111111101",
    url: "https://www.notion.so/help/guides/using-notion-to-manage-personal-tasks",
  },
  {
    id: "33333333-3333-3333-3333-333333333302",
    notaId: "11111111-1111-1111-1111-111111111103",
    url: "https://www.prisma.io/docs",
  },
  {
    id: "33333333-3333-3333-3333-333333333303",
    notaId: "11111111-1111-1111-1111-111111111103",
    url: "https://react.dev/learn/thinking-in-react",
  },
  {
    id: "33333333-3333-3333-3333-333333333304",
    notaId: "11111111-1111-1111-1111-111111111104",
    url: "https://www.nngroup.com/articles/interviewing-users/",
  },
  {
    id: "33333333-3333-3333-3333-333333333305",
    notaId: "11111111-1111-1111-1111-111111111105",
    url: "https://martinfowler.com/bliki/MonolithFirst.html",
  },
  {
    id: "33333333-3333-3333-3333-333333333306",
    notaId: "11111111-1111-1111-1111-111111111109",
    url: "https://react.dev/learn/passing-data-deeply-with-context",
  },
  {
    id: "33333333-3333-3333-3333-333333333307",
    notaId: "11111111-1111-1111-1111-111111111110",
    url: "https://docs.cursor.com/context/rules",
  },
  {
    id: "33333333-3333-3333-3333-333333333308",
    notaId: "11111111-1111-1111-1111-111111111116",
    url: "https://fortelabs.com/blog/basboverview/",
  },
  {
    id: "33333333-3333-3333-3333-333333333309",
    notaId: "11111111-1111-1111-1111-111111111119",
    url: "https://www.postgresql.org/docs/current/textsearch.html",
  },
  {
    id: "33333333-3333-3333-3333-333333333310",
    notaId: "11111111-1111-1111-1111-111111111120",
    url: "https://www.smashingmagazine.com/2016/01/what-everybody-ought-know-about-naming/",
  },
];

const SEED_NOTA_ETIQUETA = [
  { notaId: "11111111-1111-1111-1111-111111111101", etiquetaName: "ideas" },
  { notaId: "11111111-1111-1111-1111-111111111101", etiquetaName: "trabajo" },
  { notaId: "11111111-1111-1111-1111-111111111101", etiquetaName: "producto" },
  { notaId: "11111111-1111-1111-1111-111111111101", etiquetaName: "foco" },

  { notaId: "11111111-1111-1111-1111-111111111102", etiquetaName: "personal" },

  { notaId: "11111111-1111-1111-1111-111111111103", etiquetaName: "tecnología" },
  { notaId: "11111111-1111-1111-1111-111111111103", etiquetaName: "trabajo" },

  { notaId: "11111111-1111-1111-1111-111111111104", etiquetaName: "investigación" },
  { notaId: "11111111-1111-1111-1111-111111111104", etiquetaName: "producto" },
  { notaId: "11111111-1111-1111-1111-111111111104", etiquetaName: "trabajo" },

  { notaId: "11111111-1111-1111-1111-111111111105", etiquetaName: "tecnología" },
  { notaId: "11111111-1111-1111-1111-111111111105", etiquetaName: "trabajo" },

  { notaId: "11111111-1111-1111-1111-111111111106", etiquetaName: "producto" },
  { notaId: "11111111-1111-1111-1111-111111111106", etiquetaName: "foco" },
  { notaId: "11111111-1111-1111-1111-111111111106", etiquetaName: "trabajo" },

  { notaId: "11111111-1111-1111-1111-111111111107", etiquetaName: "personal" },
  { notaId: "11111111-1111-1111-1111-111111111107", etiquetaName: "foco" },

  { notaId: "11111111-1111-1111-1111-111111111108", etiquetaName: "personal" },
  { notaId: "11111111-1111-1111-1111-111111111108", etiquetaName: "aprendizaje" },

  { notaId: "11111111-1111-1111-1111-111111111109", etiquetaName: "tecnología" },
  { notaId: "11111111-1111-1111-1111-111111111109", etiquetaName: "aprendizaje" },

  { notaId: "11111111-1111-1111-1111-111111111110", etiquetaName: "aprendizaje" },
  { notaId: "11111111-1111-1111-1111-111111111110", etiquetaName: "tecnología" },
  { notaId: "11111111-1111-1111-1111-111111111110", etiquetaName: "ideas" },

  { notaId: "11111111-1111-1111-1111-111111111111", etiquetaName: "trabajo" },
  { notaId: "11111111-1111-1111-1111-111111111111", etiquetaName: "urgente" },
  { notaId: "11111111-1111-1111-1111-111111111111", etiquetaName: "foco" },

  { notaId: "11111111-1111-1111-1111-111111111112", etiquetaName: "personal" },

  { notaId: "11111111-1111-1111-1111-111111111113", etiquetaName: "trabajo" },
  { notaId: "11111111-1111-1111-1111-111111111113", etiquetaName: "archivo" },

  { notaId: "11111111-1111-1111-1111-111111111114", etiquetaName: "producto" },
  { notaId: "11111111-1111-1111-1111-111111111114", etiquetaName: "aprendizaje" },

  { notaId: "11111111-1111-1111-1111-111111111115", etiquetaName: "producto" },
  { notaId: "11111111-1111-1111-1111-111111111115", etiquetaName: "urgente" },

  { notaId: "11111111-1111-1111-1111-111111111116", etiquetaName: "personal" },
  { notaId: "11111111-1111-1111-1111-111111111116", etiquetaName: "investigación" },

  { notaId: "11111111-1111-1111-1111-111111111117", etiquetaName: "trabajo" },
  { notaId: "11111111-1111-1111-1111-111111111117", etiquetaName: "archivo" },

  { notaId: "11111111-1111-1111-1111-111111111118", etiquetaName: "producto" },
  { notaId: "11111111-1111-1111-1111-111111111118", etiquetaName: "ideas" },

  { notaId: "11111111-1111-1111-1111-111111111119", etiquetaName: "tecnología" },
  { notaId: "11111111-1111-1111-1111-111111111119", etiquetaName: "aprendizaje" },

  { notaId: "11111111-1111-1111-1111-111111111120", etiquetaName: "ideas" },
  { notaId: "11111111-1111-1111-1111-111111111120", etiquetaName: "producto" },
] as const;

/** Narrative graph for R2 backlinks demo */
const SEED_BACKLINKS: SeedBacklink[] = [
  // Ideas → research & naming
  {
    origenId: "11111111-1111-1111-1111-111111111101",
    destinoId: "11111111-1111-1111-1111-111111111104",
  },
  {
    origenId: "11111111-1111-1111-1111-111111111101",
    destinoId: "11111111-1111-1111-1111-111111111120",
  },
  // Plan Q3 → annual goals & demo checklist
  {
    origenId: "11111111-1111-1111-1111-111111111106",
    destinoId: "11111111-1111-1111-1111-111111111107",
  },
  {
    origenId: "11111111-1111-1111-1111-111111111106",
    destinoId: "11111111-1111-1111-1111-111111111115",
  },
  // Architecture ↔ technical refs
  {
    origenId: "11111111-1111-1111-1111-111111111105",
    destinoId: "11111111-1111-1111-1111-111111111103",
  },
  {
    origenId: "11111111-1111-1111-1111-111111111119",
    destinoId: "11111111-1111-1111-1111-111111111103",
  },
  // Weekly ritual ↔ annual goals & shopping/recipes
  {
    origenId: "11111111-1111-1111-1111-111111111108",
    destinoId: "11111111-1111-1111-1111-111111111107",
  },
  {
    origenId: "11111111-1111-1111-1111-111111111112",
    destinoId: "11111111-1111-1111-1111-111111111102",
  },
  // Defense checklist → demo how-to & kickoff
  {
    origenId: "11111111-1111-1111-1111-111111111111",
    destinoId: "11111111-1111-1111-1111-111111111115",
  },
  {
    origenId: "11111111-1111-1111-1111-111111111111",
    destinoId: "11111111-1111-1111-1111-111111111113",
  },
  // Tag map → glossary
  {
    origenId: "11111111-1111-1111-1111-111111111118",
    destinoId: "11111111-1111-1111-1111-111111111114",
  },
  // Retro → plan
  {
    origenId: "11111111-1111-1111-1111-111111111117",
    destinoId: "11111111-1111-1111-1111-111111111106",
  },
];

async function main(): Promise<void> {
  for (const nota of SEED_NOTAS) {
    await prisma.nota.upsert({
      where: { id: nota.id },
      update: {
        title: nota.title,
        content: nota.content,
      },
      create: {
        id: nota.id,
        title: nota.title,
        content: nota.content,
        createdAt: nota.createdAt,
        updatedAt: nota.updatedAt,
      },
    });

    // Force demo timestamps (@updatedAt would otherwise overwrite on upsert update)
    await prisma.$executeRaw`
      UPDATE notas
      SET created_at = ${nota.createdAt}, updated_at = ${nota.updatedAt}
      WHERE id = ${nota.id}::uuid
    `;
  }

  const etiquetaIdByName = new Map<string, string>();
  for (const etiqueta of SEED_ETIQUETAS) {
    const row = await prisma.etiqueta.upsert({
      where: { name: etiqueta.name },
      update: {},
      create: etiqueta,
    });
    etiquetaIdByName.set(etiqueta.name, row.id);
  }

  for (const enlace of SEED_ENLACES) {
    await prisma.enlace.upsert({
      where: { id: enlace.id },
      update: { notaId: enlace.notaId, url: enlace.url },
      create: enlace,
    });
  }

  for (const association of SEED_NOTA_ETIQUETA) {
    const etiquetaId = etiquetaIdByName.get(association.etiquetaName);
    if (!etiquetaId) {
      throw new Error(`Missing seed etiqueta: ${association.etiquetaName}`);
    }

    await prisma.notaEtiqueta.upsert({
      where: {
        notaId_etiquetaId: {
          notaId: association.notaId,
          etiquetaId,
        },
      },
      update: {},
      create: { notaId: association.notaId, etiquetaId },
    });
  }

  for (const backlink of SEED_BACKLINKS) {
    await prisma.notaBacklink.upsert({
      where: {
        origenId_destinoId: {
          origenId: backlink.origenId,
          destinoId: backlink.destinoId,
        },
      },
      update: {},
      create: backlink,
    });
  }

  console.log(
    `Seed OK: ${SEED_NOTAS.length} notes, ${SEED_ETIQUETAS.length} tags, ${SEED_ENLACES.length} links, ${SEED_BACKLINKS.length} backlinks`,
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error: unknown) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
