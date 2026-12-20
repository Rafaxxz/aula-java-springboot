# Aula virtual: especificación

Documento de lo que debe tener el aula virtual para seguir el avance de los dos durante el [plan de 15 días](plan-15-dias.md). No incluye código.

## Objetivo
Saber en todo momento qué temas terminó cada uno, qué notas sacó en los exámenes y trabajos de fin de semana, y quién va atrasado respecto al plan.

## Supuestos (a confirmar)
- Usuarios: Rafael (persona A) y Day, Dayanara (persona B).
- Ritmo: 3 horas diarias (1 h video, 1 h 30 min práctica, 30 min ejercicios).
- La web corre local en la PC de cada uno, sin servidor ni internet.
- Notas en escala de 0 a 20. Aprobado desde 13 (verde), 11 a 12 en riesgo (amarillo), menos de 11 desaprobado (rojo).
- El avance de cada uno se comparte con un archivo que se exporta e importa (ver "Compartir el avance").

## Secciones

### 1. Panel
- Una tarjeta por persona con: % de temas completados, promedio de notas, horas estudiadas frente a la meta (3 h x días transcurridos) y estado frente al plan (al día, un poco atrasado, atrasado, adelantado).
- "Hoy": qué día del plan toca y cuánto lleva cada uno.
- Gráfico de barras con el avance de los 15 días, una barra por persona, marcando en otro color los días de evaluación.
- Tabla resumen de notas de ambos.

### 2. Plan de 15 días
- Una tarjeta por día con: número, fecha, título, temas, videos de YouTube, enlaces al material de la profesora.
- La semana 1 es solo Java básico; la semana 2 va de POO a Spring Security.
- Cada tema tiene dos casillas, una por persona.
- El día de hoy se resalta; los días de examen o trabajo llevan una etiqueta.
- El % de cada día se actualiza al marcar.

### 2b. Vista de clase del día
Se abre al hacer clic en un día del plan. Todo se ve dentro del aula, sin salir a otras pestañas:
- **Video del día incrustado** (reproductor de YouTube dentro de la página), con botón "Marcar como visto".
- **PPT / PDF de la profesora incrustado** con el visor de Google Drive (enlace `.../preview`). Para verlo hay que tener la sesión de Google abierta con una cuenta que tenga acceso a la carpeta de la profesora; si no, se muestra un botón "Abrir en Drive".
- Los `.zip` y `.rar` (proyectos demo) no se pueden previsualizar: se muestran como botón de descarga.
- Lista de temas del día con las casillas de cada uno, y un cronómetro de 3 h dividido en video (1 h), práctica (1 h 30 min) y ejercicios (30 min).

Requisito técnico: para que YouTube permita el video incrustado, el aula debe abrirse desde un servidor local (por ejemplo `http://localhost`) y no con doble clic al archivo. Opciones simples: extensión Live Server de VS Code, o `npx serve` / `python -m http.server`.

### 3. Exámenes y trabajos
- Lista con las 5 evaluaciones del plan (días 6, 7, 13, 14 y 15).
- Por persona: nota (0 a 20) y comentario con los errores.
- Opción de agregar evaluaciones extra (quiz, práctica) indicando nombre, tipo y día.

### 4. Bitácora
- Registro diario por persona: horas estudiadas (meta: 3 h), qué aprendió, dudas para repasar juntos.
- Aviso si alguien registra menos de 3 horas en un día.
- Historial de cada persona, del más reciente al más antiguo.

### 5. Configuración
- Nombres de las dos personas.
- Fecha del día 1 (las demás fechas se calculan solas).
- Quién usa esta PC.
- Exportar e importar avance. Borrar todo.

## Diseño

### Idea general
- Una sola aula con **dos temas visuales**, uno por persona. El tema cambia según quién usa la PC (opción "Quién usa esta PC" en Configuración), y cada uno puede cambiarlo cuando quiera.
- En las vistas compartidas (panel, notas, gráfico) cada persona conserva siempre su color, así se reconoce a quién pertenece cada dato sin leer el nombre.
- Estilo limpio: fondo claro, tarjetas con esquinas redondeadas, mucho espacio en blanco. Los colores van en detalles (barras, casillas, etiquetas, bordes) y no en fondos completos, para no abusar.
- Tipografía redonda y fácil de leer (por ejemplo Nunito o Quicksand), tamaño cómodo para leer código y temas.

### Tema de Day: pastel inspirado en NewJeans
Inspirado en el estilo de NewJeans: Y2K suave, celestes y rosados claros, aire fresco y juvenil. Solo inspiración de colores y ambiente; sin logos, fotos ni material oficial del grupo.

| Uso | Color | Código |
|---|---|---|
| Fondo | blanco crema | `#FBFAF7` |
| Color principal (barras, casillas) | celeste pastel | `#9CC9F0` |
| Acento | rosado pastel | `#F7B7CF` |
| Detalle | lila suave | `#CDBDF2` |
| Texto | azul marino suave | `#2E3A59` |
| Evaluaciones | lila más fuerte | `#9C7FE0` |

- Detalles: un conejito simple dibujado con líneas en la cabecera (genérico, no el logo del grupo), estrellitas pequeñas cuando completa un día, etiquetas tipo "sticker" para los días de examen.
- Mensajes cortos de ánimo al completar un día ("Día 3 listo ✿").
- Barras de progreso con un degradado suave de celeste a rosado.

### Tema de Rafael (propuesta, por confirmar)
Mismo estilo limpio, en tonos fríos y sobrios para que contraste con el de Day.

| Uso | Color | Código |
|---|---|---|
| Fondo | gris muy claro | `#F6F7F9` |
| Color principal | azul acero | `#5B8DEF` |
| Acento | verde menta | `#8FD3B6` |
| Texto | gris oscuro | `#1D2330` |
| Evaluaciones | lila | `#9C7FE0` |

- Detalles mínimos: iconos de línea, sin adornos.
- Sin modo oscuro: siempre fondo claro.

### Colores comunes (iguales en los dos temas)
- Notas: verde `#5FB98A` (13 o más), ámbar `#E8B04B` (11 a 12), coral `#E57373` (menos de 11). Tonos suaves para que no choquen con el pastel.
- En el panel comparativo: Day siempre en celeste pastel, Rafael siempre en azul acero.

### Pantallas clave
- **Panel:** arriba la tarjeta "Hoy" (día, tema, video del día). Debajo dos tarjetas lado a lado, una por persona con su color. Al final el gráfico de 15 días y la tabla de notas.
- **Plan:** lista de días tipo acordeón; el día de hoy abierto y con borde de color. Cada tema con dos casillas redondas, cada una con el color de su dueño.
- **Notas:** tabla simple; la nota se ve en grande con su color de aprobado o desaprobado.
- **Bitácora:** formulario corto arriba e historial en tarjetas tipo diario.

## Cálculos
- Avance total = temas marcados / total de temas del plan.
- Meta de horas = 3 x días transcurridos.
- Esperado a hoy = temas de los días anteriores a hoy / total.
- Estado: más de 10 puntos por debajo del esperado es "atrasado", entre 2 y 10 "un poco atrasado", más de 5 por encima "adelantado".
- Promedio = media de las notas registradas.

## Compartir el avance
1. Cada uno marca su avance en su PC.
2. Al terminar el día exporta un archivo `avance-nombre-fecha.json`.
3. Lo envía al otro (WhatsApp, Drive o el repositorio de GitHub).
4. El otro lo importa: se combinan los datos y de cada tema o nota queda el cambio más reciente. Nada se borra.

## Datos que guarda
- Configuración: nombres, fecha de inicio, quién usa la PC.
- Por persona: temas marcados, notas y comentarios, registros de bitácora. Cada dato lleva la hora del último cambio para poder combinar.
- Evaluaciones extra agregadas.

## Preguntas abiertas
- ¿Te gusta la propuesta de tema para ti, o prefieres otros colores?
- ¿Empiezan el lunes 21/12 o hoy domingo?
- ¿Quién pone los exámenes de fin de semana: los arman ustedes con los PC/EP de la profesora o se los prepara Pavi?
- ¿Prefieren compartir por archivo o subir el avance al repositorio de GitHub?
