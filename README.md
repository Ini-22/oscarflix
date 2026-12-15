# OscarFlix 🎬

Catálogo web de películas nominadas a Mejor Película y consulta de nominados y ganadores en siete categorías principales de las ceremonias de los Premios Óscar de 2022 a 2026.

> Categorías incluidas: Mejor película, Mejor película internacional, Mejor actor, Mejor actriz, Mejor actor de reparto, Mejor actriz de reparto y Mejor dirección.

## Tecnologías

- Next.js 16 con App Router
- React 19 y TypeScript
- Server Components por defecto
- Route Handler en `app/api/peliculas/route.ts`
- Vitest para pruebas unitarias
- CSS responsive propio
- Portadas y fotos desde `covers.json` (local) con Wikipedia como respaldo

## Cómo arrancar el proyecto

Necesitas Node.js 20.9 o superior y npm.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Comandos

```bash
npm run dev       # servidor de desarrollo
npm run build     # compilación de producción
npm start         # servidor de producción
npm test          # ejecuta los tests
npm run test:watch
npm run lint
npm run covers    # completa src/lib/covers.json buscando en Wikipedia lo que falte
npm run covers -- --all   # vuelve a buscar todas las imágenes
```

## Estructura

```text
src/
  app/
    api/peliculas/route.ts  # API GET y POST
    peliculas/
      [slug]/page.tsx       # ficha dinámica
      layout.tsx            # layout anidado
    error.tsx
    loading.tsx
    not-found.tsx
    page.tsx                # portada
    layout.tsx              # layout raíz
    globals.css
  components/
    MovieCard.tsx
    AwardsSection.tsx
    MovieCatalog.tsx
    WikiImage.tsx           # portada/foto: covers.json y, si falta, Wikipedia
  lib/
    data.ts                 # catálogo local de películas
    awards.ts               # nominados y ganadores de siete categorías por edición
    movies.ts               # funciones de consulta y filtros
    covers.json             # URLs de portadas y fotos ya resueltas
    covers.ts               # búsqueda en covers.json por título/año o nombre
    wikiMatch.ts            # elige la página de Wikipedia correcta de una película
    types.ts
    *.test.ts               # tests (movies, wikiMatch, covers)
scripts/
  covers.ts                 # `npm run covers`: genera/completa covers.json
```

## Decisiones técnicas

1. **Server Components por defecto.** La portada y las fichas individuales se renderizan en servidor. La consulta inicial del catálogo también se realiza en servidor. La sección de premios usa un componente cliente para cambiar de edición y categoría sin recargar la página.
2. **Frontera cliente/servidor.** `MovieCatalog.tsx` usa `'use client'` porque necesita estado, eventos de formulario y `fetch` para aplicar filtros sin recargar la página.
3. **Ruta dinámica.** `/peliculas/[slug]` permite tener una URL individual por película. Si el slug no existe se ejecuta `notFound()`.
4. **Route Handler.** `GET /api/peliculas` devuelve el catálogo y permite filtrar con `search` y `year`. Valida los años permitidos y devuelve HTTP 400 si el año no es válido. `POST` valida el JSON y responde HTTP 501 porque el catálogo es de solo lectura.
5. **Imágenes.** `WikiImage.tsx` es componente cliente porque usa estado y efectos. Primero busca la imagen en `src/lib/covers.json` (clave `movie:Título:año` o `person:Nombre`), que se importa en el bundle y no necesita red. Si no está, o la URL falla al cargar, consulta la API de Wikipedia con una cola de 4 peticiones simultáneas y `wikiMatch.ts` para no confundir remakes (Dune 1984/2021, West Side Story 1961/2021). `npm run covers` rellena el JSON con lo que falte.
6. **Datos.** Para que el proyecto funcione sin claves ni servicios externos, los datos se guardan en `src/lib/data.ts`. Las sinopsis son descripciones editoriales breves; los datos de nominación se delimitan a Mejor Película.

## API

- `GET /api/peliculas` — devuelve las 50 películas.
- `GET /api/peliculas?year=2024` — filtra por ceremonia.
- `GET /api/peliculas?search=barbie` — busca por título, director o género.
- `GET /api/peliculas?year=2024&search=poor` — combina filtros.
- `GET /api/peliculas?year=2030` — devuelve HTTP 400.
- `POST /api/peliculas` — endpoint demostrativo de solo lectura; valida el cuerpo y devuelve HTTP 501.

## Testing

Los tests de `src/lib/movies.test.ts` comprueban:
- El número total de películas y las cinco ediciones.
- La búsqueda por slug y el caso de slug inexistente.
- Los filtros por año y búsqueda sin distinguir mayúsculas.
- El caso límite de una búsqueda sin resultados.

`src/lib/wikiMatch.test.ts` comprueba la elección de la página de Wikipedia correcta (año, director, remakes).

`src/lib/covers.test.ts` comprueba la búsqueda en `covers.json`: títulos con dos puntos (`Dune: Part Two`), tildes y apóstrofos en nombres, claves inexistentes y qué películas del catálogo no tienen imagen local.

Ejecuta `npm test`.

## Uso de IA

**Herramientas:** ChatGPT para la primera versión del proyecto y Claude (Anthropic) para revisar y ampliar la gestión de imágenes.

**Qué se hizo con IA**
- ChatGPT: propuesta de arquitectura inicial, primera versión de los componentes, organización del catálogo, borrador de la documentación y de las pruebas.
- Claude: diagnóstico de por qué `covers.json` no funcionaba, conexión de ese archivo con `WikiImage`, `src/lib/covers.ts` con sus tests y el script `scripts/covers.ts` (`npm run covers`).

**Prompts reales como referencia**
- «Crea una aplicación con Next.js App Router que tenga Server Components, una ruta dinámica y un Route Handler consumido desde la propia aplicación».
- «Por qué no funciona el covers.json» y, después, «conéctame el covers.json ya creado».

**Dónde se equivocó o faltaba información, y cómo se detectó**
- El `covers.json` no estaba en el ZIP que se pasó al agente: se detectó buscándolo en los archivos y comprobando que nada del código lo importaba. Hasta recibir el archivo real, el agente tuvo que suponer su formato; con el archivo en la mano se reescribió el lector para las claves reales (`movie:Título:año`, `person:Nombre`), incluidos los títulos que llevan `:`.
- `npm run covers` no existía: se detectó al ejecutarlo y dar `Missing script`. Se creó el script.
- Al probar el script, el agente comprobó que fallaba por no poder usar `await` en el nivel superior en un proyecto CommonJS, y lo corrigió.
- Comprobación de cobertura: un script comparó las claves del JSON con el catálogo y los nominados de `awards.ts` y detectó 8 imágenes sin cubrir (p. ej. *One Battle after Another*, *Argentina, 1985*). Siguen resolviéndose con Wikipedia en directo.

**Cómo lo verifiqué**
- El agente no pudo ejecutar `npm install`, `npm test` ni `npm run build` en su entorno, por lo que no los doy por comprobados por él. Yo los ejecuto en local antes de entregar: [COMPLETAR: resultado de `npm test` y `npm run build`, y qué probaste a mano en el navegador].
- Revisión manual de las nominadas con las páginas oficiales de la Academia (enlaces más abajo): [COMPLETAR si lo has hecho].

**Qué escribí a mano:** [COMPLETAR: partes que escribiste o modificaste tú].

## Autopsia: decisiones discutibles

1. **Datos locales frente a base de datos.** Se eligió un catálogo local (`data.ts` y `awards.ts`) para evitar depender de una API externa o de claves. Alternativa descartada: una base de datos con administración de películas. Coste: para añadir una película hay que editar código y volver a desplegar.
2. **Imágenes: `covers.json` en el cliente y Wikipedia como respaldo.** Se guardan las URLs ya resueltas para que las portadas carguen al instante y no dependan del límite de peticiones de Wikipedia (429). Alternativa descartada: buscar siempre en Wikipedia desde el navegador, como hacía la primera versión, o descargar las imágenes al proyecto. Coste: las URLs pueden quedar obsoletas si Wikipedia mueve un archivo, y el JSON añade unos 40 KB al bundle; por eso hay un respaldo en directo y el script `npm run covers` para regenerarlo.

## Fuentes de las nominaciones

Páginas oficiales de la Academia:
- https://www.oscars.org/oscars/ceremonies/2022
- https://www.oscars.org/oscars/ceremonies/2023
- https://www.oscars.org/oscars/ceremonies/2024
- https://www.oscars.org/oscars/ceremonies/2025
- https://www.oscars.org/oscars/ceremonies/2026

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. Importa el repositorio desde https://vercel.com.
3. Mantén los comandos de build predeterminados.
4. Copia la URL pública de producción y añádela aquí: `URL DE PRODUCCIÓN: pendiente de despliegue` ← sustituir por la URL real de Vercel.
