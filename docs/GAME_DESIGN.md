# Prompt Quest: documento de diseño (MVP)

Este archivo define el diseño y la mecánica. [CONTENT.md](CONTENT.md) transcribe el contenido de las doce misiones desde el código y [VISUAL.md](VISUAL.md) reúne personaje, pantallas, animaciones y flujos. Estado de referencia de esta consolidación: `5def030`; no cambia el comportamiento del juego.

## 1. Resumen

Prompt Quest es un juego web para aprender a escribir prompts y a entender cuándo conviene una agent skill. El jugador asume el rol de aprendiz en una agencia que resuelve encargos de clientes usando IA. Cada misión es un cliente con una necesidad real, y el jugador debe escribir un prompt que la resuelva. El juego evalúa el prompt con criterios claros y explica qué faltó y por qué.

## 2. Público

- Principiantes absolutos y estudiantes.
- No necesitan saber programación ni tener experiencia previa con IA.
- Deben poder jugar sin registrarse ni instalar nada.

## 3. Objetivos de aprendizaje

Al terminar el juego, el jugador debe poder:

1. Dar un rol claro a la IA.
2. Entregar contexto suficiente (quién es el cliente, qué necesita, para quién).
3. Definir un objetivo concreto y medible.
4. Pedir un formato de salida específico.
5. Poner restricciones (lo que no debe hacer o incluir).
6. Usar ejemplos para guiar la respuesta.
7. Identificar cuándo una tarea repetible merece una skill en lugar de un prompt suelto.

## 4. Idioma y estilo visual

**Idioma:** el juego se desarrolla primero completo en español. Una vez terminado y probado, se traduce al inglés. Todos los textos (encargos, pistas, criterios, retroalimentación y respuestas de referencia) se guardan separados del código para facilitar la traducción. Además, cada criterio de evaluación tiene su propia lista de palabras clave en cada idioma. Al final, el jugador podrá cambiar de idioma desde la cabecera.

**Estilo visual:** terminal oscuro con tipografía monoespaciada. La paleta y las reglas de presentación se mantienen en [VISUAL.md](VISUAL.md#identidad-visual), sin una segunda especificación de pantallas en este archivo.

## 5. Mecánica principal

1. El jugador lee el encargo del cliente.
2. Escribe su prompt en el editor de texto.
3. Pulsa "ejecutar". El juego simula la respuesta de la IA según el prompt.
4. El evaluador revisa los criterios definidos por la misión. El catálogo original tiene seis:
   - **Rol:** ¿le dice a la IA qué papel tiene?
   - **Contexto:** ¿explica quién es el cliente y su situación?
   - **Objetivo:** ¿dice qué debe producir?
   - **Formato:** ¿pide una forma de respuesta (lista, tabla, pasos)?
   - **Restricciones:** ¿menciona límites o requisitos?
   - **Ejemplo:** ¿muestra un ejemplo de lo esperado? (opcional en misiones básicas)
5. El juego muestra qué criterios se cumplieron, cuáles faltan y una explicación breve de cada falta.
6. El jugador puede editar y volver a ejecutar, o pedir una pista.
7. La misión se completa cuando se cumplen los criterios obligatorios.

La misión 1.3 añade **Audiencia**: ¿indica para quién se escribe y qué conocimientos tiene ese equipo? La lista concreta y sus obligatorios dependen de la misión; no se exige el criterio Ejemplo en 1.2 ni 1.3.

## 6. Evaluación simulada (MVP)

El respaldo simulado no usa IA. Se utiliza sin configuración de Gemini o si Gemini falla (sección 13). Funciona con reglas sencillas:

- **Detección por palabras clave y patrones.** Por ejemplo, el criterio "Rol" se cumple si el texto contiene frases como "actúa como", "eres un" o "eres una".
- **Cada misión define sus criterios obligatorios.** La misión del restaurante exige rol, objetivo y formato; contexto, restricciones y ejemplo también se evalúan como mejoras opcionales.
- **Respuesta simulada.** Si el prompt cumple los criterios, se muestra una respuesta de ejemplo predefinida para esa misión. Si no, se muestra una respuesta genérica y mala, para que el jugador vea el efecto de un prompt débil.
- **Retroalimentación educativa.** Cada criterio fallido tiene un texto fijo que explica el motivo y sugiere cómo corregirlo.

Limitaciones que debemos aceptar y comunicar al jugador:
- Un prompt correcto escrito con palabras distintas puede no ser reconocido. Para reducir este problema, cada criterio acepta varias formas de expresarlo.
- El juego no juzga la calidad creativa de la respuesta, solo la estructura del prompt.

## 7. Misiones del MVP

Una misión es un encargo de un cliente que el jugador resuelve escribiendo un prompt. Al cumplir los criterios obligatorios, se desbloquean una referencia fija y la siguiente misión. Un nivel agrupa misiones que practican la misma habilidad.

El catálogo contiene nueve misiones: Claridad (1.1–1.3), Contexto (2.1–2.3) y Formato (3.1–3.3). La primera conserva el ID técnico `menu-semanal`; las demás usan identificadores numéricos estables. Cada una declara encargo, criterios obligatorios y opcionales, tres pistas, respuesta de referencia y patrones o palabras de detección.

Consultar [CONTENT.md](CONTENT.md) para los textos y criterios concretos, sin duplicarlos aquí. La transcripción se verifica contra `CONTENT.es` y `getMissionCriteria` de `js/contenido.js`. `js/respuestas.js` solo presenta como tabla la comparación fija, sin generar una respuesta distinta.

## 8. Módulo de agent skills (fuera del MVP)

Se deja para la versión 2. La idea es que, en algunas misiones, la tarea sea repetible y el jugador deba decidir si conviene crear una skill. La skill se desbloquea como una "herramienta" al completar el nivel de Skills.

## 9. Progresión

Niveles por habilidad, en este orden:

1. Claridad
2. Contexto
3. Formato
4. Ejemplos
5. Skills
6. Flujos de trabajo

Las misiones se desbloquean en orden dentro de cada nivel. La 1.2 requiere completar 1.1 y la 1.3 requiere completar 1.2. Un nivel se desbloquea únicamente cuando se completan las tres misiones del anterior: aprobar solo 1.1 y 1.2 no habilita Contexto. Las entradas sin contenido no se pueden abrir, aunque su nivel ya esté desbloqueado. 2.2 requiere aprobar 2.1 y 2.3 requiere aprobar 2.2; Formato permanece bloqueado hasta completar las tres de Contexto. Después se habilita 3.1; completar 3.1 abre 3.2 y completar 3.2 abre 3.3. El nuevo resumen de 3.3 corresponde al examen de bases de datos. El antiguo examen de historia se conserva solo mediante su alias `resumen-examen` en el servidor por compatibilidad.

El mapa se abre desde «Mi portafolio → Mapa de niveles» y al continuar después de completar un nivel. Muestra numeración, nombre, progreso de tres misiones y estados Disponible, Completada o Bloqueado con candado y motivo visible. Las acciones bloqueadas anuncian su estado y no se activan con ratón ni teclado. Se puede retomar la misión actual sin perder el borrador, o volver a una misión completada. La cabecera muestra, por ejemplo, «Nivel 1 · Misión 1.2 de 3». La graduación completa queda reservada para terminar las nueve misiones; no se muestra prematuramente al completar Claridad.

## 10. Pantallas y flujo

Las pantallas, el personaje, las animaciones y el recorrido de misión se definen en [VISUAL.md](VISUAL.md). La presentación usa herramientas de una computadora y es secuencial en celular y laptop: leer el correo y el encargo precede a abrir la terminal. Editor y resultados son estados distintos de esa terminal.

La presentación de resultados no altera la aprobación, los datos de las misiones ni el respaldo descritos en las secciones 6, 7 y 13. La graduación se abre al aprobar la novena misión y permite revisar el portafolio final.

## 11. Tecnología

- **Frontend:** `index.html` contiene la estructura de pantallas; `styles/` separa base, historia, misiones y escritorio; `js/` separa contenido, evaluación, historia, misiones, portafolio y arranque mediante módulos ES. Sin frameworks ni pasos de compilación. El desarrollo requiere servir por HTTP con `npx wrangler dev`, no abrir `file://`.
- **Backend:** un Worker de módulo ES en `src/index.js`. Su manejador `fetch(request, env)` atiende `POST /api/evaluar` y delega las demás rutas a `env.ASSETS.fetch(request)`.
- **Hosting:** Cloudflare Workers con assets estáticos, conectado al repositorio de GitHub. `wrangler.jsonc` declara el servidor y sirve la raíz como assets; `.assetsignore` permite publicar `index.html`, las hojas CSS de `styles/`, los módulos de `js/` y los tres cuadros optimizados del personaje. Las rutas `/api/*` invocan primero el Worker. El despliegue usa `npm run deploy` (Wrangler 4 como dependencia de desarrollo), sin compilación.
- **Proveedor de IA:** Google Gemini (Google AI Studio). El nombre exacto de un modelo compatible con `generateContent` y salida JSON debe copiarse desde AI Studio a la variable `GEMINI_MODEL`, porque cambia con el tiempo. Revisar su disponibilidad y cuota gratuita en la cuenta.
- **Respaldo:** la evaluación simulada por reglas, que corre en el navegador cuando Gemini falla o se agota la cuota.
- **Secretos:** la clave de Gemini se guarda como variable de entorno en el panel de Cloudflare, con el nombre `GEMINI_API_KEY`. Nunca se escribe en el código ni se sube a GitHub.
- Progreso guardado solo en memoria durante la sesión. No usar `localStorage` ni `sessionStorage`.

Estructura de archivos del proyecto:

```
prompt-quest/
├── index.html              (estructura de pantallas)
├── styles/                 (base.css, historia.css, misiones.css, escritorio.css)
├── js/                     (contenido.js, evaluacion.js, historia.js, misiones.js, mapa.js, portafolio.js, respuestas.js, app.js)
├── assets/                 (solo los tres PNG optimizados de Epson_IA)
├── src/index.js            (Worker: evaluación y acceso a ASSETS)
├── tests/                  (node:test, sin claves ni llamadas reales)
├── docs/
│   ├── GAME_DESIGN.md      (diseño, mecánica y arquitectura)
│   ├── CONTENT.md          (catálogo exacto de las nueve misiones)
│   └── VISUAL.md           (personaje, pantallas y flujos)
├── package.json            (npm test, npm run dev, npm run deploy)
├── package-lock.json       (instalación reproducible con npm ci)
├── wrangler.jsonc
├── .assetsignore           (solo HTML, CSS, módulos del cliente y tres PNG públicos)
├── .gitignore
└── README.md
```

## 12. Alcance del MVP

Estado de la implementación: Claridad, Contexto y Formato contienen tres misiones completas cada uno con progresión en memoria, pistas, Gemini y respaldo. Al aprobar la novena se abre automáticamente la graduación con las nueve piezas del portafolio; volver a los encargos permite consultar el último resultado y reabrir el cierre.

Incluye:
- Nueve misiones, tres por nivel, con un mapa de Claridad, Contexto y Formato.
- Evaluación simulada con criterios propios de cada misión.
- Pistas y retroalimentación.
- Respuestas simuladas de referencia.
- Evaluación con Gemini (IA real) y respaldo con evaluación simulada.

No incluye:
- Módulo de agent skills.
- Cuentas de usuario o guardado permanente.
- Otros estilos de interfaz; se conserva la terminal con el personaje en pixel art.

## 13. Evaluación con IA real y respaldo

La evaluación tiene dos caminos. El camino principal usa Gemini y el respaldo usa la evaluación simulada.

Flujo cuando el jugador pulsa "ejecutar":

1. El navegador envía a `/api/evaluar` el prompt del jugador y los datos de la misión (encargo y criterios obligatorios). Nunca envía la clave.
2. El Worker `src/index.js` valida el prompt (no vacío y máximo 1500 caracteres), reconoce la misión por su identificador y usa su propio encargo y criterios de confianza. Arma las instrucciones para Gemini y llama a la API con `env.GEMINI_API_KEY` y el modelo de `env.GEMINI_MODEL`.
3. Gemini responde con un JSON: `{"criterios": {"rol": true, "contexto": false, ...}, "retroalimentacion": "texto corto en español", "comentarios": {"rol": "explicación por criterio", ...}}`. El Worker valida los booleanos y comentarios declarados por su misión de confianza. 1.1 conserva su contrato original de seis criterios; 1.2 usa cinco y 1.3 incluye Audiencia entre sus seis. 2.2 y 2.3 declaran cinco criterios y sus definiciones de confianza, incluido el dato concreto que debe señalarse cuando falta contexto. Solo se amplían el catálogo y el contrato autorizado; proveedor, llamada, límites y respaldo se conservan.
4. La función devuelve ese JSON al navegador, que muestra los criterios con ✓ o ✗ y la retroalimentación.
5. Si la función responde con error, si se agota la cuota de Gemini o si pasan más de unos segundos sin respuesta, el navegador ejecuta la evaluación simulada por reglas y muestra un aviso discreto como "evaluación sin IA por hoy".

Detalles para el proveedor y el hosting:
- Llamada a Gemini: `POST https://generativelanguage.googleapis.com/v1beta/models/{MODELO}:generateContent`, con la clave en el encabezado `x-goog-api-key`. Para pedir JSON se usa `generationConfig: { responseMimeType: "application/json" }`.
- Los límites por minuto y por día cambian. Se revisan en la página de límites de AI Studio, no en este documento.
- Los assets se sirven primero salvo en `/api/*`; el navegador vuelve a las reglas si el endpoint falla o no responde. No se utiliza la configuración de Pages ni su función `onRequestPost`.
- Antes de publicar, revisar las condiciones de privacidad del plan gratuito de Gemini, porque puede usar los datos enviados para mejorar productos.

Límites de uso para proteger la cuota:
- Máximo de 5 intentos de IA por minuto en la página. En el servidor, binding `EVALUATION_LIMITER` con límite aproximado de 5 solicitudes por IP y ubicación de Cloudflare cada 60 segundos. No es un límite global estricto; una red compartida comparte el límite.
- Caché de hasta 50 evaluaciones exitosas por prompt exacto y misión, solo en memoria del navegador. No se guarda en almacenamiento persistente y se pierde al recargar.
- Tiempo máximo de espera: 7 segundos en el Worker y 9 en el navegador. Los errores de proveedor, cuota, configuración o respuesta inválida activan el respaldo.

## 14. Instrucciones para Claude o Codex

Al empezar a construir:

1. Lee este documento completo antes de escribir código.
2. Construye primero la pantalla y la estructura de datos de una sola misión.
3. Implementa la evaluación con los seis criterios y prueba con prompts buenos y malos.
4. Agrega las otras dos misiones solo después de que la primera funcione.
5. Mantén los textos del juego en español, con oraciones en mayúscula inicial y sin signos de admiración.
6. No uses `localStorage` ni `sessionStorage`.
7. Mantén la evaluación simulada independiente del DOM en `js/evaluacion.js`. Debe funcionar sin conexión al proveedor ni clave; sirve el juego por HTTP para cargar sus módulos.
8. Después crea `src/index.js` como Worker con `export default { fetch(request, env) }`, que llama a Gemini usando `env.GEMINI_API_KEY` para `POST /api/evaluar`. Mantén `index.html` en la raíz y configura el binding `ASSETS` en `wrangler.jsonc`.
9. Nunca pongas la clave de Gemini en `index.html` ni en ningún archivo del repositorio.
10. En el navegador, llama a `/api/evaluar`. Si falla, usa la evaluación simulada sin mostrar errores técnicos al jugador.
11. Valida el prompt en la función: no vacío y máximo 1500 caracteres.
12. Mantén el nombre del modelo de Gemini en una sola constante para poder cambiarlo fácilmente.
13. Textos de la interfaz en español, con el sistema preparado para traducirlos después al inglés.

## 15. Preguntas abiertas

- ¿El nombre "Prompt Quest" se queda o prefieres otro?
- ¿Quieres que el juego sea en español únicamente o también en inglés desde el inicio?
- ¿Cuántas misiones te gustaría tener en la primera versión pública?

## 16. Presentación e incentivos implementados

La entrada sigue portada → bienvenida de Epson_IA → encargos. Epson_IA es el personaje de bienvenida y guía de pistas; cada cliente tiene su propia voz y una reacción al completar su encargo. No se reemplaza el encargo aprobado del restaurante.

Una barra representa la reputación mediante misiones completadas. El portafolio conserva en memoria el último prompt aprobado por misión y su respuesta de referencia fija; los intentos fallidos no lo modifican. Al finalizar cada nivel se vuelve al mapa con el siguiente nivel desbloqueado; la graduación final requiere las nueve misiones. No se añaden cuentas, almacenamiento persistente ni cambios en la evaluación.


## 17. Documentación y mantenimiento

- [CONTENT.md](CONTENT.md): contenido y detección de las nueve misiones, verificados contra el código del estado de referencia.
- [VISUAL.md](VISUAL.md): personaje, recursos, animaciones, pantallas y flujos de celular y laptop, consolidados en una sola versión.
- [README.md](../README.md): descripción, arranque y enlaces de lectura.

Las especificaciones y revisiones anteriores se conservan en el historial de Git de `5def030`, no como fuentes activas paralelas. Las pruebas que antes leían los documentos de nivel comparan ahora [CONTENT.md](CONTENT.md) con los módulos reales. Los textos ejecutados permanecen en `CONTENT.es`; el servidor sigue usando su catálogo de confianza. Esta reorganización no modifica código del juego, evaluación ni configuración de publicación.

## Extensión vigente: nivel 4 · Skills

Los niveles 1 a 3 conservan sus nueve misiones. Al aprobar 3.3 se muestran, en orden, felicitación de Epson_IA, graduación con nueve trabajos, bienvenida a Skills y mapa. El nivel 4 queda disponible después de esa secuencia. La graduación no se repite al aprobar 4.x ni al repetir 3.3. Esta extensión prevalece sobre cualquier referencia anterior a la graduación como fin de todo el juego.

4.1 («¿Prompt o skill?») es una decisión local: aprobar exige acertar las tres situaciones. No usa criterios de texto, Gemini, caché ni cuota del servidor. Cada situación explica el acierto o el fallo; las pistas solo están disponibles después de fallar. 4.2 se desbloquea al aprobar 4.1, y 4.3 después de 4.2.

4.2 y 4.3 usan el mismo evaluador con sus criterios propios; los opcionales no bloquean la aprobación. En 4.3, las reglas comprueban el archivo entregado: encabezado delimitado con `name` y `description`, pasos numerados, y ejemplo de entrada y resultado. La retroalimentación distingue las partes faltantes. Sus detalles, palabras de detección y referencias están en [CONTENT.md](CONTENT.md).

El servidor solo amplía su catálogo de confianza con 4.2 y 4.3. El proveedor Gemini, la petición, los límites y el respaldo conservan su funcionamiento. Las herramientas aprobadas y su contenido completo se añaden al portafolio; no se ejecutan ni reutilizan automáticamente. Todo el progreso sigue en memoria.
