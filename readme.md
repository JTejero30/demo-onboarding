## Índice

0. [Ficha del proyecto](#0-ficha-del-proyecto)
1. [Descripción general del producto](#1-descripción-general-del-producto)
2. [Arquitectura del sistema](#2-arquitectura-del-sistema)
3. [Modelo de datos](#3-modelo-de-datos)
4. [Especificación de la API](#4-especificación-de-la-api)
5. [Historias de usuario](#5-historias-de-usuario)
6. [Tickets de trabajo](#6-tickets-de-trabajo)
7. [Pull requests](#7-pull-requests)

> Documentación viva en [`02-docs/`](02-docs/). Contexto estático en [`01-knowledge/`](01-knowledge/). Índice de arquitectura: [`ARCHITECTURE.md`](ARCHITECTURE.md).

---

## 0. Ficha del proyecto

### **0.1. Tu nombre completo:**

 Pilar Castro Garrido 

### **0.2. Nombre del proyecto:**

Organizador de Conocimiento (Notion Simplificado)

### **0.3. Descripción breve del proyecto:**

Aplicación web minimalista para capturar, organizar y recuperar información personal —notas, enlaces e ideas— mediante CRUD de notas, etiquetas, búsqueda y backlinks entre notas. Arquitectura modular frontend/backend con API REST y PostgreSQL (interfaz MindVault).

### **0.4. URL del proyecto:**

**Entorno local (Docker Compose):** http://localhost:5173

Instrucciones en [§1.4](#14-instrucciones-de-instalación) y [`getting-started.md`](02-docs/02_3-engineering/getting-started.md). Despliegue en PaaS no incluido en el alcance académico.

### 0.5. URL o archivo comprimido del repositorio

 https://github.com/impilar/AI4Devs-finalproject 

---

## 1. Descripción general del producto

> Fuente: [`02-docs/02_1-product/prd/PRD-v1.md`](02-docs/02_1-product/prd/PRD-v1.md)

### **1.1. Objetivo:**

El Organizador de Conocimiento resuelve la dispersión de información personal en múltiples herramientas (notas del móvil, marcadores, documentos sueltos). Ofrece un sistema unificado y ligero para **almacenar, organizar y recuperar** notas, enlaces e ideas, sin la complejidad de plataformas como Notion u Obsidian.

**Valor para el usuario:** captura rápida (≤ 2 interacciones), clasificación por etiquetas y búsqueda en título y contenido.

**Usuario objetivo:** persona que gestiona conocimiento personal de forma individual (estudiantes, profesionales, investigadores).

### **1.2. Características y funcionalidades principales:**

**Estado:** 17 historias implementadas en tres releases (R0, R1, R2). Detalle en [`roadmap-v1.md`](02-docs/02_1-product/roadmap/roadmap-v1.md).

| Release | Semver | Área | Funcionalidad |
|---------|--------|------|---------------|
| **R0** | v0.1.0 | Notas | CRUD con título, contenido, fechas automáticas y enlaces URL opcionales |
| **R0** | v0.1.0 | Etiquetas | Creación automática al asignar, relación many-to-many, filtro por etiqueta |
| **R0** | v0.1.0 | Búsqueda | Por término en título y contenido; ordenación por relevancia o fecha |
| **R0** | v0.1.0 | Navegación | Listado de notas, vista de detalle |
| **R1** | v0.2.0 | UX | Estados vacíos (listado y búsqueda), validación de formularios, quitar etiqueta |
| **R2** | v0.3.0 | Listado | Ordenación por fecha o título con persistencia en sesión |
| **R2** | v0.3.0 | Etiquetas | Catálogo global con conteo de notas |
| **R2** | v0.3.0 | Relaciones | Backlinks bidireccionales entre notas (salientes y entrantes) |

**Alcance núcleo** = CRUD, etiquetas y búsqueda (capacidades mínimas de producto; coinciden con R0). **Producto entregado:** R0 + R1 + R2 (`v0.1.0`…`v0.3.0`). **Diferido:** grafo visual, sintaxis wiki `[[nota]]`, plugins, autenticación multi-usuario. Ver [`glossary.md`](01-knowledge/glossary.md).

**Métricas de éxito (PRD):**

- CRUD < 2 s (RNF-001)
- Búsqueda < 300 ms con hasta 500 notas (RNF-002)
- Creación de nota en ≤ 2 interacciones (RNF-003)
- Persistencia consistente tras recarga (RNF-004)

### **1.3. Diseño y experiencia de usuario:**

El viaje de usuario definido en el User Story Map sigue cinco fases: **acceder → capturar → organizar → recuperar → mantener**.

```mermaid
flowchart LR
    A["Listado de notas"] --> B["Crear / editar nota"]
    B --> C["Asignar etiquetas"]
    C --> D["Buscar / filtrar"]
    D --> E["Detalle de nota"]
```

**Pantallas principales (MindVault UI):**

1. **Home** — listado de notas con excerpt y fecha; ordenación; barra de búsqueda; filtro y catálogo de etiquetas; botón «Nueva nota».
2. **Detalle** — título, contenido, enlaces externos, etiquetas removibles, notas relacionadas (backlinks) y panel de notas entrantes.
3. **Formulario** — creación/edición con validación inline; selector de notas enlazadas.

#### Capturas de pantalla

Material en [`06-multimedia/`](06-multimedia/).

**Pantalla principal** — home con saludo, búsqueda, estadísticas, grid de notas, catálogo de etiquetas y actividad reciente:

![Pantalla principal del Organizador de Conocimiento](06-multimedia/pantalla_principal.png)

**Detalle de nota** — contenido completo, acciones editar/eliminar y notas relacionadas (backlinks):

![Detalle de nota — Checklist de defensa del TFM](06-multimedia/detalle_nota.png)

**Nueva nota** — formulario de captura con título implícito en el cuerpo, etiquetas y enlaces opcionales:

![Formulario de nueva nota](06-multimedia/nueva_nota.png)

#### Vídeo de demo

Recorrido de la aplicación en local:

- Archivo: [`06-multimedia/demo_proyecto_final.mov`](06-multimedia/demo_proyecto_final.mov)
- Descargar o abrir en el visor del sistema / QuickTime (formato `.mov`).

### **1.4. Instrucciones de instalación:**

Stack: React + Vite, Node.js 20+ + Express, PostgreSQL 16, Prisma, Docker Compose. Guía actualizada en [`02-docs/02_3-engineering/getting-started.md`](02-docs/02_3-engineering/getting-started.md).

**Requisitos:** Git, Node.js 20+, Docker Desktop (recomendado).

```bash
git clone https://github.com/impilar/AI4Devs-finalproject.git
cd AI4Devs-finalproject
cp src/infra/.env.example src/infra/.env
cd src/infra
docker compose up -d --build
curl http://localhost:3000/api/v1/health   # {"status":"ok"}
```

| Servicio | Puerto | URL |
|----------|--------|-----|
| Frontend | 5173 | http://localhost:5173 |
| Backend API | 3000 | http://localhost:3000/api/v1 |
| PostgreSQL | 5432 | `okc` / `okc` / `okc` |

**Reinicio habitual:** abrir Docker Desktop → `cd src/infra && docker compose up -d`.

Variables de entorno: ver `src/infra/.env.example`. Desarrollo sin Docker y troubleshooting: [getting-started](02-docs/02_3-engineering/getting-started.md).

---

## 2. Arquitectura del Sistema

> Fuente: [`02-docs/02_2-architecture/hld/HLD-v1.md`](02-docs/02_2-architecture/hld/HLD-v1.md)

### **2.1. Diagrama de arquitectura:**

**Estilo:** monolito modular en capas (layered architecture).  
**Patrón:** `routes → controllers → services → repositories → Prisma → PostgreSQL`.  
**Comunicación:** REST JSON sobre HTTP (`/api/v1`).

```mermaid
flowchart LR
    subgraph Client["Presentación"]
        FE["React + TypeScript\nSPA"]
    end

    subgraph Server["Aplicación"]
        API["Express REST API"]
        BL["Services + Repositories"]
    end

    subgraph Data["Persistencia"]
        DB[("PostgreSQL 16")]
    end

    FE -->|HTTP/JSON| API
    API --> BL
    BL --> DB
```

**Beneficios:** despliegue simple (un backend), separación clara de responsabilidades, frontend desacoplado (RNF-005, RNF-006).

**Sacrificios:** escalado horizontal limitado en el alcance núcleo; sin autenticación; búsqueda ILIKE en lugar de motor full-text dedicado.

**Por qué no microservicios:** overhead operativo injustificado para alcance núcleo single-user con < 1 000 notas.

### **2.2. Descripción de componentes principales:**

| Componente | Tecnología | Responsabilidad |
|------------|------------|-----------------|
| SPA Frontend | React 18, Vite, TypeScript, React Router | UI, formularios, búsqueda, consumo de API |
| REST API | Node.js 20, Express 4, TypeScript, Zod | Endpoints, validación, manejo de errores |
| Service Layer | TypeScript | Lógica de negocio (notas, etiquetas, búsqueda, backlinks) |
| Repository Layer | Prisma 5 | Acceso a datos y transacciones |
| Base de datos | PostgreSQL 16 | Persistencia ACID |

### **2.3. Descripción de alto nivel del proyecto y estructura de ficheros**

El repositorio se organiza por **capas** (conocimiento → docs → software → entrega → gobernanza IA). Índice de arquitectura: [`ARCHITECTURE.md`](ARCHITECTURE.md). Guía para agentes: [`AGENTS.md`](AGENTS.md).

| Capa | Ruta | Contenido |
|------|------|-----------|
| Conocimiento estático | `01-knowledge/` | Contexto de negocio, dominio, stack, glosario y plantillas |
| Documentación viva | `02-docs/` | Producto, arquitectura, engineering, QA, seguridad, operaciones |
| Software | `src/`, `tests/` | Frontend, backend, infra Docker y suites de prueba |
| Specs de comportamiento | `openspec/` | Specs runtime + changes archivados (OpenSpec) |
| Entrega | `03-delivery/` | Releases semver (R0↔v0.1.0…), changelogs, evidencias |
| Prompts IA | `04-prompts/` | Prompts por fase (discovery → development → testing…) |
| Scripts | `05-scripts/` | Utilidades locales (enrichment gate, E2E ports…) |
| Multimedia | `06-multimedia/` | Capturas de pantalla y vídeo de demo de la UI |
| Gobernanza IA | `.cursor/` | Rules, agents, skills, commands, workflows |

```
AI4Devs-finalproject/
├── .cursor/                         # Gobernanza IA (Cursor)
│   ├── rules/                       # Estándares del proyecto (.mdc)
│   ├── agents/                      # Roles (backend, frontend, release…)
│   ├── skills/                      # Flujos OpenSpec, plan, enrich…
│   ├── commands/                    # Comandos chat (/release:close…)
│   └── workflows/                   # implementation, release…
├── 01-knowledge/                    # ESTÁTICA — inputs de partida
│   ├── business-context.md
│   ├── domain-model.md
│   ├── technical-context.md
│   ├── glossary.md
│   └── templates/{product,architecture,engineering}/
├── 02-docs/                         # VIVA — artefactos versionados
│   ├── 02_1-product/                # PRD, USM, roadmap, user-stories/
│   ├── 02_2-architecture/           # hld/, lld/, data-model/, adr/, apis/
│   ├── 02_3-engineering/            # planes, colas R0–R2, standards/
│   ├── 02_4-qa/
│   ├── 02_5-security/
│   └── 02_6-operations/
├── openspec/                        # Specs de comportamiento + changes/
│   ├── specs/                       # Capacidades (notes-list, note-search…)
│   └── changes/{archive}/           # Proposals/design/tasks archivados
├── src/                             # Software
│   ├── frontend/                    # React + Vite (SPA MindVault)
│   ├── backend/                     # Express + Prisma + Zod
│   └── infra/                       # docker-compose, Dockerfiles, .env.example
├── tests/                           # e2e/, integration/, fixtures/, perf/
├── 03-delivery/
│   ├── releases/                    # v0.1.0-r0, v0.2.0-r1, v0.3.0-r2
│   ├── changelogs/
│   └── evidence/                    # Local / no versionar secretos
├── 04-prompts/{discovery,architecture,development,testing,…}/
├── 05-scripts/                      # Automatización local
├── 06-multimedia/                   # Capturas + vídeo de demo
│   ├── pantalla_principal.png
│   ├── detalle_nota.png
│   ├── nueva_nota.png
│   └── demo_proyecto_final.mov
├── AGENTS.md                        # Entry point para coding agents
├── ARCHITECTURE.md                  # Índice breve de arquitectura
├── CONTRIBUTING.md
├── prompts.md                       # Índice académico de prompts
├── package.json                     # Scripts raíz (E2E, enrichment gate)
└── readme.md                        # Ficha académica (este documento)
```

**Código en `src/`** (implementado; patrón LLD):

```
src/
├── frontend/src/
│   ├── components/   pages/   hooks/   services/
│   ├── context/      types/   utils/
│   └── index.css     App.tsx  main.tsx
├── backend/
│   ├── prisma/{schema.prisma,migrations}/
│   └── src/
│       ├── routes/ → controllers/ → services/ → repositories/
│       ├── schemas/   middleware/   errors/   mappers/   lib/
│       └── app.ts     server.ts
└── infra/{docker-compose.yml,Dockerfile.backend,Dockerfile.frontend}
```

### **2.4. Infraestructura y despliegue**

```mermaid
flowchart TB
    Browser["Navegador"] --> FE["Frontend :80 / :5173"]
    FE -->|proxy /api| BE["Backend :3000"]
    BE --> DB[("PostgreSQL :5432")]
```

**Proceso de despliegue local** (producto actual R0–R2):

1. `docker-compose build`
2. `docker-compose run backend npx prisma migrate deploy`
3. `docker-compose up -d`
4. Verificar `GET /api/v1/health` y acceso a la SPA

**Entornos:** local con Docker Compose (entregado). Staging/producción PaaS quedan fuera del alcance académico.

### **2.5. Seguridad**

| Práctica | Estado | Detalle |
|----------|--------|---------|
| Autenticación | Diferida (a propósito) | Single-user por instancia; ADR-003 |
| Validación de entrada | Implementada | Zod (backend) + HTML5/JS (frontend); título/contenido obligatorios; URLs con formato válido |
| XSS | Mitigado | React escapa por defecto; sin `dangerouslySetInnerHTML` |
| CORS | Configurado por entorno | `localhost` en dev; dominio explícito en prod |
| HTTPS | Recomendado en prod | Reverse proxy (Nginx / PaaS); no requerido en local |

### **2.6. Tests**

Estrategia en [`02-docs/02_4-qa/test-strategy.md`](02-docs/02_4-qa/test-strategy.md). Evidencia por release en [`03-delivery/releases/`](03-delivery/releases/) (última: v0.3.0 / R2):

| Tipo | Herramienta | Alcance | Evidencia (v0.3.0) |
|------|-------------|---------|-------------------|
| Unitarios | Vitest | Services, validadores, componentes | 32 backend + 68 frontend |
| Integración | Vitest + Supertest | API + PostgreSQL | 96 tests |
| E2E | Playwright | Flujos Gherkin US-001 a US-017 | 46 tests |

```bash
cd src/backend && npm run test
cd src/backend && DATABASE_URL=postgresql://okc:okc@localhost:5432/okc npm run test:integration
cd src/frontend && npm run test
npm run test:e2e   # desde raíz; requiere Docker + Postgres
```

---

## 3. Modelo de Datos

> Fuente: [`02-docs/02_2-architecture/data-model/logical-model-v1.md`](02-docs/02_2-architecture/data-model/logical-model-v1.md)

### **3.1. Diagrama del modelo de datos:**

```mermaid
erDiagram
    NOTAS ||--o{ ENLACES : "contiene"
    NOTAS }o--o{ ETIQUETAS : "clasificada por"
    NOTAS ||--o{ NOTA_ETIQUETA : ""
    ETIQUETAS ||--o{ NOTA_ETIQUETA : ""
    NOTAS ||--o{ NOTA_BACKLINK : "origen"
    NOTAS ||--o{ NOTA_BACKLINK : "destino"

    NOTAS {
        uuid id PK
        varchar title "NOT NULL"
        text content "NOT NULL"
        timestamptz created_at "NOT NULL"
        timestamptz updated_at "NOT NULL"
    }

    ENLACES {
        uuid id PK
        uuid nota_id FK "NOT NULL"
        varchar url "NOT NULL"
        timestamptz created_at "NOT NULL"
    }

    ETIQUETAS {
        uuid id PK
        varchar name UK "NOT NULL"
        timestamptz created_at "NOT NULL"
    }

    NOTA_ETIQUETA {
        uuid nota_id FK "PK"
        uuid etiqueta_id FK "PK"
        timestamptz created_at "NOT NULL"
    }

    NOTA_BACKLINK {
        uuid origen_id FK "PK"
        uuid destino_id FK "PK"
    }
```

### **3.2. Descripción de entidades principales:**

#### `notas`

| Atributo | Tipo | Null | Restricciones | Descripción |
|----------|------|------|---------------|-------------|
| `id` | UUID | NO | PK, default `gen_random_uuid()` | Identificador único |
| `title` | VARCHAR(500) | NO | CHECK no vacío | Título en listados y búsqueda |
| `content` | TEXT | NO | CHECK no vacío | Cuerpo de la nota |
| `created_at` | TIMESTAMPTZ | NO | default `now()` | Fecha de creación |
| `updated_at` | TIMESTAMPTZ | NO | auto en UPDATE | Última modificación |

**Relaciones:** 1:N con `enlaces` (CASCADE); M:N con `etiquetas` vía `nota_etiqueta`; backlinks dirigidos vía `nota_backlink` (R2).

#### `enlaces`

| Atributo | Tipo | Null | Restricciones | Descripción |
|----------|------|------|---------------|-------------|
| `id` | UUID | NO | PK | Identificador |
| `nota_id` | UUID | NO | FK → `notas.id`, ON DELETE CASCADE | Nota propietaria |
| `url` | VARCHAR(2048) | NO | — | URL externa |
| `created_at` | TIMESTAMPTZ | NO | default `now()` | Fecha de asociación |

#### `etiquetas`

| Atributo | Tipo | Null | Restricciones | Descripción |
|----------|------|------|---------------|-------------|
| `id` | UUID | NO | PK | Identificador |
| `name` | VARCHAR(100) | NO | UNIQUE | Nombre único (single-user) |
| `created_at` | TIMESTAMPTZ | NO | default `now()` | Primera creación |

#### `nota_etiqueta` (tabla puente)

| Atributo | Tipo | Restricciones | Descripción |
|----------|------|---------------|-------------|
| `nota_id` | UUID | PK, FK → `notas.id` CASCADE | Referencia a nota |
| `etiqueta_id` | UUID | PK, FK → `etiquetas.id` CASCADE | Referencia a etiqueta |
| `created_at` | TIMESTAMPTZ | NOT NULL | Fecha de asociación |

#### `nota_backlink` (R2)

| Atributo | Tipo | Restricciones | Descripción |
|----------|------|---------------|-------------|
| `origen_id` | UUID | PK, FK → `notas.id` CASCADE | Nota que enlaza |
| `destino_id` | UUID | PK, FK → `notas.id` CASCADE | Nota enlazada |

**Relaciones:** N:N dirigida entre notas (salientes / entrantes). Sin autoenlace ni pares duplicados.

---

## 4. Especificación de la API

> Fuente: [`api-spec-v1.yaml`](02-docs/02_2-architecture/apis/api-spec-v1.yaml) (OpenAPI 3), HLD §4 y LLD. Base URL: `/api/v1`.  
> Abajo, **tres ejemplos** representativos. El catálogo completo está en el OpenAPI y en `openspec/specs/`.

### Endpoint 1 — Listar notas

```yaml
GET /api/v1/notas
Query: ?etiqueta={nombre}&sort=created_at|title&order=asc|desc
Response 200:
  data:
    - id: "550e8400-e29b-41d4-a716-446655440000"
      title: "Ideas de proyecto"
      createdAt: "2026-06-12T10:00:00.000Z"
      updatedAt: "2026-06-12T10:00:00.000Z"
  meta:
    total: 1
```

### Endpoint 2 — Crear nota

```yaml
POST /api/v1/notas
Request:
  title: "Ideas de proyecto"          # obligatorio
  content: "Investigar mercado"       # obligatorio
  links: ["https://docs.ejemplo.com"] # opcional
  tags: ["ideas", "urgente"]          # opcional
Response 201:
  data:
    id: "550e8400-e29b-41d4-a716-446655440000"
    title: "Ideas de proyecto"
    content: "Investigar mercado"
    links: ["https://docs.ejemplo.com"]
    tags: ["ideas", "urgente"]
    createdAt: "2026-06-12T10:00:00.000Z"
    updatedAt: "2026-06-12T10:00:00.000Z"
```

### Endpoint 3 — Buscar notas

```yaml
GET /api/v1/buscar?q={termino}&order=relevance|date
Response 200:
  data:
    - id: "..."
      title: "..."
      createdAt: "..."
      updatedAt: "..."
  meta:
    q: "mercado"
    total: 3
```

---

## 5. Historias de Usuario

> Fuente: [`user-story-map-v1.md`](02-docs/02_1-product/user-story-map/user-story-map-v1.md). Las **17 historias** del roadmap están `done` (R0–R2). Muestras representativas:

**Historia de Usuario 1 — US-005 (Capturar contenido, R0)**

> **Como** usuario final, **quiero** crear una nota con título y contenido en máximo 2 interacciones, **para** capturar ideas sin fricción.

**Criterios de aceptación:**

- Botón "Nueva nota" visible en pantalla principal.
- Título y contenido obligatorios; error de validación si están vacíos.
- Fechas `createdAt` y `updatedAt` generadas automáticamente.
- Trazabilidad: RF-001, RF-003, RNF-003.

---

**Historia de Usuario 2 — US-008 (Organizar con etiquetas, R0)**

> **Como** usuario final, **quiero** asignar etiquetas a una nota, **para** clasificar mi conocimiento por temas.

**Criterios de aceptación:**

- Etiquetas creadas automáticamente al escribirlas por primera vez.
- Varias etiquetas por nota; nombre único en el sistema.
- Trazabilidad: RF-007, RF-008, RF-009.

---

**Historia de Usuario 3 — US-012 (Recuperar información, R0)**

> **Como** usuario final, **quiero** buscar notas por un término de texto, **para** encontrar información sin recordar dónde la guardé.

**Criterios de aceptación:**

- Búsqueda en título y contenido.
- Resultados en < 300 ms con hasta 500 notas (RNF-002).
- Trazabilidad: RF-012, RF-013.

---

## 6. Tickets de Trabajo

> Fuente: [`roadmap-v1.md`](02-docs/02_1-product/roadmap/roadmap-v1.md). Ejemplos de tasks **ya cerradas** en R0 (estado `done` en `status-v1.json`):

**Ticket 1 — Backend (TASK-017)**

| Campo | Valor |
|-------|-------|
| **ID** | TASK-017 |
| **Historia** | US-005 — Crear nota con título y contenido |
| **Release** | R0 |
| **Estimación** | 3 puntos |

**Descripción:** Implementar `POST /api/v1/notas` con validación Zod de título y contenido obligatorios. Generar `id`, `created_at` y `updated_at`. Devolver 201 con DTO camelCase o 400 con errores por campo.

**Criterios de done:** endpoint testeado con Supertest; integración con Prisma; transacción para nota + enlaces + etiquetas.

---

**Ticket 2 — Frontend (TASK-018)**

| Campo | Valor |
|-------|-------|
| **ID** | TASK-018 |
| **Historia** | US-005 — Crear nota con título y contenido |
| **Release** | R0 |
| **Estimación** | 3 puntos |

**Descripción:** Componente `NoteForm` y botón "Nueva nota" en home. Flujo completable en ≤ 2 interacciones. Validación inline; llamada a `POST /api/v1/notas`; redirección al listado o detalle tras éxito.

**Criterios de done:** formulario accesible desde `/`; mensajes de error sin perder datos; test E2E Playwright.

---

**Ticket 3 — Base de datos (TASK-019)**

| Campo | Valor |
|-------|-------|
| **ID** | TASK-019 |
| **Historia** | US-005 — Crear nota con título y contenido |
| **Release** | R0 |
| **Estimación** | 2 puntos |

**Descripción:** Migración Prisma inicial de tabla `notas` con `id` UUID, `title` VARCHAR(500) NOT NULL, `content` TEXT NOT NULL, `created_at` y `updated_at` TIMESTAMPTZ. CHECK de campos no vacíos. Índice en `created_at DESC`.

**Criterios de done:** migración aplicable con `prisma migrate deploy`; schema alineado con `logical-model-v1.md`; seed de desarrollo opcional.

---

## 7. Pull Requests

> PRs mergeados en [`main`](https://github.com/impilar/AI4Devs-finalproject). Rama de entrega: `feature/entrega2-PCG`.

| # | Título | Alcance |
|---|--------|---------|
| [1](https://github.com/impilar/AI4Devs-finalproject/pull/1) | Primera entrega del proyecto final | Documentación inicial |
| [2](https://github.com/impilar/AI4Devs-finalproject/pull/2) | Reorganización del repositorio y gobernanza IA | Estructura por capas, `.cursor/` |
| [3](https://github.com/impilar/AI4Devs-finalproject/pull/3) | LLD-v1, user stories y enriquecimiento R0 | Arquitectura detallada, historias |
| [4](https://github.com/impilar/AI4Devs-finalproject/pull/4) | R0 completo — CRUD, etiquetas y búsqueda | Implementación funcional R0 |
| [5](https://github.com/impilar/AI4Devs-finalproject/pull/5) | release(R0): v0.1.0 | Cierre release R0 |
| [6](https://github.com/impilar/AI4Devs-finalproject/pull/6) | Reorganizar estructura del repo | Carpetas numeradas `01-`…`05-` |
| [7](https://github.com/impilar/AI4Devs-finalproject/pull/7) | release(R1): Pulido de experiencia | US-003, US-007, US-010, US-014 |
| [8](https://github.com/impilar/AI4Devs-finalproject/pull/8) | release(R2): Evolución avanzada | US-004, US-011, US-017 |

---

## Documentación generada

| Documento | Descripción |
|-----------|-------------|
| [`PRD-v1.md`](02-docs/02_1-product/prd/PRD-v1.md) | Product Requirements Document |
| [`user-story-map-v1.md`](02-docs/02_1-product/user-story-map/user-story-map-v1.md) | User Story Map (Jeff Patton) |
| [`roadmap-v1.md`](02-docs/02_1-product/roadmap/roadmap-v1.md) | Roadmap épicas / historias / tasks |
| [`roadmap-jira-import-v1.csv`](02-docs/02_1-product/roadmap/exports/roadmap-jira-import-v1.csv) | Importación Jira |
| [`api-spec-v1.yaml`](02-docs/02_2-architecture/apis/api-spec-v1.yaml) | OpenAPI 3 — contrato REST `/api/v1` |
| [`HLD-v1.md`](02-docs/02_2-architecture/hld/HLD-v1.md) | Arquitectura técnica |
| [`LLD-v1.md`](02-docs/02_2-architecture/lld/LLD-v1.md) | Diseño de bajo nivel implementable |
| [`logical-model-v1.md`](02-docs/02_2-architecture/data-model/logical-model-v1.md) | Modelo de datos detallado |
| [`openspec/specs/`](openspec/specs/) | Specs de comportamiento runtime |
