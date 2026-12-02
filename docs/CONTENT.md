# Contenido de Prompt Quest

Niveles 1 a 3: referencia `5def030`. Nivel 4 y mensajes: incorporados desde MISIONES_NIVEL_4.txt. Transcripción verificada del objeto `CONTENT.es` y de `getMissionCriteria` en [contenido.js](../js/contenido.js). La estructura de la comparación se comprobó con [respuestas.js](../js/respuestas.js): no añade contenido, convierte la cabecera y las cuatro filas de la referencia fija en una tabla y conserva su recomendación.

Consultar [GAME_DESIGN.md](GAME_DESIGN.md) para mecánica y evaluación, y [VISUAL.md](VISUAL.md) para pantallas y presentación. El juego sigue leyendo sus módulos; esta documentación no es una entrada de ejecución.

La detección simulada elimina acentos, convierte a minúsculas y normaliza espacios. Donde el código declara `detectionWords`, se transcriben esas expresiones; en 1.1 y 2.1 se conservan los patrones regulares efectivos, porque no hay una lista literal equivalente en el código. Los criterios opcionales se evalúan, pero no condicionan la aprobación.

## Misión 1.1 · Menú semanal

- **ID técnico:** `menu-semanal`
- **Nivel:** 1 · Claridad
- **Cliente:** Restaurante «La Esquina»

### Encargo

```text
Necesitamos un menú de 7 días con platos económicos y sin gluten, organizado para consultarlo cada día.
```

### Criterios

Criterios obligatorios: rol, objetivo, formato.

Criterios opcionales: contexto, restricciones, ejemplo.

### Pistas

1. Piensa en tres decisiones: quién debe ser la IA, qué debe crear y cómo debe presentar la respuesta.
2. Dale el rol de chef, pide un menú de 7 días y solicita una tabla. Añade el nombre del restaurante y sus límites para mejorar el encargo.
3. Prueba esta estructura: «Actúa como chef del restaurante La Esquina. Crea un menú de 7 días con platos económicos y sin gluten. Preséntalo en una tabla con columnas Día y Plato». Puedes añadir un ejemplo.

### Respuesta de referencia

```text
Menú semanal · La Esquina

Lunes     | Arroz con frijoles y ensalada
Martes    | Tortilla de patatas con tomate
Miércoles | Lentejas guisadas con verduras
Jueves    | Pollo con arroz y zanahoria
Viernes   | Ensalada de garbanzos y huevo
Sábado    | Sopa de verduras con patatas
Domingo   | Tortillas de maíz con frijoles

Ingredientes sencillos y económicos. Usa tortillas de maíz y condimentos etiquetados sin gluten; evita la contaminación cruzada durante la preparación.
```

### Palabras de detección

**Rol** (patrones efectivos):

```js
/\bactua como\b/
/\beres (?:un|una)\b/
/\basume (?:el )?(?:rol|papel)\b/
/\bcomportate como\b/
/\bcomo (?:chef|cocinero|cocinera|nutricionista)\b/
```

**Contexto** (patrones efectivos):

```js
/\bla esquina\b/
/\brestaurante\b/
/\bnegocio de comida\b/
/\bcomedor\b/
```

**Objetivo** (patrones efectivos):

```js
/\b(?:crea|crear|elabora|elaborar|disena|disenar|prepara|preparar|genera|generar|propon|proponer|dame|haz|hacer|necesito|quiero)\b[\s\S]{0,100}\bmenu\b/
/\bmenu\b[\s\S]{0,50}\b(?:semanal|7 dias|siete dias)\b/
```

**Formato** (patrones efectivos):

```js
/\btabla\b/
/\blista\b/
/\bpasos\b/
/\bcolumnas\b/
/\b(?:organiza|organizado|organizada|divide|dividido|dividida)\b[\s\S]{0,40}\b(?:dias|dia)\b/
```

**Restricciones** (patrones efectivos):

```js
/\bsin gluten\b/
/\blibre de gluten\b/
/\bno (?:incluyas|uses|incluir|usar) gluten\b/
/\bevitar? (?:el )?gluten\b/
/\beconomic[oa]s?\b/
/\bbarat[oa]s?\b/
/\bbajo (?:costo|coste|presupuesto)\b/
/\bno (?:incluyas|uses)\b/
/\bmaximo\b/
```

**Ejemplo** (patrones efectivos):

```js
/\bpor ejemplo\s*[:,]?\s*\S+/
/\bejemplo\s*:\s*\S+/
/\bcomo muestra\s*[:,]?\s*\S+/
```


## Misión 1.2 · Resumen para el gerente

- **ID técnico:** `1.2`
- **Nivel:** 1 · Claridad
- **Cliente:** Gerente de ventas

### Encargo

```text
Tengo el reporte de ventas del trimestre, de 40 páginas. El lunes solo tengo cinco minutos en la reunión con el director. Estos son los datos clave: las ventas bajaron 12 % frente al trimestre anterior, la caída más fuerte fue en abrigos, y el inventario de temporada llegó tarde en octubre. ¿Me ayudas a preparar un resumen para la reunión?
```

### Criterios

Criterios obligatorios: rol, objetivo, formato.

Criterios opcionales: contexto, restricciones.

### Pistas

1. ¿Quién debe escribir el resumen y para quién es?
2. ¿Qué tres preguntas debe responder el resumen?
3. ¿Cuántos puntos quieres y cuánto debe medir cada uno?

### Respuesta de referencia

```text
• Qué pasó: las ventas bajaron 12 % frente al trimestre anterior, con la mayor caída en abrigos.
• Por qué: el inventario de temporada llegó tarde en octubre.
• Qué hacer: adelantar el pedido de temporada y revisar el calendario de promociones antes del próximo mes.
```

### Palabras de detección

- Rol: "actúa como", "eres un", "eres una", "como analista", "como asistente", "compórtate como".
- Objetivo: "resumen", "resume", "para la reunión", "qué pasó", "por qué", "qué hacer", "prepara".
- Formato: "tres puntos", "3 puntos", "viñetas", "lista", "máximo", "palabras", "en puntos".
- Contexto: "reunión", "director", "trimestre", "ventas", "inventario", "lunes".
- Restricciones: "no inventes", "no uses", "solo con los datos", "máximo", "no superes".

## Misión 1.3 · Explicar un error a otro equipo

- **ID técnico:** `1.3`
- **Nivel:** 1 · Claridad
- **Cliente:** Coordinadora de ventas

### Encargo

```text
Desde ayer a las 3 p. m. los clientes no pueden pagar con tarjeta en la tienda en línea. En mi equipo nadie entiende qué pasó con el servicio de pagos. Necesito explicarle al equipo de ventas qué pasó, cómo nos afecta y qué esperamos. ¿Me ayudas a redactarlo?
```

### Criterios

Criterios obligatorios: rol, audiencia, objetivo, formato.

Criterios opcionales: contexto, restricciones.

### Pistas

1. ¿Quién va a explicar y a quién le está explicando?
2. ¿Qué debe entender alguien que no sabe de sistemas? Pide que el texto no use jerga.
3. ¿Cómo quieres que se organice el texto? Pide secciones con título.

### Respuesta de referencia

```text
Qué pasó: desde ayer a las 3 p. m. el sistema que procesa los pagos con tarjeta dejó de responder, por una falla en su conexión con el proveedor.
Impacto: las compras con tarjeta no se completaron durante ese tiempo. Los pagos en efectivo y por transferencia siguieron funcionando.
Siguiente paso: el equipo técnico trabaja en restablecer el servicio y en revisar las compras pendientes, para avisar a los clientes afectados.
```

### Palabras de detección

- Rol: "actúa como", "eres un", "eres una", "como redactor", "como encargado", "compórtate como".
- Audiencia: "para el equipo de ventas", "sin conocimientos técnicos", "para personas que no", "para alguien que no", "sin jerga", "para mi equipo".
- Objetivo: "explicar", "explica", "qué pasó", "impacto", "siguiente paso", "qué esperamos", "redacta".
- Formato: "tres secciones", "con títulos", "qué pasó", "impacto", "siguiente paso", "en secciones", "encabezados".
- Contexto: "pagos", "tarjeta", "tienda en línea", "3 p. m.", "ayer", "proveedor".
- Restricciones: "sin jerga", "evita", "no uses", "explica cualquier término", "lenguaje sencillo".

## Misión 2.1 · Correos de una tienda de ropa

- **ID técnico:** `2.1`
- **Nivel:** 2 · Contexto
- **Cliente:** Tienda de ropa en línea

### Encargo

```text
Somos una tienda de ropa en línea. Llegan muchos correos preguntando por envíos y devoluciones. Necesitamos una respuesta amable, corta y que no prometa nada que no podamos cumplir.
```

### Criterios

Criterios obligatorios: rol, contexto, restricciones.

Criterios opcionales: objetivo, formato, ejemplo.

### Pistas

1. ¿Quién debe escribir la respuesta y para quién? Dale un papel a la IA y explica quién recibirá el correo.
2. Menciona que es una tienda de ropa en línea y que sus clientes preguntan por envíos y devoluciones. Añade solo políticas que conozcas.
3. Pon límites concretos: una respuesta amable de máximo 80 palabras, sin inventar plazos ni prometer devoluciones no confirmadas. Si falta información, pide el número de pedido para revisarla.

### Respuesta de referencia

```text
Asunto: Consulta sobre envíos y devoluciones

Hola:
Gracias por escribirnos. Para revisar tu envío o una posible devolución, compártenos tu número de pedido. Comprobaremos su estado y las condiciones aplicables antes de confirmar los siguientes pasos.
No podemos confirmar plazos ni autorizar una devolución sin revisar tu caso.
Quedamos atentos para ayudarte.
Equipo de atención al cliente
```

### Palabras de detección

**Rol** (patrones efectivos):

```js
/\bactua como\b/
/\beres (?:un|una)\b/
/\basume (?:el )?(?:rol|papel)\b/
/\bcomportate como\b/
```

**Contexto** (patrones efectivos):

```js
/\btienda de ropa\b/
/\bcomercio (?:de ropa |textil )?(?:en linea|electronico)\b/
/\bvendemos ropa\b/
/\bclientes\b[\s\S]{0,100}\b(?:envios|devoluciones)\b/
```

**Objetivo** (patrones efectivos):

```js
/\b(?:redacta|escribe|crea|prepara|elabora)\b[\s\S]{0,100}\b(?:correo|respuesta|mensaje)\b/
/\b(?:responde|contesta)\b[\s\S]{0,100}\b(?:clientes|consultas|envios|devoluciones)\b/
/\bnecesito\b[\s\S]{0,50}\b(?:correo|respuesta)\b/
```

**Formato** (patrones efectivos):

```js
/\b(?:correo|email|e-mail)\b/
/\b(?:asunto|saludo|despedida)\b/
/\b(?:parrafos?|lista|tabla|vinetas)\b/
```

**Restricciones** (patrones efectivos):

```js
/\b(?:maximo|hasta|menos de|no mas de)\b[\s\S]{0,25}\bpalabras\b/
/\b(?:no|sin)\s+(?:inventar|inventes|prometer|prometas)\b/
/\bevitar?\b[\s\S]{0,30}\b(?:promesas|plazos|inventar)\b/
/\b(?:breve|cort[oa]|amable)\b/
```

**Ejemplo** (patrones efectivos):

```js
/\bpor ejemplo\s*[:,]?\s*\S+/
/\bejemplo\s*:\s*\S+/
/\bcomo muestra\s*[:,]?\s*\S+/
```


## Misión 2.2 · Política de devoluciones

- **ID técnico:** `2.2`
- **Nivel:** 2 · Contexto
- **Cliente:** Gerente de atención al cliente de una tienda de ropa

### Encargo

```text
Una clienta pide devolver un vestido que compró hace 40 días. Nuestra política es de 30 días desde la compra. Pero el sistema de devoluciones muestra 45 días, porque hay un error de configuración que todavía no se corrige. Necesito responderle hoy. ¿Me ayudas a preparar la respuesta y una nota interna para el equipo?
```

### Criterios

Criterios obligatorios: contexto, restricciones, objetivo.

Criterios opcionales: rol, formato.

- Contexto: incluye los datos del caso: la política de 30 días, la compra hace 40 días y el error de 45 días en el sistema.
- Restricciones: pide que la respuesta se base solo en la política, sin inventar excepciones ni plazos.
- Objetivo: dice qué debe producir: una respuesta para la clienta y una nota interna para el equipo.
- Rol (opcional): le dice a la IA qué papel tiene, por ejemplo agente de atención al cliente.
- Formato (opcional): pide una forma concreta, como dos bloques separados.

### Pistas

1. ¿Qué información necesita saber la IA para responder bien? Piensa en la política y en la fecha de compra.
2. ¿Qué no debe suponer? Por ejemplo, excepciones o plazos que no estén en tus datos.
3. Pide dos resultados por separado: una respuesta para la clienta y una nota interna sobre el error del sistema.

### Respuesta de referencia

```text
Respuesta para la clienta:
Gracias por escribirnos. Nuestra política permite devoluciones hasta 30 días después de la compra. Como tu compra fue hace 40 días, no podemos aceptar la devolución en este caso. Si tienes dudas sobre tu compra, con gusto te ayudamos.

Nota interna:
El sistema de devoluciones muestra 45 días por un error de configuración. Revisar antes de responder otros casos similares, y mantener la política de 30 días mientras se corrige.
```

### Palabras de detección

- Contexto: "política", "30 días", "40 días", "45 días", "compró", "compra", "sistema", "error de configuración".
- Restricciones: "no inventes", "no supongas", "solo con", "basado en", "sin excepciones", "no uses otros plazos".
- Objetivo: "responde", "respuesta para", "nota interna", "prepara", "redacta", "necesito responder".
- Rol: "actúa como", "eres un", "eres una", "como agente", "como encargado de atención".
- Formato: "dos bloques", "por separado", "respuesta y nota", "en dos partes", "secciones".

#### Datos requeridos para contexto

Se deben reconocer todos los grupos siguientes; detectar una sola palabra del listado anterior no basta. Si un grupo no se cumple, se muestra su mensaje concreto:

- Falta mencionar la política de 30 días.

```js
/\b(?:30|treinta) dias\b/
```

- Falta mencionar que la compra fue hace 40 días.

```js
/\b(?:40|cuarenta) dias\b/
```

- Falta mencionar que el sistema muestra 45 días.

```js
/\b(?:45|cuarenta y cinco) dias\b/
```

- Falta mencionar el error de configuración del sistema.

```js
/\b(?:error|fallo|problema|equivocacion|incorrect[oa]|mal configurad[oa])\b/
```

## Misión 2.3 · Caso de soporte técnico

- **ID técnico:** `2.3`
- **Nivel:** 2 · Contexto
- **Cliente:** Jefe de soporte de una oficina con red interna

### Encargo

```text
Un usuario reporta que la impresora de su área no aparece en la red desde esta mañana. Otros equipos del mismo piso sí la ven, y la impresora enciende y muestra su pantalla sin errores. Tenemos acceso al router y al servidor de impresión. ¿Qué pasos propones para diagnosticar? No quiero que asumas que el problema está en la impresora.
```

### Criterios

Criterios obligatorios: contexto, restricciones, objetivo, formato.

Criterios opcionales: rol.

- Contexto: incluye los síntomas (no aparece en la red, otros equipos sí la ven, la pantalla funciona) y los accesos disponibles (router y servidor de impresión).
- Restricciones: pide no asumir la causa, y no proponer cambios de configuración sin verificar antes.
- Objetivo: pide un diagnóstico paso a paso, de lo más simple a lo más complejo.
- Formato: pide una lista numerada de pasos.
- Rol (opcional): le dice a la IA qué papel tiene, por ejemplo técnico de soporte de redes.

### Pistas

1. ¿Qué síntomas y qué datos disponibles tiene la IA? Incluye lo que sí funciona, no solo lo que falla.
2. ¿Qué no debe asumir? Por ejemplo, que la impresora está dañada o que hay que reiniciar el router sin verificar.
3. Pide una lista numerada, ordenada de lo más simple a lo más complejo.

### Respuesta de referencia

```text
1. Desde el equipo afectado, prueba si responde la IP de la impresora. Repite la prueba desde otro equipo que sí la ve. Si solo falla en el primero, el problema está en ese equipo.
2. Revisa en el servidor DHCP si la impresora tiene una IP reservada, y si esa IP cambió desde esta mañana.
3. Compara el segmento de red del equipo afectado con el de la impresora, para confirmar que están en la misma red o con ruta entre ellas.
4. Revisa los registros del servidor de impresión para ver si la impresora se desconectó o cambió de dirección.
5. Solo si todo lo anterior falla, planea reiniciar el router, avisando antes a los usuarios afectados.
```

### Palabras de detección

- Contexto: "no aparece", "no la ven", "otros equipos", "desde esta mañana", "la pantalla", "router", "servidor de impresión".
- Restricciones: "no asumas", "no supongas", "sin verificar", "no reinicies", "antes de cambiar", "no des por hecho".
- Objetivo: "diagnosticar", "diagnóstico", "pasos", "qué revisar", "cómo verificar", "qué hacer".
- Formato: "lista numerada", "numerada", "paso a paso", "en pasos", "1.", "ordenados".
- Rol: "actúa como", "eres un técnico", "eres una técnica", "como soporte de redes", "como administrador".

#### Datos requeridos para contexto

Se deben reconocer todos los grupos siguientes; detectar una sola palabra del listado anterior no basta. Si un grupo no se cumple, se muestra su mensaje concreto:

- Falta mencionar que el equipo afectado no ve la impresora en la red.

```js
/\b(?:no aparece|no la ven|no (?:la )?(?:ve|detecta|encuentra)|no (?:puede|puedo) (?:ver|encontrar|detectar))\b/
```

- Falta mencionar que otros equipos sí ven la impresora.

```js
/\b(?:otros equipos|otras computadoras|otros ordenadores|resto de (?:equipos|computadoras))\b[\s\S]{0,90}\b(?:si|ven|detectan|encuentran)\b/
```

- Falta mencionar que la impresora enciende y su pantalla no muestra errores.

```js
/\b(?:pantalla|enciende|encendida|sin errores)\b/
```

- Falta mencionar el acceso al router.

```js
/\b(?:router|enrutador|ruteador)\b/
```

- Falta mencionar el acceso al servidor de impresión.

```js
/\b(?:servidor de impresion|servidor de impresora|servidor que gestiona la impresion)\b/
```

## Misión 3.1 · Tabla comparativa

- **ID técnico:** `3.1`
- **Nivel:** 3 · Formato
- **Cliente:** Líder técnico de un equipo de desarrollo

### Encargo

```text
Mi equipo debe elegir entre PostgreSQL y MongoDB para el sistema de pedidos de una tienda en línea. Necesito una tabla comparativa con cuatro criterios para la reunión del jueves. Quiero que se pueda leer en menos de un minuto.
```

### Criterios

Criterios obligatorios: objetivo, formato.

Criterios opcionales: rol, contexto.

- Objetivo: dice qué debe comparar la IA (PostgreSQL y MongoDB) y para qué decisión (elegir para pedidos).
- Formato: pide una tabla, con filas o columnas definidas y un número concreto de criterios.
- Rol (opcional): le dice a la IA qué papel tiene, por ejemplo arquitecto de software.
- Contexto (opcional): menciona el sistema de pedidos, la tienda en línea o la reunión.

### Pistas

1. ¿Qué dos opciones se comparan y para qué decisión?
2. ¿Qué forma debe tener la respuesta? Piensa en una tabla y en cuántos criterios.
3. Pide una tabla con columnas por opción, y filas con los criterios que te interesan.

### Respuesta de referencia

| Criterio | PostgreSQL | MongoDB |
|---|---|---|
| Modelo de datos | Tablas relacionales | Documentos flexibles |
| Consultas complejas con pedidos y pagos | Fuerte, con uniones entre tablas | Posibles, pero menos naturales |
| Consistencia en transacciones | Alta, ideal para pagos | Disponible, con más cuidado de diseño |
| Escalado horizontal | Posible, con más configuración | Nativo, más sencillo de distribuir |

Recomendación para el caso: PostgreSQL, si el sistema necesita transacciones y reportes sólidos.

### Palabras de detección

- Objetivo: "compara", "comparar", "elegir", "decidir", "cuál conviene", "para la decisión".
- Formato: "tabla", "en tabla", "columnas", "filas", "cuatro criterios", "lectura rápida", "minuto".
- Rol: "actúa como", "eres un", "eres una", "como arquitecto", "como líder técnico".
- Contexto: "pedidos", "tienda en línea", "reunión", "jueves", "sistema de pedidos".

## Misión 3.2 · Acta de reunión

- **ID técnico:** `3.2`
- **Nivel:** 3 · Formato
- **Cliente:** Coordinadora de proyecto

### Encargo

```text
Estas son mis notas de la reunión de hoy, sin orden: Ana dijo que el deploy se atrasa dos días. Luis revisa las pruebas antes del viernes. Falta confirmar el presupuesto de la migración. Hablamos de pasar la base de datos a otro servidor. Carla enviará la lista de pendientes el lunes. Necesito un acta para el equipo.
```

### Criterios

Criterios obligatorios: contexto, objetivo, formato.

Criterios opcionales: restricciones.

- Contexto: incluye la reunión, el proyecto (deploy y migración) y las personas que aparecen en las notas.
- Objetivo: dice qué debe producir: un acta que separe acuerdos, responsables y fechas.
- Formato: pide secciones fijas, por ejemplo "Acuerdos", "Responsables y fechas" y "Pendientes".
- Restricciones (opcional): pide no inventar responsables, fechas o acuerdos que no estén en las notas.

### Pistas

1. ¿Qué datos de la reunión necesita la IA? Piensa en el proyecto y en quién dijo qué.
2. ¿Qué secciones debe tener el acta? Pide las que te sirvan para dar seguimiento.
3. Indica que no inventen responsables, fechas ni acuerdos que no estén en tus notas.

### Respuesta de referencia

```text
Acta de reunión: revisión del proyecto

Acuerdos:
- El deploy se atrasa dos días.
- Pendiente de confirmar: presupuesto de la migración de la base de datos.

Responsables y fechas:
- Luis: revisión de pruebas antes del viernes.
- Carla: envío de la lista de pendientes el lunes.
- Ana: informa sobre el atraso del deploy (fecha no indicada en las notas).

Pendientes:
- Confirmar presupuesto de la migración.
- Definir el servidor de destino de la base de datos.
```

### Palabras de detección

- Contexto: "reunión", "deploy", "migración", "base de datos", "notas", "proyecto", "equipo".
- Objetivo: "acta", "resumen de la reunión", "qué se acordó", "seguimiento", "redacta", "organiza".
- Formato: "secciones", "acuerdos", "responsables", "fechas", "pendientes", "con títulos", "por secciones".
- Restricciones: "no inventes", "no supongas", "solo lo que está en las notas", "sin fechas nuevas".

## Misión 3.3 · Resumen para examen

- **ID técnico:** `3.3`
- **Nivel:** 3 · Formato
- **Cliente:** Estudiante universitario de un curso de bases de datos

### Encargo

```text
El examen de bases de datos es el viernes. Tengo doce páginas de apuntes sobre normalización, claves primarias y foráneas, y consultas con JOIN. Necesito un resumen para repasar, con cada tema en una sección. Quiero también un ejemplo de cómo debe verse una de las secciones, para usarlo como modelo.
```

### Criterios

Criterios obligatorios: contexto, objetivo, formato, ejemplo.

Criterios opcionales: rol, restricciones.

- Contexto: menciona el curso, el examen o los temas (normalización, claves, JOIN).
- Objetivo: dice qué debe producir: un resumen para repasar.
- Formato: pide secciones por tema, con viñetas o pasos dentro de cada una.
- Ejemplo: pide que una sección tenga un ejemplo concreto de cómo debe verse la respuesta.
- Rol (opcional): le dice a la IA qué papel tiene, por ejemplo tutor de bases de datos.
- Restricciones (opcional): pide no superar cierta longitud o usar solo los temas del encargo.

Mensaje cuando falta ejemplo: «Falta un ejemplo de cómo debe verse una sección».

### Pistas

1. ¿Qué temas y para qué examen? Menciona el curso y los contenidos.
2. ¿Cómo debe organizarse el resumen? Piensa en una sección por tema.
3. Pide un ejemplo dentro de una sección, para que la IA muestre el modelo que quieres.

### Respuesta de referencia

```text
Normalización
- Objetivo: eliminar datos repetidos y dependencias incorrectas entre tablas.
- Primera forma normal: cada celda contiene un solo valor.
- Ejemplo: una tabla de pedidos que repite el nombre y la dirección del cliente en cada fila se separa en dos tablas, clientes y pedidos, relacionadas por una clave.

Claves primarias y foráneas
- La clave primaria identifica cada fila de una tabla.
- La clave foránea enlaza una tabla con otra.

Consultas con JOIN
- Un JOIN combina filas de dos tablas usando una columna en común.
```

### Palabras de detección

- Contexto: "examen", "bases de datos", "normalización", "claves", "JOIN", "apuntes", "curso".
- Objetivo: "resumen", "resume", "para repasar", "repaso", "estudiar", "sintetiza".
- Formato: "por secciones", "una sección por tema", "viñetas", "títulos", "cada tema", "en listas".
- Ejemplo: "ejemplo", "por ejemplo", "muestra un caso", "modelo", "cómo debe verse", "caso práctico".
- Rol: "actúa como", "eres un", "eres una", "como tutor", "como profesor".
- Restricciones: "máximo", "no más de", "solo estos temas", "no inventes", "breve".


## Misión 4.1 · ¿Prompt o skill?

Nivel: 4 · Skills.

Cliente: Epson_IA.

Hay tres situaciones. El jugador elige una opción en cada una. Para aprobar, debe acertar las tres.

### Situación A

Necesitas escribir un correo para pedir una reunión a un proveedor, una sola vez.

Opciones: un prompt suelto / una skill / ninguna de las dos.

Respuesta correcta: un prompt suelto.

Al acertar: Es una tarea única. Un prompt basta, y una skill sería demasiado para algo que no se repite.

Al fallar: Esta tarea no se repite ni sigue reglas fijas. Un prompt suelto es suficiente.

### Situación B

Cada lunes debes resumir las ventas de la semana, siempre con las mismas secciones, las mismas cifras y el mismo tono.

Opciones: un prompt suelto / una skill / ninguna de las dos.

Respuesta correcta: una skill.

Al acertar: Se repite cada semana y sigue reglas fijas. Una skill guarda esas reglas para no escribirlas de nuevo.

Al fallar: Se repite y tiene reglas fijas: eso es lo que hace útil a una skill.

### Situación C

Quieres que la IA revise cada cambio de código contra las reglas de estilo de tu equipo, cada vez que alguien prepara un commit.

Opciones: un prompt suelto / una skill / ninguna de las dos.

Respuesta correcta: una skill.

Al acertar: Es repetible y depende de reglas que el equipo ya tiene. Conviene guardarlas una vez.

Al fallar: Esta revisión se repite con las mismas reglas. Una skill la hace consistente en cada commit.

### Pistas (solo después de fallar)

1. ¿La tarea se repite o es única?
2. ¿Sigue reglas fijas que conviene guardar?
3. Si se repite y tiene reglas fijas, la respuesta es una skill. Si es única, basta un prompt.

### Respuesta de referencia

```text
A: prompt suelto. Es una tarea única.
B: skill. Se repite cada semana con las mismas reglas.
C: skill. Se repite y depende de reglas del equipo.
```

## Misión 4.2 · Descripción que se activa bien

Nivel: 4 · Skills.

Cliente: Líder técnico de un equipo de desarrollo.

Estamos creando una skill llamada revisar-commits. Revisa los cambios de código antes de un commit, según las reglas de estilo del equipo. Necesito la descripción de la skill: es el texto que dice a la IA cuándo debe usarla. Debe ser clara, para que no se active cuando no corresponde.

Criterios obligatorios: contexto, objetivo, restricciones.

Criterios opcionales: formato.

- contexto: menciona la revisión de cambios de código, el commit y las reglas de estilo del equipo.
- objetivo: dice qué hace la skill y cuándo debe usarse (al pedir revisar cambios, preparar un commit o validar un pull request).
- restricciones: dice cuándo no debe usarse (para escribir código nuevo o corregir errores en producción).
- formato: la descripción cabe en dos o tres frases.

### Pistas

1. ¿Qué hace la skill? Piensa en la acción principal y en qué reglas usa.
2. ¿Cuándo debe activarse? Piensa en las frases que usaría una persona al pedir esa tarea.
3. ¿Cuándo no debe activarse? Escribe al menos un caso en el que no corresponde.

### Respuesta de referencia

```text
Revisa los cambios de código antes de un commit, según las reglas de estilo del equipo. Úsala cuando el usuario pida revisar cambios, preparar un commit o validar un pull request. No la uses para escribir código nuevo ni para corregir errores en producción.
```

### Palabras de detección

- contexto: "revisa", "cambios de código", "commit", "reglas de estilo", "equipo", "código".
- objetivo: "cuando el usuario pida", "úsala cuando", "preparar un commit", "validar un pull request", "revisar cambios".
- restricciones: "no la uses", "no debe", "no usar", "no para", "excepto", "fuera de".
- formato: "dos frases", "tres frases", "breve", "corta", "en una frase".

## Misión 4.3 · Tu primera skill completa

Nivel: 4 · Skills.

Cliente: Coordinadora de proyecto que quiere automatizar el acta de reuniones del equipo.

Quiero una skill llamada resumen-reunion. Convierte notas de reunión en un acta con acuerdos, responsables y fechas. Escribe el archivo SKILL.md completo: encabezado con name y description, después los pasos y un ejemplo. Recuerda que la IA no debe inventar fechas ni responsables.

Criterios obligatorios: contexto, objetivo, formato, ejemplo.

Criterios opcionales: restricciones.

- contexto: el archivo menciona reuniones, notas, acuerdos o responsables, y el nombre resumen-reunion.
- objetivo: la descripción dice qué hace la skill (convertir notas en un acta) y cuándo usarla.
- formato: el archivo tiene un encabezado con name y description, y las secciones "Pasos" y "Ejemplo".
- ejemplo: incluye al menos una entrada de notas con su resultado.
- restricciones: pide no inventar fechas, responsables ni acuerdos.

### Pistas

1. ¿Qué datos debe tener el encabezado del archivo? Piensa en el nombre de la skill y en su descripción.
2. ¿Qué pasos debe seguir la skill? Escríbelos en orden.
3. Agrega un ejemplo: una entrada de notas y cómo se convierte en acta.

### Respuesta de referencia

```text
---
name: resumen-reunion
description: Convierte notas de reunión en un acta con acuerdos, responsables y fechas. Úsala cuando el usuario pida un acta o un resumen de una reunión.
---
# Pasos
1. Lee las notas completas antes de escribir.
2. Separa los acuerdos de los pendientes.
3. Asigna responsables solo si las notas los nombran.
4. Incluye una fecha solo si aparece en las notas. Si no, indica que no se mencionó.
# Ejemplo
Notas: "Luis revisa las pruebas antes del viernes. Falta confirmar el presupuesto."
Acta:
- Acuerdo: revisión de pruebas. Responsable: Luis. Fecha: antes del viernes.
- Pendiente: confirmar presupuesto. Responsable: no indicado.
```

### Palabras de detección

- contexto: "reunión", "notas", "acuerdos", "responsables", "resumen-reunion", "acta".
- objetivo: "convierte", "acta", "cuando el usuario pida", "úsala cuando", "resume", "transforma".
- formato: "name:", "description:", "# Pasos", "# Ejemplo", "encabezado", "pasos numerados", "secciones".
- ejemplo: "ejemplo", "notas:", "acta:", "entrada", "resultado", "caso".
- restricciones: "no inventes", "no inventar", "sin fechas nuevas", "no supongas", "si no aparece", "no indicado".

## Mensajes de Epson_IA al completar prompting

### Felicitación

Lo lograste. Completaste las nueve misiones de prompting: diste claridad a tus instrucciones, diste contexto a cada caso y pediste la forma exacta de cada respuesta. Eso es lo que distingue a alguien que trabaja bien con IA: no espera que la IA adivine lo que necesita, se lo explica bien. Tu portafolio ya tiene nueve trabajos.

### Bienvenida a Skills

Ahora viene lo siguiente. Hasta aquí escribiste prompts para tareas puntuales. Pero cuando una tarea se repite con las mismas reglas, escribir el prompt cada vez es un desperdicio. Ahí entran las skills: instrucciones guardadas que la IA usa cuando las necesita. En este nivel vas a aprender cuándo conviene una skill, cómo describirla para que se active en el momento correcto y cómo escribirla. Tu primera skill quedará en tu portafolio como herramienta.
