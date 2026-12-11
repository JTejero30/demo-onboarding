# Glosario

| Término | Definición |
|---------|------------|
| **Nota** | Unidad principal de información: título, contenido, fechas y metadatos opcionales |
| **Etiqueta (Tag)** | Clasificador temático reutilizable; relación many-to-many con notas |
| **Enlace** | URL externa asociada a una nota |
| **Alcance núcleo** | Capacidades mínimas del producto (lean): CRUD de notas, etiquetas y búsqueda simple. Define *qué* es viable, no *cuándo* se entrega. Alias informal histórico: «MVP» (evitar como nombre de release). |
| **Diferido / fuera de alcance** | Capacidades no comprometidas en el producto actual (p. ej. grafo visual, plugins, autenticación multi-usuario). |
| **R0 / R1 / R2** | Releases de entrega del roadmap (Fix Version). R0 = ciclo capturar→organizar→recuperar→mantener; R1 = pulido UX; R2 = evolución (ordenación, catálogo, backlinks). |
| **Semver de entrega** | Versión de paquete en `03-delivery/releases/` (`v0.1.0`, `v0.2.0`, `v0.3.0`). Mapeo: R0↔v0.1.0, R1↔v0.2.0, R2↔v0.3.0. |
| **Backlink** | Referencia dirigida entre dos notas; entregado en **R2** (antes listado como futuro del PRD). |
| **Grafo de conocimiento** | Visualización de relaciones entre notas (**diferido**). |
| **HLD** | High Level Design — arquitectura de sistema versionada en `02-docs/02_2-architecture/hld/` |
| **ADR** | Architecture Decision Record — decisión técnica documentada en `02-docs/02_2-architecture/adr/` |
| **PRD** | Product Requirements Document — requisitos de producto en `02-docs/02_1-product/prd/` |
| **User Story Map** | Mapa de historias de usuario (método Jeff Patton) |
| **INVEST** | Criterios para historias: Independent, Negotiable, Valuable, Estimable, Small, Testable |

## Regla de redacción

> **Alcance núcleo** = *qué* construimos como producto mínimo.  
> **R0 / R1 / R2** = *cuándo* lo entregamos en el plan.  
> **v0.x.0** = etiqueta de artefacto de entrega.  
> No usar «MVP» como nombre de release.
