# Aula virtual · Java y Spring Boot

Aula virtual local para que Rafael y Day (Dayanara) sigan su plan de 15 días: de Java desde cero hasta Spring Security, 3 horas diarias, con exámenes los sábados y trabajos los domingos.

## Cómo abrirla (Windows)

1. Descarga el repositorio (botón **Code > Download ZIP** o `git clone`) y entra a tu rama: `rafael` o `day`.
2. Doble clic en **`iniciar-aula.bat`**.
3. Se abre el navegador en `http://localhost:5500`. No cierres la ventana negra mientras uses el aula.

## Dónde se guarda el avance

- **Con Java 17 instalado** (desde el día 1), el aula corre con un servidor en Java (`servidor/Servidor.java`) y guarda todo en **SQLite**, en el archivo `datos/aula.db`. Cada tema marcado, nota, práctica o registro de bitácora se guarda al instante, y también al cerrar la pestaña. Si se apaga el servidor o la PC, el avance ya está en la base de datos.
- **Sin Java**, el aula se abre igual con un servidor de PowerShell y guarda en el navegador.
- En la cabecera del aula se ve el estado: "Guardado en SQLite", "Guardando..." o "Guardado en este navegador".
- `datos/aula.db` no se sube al repositorio: cada PC tiene la suya. Para respaldarla, copia ese archivo.

En Mac o Linux: `./iniciar-aula.sh` (necesita Java 17).

## Qué tiene

| Pantalla | Para qué |
|---|---|
| Panel | Avance, promedio, horas y estado de los dos frente al plan, gráfico de los 15 días y resumen de notas |
| Plan de 15 días | Los 15 días con sus temas y una casilla por persona |
| Clase del día | Video de YouTube por tema y PPT/PDF de la profesora dentro del aula, lectura del día, temas por bloque, código de ejemplo, ejercicios, práctica calificada y cronómetro de 3 h |
| Exámenes y trabajos | Nota semanal (promedio de prácticas), notas de 0 a 20 y errores de cada evaluación |
| Bitácora | Horas, qué aprendió cada uno y dudas para repasar juntos |
| Configuración | Quién usa la PC, fecha de inicio, exportar e importar avance |

Cada uno solo puede marcar su propia columna. Para ver el avance del otro:

1. Al terminar el día pulsa **Exportar avance**. Se descarga `avance-nombre-fecha.json`.
2. Pásale el archivo al otro (WhatsApp, Drive o súbelo a tu rama en `progreso/`).
3. El otro pulsa **Importar avance** en Configuración. Los datos se combinan y nada se borra.

El material de la profesora se ve dentro del aula si tienes la sesión de Google abierta con una cuenta que tenga acceso a su carpeta de Drive. Los `.zip` y `.rar` son proyectos: se descargan y se abren en IntelliJ.

## Ramas

| Rama | Para quién |
|---|---|
| `main` | Código común. La primera vez pregunta quién usa la PC |
| `rafael` | Abre directamente como Rafael (tema azul acero y menta) |
| `day` | Abre directamente como Day (tema pastel) |

Los cambios al aula se hacen en `main` y luego se pasan a las dos ramas. La única diferencia entre ramas es `aula/js/config.js`.

## Carpetas

| Carpeta | Qué hay |
|---|---|
| `aula/` | El aula virtual (HTML, CSS y JavaScript, sin dependencias) |
| `servidor/` | Servidor local en Java con SQLite (`Servidor.java` y el driver `sqlite-jdbc`) |
| `docs/plan-15-dias.md` | Plan día por día con videos y material de la profesora |
| `docs/aula-virtual.md` | Especificación del aula |
| `disenos/` | Diseños de Stitch y el design system |
| `progreso/` | Archivos de avance exportados (opcional) |
