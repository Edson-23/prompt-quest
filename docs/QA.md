# QA de Prompt Quest

Prueba rápida manual del juego de nueve misiones, basada en el estado funcional `5def030`. Esta guía propone comprobaciones; no afirma que se hayan ejecutado en una revisión nueva. Registra resultados y diferencias al usarla.

Los tiempos, animaciones y comportamiento de ventanas se mantienen en [VISUAL.md](VISUAL.md). Las reglas de calificación están en [GAME_DESIGN.md](GAME_DESIGN.md) y el catálogo de misiones en [CONTENT.md](CONTENT.md).

1. **Preparación y registro**

   Sigue [el arranque local del README](../README.md#cómo-probarlo-localmente) o abre [la versión publicada](https://prompt-quest.edson-rivera.workers.dev/). Registra navegador, tamaño, revisión probada, modo de evaluación y cualquier diferencia. Repite el recorrido en 390 × 844 y 1366 × 768; comprueba también el cambio de distribución desde 768 px.

   Para el pase simulado, inicia el Worker local sin configuración de Gemini. Para el pase con IA, usa la configuración existente descrita en [README](../README.md#configuración-de-gemini). Entre lotes de cinco solicitudes reales espera al menos 60 segundos: si se activa el respaldo por límite, ese intento no cuenta como verificación con Gemini. No cambies el código ni guardes secretos en los documentos.

   Los resultados indicados abajo son referencias reproducibles para el modo simulado. Con Gemini revisa los criterios obligatorios y el motivo de aprobación; sus comentarios y puntuaciones opcionales pueden variar. El progreso se mantiene durante la sesión: no recargues entre misiones.

2. **Recorrido completo en celular**

   En 390 × 844, abre la portada y pulsa «Empezar mi primer día». Recorre la bienvenida hasta «Empezar la prueba». En 1.1 toca la notificación → correo → ficha «LE» → encargo → «Iniciar prompt». Debe abrirse el editor; ejecutar cambia a resultados, sin mostrar editor y resultado a la vez. El recorrido termina en graduación al completar el paso 14.

   Prueba primero el caso vacío del paso 4; después ejecuta este prompt para completar 1.1 y continuar a 1.2:

   ```text
   Actúa como chef del restaurante La Esquina. Crea un menú de 7 días económico y sin gluten en una tabla. Por ejemplo: lunes, arroz.
   ```

   Esperado por reglas: 6/6, referencia desbloqueada y acceso a 1.2. En las misiones siguientes se conserva su entrada por bandeja y conversación. Los detalles de pantallas, animaciones y tiempos están en [VISUAL: celular](VISUAL.md#celular-menos-de-768-px) y [VISUAL: portada y bienvenida](VISUAL.md#portada-y-bienvenida).

3. **Recorrido en laptop**

   En otra sesión, repite la prueba con 1366 × 768 y confirma la distribución desde 768 px. Deben verse el escritorio y la barra inferior. El orden es notificación → Correo → encargo dentro de Correo → «Iniciar prompt» → terminal; ninguna ventana debe abrirse antes de su paso. Ejecuta los mismos casos y completa las nueve misiones.

   Comprueba ventanas, cambio de foco, cierres, movimiento y regreso al correo según [VISUAL: laptop](VISUAL.md#laptop-desde-768-px). Las duraciones y el comportamiento detallado permanecen allí, sin otra especificación en esta guía.

4. **Caso vacío y procedimiento común por misión**

   En **cada misión de los pasos 5, 6 y 8–12**, borra el editor y pulsa «Ejecutar». Debe aparecer «Escribe un prompt antes de ejecutarlo.», conservar el foco en el editor y no enviarse ninguna solicitud a Gemini ni desbloquearse una misión o pieza. El mismo resultado se espera si solo escribes espacios.

   Después ejecuta el prompt flojo del caso, revisa los criterios faltantes y pide una pista. Pulsa «Volver a intentar»: el texto anterior debe conservarse. Sustitúyelo por el prompt bueno, ejecuta y revisa la referencia y la pieza del portafolio.

   La explicación de **cómo se califican** los criterios está en [GAME_DESIGN, secciones 5, 6 y 13](GAME_DESIGN.md); esta guía solo enumera entradas y resultados observables. Los textos oficiales por misión están en [CONTENT.md](CONTENT.md).

5. **1.2 · Resumen para el gerente**

   **Vacío:** realiza el paso 4.

   **Prompt flojo:**

   ```text
   Ayúdame.
   ```

   Esperado por reglas: **0/5, no aprobado**. Debe señalar Rol, Objetivo y Formato como obligatorios faltantes; no debe desbloquear 1.3.

   **Prompt bueno:**

   ```text
   Actúa como analista de ventas. Prepara un resumen para la reunión del lunes con el director, en tres puntos: qué pasó, por qué y qué hacer. Usa solo con los datos del trimestre y no inventes cifras.
   ```

   Esperado por reglas: **5/5, aprobado**. Los obligatorios deben marcarse ✓ y debe mostrarse la referencia de la misión correcta.

6. **1.3 · Explicar un error a otro equipo**

   **Vacío:** realiza el paso 4.

   **Prompt flojo:**

   ```text
   Hola.
   ```

   Esperado por reglas: **0/6, no aprobado**. Deben faltar Rol, Audiencia, Objetivo y Formato. El nivel 2 debe seguir bloqueado.

   **Prompt bueno:**

   ```text
   Actúa como redactor técnico. Explica para el equipo de ventas qué pasó con los pagos con tarjeta desde ayer a las 3 p. m., el impacto y el siguiente paso. Organiza tres secciones con títulos, sin jerga.
   ```

   Esperado por reglas: **6/6, aprobado**. Los obligatorios deben marcarse ✓ y debe mostrarse la referencia de la misión correcta.

7. **Entrada al nivel 2 y misión 2.1**

   Tras aprobar las tres misiones de Claridad, continúa al mapa y abre 2.1. Ejecuta:

   ```text
   Actúa como agente de atención al cliente. Contexto: somos una tienda de ropa en línea y llegan muchos correos de clientes preguntando por sus envíos y las devoluciones de sus pedidos. Redacta una respuesta a esas consultas en formato de correo con saludo y despedida. Máximo 80 palabras, tono amable; no inventes plazos ni condiciones, no prometas devoluciones y pide el número de pedido para revisar el caso. Por ejemplo: Gracias por escribirnos; revisaremos tu pedido.
   ```

   Debe aprobar los obligatorios Rol, Contexto y Restricciones y permitir abrir 2.2. El ejemplo completo obtiene 6/6 por reglas. Antes de aprobar 2.1, 2.2 debe permanecer bloqueada. La misión 2.1 conserva el título «Correos de una tienda de ropa».

8. **2.2 · Política de devoluciones**

   **Vacío:** realiza el paso 4.

   **Prompt flojo:**

   ```text
   Ayúdame.
   ```

   Esperado por reglas: **0/5, no aprobado**. Deben faltar Contexto, Restricciones y Objetivo. El comentario de contexto debe señalar los datos del caso: política de 30 días, compra hace 40 días, sistema de 45 días y error de configuración.

   **Prompt bueno:**

   ```text
   Actúa como agente de atención al cliente. La política de devoluciones es de 30 días; la clienta compró hace 40 días y el sistema muestra 45 días por un error de configuración. Redacta una respuesta para la clienta y una nota interna, en dos bloques por separado. Usa solo con los datos de la política, no inventes excepciones ni uses otros plazos.
   ```

   Esperado por reglas: **5/5, aprobado**. Los obligatorios deben marcarse ✓ y debe mostrarse la referencia de la misión correcta. Como prueba adicional de contexto, elimina solo «la clienta compró hace 40 días y »: debe fallar Contexto e indicar que falta la antigüedad de la compra.

9. **2.3 · Caso de soporte técnico**

   **Vacío:** realiza el paso 4.

   **Prompt flojo:**

   ```text
   Arregla esto.
   ```

   Esperado por reglas: **0/5, no aprobado**. Deben faltar Contexto, Restricciones, Objetivo y Formato. Contexto debe mencionar datos ausentes, como el acceso al router y al servidor de impresión, además de los síntomas.

   **Prompt bueno:**

   ```text
   Actúa como soporte de redes. La impresora no aparece en la red del usuario desde esta mañana; otros equipos sí la ven y la pantalla funciona sin errores. Tenemos acceso al router y al servidor de impresión. Propón un diagnóstico de lo más simple a lo más complejo en una lista numerada de pasos. No asumas que la impresora está dañada, no reinicies ni cambies la configuración sin verificar antes.
   ```

   Esperado por reglas: **5/5, aprobado**. Los obligatorios deben marcarse ✓ y debe mostrarse la referencia de la misión correcta. Como prueba adicional, elimina solo «al router y »: Contexto debe señalar que falta el acceso al router.

10. **3.1 · Tabla comparativa**

   **Vacío:** realiza el paso 4.

   **Prompt flojo:**

   ```text
   Ayuda.
   ```

   Esperado por reglas: **0/4, no aprobado**. Deben faltar Objetivo y Formato. Al aprobar, la referencia debe ser una tabla con Criterio, PostgreSQL y MongoDB y cuatro filas de comparación.

   **Prompt bueno:**

   ```text
   Actúa como arquitecto de software. Compara PostgreSQL y MongoDB para elegir la base de datos del sistema de pedidos de una tienda en línea para la reunión del jueves. Usa una tabla con columnas Criterio, PostgreSQL y MongoDB, y cuatro filas: modelo de datos, consultas complejas, transacciones y escalado. Debe leerse en menos de un minuto.
   ```

   Esperado por reglas: **4/4, aprobado**. Los obligatorios deben marcarse ✓ y debe mostrarse la referencia de la misión correcta.

11. **3.2 · Acta de reunión**

   **Vacío:** realiza el paso 4.

   **Prompt flojo:**

   ```text
   Hola.
   ```

   Esperado por reglas: **0/4, no aprobado**. Deben faltar Contexto, Objetivo y Formato. La referencia aprobada debe separar acuerdos, responsables/fechas y pendientes; la fecha de Ana no debe inventarse.

   **Prompt bueno:**

   ```text
   Convierte estas notas de la reunión del proyecto en un acta con secciones Acuerdos, Responsables y fechas y Pendientes. Ana: deploy atrasado dos días. Luis revisa las pruebas antes del viernes. Falta confirmar presupuesto de migración de la base de datos a otro servidor. Carla envía los pendientes el lunes. No inventes responsables, fechas ni acuerdos.
   ```

   Esperado por reglas: **4/4, aprobado**. Los obligatorios deben marcarse ✓ y debe mostrarse la referencia de la misión correcta. Repite sin la última oración «No inventes…»: Restricciones puede quedar ✗, pero debe aprobar porque es opcional.

12. **3.3 · Resumen para examen**

   **Vacío:** realiza el paso 4.

   **Prompt flojo:**

   ```text
   Resume mis apuntes de bases de datos para el examen del viernes con una sección por tema y viñetas.
   ```

   Esperado por reglas: **3/6, no aprobado**. El único obligatorio faltante debe ser Ejemplo, con el texto exacto «Falta un ejemplo de cómo debe verse una sección». No debe aparecer la graduación.

   **Prompt bueno:**

   ```text
   Actúa como tutor de bases de datos. El examen es el viernes y tengo doce páginas de apuntes sobre normalización, claves primarias y foráneas y consultas con JOIN. Prepara un resumen para repasar con una sección por tema y viñetas. Incluye un ejemplo concreto de cómo debe verse una sección: Normalización → Primera forma normal: cada celda contiene un valor. Usa solo estos temas, máximo 250 palabras.
   ```

   Esperado por reglas: **6/6, aprobado**. Los obligatorios deben marcarse ✓ y debe mostrarse la referencia de la misión correcta. Al aprobar debe abrirse la graduación. Repite sin la última oración «Usa solo estos temas…»: Restricciones puede quedar ✗ y debe seguir aprobando. El ejemplo continúa siendo obligatorio.

13. **Desbloqueo y mapa**

   Desde «Mi portafolio → Mapa de niveles», comprueba antes y después de cada aprobación:

   - 1.2 requiere 1.1 y 1.3 requiere 1.2. Contexto no se abre hasta completar 1.1, 1.2 y 1.3.
   - 2.2 requiere 2.1 y 2.3 requiere 2.2. Formato no se abre hasta completar 2.1, 2.2 y 2.3.
   - 3.1 se habilita al completar Contexto; 3.2 requiere 3.1 y 3.3 requiere 3.2.
   - Un intento fallido no debe desbloquear el siguiente paso. Los candados no permiten saltar misiones con ratón ni teclado.

   Verifica el estado y el número de misión de la cabecera. La mecánica está en [GAME_DESIGN: progresión](GAME_DESIGN.md#9-progresión), y la presentación del mapa está en [VISUAL](VISUAL.md#mapa-portafolio-y-graduación).

14. **Graduación y portafolio final**

   Con ocho misiones completas no debe abrirse la graduación; el prompt de 3.3 sin ejemplo debe mantener ese estado. Aprueba 3.3 y confirma que se abre automáticamente «Tu primer día, completado», con el mensaje de Epson_IA y **nueve piezas**. Abre cada desplegable: debe corresponder a su misión y mostrar prompt aprobado y referencia correcta.

   Comprueba la tabla de 3.1 tanto en terminal como en portafolio: scroll horizontal interno en 390 × 844, sin desbordamiento de la página, y lectura completa en 1366 × 768. Regresa a los encargos y vuelve a abrir la graduación; no deben duplicarse piezas. Un intento fallido posterior no debe reemplazar un trabajo aprobado. Los detalles visuales del cierre están en [VISUAL](VISUAL.md#mapa-portafolio-y-graduación).

15. **Gemini y respaldo**

   Con configuración válida, ejecuta un prompt nuevo y confirma «Evaluación con Gemini». En una repetición exacta, el indicador puede añadir «· Reutilizada» porque la caché es por prompt y misión. Con configuración local ausente o inválida, error del proveedor o cuota agotada, debe aparecer «Evaluación sin IA por ahora» y el juego debe continuar por reglas. Una respuesta por reglas no debe confundirse con una evaluación real exitosa.

   Repite los casos de los pasos 5, 6 y 8–12 en ambos modos, respetando el límite indicado en el paso 1. Verifica el criterio de Ejemplo de 3.3 también con Gemini y la misión correcta en cada referencia. No uses datos personales ni modifiques la configuración de producción para forzar errores; usa el entorno local para el pase sin IA.

16. **Publicación y rutas privadas**

   Después de confirmar el despliegue de la revisión que pruebas, abre las siguientes rutas de la versión publicada. Todas deben devolver **HTTP 404**, no el juego ni el contenido de esos archivos:

   | Ruta | Esperado |
   | --- | --- |
   | `/docs/` | 404 |
   | `/tests/` | 404 |
   | `/src/index.js` | 404 |
   | `/GAME_DESIGN.md` | 404 |
   | `/README.md` | 404 |
   | `/package.json` | 404 |

   Comprueba además que la portada y sus CSS, módulos e imágenes siguen cargando. La lista de publicación se define en [.assetsignore](../.assetsignore) y el Worker en [wrangler.jsonc](../wrangler.jsonc); esta guía no cambia esa configuración.

17. **Pruebas automatizadas y limitaciones**

   Ejecuta `npm test` y registra el total y los fallos. La referencia de esta guía tiene 97 pruebas; no deben perderse casos. Las pruebas automatizadas no consumen cuota real de Gemini.

   La detección por reglas puede dar falsos positivos o no reconocer un prompt válido; no comprende todo el significado ni juzga la calidad creativa. Gemini también puede equivocarse. Distingue una diferencia del evaluador de un fallo de navegación y registra ambos. La explicación de la calificación permanece en [GAME_DESIGN.md](GAME_DESIGN.md), y las expresiones concretas de cada misión en [CONTENT.md](CONTENT.md).

   Al finalizar, recarga una sesión de prueba y confirma que vuelve la portada y se pierde el progreso, sin almacenamiento persistente.

18. **Skills y transición después de 3.3**

    Comprueba que el nivel 4 esté bloqueado antes de completar Formato. Al aprobar 3.3: felicitación de Epson_IA → toque → graduación con nueve piezas → «Continuar» → bienvenida a Skills → toque → mapa con 4.1 disponible. No deben abrirse 4.2 ni 4.3 antes de aprobar su misión anterior. Repetir 3.3 o aprobar 4.x no vuelve a mostrar la graduación. La presentación se describe en [VISUAL.md](VISUAL.md).

19. **4.1: decisiones sin IA**

    Ejecuta sin elegir todas las opciones: debe pedir completar cada situación. Elige «ninguna de las dos» / «un prompt suelto» / «ninguna de las dos»: no aprueba y muestra las explicaciones de fallo; ahora puedes pedir pistas. Reintenta con «un prompt suelto» / «una skill» / «una skill»: aprueba y explica cada acierto. Cambiar una opción no ejecuta. En la pestaña de red no debe aparecer ninguna petición a `/api/evaluar`, tampoco al aprobar.

20. **4.2 y 4.3: entregas, respaldo y herramientas**

    En cada misión prueba texto vacío, «Hola.» y la respuesta de referencia de [CONTENT.md](CONTENT.md), tanto con Gemini como con la función desconectada. El texto vacío no se envía; el flojo no aprueba; el completo cumple los obligatorios. En 4.3, quita por separado el encabezado, los pasos, la sección Ejemplo, sus notas y su resultado: cada comentario debe nombrar la parte faltante. El texto que solo pide crear el archivo no debe aprobar en modo simulado.

    Revisa en 390 × 844 y 1366 × 768. El archivo completo y las pistas se leen mediante scroll interno sin ensanchar la página. El portafolio conserva las nueve piezas de prompting y tres herramientas, con sus decisiones, descripción y archivo aprobados completos. No aparece otra graduación. Un indicador de respaldo no demuestra una evaluación real: registra aparte el resultado y el HTTP de las comprobaciones de Gemini.
