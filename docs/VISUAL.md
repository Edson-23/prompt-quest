# Presentación y flujos de Prompt Quest

Estado de referencia: `5def030`. Este documento consolida la presentación vigente de ONBOARDING.txt, MISION_FLUJO.txt y LAPTOP_FLUJO.txt, contrastada con HTML, CSS y controladores. Se describen una sola vez los elementos compartidos y después las diferencias entre celular y laptop. Las propuestas antiguas de columnas simultáneas y hoja de resultados ya no forman parte del flujo.

Consultar [GAME_DESIGN.md](GAME_DESIGN.md) para concepto, mecánica y arquitectura, y [CONTENT.md](CONTENT.md) para los encargos, criterios, pistas y referencias exactos. Este documento no cambia los textos ejecutados por el juego.

## Identidad visual

Estética de terminal y computadora de trabajo: tipografía monoespaciada, bordes discretos, ventanas y burbujas de conversación. Cada cliente conserva su voz; Epson_IA da la bienvenida y firma las pistas. No hay cuentas ni sonido automático.

| Uso | Color |
| --- | --- |
| Fondo general | `#0d1117` |
| Terminal | `#010409` |
| Barras de ventana y sistema | `#161b22` |
| Bordes | `#30363d` |
| Texto | `#c9d1d9` |
| Éxito, acción principal y cursor | `#7ee787` |
| Error | `#f85149` |
| Pistas, avisos y resumen | `#e3b341` |
| Títulos y cliente | `#79c0ff` |

Los símbolos ✓ y ✗ y los textos comunican el estado además del color. El área de misión usa `100dvh`; el contenido largo tiene scroll interno. El mapa y el portafolio pueden desplazarse como pantallas de historia. Los controles móviles miden al menos 44 px y el editor tiene letra de 16 px o más. Los controles compactos de las ventanas de laptop tienen un mínimo de 24 px.

## Epson_IA

Mapache en pixel art con contorno cian, chaleco azul, lentes de color y fondo de cuadrícula neón azul y morado. El chaleco dice exactamente «Epson_IA», con guion bajo. Los tres cuadros conservan estilo, colores, encuadre y posición; solo cambian el brazo o los párpados.

| Archivo en assets/ | Estado | Tamaño | Peso |
| --- | --- | --- | --- |
| epson_ia_mapache.png | Saludo con la mano arriba | 480 × 268 px | 254 019 B |
| epson_ia_mano_abajo.png | Reposo con la mano abajo | 480 × 268 px | 262 550 B |
| epson_ia_ojos_cerrados.png | Parpadeo, con la mano abajo | 480 × 268 px | 274 778 B |

La imagen aparece centrada sobre los mensajes, sin recorte ni recoloración, con marco verde. Su ancho máximo es 200 px en celular y 240 px desde 768 px. Portada y bienvenida usan un contenedor de hasta 480 px. Los originales quedan fuera del repositorio, en la carpeta local hermana `prompt-quest-originales`; el juego utiliza únicamente los PNG optimizados.

La creación histórica usó edición por referencia: corregir el chaleco en el saludo, bajar solo el brazo para reposo y cerrar solo los ojos para parpadeo. Se normalizaron los cuadros al mismo lienzo, se redujeron con vecino más cercano y se recomprimieron los PNG sin pérdida adicional. Las diferencias de un píxel entre originales no alteran las dimensiones web.

### Animación y respaldo

- Los tres cuadros se precargan al abrir la portada; los mensajes no esperan a las imágenes.
- El reposo tiene la mano abajo. Cada mensaje nuevo inicia un saludo de unos 800 ms y después vuelve al reposo.
- El parpadeo dura unos 150 ms y ocurre cada 3–5 segundos de reposo.
- Cambia el archivo de imagen; no se deforman ni animan sus píxeles con CSS.
- El avance de los mensajes es independiente de los temporizadores. Al ocultar la pestaña o salir de la bienvenida se detienen los cambios automáticos.
- Con `prefers-reduced-motion`, se mantiene solo el reposo, sin parpadeos ni saludos automáticos. Las transiciones de interfaz también respetan esa preferencia.
- Si un cuadro falla, se utiliza reposo. Si el reposo falla, el módulo de historia contiene una copia de emergencia de 160 × 89 px; si tampoco puede mostrarse, se oculta la imagen y la conversación sigue disponible sin errores visibles.

## Portada y bienvenida

La portada presenta «AGENCIA DE IA», el título «PROMPT QUEST» en verde y un único botón principal, «Empezar mi primer día», situado al pie en celular. No muestra editor, inicio de sesión ni registro. La frase de portada se transcribe desde el código más abajo.

El botón abre «Tu primer día». Epson_IA aparece encima de la conversación. La bienvenida tiene tres mensajes, indicador «Bienvenida · 1 de 3» y barra de progreso. «Atrás» está deshabilitado al inicio; «Siguiente» avanza y el último botón cambia a «Empezar la prueba». Este último detiene la animación y abre la primera misión. Los mensajes exactos están al final de esta sección.

**Frase de portada en 5def030:**

> Tu primer día en una agencia de IA. Tres clientes. ¿Les darás lo que necesitan?

La mención «Tres clientes» permanece en el código de referencia aunque ya existen nueve misiones; se registra la diferencia sin corregir el juego. Las primeras versiones de la especificación también tenían otra frase de portada y mensajes de bienvenida más largos; no se presentan como textos vigentes.

**Mensajes de bienvenida en 5def030:**

1. Bienvenido al equipo. Aquí resolvemos encargos de clientes que necesitan una respuesta útil.
2. Tu trabajo: escribir instrucciones claras para que la IA ayude a cada cliente.
3. Primero, una prueba sencilla. Si la pasas, te presento al siguiente cliente.

## Elementos compartidos de la misión

El orden es recibir correo → abrirlo → leer el encargo → «Iniciar prompt» → escribir → ejecutar → consultar resultados. Ninguna terminal se abre antes de su paso. El editor y los resultados ocupan estados distintos de la misma terminal; no se muestran como dos paneles simultáneos.

### Correo y conversación

La bandeja tiene título «Correo», indicador «1 nuevo», el encargo resaltado con borde azul y una nota de Epson_IA de solo lectura: «Hay un cliente esperando». El cliente presenta su encargo en una burbuja. Epson_IA añade «Cuando estés listo, abre la terminal»; las pistas se reservan para los resultados de la terminal. El único botón de avance del encargo es «Iniciar prompt», además de los controles de navegación o cierre de la ventana.

El mensaje de Epson_IA se revela tras unos 600 ms. Tocar la conversación o pulsar Enter/Espacio permite mostrarlo inmediatamente; la animación no bloquea el avance. Los encargos y pistas se consultan en [CONTENT.md](CONTENT.md), sin repetirlos aquí.

### Terminal y resultados

- Barra «terminal» y número de misión; contexto en gris con `$ para:` y `$ encargo:`.
- Entrada con prefijo `>`, textarea real de unas seis líneas y altura acotada, cursor verde y contador de hasta 1500 caracteres.
- «Ejecutar» queda fuera del área de scroll. Durante la evaluación aparece `$ evaluando…`, sin bloquear toda la pantalla.
- El resultado sustituye al editor y conserva el prompt enviado: `$ resultados`, resumen amarillo `cumplidos / total`, criterios con ✓ o ✗ y comentarios de los faltantes. El total depende de la misión.
- «Volver a intentar» recupera el prompt anterior. «Pedir pista» agrega un mensaje de Epson_IA; hay tres pistas por misión y un contador compartido.
- Los resultados nuevos reemplazan a los anteriores; el historial de prompts permanece en la terminal durante la sesión. La respuesta de referencia se desbloquea al aprobar los obligatorios.
- La comparación de 3.1 usa una tabla semántica con encabezados de fila y columna y región de scroll accesible por teclado. En celular se desplaza horizontalmente dentro de la tabla; la página no se ensancha. Esa presentación también se utiliza en el portafolio.
- Si Gemini no responde, se muestran los resultados por reglas y el aviso «Evaluación sin IA por ahora», sin detalles técnicos del proveedor. Esta presentación no modifica la decisión de evaluación.

## Celular: menos de 768 px

En la misión 1.1, el recorrido es:

1. **Notificación:** baja desde arriba durante unos 400 ms. Muestra «Correo · 1 nuevo», remitente, asunto y «toca la notificación». Al tocarla, sale hacia arriba en unos 180 ms y abre la bandeja.
2. **Bandeja:** tocar el correo del restaurante abre su ficha.
3. **Ficha:** círculo con iniciales «LE», nombre del restaurante, «Te escribió un encargo» y «toca para leer el encargo». La barra incluye regreso y etiqueta «Cliente».
4. **Encargo:** tocar la ficha abre la conversación descrita arriba. No hay «Pedir pista» en esta etapa.
5. **Terminal:** «Iniciar prompt» abre el textarea; ejecutar cambia al estado de resultados.

Las misiones siguientes entran por bandeja y conversación, conservando el comportamiento existente. Se ve una etapa a la vez. La cabecera móvil muestra la misión, «Mi portafolio», nivel/numeración y reputación. El scroll de resultados y conversación queda dentro del área correspondiente, con los botones de acción visibles.

## Laptop: desde 768 px

La media query `min-width:768px` activa el escritorio; por debajo se mantiene el flujo móvil.

1. **Escritorio:** notificación arriba a la derecha y ninguna ventana abierta todavía. La barra inferior de 28 px muestra misión activa, accesos Correo/Terminal y «Mi portafolio».
2. **Correo:** tocar la notificación abre la ventana centrada con la lista. Tocar el encargo reemplaza la lista por la conversación en esa misma ventana; no hay ficha «LE» separada.
3. **Terminal:** «Iniciar prompt» abre la terminal encima de Correo. El correo permanece detrás con opacidad 0.5; solo una ventana está activa. Los accesos de la barra o tocar otra ventana la traen al frente.
4. **Cierre:** la X de la terminal recupera Correo en el mismo punto. Cerrar las ventanas pendientes devuelve la notificación; si la misión ya se completó, se ofrece continuar sin un correo nuevo ficticio.

Las ventanas tienen barras de título y bordes, ancho máximo de 60 % (con tope de 800 px en los estilos) y alto mínimo de 300 px. Se arrastran por su barra sin salir del escritorio; también se mueven con flechas, y Mayús aumenta el paso. La aparición usa escala de 0.96 a 1 y opacidad en unos 200 ms, desactivada con movimiento reducido. La conversación, editor y resultados comparten el contenido definido antes; no se usa una composición inicial de correo y terminal abiertos al mismo tiempo.

## Mapa, portafolio y graduación

El mapa se abre desde «Mi portafolio → Mapa de niveles» y al continuar después de terminar un nivel. Cada nivel tiene tres entradas, progreso `completadas / 3` y botones con número y título. Los estados son Disponible, ✓ Completada o 🔒 Bloqueado; la misión actual se destaca con borde azul y `aria-current="step"`. Una misión bloqueada anuncia su estado, muestra un motivo y no se activa con ratón ni teclado. «Volver» recupera la pantalla desde la que se abrió. Las reglas de desbloqueo están en [GAME_DESIGN.md](GAME_DESIGN.md).

«Mi portafolio» permite revisar los trabajos aprobados sin salir de la sesión. Cada pieza es un desplegable con título y puntuación, cliente, prompt aprobado y referencia fija. Se pueden revisar las nueve piezas; los intentos fallidos no sustituyen trabajos aprobados ni crean duplicados.

Al aprobar la novena misión aparece primero la felicitación de Epson_IA (texto en [CONTENT.md](CONTENT.md)). Un toque en la burbuja o en «Continuar» abre «Tu primer día, completado», con las nueve piezas y el mensaje de graduación:

> Nueve misiones completadas. Ya sabes dar instrucciones con intención. Bienvenido al equipo.

No aparece antes de completar las nueve y se muestra una sola vez por sesión. Su botón «Continuar» abre la bienvenida a Skills de Epson_IA (texto en [CONTENT.md](CONTENT.md)); otro toque abre el mapa con el nivel 4 disponible. Aprobar misiones de Skills no repite la graduación. El progreso, los borradores, el historial y el portafolio viven solo en memoria y se pierden al recargar.

## Comprobaciones de presentación

Tamaños de referencia: 390 × 844 y 1366 × 768; las especificaciones también contemplaban 360 × 740 y 1440 × 900. Revisar orden de ventanas, controles visibles, scroll interno, tabla sin desbordamiento de página, pistas completas, foco y movimiento reducido. Los resultados históricos de 45, 46 o 50 pruebas no describen la batería de `5def030` (97 pruebas). Esta consolidación no constituye una nueva prueba en teléfono físico.

## Procedencia y alcance

Se fusionan los detalles vigentes de ONBOARDING.txt, MISION_FLUJO.txt y LAPTOP_FLUJO.txt existentes en `5def030`. Sus registros de implementación y las revisiones antiguas siguen disponibles en el historial de Git, en vez de mantenerse como fuentes paralelas. No se trasladan como requisitos nuevos sus órdenes de implementación ya terminadas, sonidos opcionales sin implementar, animaciones solo propuestas ni diseños anteriores de columnas y hoja inferior.

Fuentes ejecutables: [index.html](../index.html), [historia.js](../js/historia.js), [misiones.js](../js/misiones.js), [mapa.js](../js/mapa.js), [portafolio.js](../js/portafolio.js), [respuestas.js](../js/respuestas.js) y [styles/](../styles/).

## Nivel 4 · Skills

La terminal conserva el mismo marco, navegación, colores y acciones en celular y laptop. En 4.1, el editor de texto se sustituye por tres grupos de opciones nativas, uno por situación. Seleccionar una opción no ejecuta la evaluación: se usa «ejecutar». Cada resultado muestra la explicación al acertar o fallar. Las pistas se habilitan después de un fallo; la referencia se desbloquea al acertar las tres. Esta misión no llama al servidor.

4.2 usa el editor existente para escribir la descripción. 4.3 lo usa para el archivo SKILL.md completo. Los archivos de referencia y del portafolio tienen scroll interno horizontal y vertical, con foco de teclado; no ensanchan la página. Las nuevas piezas se identifican como «Herramienta» y conservan todo el contenido aprobado, sin ejecutarlo ni aplicarlo a otras misiones.

Los dos mensajes de transición reutilizan las burbujas de Epson_IA y el estilo de bienvenida. Son botones accesibles mediante toque, clic, Enter o espacio, con «Continuar» como alternativa. Al cambiar de pantalla, el foco pasa a su encabezado. Sus textos se mantienen únicamente en [CONTENT.md](CONTENT.md).
