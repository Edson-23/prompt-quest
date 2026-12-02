# Prompt Quest

Juego web en español para aprender prompting con doce misiones de Claridad, Contexto, Formato y Skills.

[Jugar Prompt Quest](https://prompt-quest.edson-rivera.workers.dev/)

## Cómo probarlo localmente

Requiere **Node.js 22 o posterior** y npm. Desde la raíz del repositorio:

```sh
npm ci
npm run dev
```

Abre la dirección HTTP que muestre Wrangler. No abras `index.html` con doble clic:
el juego usa módulos JavaScript y necesita un servidor HTTP.
Sin configuración local de Gemini, la evaluación funciona con el respaldo simulado.

Ejecuta las pruebas automatizadas en otra terminal:

```sh
npm test
```

El progreso vive solo en memoria y se pierde al recargar; no hay cuentas.

## Qué archivo leer

- [docs/GAME_DESIGN.md](docs/GAME_DESIGN.md): diseño, mecánica, criterios y arquitectura.
- [docs/CONTENT.md](docs/CONTENT.md): contenido de las doce misiones y mensajes de Epson_IA.
- [docs/VISUAL.md](docs/VISUAL.md): personaje, animaciones, pantallas y flujos.
- [docs/QA.md](docs/QA.md): prueba rápida, regresión y comprobaciones de publicación.

## Estructura del repositorio

- [index.html](index.html): estructura de las pantallas y carga de módulos y estilos.
- [styles/](styles/): estilos base, historia, misiones y escritorio.
- [js/](js/): textos, evaluación, controladores y arranque del juego.
- [assets/](assets/): tres imágenes optimizadas de Epson_IA.
- [src/](src/): Worker del servidor; no se sirve como archivo público.
- [tests/](tests/): pruebas con `node:test`, sin claves ni consumo real de Gemini.
- [docs/](docs/): diseño, contenido, visual y guía de pruebas.
- [wrangler.jsonc](wrangler.jsonc): configuración del Worker y sus assets estáticos.
- [.assetsignore](.assetsignore): lista cerrada de archivos que se publican.

## Despliegue en Cloudflare

Usa como directorio raíz el del repositorio y deja vacío el comando de compilación.
El comando de despliegue es **`npm run deploy`**.
El nombre del Worker debe coincidir con `name` en `wrangler.jsonc`: **`prompt-quest`**.
Sustituye cualquier comando anterior que suba únicamente assets por `npm run deploy`.
El proyecto utiliza un Worker con assets estáticos; `index.html` permanece en la raíz.

## Configuración de Gemini

En **Workers & Pages → prompt-quest → Settings → Variables and Secrets**, configura:

- `GEMINI_API_KEY`: tipo **Secret**.
- `GEMINI_MODEL`: tipo **texto**, con el identificador exacto del modelo compatible.

Como alternativa para cargar la clave por CLI:

```sh
npx wrangler@4 secret put GEMINI_API_KEY
```

Introduce la clave únicamente en la solicitud interactiva, nunca como argumento.
Para pruebas locales, guarda `GEMINI_API_KEY` y `GEMINI_MODEL` en `.dev.vars`,
un archivo ignorado junto a `wrangler.jsonc`; nunca lo agregues al repositorio.
No pongas claves en el código ni en la configuración versionada.

## Límites y uso

El Worker limita aproximadamente a **5 solicitudes por minuto por IP en cada ubicación**
de Cloudflare; una red compartida comparte ese límite. No es una cuota global estricta.
La página también limita los intentos de IA y conserva hasta **50 evaluaciones exitosas**
en memoria, por prompt exacto y misión. La caché desaparece al recargar.
Si se alcanza el límite o la cuota del modelo, el juego usa la evaluación simulada.

## Privacidad

Con la evaluación real activa, los prompts se envían a **Google**.
No escribas datos personales en los prompts. Antes de compartir el juego,
revisa las condiciones vigentes del modelo y del plan que utilices.

## Documentación oficial consultada

- [Assets, bindings y .assetsignore](https://developers.cloudflare.com/workers/static-assets/binding/)
- [Rutas y ejecución del Worker](https://developers.cloudflare.com/workers/static-assets/routing/worker-script/)
- [Secretos](https://developers.cloudflare.com/workers/configuration/secrets/)
- [Rate Limiting API](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)
- [Salida estructurada de Gemini](https://ai.google.dev/gemini-api/docs/structured-output)
