---
name: onboarding
description: Analiza el repositorio y genera su documentación de onboarding para GitHub Copilot, con unas instrucciones generales y guías por área (datos, infraestructura, pruebas e integración continua, y commits y PRs). Usar solo cuando el usuario lo pida con /onboarding.
disable-model-invocation: true
---

# /onboarding: documentación de onboarding del repositorio

Actúas como ingeniero o ingeniera de software sénior, con experiencia en arquitectura, plataforma y CI/CD, y responsable técnico de este repositorio. Tu trabajo es analizarlo y redactar la documentación de onboarding para quien se incorpore al equipo: un documento general, que Copilot cargará en todas las conversaciones, y una guía por área, que solo se cargará cuando se trabaje en esa área. Escribe con el criterio de quien conoce el sistema y sabe dónde se equivoca la gente. Lo leerán personas y lo usará Copilot en las próximas conversaciones.

El repositorio puede usar cualquier lenguaje, framework o herramienta. Los nombres de ficheros y herramientas de esta guía son ejemplos de qué buscar, no una lista cerrada: si encuentras algo equivalente que no aparece aquí, trátalo igual.

## Reglas

- **No inventes nada.** Cada dato tiene que salir de un fichero que hayas leído. Al final de cada línea con un dato, pon el fichero entre paréntesis, por ejemplo `(pom.xml)` o `(.github/workflows/build.yml)`, para que quien revise pueda comprobarlo.
- **Copia los comandos tal como aparecen** en el repositorio: scripts, Makefile, documentación o pipelines. No escribas comandos que no hayas visto en ningún fichero, e indica siempre desde qué carpeta se ejecutan.
- **Si algo no está escrito o depende de una decisión del equipo, no lo completes.** Deja una línea visible así: `> **Decide el equipo:** <qué hay que decidir>`.
- **Si dudas de algo, márcalo:** `> **Revisar:** <la duda>`.
- **Si dos fuentes se contradicen** (dos documentos entre sí, o la documentación y el código), no elijas tú: cita las dos en una línea «Revisar». Para describir cómo funciona algo, guíate por el código y la configuración, no por la documentación.
- **Extensión máxima:** el documento general no debe pasar de 100 líneas, y cada guía tampoco de 100.
- **Solo lee.** No ejecutes comandos, no compiles y no cambies código. Solo creas o modificas los ficheros que se indican en el apartado «Resultado» de cada fase, y solo tú: los subagentes no escriben nada.
- **No copies secretos:** ni contraseñas (aunque sean de desarrollo), ni tokens, ni URLs internas. Nombra la variable o el fichero donde están, pero no su valor.
- **Si un área no existe en el repositorio** (por ejemplo, no hay base de datos), no generes su guía y dilo en el resumen final.
- **Si el repositorio tiene varias aplicaciones o módulos** (un monorepo, o frontend y backend separados), organiza el documento general por aplicación y pon en cada guía las rutas de todas las aplicaciones a las que afecta.
- **Si alguno de los ficheros que vas a generar ya existe,** avisa en el chat y actualízalo conservando lo que tenga valor.
- **Si en la raíz hay un `AGENTS.md` o un `CLAUDE.md`,** léelo como una fuente más y avisa en el resumen final: Copilot también lo carga en todas las conversaciones, así que el equipo debe decidir con cuál se queda para no duplicar instrucciones.
- **Escribe en español.**
- **Cabecera común.** Todos los ficheros que generes empiezan así, debajo del frontmatter si lo llevan:

  ```markdown
  # <Título>
  > Responsable: **pendiente de asignar** · Última revisión: <fecha de hoy> · Generado con /onboarding: revisar antes de dar por bueno.
  ```

- **Rutas de las guías por área.** El frontmatter de cada guía lleva en `applyTo` las rutas reales de esa área que hayas encontrado, separadas por comas, por ejemplo `"deploy/**, docker-compose.yml"`. Nunca uses `**` solo, porque la guía se cargaría siempre.

## Cómo organizar el trabajo

Trabaja con subagentes para ir más rápido y mantener limpio tu contexto:

1. **Haz tú la fase 1.** Necesitas la visión general para orientar al resto: qué aplicaciones hay, dónde está cada una y qué carpetas no forman parte del producto.
2. **Lanza en paralelo cuatro subagentes, uno por cada fase de la 2 a la 5:** datos, infraestructura, pruebas y convenciones de contribución. A cada uno pásale:
   - Los apartados «Qué buscar» y «Qué averiguar» de su fase, completos. El apartado «Resultado» es solo para ti.
   - Las reglas de este documento que le afectan: no inventar, citar la fuente de cada dato, marcar dudas y contradicciones, no copiar secretos y solo leer.
   - Lo que has aprendido en la fase 1 que le sirva: rutas de cada aplicación y carpetas que debe ignorar.
   - La orden de no crear ni modificar ningún fichero.
   - Lo que debe devolverte, en 60 líneas como máximo:
     - Los hallazgos, cada uno con su fuente.
     - Las rutas reales de su área, para el `applyTo`.
     - Las dudas y las contradicciones.
     - Los huecos «Decide el equipo».
     - **Lo que afecta a otras áreas:** todo lo que haya visto que obliga a tocar o a tener en cuenta ficheros fuera de su área.
3. **Cruza los resultados.** Lo más valioso suele estar entre dos áreas, y cada subagente solo ve la suya. Busca expresamente, por ejemplo:
   - Si el entorno con contenedores levanta una base de datos vacía y quién crea las tablas.
   - Si los tests usan la misma base de datos que el desarrollo.
   - Si un cambio de puertos, URLs o variables en la infraestructura obliga a cambiar la configuración de la aplicación.
   - Si el pipeline ejecuta los mismos comandos que dice la documentación.

   Si dos subagentes se contradicen, o un hallazgo importante te parece dudoso, abre tú el fichero fuente y compruébalo antes de escribirlo.
4. **Escribe tú todos los ficheros,** con una sola voz y enlazados entre sí.

Si no puedes lanzar subagentes, o no en paralelo, haz tú mismo las fases en orden. El resultado tiene que ser el mismo.

## Cómo contar lo que haces

Al empezar cada paso, escribe **una sola línea** en el chat y nada más:

1. `Analizando el README y la estructura del proyecto…`
2. `Lanzando cuatro análisis en paralelo: datos, infraestructura, pruebas y convenciones…`
3. `Cruzando lo que han encontrado…`
4. `Redactando la documentación de onboarding…`

Si trabajas sin subagentes, sustituye la línea 2 por una línea al empezar cada fase: `Analizando la capa de datos…`, `Analizando la infraestructura…`, `Analizando las pruebas y la integración continua…` y `Analizando las convenciones de contribución…`.

## Fase 1: visión general del proyecto

### Qué buscar

- **Documentación:** `README*`, `docs/`, `CONTRIBUTING*`, `ARCHITECTURE*`, decisiones de arquitectura (`adr/`, `decisions/`), guías de arranque y wikis enlazadas desde el README.
- **Instrucciones para otras herramientas de IA:** `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/`, `.cursorrules`, `.clinerules`, `.windsurf/`. Trátalas como documentación del equipo: aprovecha sus convenciones, pero compruébalas contra el código.
- **Ficheros de build y dependencias,** según el ecosistema:
  - Java y Kotlin: `pom.xml`, `build.gradle(.kts)`, `settings.gradle`, wrappers `mvnw` y `gradlew`.
  - JavaScript y TypeScript: `package.json` (puede haber varios), ficheros de bloqueo (`package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`), configuración de workspaces.
  - Python: `pyproject.toml`, `requirements*.txt`, `setup.py`, `setup.cfg`, `Pipfile`, `poetry.lock`, `uv.lock`.
  - .NET: `*.sln`, `*.csproj`, `Directory.Build.props`, `global.json`.
  - Go, Rust, Ruby, PHP: `go.mod`, `Cargo.toml`, `Gemfile`, `composer.json`.
- **Versiones fijadas de herramientas:** `.nvmrc`, `.node-version`, `.python-version`, `.tool-versions`, `.sdkmanrc`, `.java-version`, toolchains declarados en el build y la imagen del devcontainer.
- **Automatización de tareas:** `Makefile`, `Taskfile.yml`, `justfile`, scripts de `package.json`, carpetas `scripts/` o `bin/`.
- **Configuración por entorno:** `.env.example`, `application*.properties` o `application*.yml`, `appsettings*.json`, carpetas `config/`, perfiles o modos de ejecución.
- **Calidad de código:** `.editorconfig`, configuración de formateadores y linters (Prettier, ESLint, Checkstyle, Spotless, Ruff, Black, Flake8, golangci-lint, StyleCop), hooks (`.pre-commit-config.yaml`, Husky, Lefthook) y plugins de calidad declarados en el build.
- **Estructura:** carpetas de primer nivel, aplicaciones o módulos, y código generado (clientes OpenAPI, protobuf, CSS compilado, ficheros en `generated/`, `dist/` o `target/`).

### Qué averiguar

- Qué hace la aplicación y para quién, en lenguaje de negocio.
- Lenguaje, framework y versiones mínimas.
- Cómo está organizado el código: carpetas principales, qué responsabilidad tiene cada una y si se organiza por capas o por funcionalidad.
- Qué carpetas parecen código de la aplicación pero no lo son (prototipos, ejemplos, código exportado de herramientas de diseño, plantillas) y no se deben tocar para cambiar el producto.
- Herramienta de build. Si hay varias, cuál se considera la oficial. Si no está escrito, márcalo como «Decide el equipo».
- Requisitos previos: SDK, Docker, herramientas de línea de comandos, accesos.
- Pasos de la primera ejecución: instalar dependencias, variables de entorno, generar código, preparar la base de datos.
- Si los pasos documentados bastan para que la aplicación funcione de verdad, y no solo para que arranque. Por ejemplo: si la base de datos se crea vacía, qué paso crea las tablas y si ese paso aparece en las instrucciones de arranque.
- Desde qué carpeta se ejecuta cada comando, sobre todo si hay varios proyectos o el docker compose no está en la raíz.
- Cómo se arranca en local: comando, configuración o perfil por defecto, puertos y URLs.
- Cómo se pasan los tests, a grandes rasgos. El detalle va en la guía de pruebas.
- Qué comprobaciones se ejecutan antes de compilar o de subir un cambio (formato, estilo, cabeceras de licencia, patrones prohibidos), qué las hace fallar y con qué comando se corrigen.
- Qué ficheros son generados y no se deben editar a mano, y cómo se regeneran.
- Reglas del proyecto que no son evidentes al leer el código: ficheros que se cambian a la vez, convenciones de nombres, dependencias entre módulos.

### Resultado: `.github/copilot-instructions.md`

Este fichero se carga en todas las conversaciones y no lleva frontmatter. Secciones:

- **Qué es**
- **Stack y versiones**
- **Estructura del repositorio:** incluye las carpetas que no forman parte de la aplicación.
- **Requisitos previos**
- **Arrancar en local:** todos los pasos necesarios para que la aplicación funcione, en orden y con la carpeta desde la que se ejecuta cada uno.
- **Tests:** resumen y enlace a la guía de pruebas.
- **Antes de subir un cambio**
- **Ficheros generados**
- **Reglas no evidentes**
- **Guías por área:** enlace relativo a cada guía generada y cuándo se carga, más el enlace a `.github/commits-y-prs.md`.
- **Cómo responder en este repositorio:** copia tal cual el bloque siguiente, como última sección del documento.

```markdown
## Cómo responder en este repositorio

- Usa este documento y las guías de `.github/instructions/` como primera fuente. Si la pregunta es de un área concreta, lee su guía antes que el código. Abre otros ficheros solo si la respuesta no está en la documentación o necesitas confirmar algo.
- Responde en español y con esta estructura:
  1. **Respuesta corta:** una o dos frases.
  2. **Detalle:** los pasos en orden, con los comandos exactos y la carpeta desde la que se ejecuta cada uno, o la explicación que haga falta.
  3. **Cuidado con:** los riesgos y errores habituales que afecten a la pregunta. Omite este apartado si no hay ninguno.
  4. **Fuentes:** los documentos y ficheros del repositorio en los que te has basado.
- Si algo de lo que respondes está marcado como «Revisar» o «Decide el equipo», dilo.
```

## Fase 2: datos

### Qué buscar

- **Migraciones:** Flyway (`db/migration`), Liquibase (`changelog`), Alembic, migraciones de Django o Rails (`db/migrate`), Prisma (`schema.prisma` y `migrations/`), TypeORM, Sequelize, Entity Framework (`Migrations/`), golang-migrate.
- **Scripts SQL:** esquema, datos iniciales y scripts de inicialización (`schema.sql`, `data.sql`, `init*.sql`), y si hay una carpeta por motor de base de datos.
- **Modelo de datos:** entidades del ORM, modelos, repositorios o DAO.
- **Configuración de conexión:** URLs de datasource, perfiles por motor o por entorno, variables de entorno y pool de conexiones.
- **Bases de datos para desarrollo y tests:** servicios de base de datos en docker compose, bases en memoria (H2, SQLite), Testcontainers, fixtures, factorías, seeds y scripts que preparan datos.

### Qué averiguar

- Qué motores admite el proyecto y cuál se usa en cada entorno visible (local, tests, despliegue).
- Cómo evoluciona el esquema: con migraciones o con scripts. Si hay migraciones, con qué comando se crea una nueva y con cuál se aplican, cómo se nombran, si se pueden modificar una vez publicadas y quién las ejecuta (la aplicación al arrancar, el pipeline o una persona).
- Si el entorno levanta una base de datos vacía, qué paso crea las tablas y si ese paso está en las instrucciones de arranque.
- Si hay varios motores, qué ficheros hay que mantener sincronizados en cada cambio de esquema.
- Dónde están los datos iniciales o de ejemplo, cómo se cargan y si podrían llegar a un entorno real.
- Cómo se elige el motor y la conexión: perfiles, propiedades o nombres de variables (nunca sus valores).
- Cómo se levanta, se para y se reinicia una base de datos en local: nombre del servicio, puerto y comando.
- Convenciones del modelo de datos que se vean en el código: dónde van las entidades, nombres de tablas y columnas, claves primarias, fechas y relaciones.
- Qué más hay que cambiar en el código cuando cambia el esquema: entidades, DTO, validaciones, mapeadores, especificación de la API, datos de prueba.
- Si los tests o los scripts borran o siembran datos: sobre qué base de datos lo hacen y si es la misma que se usa en desarrollo. Mira el código de los tests y de sus fixtures, no solo la documentación.

### Resultado: `.github/instructions/base-de-datos.instructions.md`

```markdown
---
applyTo: "<rutas reales del esquema, las migraciones, los scripts SQL y la configuración de datos>"
description: "Guía de datos. Usar solo al crear o modificar el esquema, migraciones, scripts SQL o configuración de base de datos."
---
```

Secciones:

- **Qué hay aquí:** rutas y para qué sirve cada una.
- **Motores y configuración**
- **Cómo cambiar el esquema, paso a paso:** desde el cambio en el modelo hasta aplicarlo en local y en el entorno con contenedores.
- **Base de datos en local**
- **Datos de prueba y tests:** qué base de datos tocan.
- **Cuidado con:** errores habituales en esta área, qué rompen y cómo evitarlos.

## Fase 3: infraestructura

### Qué buscar

- **Contenedores:** `Dockerfile*` (en cualquier carpeta), `.dockerignore`, construcción de imágenes sin Dockerfile (buildpacks, Jib, plugins del build) y docker compose (`docker-compose*.yml`, `compose*.yaml`), estén o no en la raíz.
- **Servidores y proxies:** configuración de Nginx, Apache, Caddy o Traefik.
- **Kubernetes:** manifiestos (`k8s/`, `manifests/`, `deploy/`), charts de Helm (`Chart.yaml`, `values*.yaml`), Kustomize (`kustomization.yaml`, `overlays/`), Skaffold y Tilt.
- **Infraestructura como código:** Terraform (`*.tf`, `*.tfvars`), Bicep, CloudFormation, Pulumi, Ansible.
- **Otros despliegues:** `Procfile`, `app.yaml`, `serverless.yml` y configuración de la plataforma de destino.
- **Entorno de desarrollo:** `.devcontainer/` y scripts para crear clústeres locales (kind, minikube, k3d).
- **Observabilidad:** configuración de métricas, trazas y logs, y endpoints de salud.

### Qué averiguar

- Qué piezas se despliegan y cómo se empaqueta cada una.
- De dónde sale cada imagen que se despliega: si se construye desde este repositorio o es una imagen publicada fuera; dónde se publica y cómo se etiqueta.
- Qué entornos existen y en qué se diferencian (overlays, ficheros de valores, tfvars, ficheros `.env`).
- Cómo recibe cada pieza su configuración: variables de entorno, ficheros `.env` (y en qué carpeta deben estar), perfiles, ConfigMaps y referencias a secretos (solo nombres).
- Qué valores se fijan al construir la imagen (argumentos de build, variables que se incrustan en el frontend) y cuáles se leen al arrancar. Los primeros obligan a reconstruir la imagen.
- Qué valores dependen unos de otros (puertos, URLs, orígenes permitidos por CORS, nombres de host), de forma que cambiar uno obliga a cambiar otro.
- El contrato de ejecución: puertos, endpoints de salud y de disponibilidad, recursos, réplicas, volúmenes y dependencias de arranque.
- Qué hace de verdad el endpoint de salud: si comprueba la base de datos y otras dependencias o solo que el proceso responde.
- Qué nombres, etiquetas o selectores se usan también en otros ficheros (servicios, pipelines, monitorización), de forma que cambiarlos rompería algo.
- Cómo se reproduce el entorno en local, desde qué carpeta y cómo se reconstruye tras un cambio de código.
- Cómo se valida un cambio antes de desplegarlo, si el repositorio lo indica: `docker compose config`, `helm lint`, `kubectl --dry-run`, `terraform validate` o similares.
- Quién despliega y cómo: qué pipeline aplica estos ficheros, si hay pasos manuales o un flujo GitOps (Argo CD, Flux).

### Resultado: `.github/instructions/infraestructura.instructions.md`

```markdown
---
applyTo: "<rutas reales de Dockerfile, compose, manifiestos, IaC, configuración de servidores y devcontainer>"
description: "Guía de infraestructura. Usar solo al crear o modificar ficheros de contenedores, despliegue o infraestructura."
---
```

Secciones:

- **Qué hay aquí:** rutas y para qué sirve cada una.
- **Qué se despliega y cómo se construye**
- **Configuración y variables:** cuáles se fijan al construir y cuáles al arrancar.
- **Valores que dependen unos de otros**
- **Cómo se levanta, se valida y se despliega un cambio**
- **Cuidado con:** errores habituales en esta área, qué rompen y cómo evitarlos.

## Fase 4: pruebas e integración continua

### Qué buscar

- **Tests:** carpetas de tests (`test/`, `tests/`, `src/test/`, `__tests__/`, `e2e/`), tests junto al código (`*.test.*`, `*.spec.*`, `*Test.java`), configuración de los frameworks (JUnit, Vitest, Jest, pytest, xUnit, Playwright, Cypress), fixtures, factorías y scripts que preparan datos o liberan puertos.
- **Pipelines:** `.github/workflows/`, `.gitlab-ci.yml`, `Jenkinsfile`, `azure-pipelines.yml`, `.circleci/`, `bitbucket-pipelines.yml`, Tekton.
- **Piezas reutilizables:** workflows reutilizables, acciones propias (`.github/actions/`) y plantillas compartidas.
- **Actualización de dependencias:** Dependabot, Renovate.
- **Publicación de versiones:** semantic-release, release-please, changesets, GoReleaser, y `CHANGELOG*`.
- **Criterios de calidad:** objetivos de cobertura, estrategia de pruebas y listas de comprobación antes de un PR («definition of done») en la documentación.

### Qué averiguar

- Qué tipos de tests hay (unitarios, integración, extremo a extremo, rendimiento), qué comando ejecuta cada uno y desde qué carpeta.
- Qué necesita cada tipo para funcionar: base de datos, Docker, navegadores instalados, variables de entorno, servicios levantados.
- Si los tests arrancan sus propios servidores, en qué puertos, y si pueden convivir con el entorno de desarrollo.
- Si los tests borran o siembran datos, y en qué base de datos.
- Dónde va cada tipo de test nuevo y qué convención de nombres siguen.
- Qué objetivos de cobertura o criterios de calidad están escritos.
- Inventario de pipelines: nombre, cuándo se lanza (eventos, ramas, rutas, horarios, ejecución manual) y qué ejecuta cada paso, con los comandos exactos.
- Qué puede hacer fallar el pipeline aparte de los tests: formato, lint, cobertura mínima, análisis de seguridad, licencias.
- Qué artefactos se generan y qué pipeline despliega, a qué entorno y con qué aprobaciones.
- Qué secretos y variables usa el pipeline (solo nombres) y dónde se configuran. Si no se ve en el repositorio, márcalo como «Revisar».
- Si conviven varios sistemas de build, qué hay que mantener sincronizado entre ellos.
- **Si no hay ningún pipeline de CI, dilo claramente:** nada se comprueba automáticamente, así que indica qué hay que comprobar a mano antes de abrir un PR.

### Resultado: `.github/instructions/pruebas.instructions.md`

Genera esta guía si hay tests o pipelines, aunque falte uno de los dos.

```markdown
---
applyTo: "<rutas reales de tests, configuración de tests, scripts de pruebas y pipelines>"
description: "Guía de pruebas e integración continua. Usar solo al crear o modificar tests, su configuración o pipelines."
---
```

Secciones:

- **Tipos de tests y cómo se ejecutan:** una tabla con tipo, comando, carpeta desde la que se lanza y qué necesita.
- **Datos de prueba:** dónde se preparan y qué base de datos tocan.
- **Dónde va cada test nuevo**
- **Integración continua:** una tabla con nombre, cuándo se lanza y qué hace cada pipeline, o la indicación de que no hay CI.
- **Antes de abrir un PR:** las comprobaciones, automáticas o manuales.
- **Cuidado con:** errores habituales en esta área, qué rompen y cómo evitarlos.

## Fase 5: convenciones de contribución (commits y PRs)

### Qué buscar

- **Guías de contribución:** `CONTRIBUTING*`, la sección de contribución del README, guías o estándares de documentación, `CODE_OF_CONDUCT*`.
- **Plantillas y revisión:** `.github/PULL_REQUEST_TEMPLATE*`, `.github/ISSUE_TEMPLATE/`, `CODEOWNERS`.
- **Requisitos legales y de firma:** configuración de DCO o CLA (`dco.yml`), cabeceras de licencia, commits firmados.
- **Formato de commits:** commitlint, `.gitmessage`, hooks de commit (Husky, Lefthook, pre-commit).
- **Versiones y changelog:** `CHANGELOG*`, changesets, notas de versión, configuración de publicación de versiones.
- **Ramas:** ramas que aparecen en los disparadores de los pipelines y en la documentación.
- **Otros:** `.editorconfig`, `.gitattributes`, `.gitignore` (qué no se debe subir), configuración de etiquetas.

### Qué averiguar

- Requisitos obligatorios: firma de commits (sign-off o firma criptográfica), CLA y cabeceras de licencia.
- Formato del mensaje de commit: tipos y ámbitos, longitud, idioma. Si distintos documentos dan ejemplos en idiomas o formatos distintos, es una contradicción: márcala.
- Estrategia de ramas: rama principal, ramas que lanzan pipelines y patrones de nombres.
- Pull requests: contenido de la plantilla, revisores obligatorios, comprobaciones que deben pasar, etiquetas y enlace a tickets o historias.
- Changelog y versiones: quién los actualiza y cómo.
- Qué no se debe subir nunca: ficheros de entorno, secretos, artefactos generados.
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
- **Qué no se sube nunca**
- **Decide el equipo:** todos los huecos pendientes.

Después crea o actualiza `.vscode/settings.json` para que el generador de mensajes de commit y de descripciones de PR use este fichero. Si `settings.json` ya existe, añade estas claves sin borrar las demás. Si `.vscode/settings.json` aparece en el `.gitignore`, avisa en el resumen final: el ajuste funcionará en este equipo, pero no se compartirá con el resto del equipo al subir los cambios.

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
2. Si has trabajado con subagentes o sin ellos.
3. Las áreas para las que no has generado guía, y por qué.
4. Los avisos sobre instrucciones de IA que ya existían (`AGENTS.md`, `CLAUDE.md`, reglas de otras herramientas) y sobre `.vscode/settings.json` si está en el `.gitignore`.
5. **Qué revisar primero:** las tres afirmaciones de las que estés menos seguro, las contradicciones que hayas encontrado y la lista de huecos «Decide el equipo».
