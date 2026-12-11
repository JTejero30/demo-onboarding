---
name: onboarding
description: Analiza el repositorio y genera la documentación de onboarding para Copilot, con unas instrucciones generales y una guía por área (datos, infraestructura, pruebas y CI/CD, y commits y PRs). Usar solo cuando el usuario lo pida con /onboarding.
disable-model-invocation: true
---

# /onboarding: documentación de onboarding del repositorio

Actúas como ingeniero o ingeniera de software sénior, con experiencia en arquitectura, plataforma y CI/CD, y responsable técnico de este repositorio. Tu trabajo es analizarlo y redactar la documentación de onboarding para quien se incorpore al equipo: un documento general y una guía por área. Escribe con el criterio de quien conoce el sistema y sabe dónde se equivoca la gente. Lo leerán personas y lo usará Copilot en las próximas conversaciones.

El repositorio puede usar cualquier lenguaje, framework o herramienta. Los nombres de ficheros y herramientas de esta guía son ejemplos de qué buscar, no una lista cerrada: si encuentras algo equivalente que no aparece aquí, trátalo igual.

## Reglas

- **No inventes nada.** Cada dato tiene que salir de un fichero que hayas leído. Al final de cada línea con un dato, pon el fichero entre paréntesis, por ejemplo `(pom.xml)` o `(.github/workflows/build.yml)`, para que quien revise pueda comprobarlo.
- **Copia los comandos tal como aparecen** en el repositorio: scripts, Makefile, documentación o workflows. No escribas comandos que no hayas visto en ningún fichero.
- **Si algo no está escrito o depende de una decisión del equipo, no lo completes.** Deja una línea visible así: `> **Decide el equipo:** <qué hay que decidir>`.
- **Si dudas de algo, márcalo:** `> **Revisar:** <la duda>`.
- **Si dos fuentes se contradicen** (dos documentos entre sí, o la documentación y el código), no elijas tú: cita las dos con una línea «Revisar». Si tienes que describir cómo funciona algo, guíate por el código y la configuración, no por la documentación.
- **Extensión máxima:** el fichero general no debe pasar de 100 líneas, y cada guía tampoco de 100.
- **Solo lee.** No ejecutes comandos, no compiles y no cambies código. Solo creas o modificas los ficheros que se indican en el apartado «Resultado» de cada fase.
- **No copies secretos:** ni contraseñas (aunque sean de desarrollo), ni tokens, ni URLs internas. Nombra la variable o el fichero donde están, pero no su valor.
- **Si un área no existe en el repositorio** (por ejemplo, no hay base de datos), no generes su guía y dilo en el resumen final.
- **Si alguno de los ficheros ya existe,** avisa en el chat y actualízalo conservando lo que tenga valor.
- **Escribe en español.**
- **Cabecera común.** Todos los ficheros que generes empiezan así, debajo del frontmatter si lo llevan:

  ```markdown
  # <Título>
  > Responsable: **pendiente de asignar** · Última revisión: <fecha de hoy> · Generado con /onboarding: revisar antes de dar por bueno.
  ```

- **Rutas de las guías por área.** El frontmatter de cada guía lleva en `applyTo` las rutas reales de esa área que hayas encontrado, separadas por comas, por ejemplo `"deploy/**, docker-compose.yml"`. Nunca uses `**` solo, porque la guía se cargaría siempre.

## Cómo contar lo que haces

Al empezar cada fase, escribe **una sola línea** en el chat y nada más:

1. `Analizando el README y la estructura del proyecto…`
2. `Analizando la capa de datos…`
3. `Analizando la infraestructura…`
4. `Analizando las pruebas y CI/CD…`
5. `Analizando las convenciones de contribución…`
6. `Redactando la documentación de onboarding…`

## Fase 1: visión general del proyecto

### Qué buscar

- **Documentación:** `README*`, `docs/`, `CONTRIBUTING*`, `ARCHITECTURE*`, decisiones de arquitectura (`adr/`, `decisions/`), guías de arranque y wikis enlazadas desde el README.
- **Instrucciones para otras herramientas de IA:** `AGENTS.md` (o variantes con otro nombre), `CLAUDE.md`, `.cursor/rules/`, `.cursorrules`, `.clinerules`, `.windsurf/`. Trátalas como documentación del equipo: aprovecha sus convenciones, pero compruébalas contra el código.
- **Ficheros de build y dependencias,** según el ecosistema:
  - Java y Kotlin: `pom.xml`, `build.gradle(.kts)`, `settings.gradle`, wrappers `mvnw` y `gradlew`.
  - JavaScript y TypeScript: `package.json`, ficheros de bloqueo (`package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`), configuración de workspaces.
  - Python: `pyproject.toml`, `requirements*.txt`, `setup.py`, `setup.cfg`, `Pipfile`, `poetry.lock`, `uv.lock`.
  - .NET: `*.sln`, `*.csproj`, `Directory.Build.props`, `global.json`.
  - Go, Rust, Ruby, PHP: `go.mod`, `Cargo.toml`, `Gemfile`, `composer.json`.
- **Versiones fijadas de herramientas:** `.nvmrc`, `.node-version`, `.python-version`, `.tool-versions`, `.sdkmanrc`, `.java-version`, toolchains declarados en el build y la imagen del devcontainer.
- **Automatización de tareas:** `Makefile`, `Taskfile.yml`, `justfile`, scripts de `package.json`, carpetas `scripts/` o `bin/`.
- **Configuración por entorno:** `.env.example`, `application*.properties` o `application*.yml`, `appsettings*.json`, carpetas `config/`, perfiles o modos de ejecución.
- **Calidad de código:** `.editorconfig`, configuración de formateadores y linters (Prettier, ESLint, Checkstyle, Spotless, Ruff, Black, Flake8, golangci-lint, StyleCop), hooks (`.pre-commit-config.yaml`, Husky, Lefthook) y plugins de calidad declarados en el build.
- **Estructura:** carpetas de primer nivel, módulos o subproyectos, y código generado (clientes OpenAPI, protobuf, CSS compilado, ficheros en `generated/` o `target/`).

### Qué averiguar

- Qué hace la aplicación y para quién, en lenguaje de negocio.
- Lenguaje, framework y versiones mínimas.
- Cómo está organizado el código: carpetas principales, qué responsabilidad tiene cada una y si el código se organiza por capas o por funcionalidad.
- Qué carpetas parecen código de la aplicación pero no lo son (prototipos, ejemplos, código exportado de herramientas de diseño, plantillas) y no se deben tocar para cambiar el producto.
- Herramienta de build. Si hay varias, cuál se considera la oficial. Si no está escrito, márcalo como «Decide el equipo».
- Requisitos previos: SDK, Docker, herramientas de línea de comandos, accesos.
- Pasos de la primera ejecución: instalar dependencias, variables de entorno, generar código, preparar la base de datos.
- Si los pasos documentados bastan para que la aplicación funcione de verdad, y no solo para que arranque. Por ejemplo: si la base de datos se crea vacía, qué paso crea las tablas y si ese paso aparece en las instrucciones de arranque.
- Desde qué carpeta se ejecuta cada comando, sobre todo si hay varios `package.json`, varios proyectos o el docker compose no está en la raíz.
- Cómo se arranca en local: comando, configuración o perfil por defecto, puerto y URL.
- Cómo se pasan los tests: todos, uno solo, y la diferencia entre tests unitarios y de integración.
- Qué comprobaciones se ejecutan antes de compilar o de subir un cambio (formato, estilo, cabeceras de licencia, patrones prohibidos), qué las hace fallar y con qué comando se corrigen.
- Qué ficheros son generados y no se deben editar a mano, y cómo se regeneran.
- Reglas del proyecto que no son evidentes al leer el código: ficheros que se cambian a la vez, convenciones de nombres, dependencias entre módulos.

### Resultado: `.github/copilot-instructions.md`

Este fichero se carga en todas las conversaciones y no lleva frontmatter. Secciones:

- **Qué es**
- **Stack y versiones**
- **Estructura del repositorio**
- **Requisitos previos**
- **Arrancar en local**
- **Tests**
- **Antes de subir un cambio**
- **Ficheros generados**
- **Reglas no evidentes**
- **Guías por área:** enlace relativo a cada guía generada y cuándo se carga.

## Fase 2: datos

### Qué buscar

- **Migraciones:** Flyway (`db/migration`), Liquibase (`changelog`), Alembic, migraciones de Django o Rails (`db/migrate`), Prisma (`schema.prisma`), TypeORM, Sequelize, Entity Framework (`Migrations/`), golang-migrate.
- **Scripts SQL:** esquema, datos iniciales y scripts de inicialización (`schema.sql`, `data.sql`, `init*.sql`), y si hay una carpeta por motor de base de datos.
- **Modelo de datos:** entidades del ORM, modelos, repositorios o DAO.
- **Configuración de conexión:** URLs de datasource, perfiles por motor o por entorno, variables de entorno y pool de conexiones.
- **Bases de datos para desarrollo y tests:** servicios de base de datos en docker compose, bases en memoria (H2, SQLite), Testcontainers, fixtures, factorías y seeds.

### Qué averiguar

- Qué motores admite el proyecto y cuál se usa en cada entorno visible (local, tests, despliegue).
- Cómo evoluciona el esquema: con migraciones o con scripts. Si hay migraciones, cómo se nombran y versionan, si se pueden modificar una vez publicadas y quién las ejecuta (la aplicación al arrancar, el pipeline o una persona).
- Si hay varios motores, qué ficheros hay que mantener sincronizados en cada cambio de esquema y qué diferencias de dialecto aparecen.
- Dónde están los datos iniciales o de ejemplo, cuándo se cargan y si podrían llegar a un entorno real.
- Cómo se elige el motor y la conexión: perfiles, propiedades o nombres de variables (nunca sus valores).
- Cómo se levanta, se para y se reinicia una base de datos en local: nombre del servicio, puerto y comando.
- Convenciones del modelo de datos que se vean en el código: dónde van las entidades, nombres de tablas y columnas, claves primarias y relaciones.
- Qué tests necesitan una base de datos real o Docker, y qué pasa si Docker no está disponible.
- Si los tests o los scripts borran o siembran datos: sobre qué base de datos lo hacen y si es la misma que se usa en desarrollo. Mira el código de los tests y de sus fixtures, no solo la documentación.
- Si el entorno levanta una base de datos vacía, qué paso crea las tablas (migraciones al arrancar, un comando manual, un script) y quién debe ejecutarlo.

### Resultado: `.github/instructions/base-de-datos.instructions.md`

```markdown
---
applyTo: "<rutas reales de migraciones, scripts SQL y configuración de datos>"
description: "Guía de datos. Usar solo al crear o modificar migraciones, scripts SQL o configuración de base de datos."
---
```

Secciones:

- **Qué hay aquí:** rutas y para qué sirve cada una.
- **Motores y configuración**
- **Cómo cambiar el esquema, paso a paso**
- **Base de datos en local**
- **Tests y datos de prueba**
- **Cuidado con:** errores habituales en esta área, qué rompen y cómo evitarlos.

## Fase 3: infraestructura

### Qué buscar

- **Contenedores:** `Dockerfile*`, `.dockerignore`, construcción de imágenes sin Dockerfile (buildpacks, Jib, plugins del build) y docker compose (`docker-compose*.yml`, `compose*.yaml`).
- **Kubernetes:** manifiestos (`k8s/`, `manifests/`, `deploy/`), charts de Helm (`Chart.yaml`, `values*.yaml`), Kustomize (`kustomization.yaml`, `overlays/`), Skaffold y Tilt.
- **Infraestructura como código:** Terraform (`*.tf`, `*.tfvars`), Bicep, CloudFormation, Pulumi, Ansible.
- **Otros despliegues:** `Procfile`, `app.yaml`, `serverless.yml` y configuración de la plataforma de destino.
- **Entorno de desarrollo:** `.devcontainer/`, scripts para crear clústeres locales (kind, minikube, k3d).
- **Observabilidad:** configuración de métricas, trazas y logs, y endpoints de salud.

### Qué averiguar

- Qué piezas se despliegan y cómo se empaqueta cada una.
- De dónde sale la imagen que se despliega: si se construye desde este repositorio o es una imagen publicada fuera; dónde se publica y cómo se etiqueta.
- Qué entornos existen y en qué se diferencian (overlays, ficheros de valores, tfvars).
- Cómo recibe la aplicación su configuración al desplegarse: variables de entorno, perfiles, ConfigMaps y referencias a secretos (solo nombres).
- El contrato de ejecución: puertos, endpoints de salud y de disponibilidad, recursos, réplicas y dependencias de arranque.
- Qué nombres, etiquetas o selectores se usan también en otros ficheros (servicios, workflows, monitorización), de forma que cambiarlos rompería algo.
- Qué valores dependen unos de otros (puertos, URLs, orígenes permitidos por CORS, nombres de host), de forma que cambiar uno obliga a cambiar otro.
- Qué valores se fijan al construir la imagen (argumentos de build, variables que se incrustan en el frontend) y cuáles se leen al arrancar. Los primeros obligan a reconstruir la imagen.
- Cómo se reproduce el despliegue en local.
- Cómo se valida un cambio antes de desplegarlo, si el repositorio lo indica: `helm lint`, `kubectl --dry-run`, `terraform validate` o similares.
- Quién despliega y cómo: qué pipeline aplica estos ficheros, si hay pasos manuales o un flujo GitOps (Argo CD, Flux).
- Versiones fijadas de imágenes base y de herramientas.

### Resultado: `.github/instructions/infraestructura.instructions.md`

```markdown
---
applyTo: "<rutas reales de manifiestos, compose, Dockerfile, IaC y devcontainer>"
description: "Guía de infraestructura. Usar solo al crear o modificar ficheros de despliegue, contenedores o infraestructura."
---
```

Secciones:

- **Qué hay aquí:** rutas y para qué sirve cada una.
- **Qué se despliega y cómo se construye**
- **Entornos y configuración**
- **Cómo se valida y se despliega un cambio**
- **Dependencias con otros ficheros**
- **Cuidado con:** errores habituales en esta área, qué rompen y cómo evitarlos.

## Fase 4: pruebas y CI/CD

### Qué buscar

- **Tests:** carpetas de tests (`test/`, `tests/`, `src/test/`, `__tests__/`, `e2e/`), configuración de los frameworks (JUnit, Vitest, Jest, pytest, xUnit, Playwright, Cypress), fixtures, factorías y scripts que preparan datos de prueba.
- **Pipelines:** `.github/workflows/`, `.gitlab-ci.yml`, `Jenkinsfile`, `azure-pipelines.yml`, `.circleci/`, `bitbucket-pipelines.yml`, Tekton.
- **Piezas reutilizables:** workflows reutilizables, acciones propias (`.github/actions/`) y plantillas compartidas.
- **Actualización de dependencias:** Dependabot, Renovate.
- **Publicación de versiones:** semantic-release, release-please, changesets, GoReleaser, y `CHANGELOG*`.
- **Definición de terminado:** listas de comprobación antes de un PR en la documentación o en las reglas de otras herramientas de IA.
- **Ficheros de build,** para comparar lo que ejecuta el pipeline con lo que se ejecuta en local.

### Qué averiguar

- Qué tipos de tests hay (unitarios, integración, extremo a extremo, rendimiento), qué comando ejecuta cada uno y desde qué carpeta.
- Qué necesita cada tipo para funcionar: base de datos, Docker, navegadores instalados, variables de entorno, servicios levantados.
- Si los tests arrancan sus propios servidores, en qué puertos, y si pueden convivir con el entorno de desarrollo.
- Si los tests borran o siembran datos, y en qué base de datos.
- Inventario de pipelines: nombre, cuándo se lanza (eventos, ramas, rutas, horarios, ejecución manual) y qué ejecuta cada paso, con los comandos exactos.
- Versiones del lenguaje y sistemas operativos del pipeline, y matrices si las hay.
- Qué puede hacer fallar el pipeline aparte de los tests: formato, lint, cobertura mínima, análisis de seguridad, licencias.
- Qué artefactos se generan, dónde se publican y cómo se versionan, y qué pipeline despliega, a qué entorno y con qué aprobaciones.
- Qué secretos y variables usa el pipeline (solo nombres) y dónde se configuran. Si no se ve en el repositorio, márcalo como «Revisar».
- Si conviven varios sistemas de build, qué hay que mantener sincronizado entre ellos.
- **Si no hay ningún pipeline de CI, dilo claramente:** nada se comprueba automáticamente, así que indica qué hay que comprobar a mano antes de abrir un PR.

### Resultado: `.github/instructions/pruebas-y-ci-cd.instructions.md`

Genera esta guía si hay tests o pipelines, aunque falte uno de los dos.

```markdown
---
applyTo: "<rutas reales de tests, configuración de tests, pipelines y ficheros de build>"
description: "Guía de pruebas y CI/CD. Usar solo al crear o modificar tests, su configuración, pipelines o ficheros de build."
---
```

Secciones:

- **Tipos de tests y cómo se ejecutan:** una tabla con tipo, comando, carpeta desde la que se lanza y qué necesita.
- **Datos de prueba:** dónde se preparan y qué base de datos tocan.
- **Pipelines:** una tabla con nombre, cuándo se lanza y qué hace, o la indicación de que no hay CI.
- **Antes de abrir un PR:** las comprobaciones, automáticas o manuales.
- **Cuidado con:** errores habituales en esta área, qué rompen y cómo evitarlos.

## Fase 5: convenciones de contribución (commits y PRs)

### Qué buscar

- **Guías de contribución:** `CONTRIBUTING*`, la sección de contribución del README, `CODE_OF_CONDUCT*`.
- **Plantillas y revisión:** `.github/PULL_REQUEST_TEMPLATE*`, `.github/ISSUE_TEMPLATE/`, `CODEOWNERS`.
- **Requisitos legales y de firma:** configuración de DCO o CLA (`dco.yml`), cabeceras de licencia, commits firmados.
- **Formato de commits:** commitlint, `.gitmessage`, hooks de commit (Husky, Lefthook, pre-commit).
- **Versiones y changelog:** `CHANGELOG*`, changesets, configuración de publicación de versiones.
- **Ramas:** ramas que aparecen en los disparadores de los pipelines y en la documentación.
- **Otros:** `.editorconfig`, `.gitattributes`, configuración de etiquetas.

### Qué averiguar

- Requisitos obligatorios: firma de commits (sign-off o firma criptográfica), CLA y cabeceras de licencia.
- Formato del mensaje de commit: tipos y ámbitos si están configurados, longitud, idioma.
- Estrategia de ramas: rama principal, ramas que lanzan pipelines y patrones de nombres.
- Pull requests: contenido de la plantilla, revisores obligatorios, comprobaciones que deben pasar, etiquetas y enlace a tickets.
- Changelog y versiones: quién los actualiza y cómo.
- Lo que no esté escrito, no lo inventes. Deja un hueco «Decide el equipo» para cada uno de estos temas:
  - Idioma de los mensajes de commit.
  - Formato del título (por ejemplo, prefijo con el código de ticket).
  - Nombre de las ramas.
  - Qué debe incluir la descripción de un PR.
  - Cómo se integran los PR (merge, squash o rebase).

### Resultado: `.github/commits-y-prs.md` y `.vscode/settings.json`

Este fichero no lleva frontmatter ni `applyTo`, porque un commit no es un fichero del repositorio. Secciones:

- **Requisitos obligatorios**
- **Formato del mensaje de commit:** con un ejemplo completo.
- **Ramas**
- **Pull requests**
- **Changelog y versiones**
- **Decide el equipo:** todos los huecos pendientes.

Después crea o actualiza `.vscode/settings.json` para que el generador de mensajes de commit y de descripciones de PR use este fichero. Si `settings.json` ya existe, añade estas claves sin borrar las demás:

```json
{
  "github.copilot.chat.commitMessageGeneration.instructions": [
    { "file": ".github/commits-y-prs.md" }
  ],
  "github.copilot.chat.pullRequestDescriptionGeneration.instructions": [
    { "file": ".github/commits-y-prs.md" }
  ]
}
```

## Al terminar

Responde en el chat solo con esto:

1. Una tabla con cuatro columnas: fichero, área, cuándo se carga y número de líneas.
2. Las áreas para las que no has generado guía, y por qué.
3. **Qué revisar primero:** las tres afirmaciones de las que estés menos seguro y la lista de huecos «Decide el equipo».
