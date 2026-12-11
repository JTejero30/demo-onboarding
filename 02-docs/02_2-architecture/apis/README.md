# API specifications

OpenAPI 3 contracts for `/api/v1`.

| File | Status |
|------|--------|
| [`api-spec-v1.yaml`](api-spec-v1.yaml) | **Done** — mirrors routes + Zod schemas (R0–R2) |

## Scope

Documents all live endpoints:

- Health, notes CRUD, tag filter/sort, search
- Remove tag from note (R1)
- Tag catalog with counts (R2)
- Backlinks create / salientes / entrantes (R2)

No security schemes (single-user; ADR-003).

## Source of truth

1. `src/backend/src/routes/` + `src/backend/src/schemas/`
2. `openspec/specs/`
3. This OpenAPI file (keep in sync when adding `[BE]` endpoints)

## References

- LLD-v1 §4.2
- `02-docs/02_3-engineering/standards/backend-standards.md`
- HLD-v1 §4
