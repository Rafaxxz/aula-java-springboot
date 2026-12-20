# Aula virtual · Java y Spring Boot

Aula virtual local para que Rafael y Day (Dayanara) sigan su plan de 15 días: de Java desde cero hasta Spring Security, 3 horas diarias, con exámenes los sábados y trabajos los domingos.

## Cómo abrirla (Windows)

1. Descarga el repositorio (botón **Code > Download ZIP** o `git clone`) y entra a tu rama: `rafael` o `day`.
2. Doble clic en **`iniciar-aula.bat`**.
3. Se abre el navegador en `http://localhost:5500`. No cierres la ventana negra mientras uses el aula.

No hay que instalar nada: el servidor es un script de PowerShell que ya viene con Windows.

En Mac o Linux: dentro de la carpeta `aula` ejecuta `python3 -m http.server 5500` y abre `http://localhost:5500`.

Si abres `aula/index.html` con doble clic también funciona, pero los videos de YouTube pueden no cargar dentro del aula. En ese caso usa el botón "Abrir en YouTube".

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
| `docs/plan-15-dias.md` | Plan día por día con videos y material de la profesora |
| `docs/aula-virtual.md` | Especificación del aula |
| `disenos/` | Diseños de Stitch y el design system |
| `progreso/` | Archivos de avance exportados (opcional) |
