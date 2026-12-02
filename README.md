# Prompt Quest

Juego web en español para aprender prompting mediante nueve encargos, agrupados en Claridad, Contexto y Formato. Incluye pistas, evaluación con Gemini con respaldo por reglas y un portafolio final. El progreso vive solo en memoria y se pierde al recargar; no hay cuentas.

[Jugar Prompt Quest](https://prompt-quest.edson-rivera.workers.dev/)

## Cómo probarlo

Requiere Node.js 22 o posterior. Desde la carpeta del repositorio:

```sh
npm ci
npm run dev
```

Abre la dirección HTTP que muestre Wrangler. No abras `index.html` con doble clic: el juego usa módulos JavaScript. Sin configuración local de Gemini funciona el respaldo simulado. Para ejecutar las pruebas:

```sh
npm test
```

No guardes ni subas claves al repositorio. La configuración de Gemini y los límites existentes se explican en el documento de diseño; esta reorganización no los modifica.

## Qué archivo leer

- [Diseño y mecánica](docs/GAME_DESIGN.md): concepto, progresión, evaluación, arquitectura y publicación.
- [Contenido](docs/CONTENT.md): encargos, criterios, pistas, referencias y detección de las nueve misiones.
- [Visual](docs/VISUAL.md): Epson_IA, animaciones, pantallas y flujos de celular y laptop.

Los tres documentos describen el estado de referencia `5def030`. El juego sigue leyendo sus módulos de `js/` y `styles/`, no los documentos. `docs/`, `tests/`, `src/` y `.agents/` permanecen fuera de los assets públicos.
