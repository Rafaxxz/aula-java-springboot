# Plan de 15 días: Java desde cero hasta Spring Security

Para Rafael y Day (Dayanara). Basado en el material de la profesora (Arquitectura de Aplicaciones Web, 1ASI0705, Unidades 1 y 2) en la [carpeta de Drive](https://drive.google.com/drive/folders/1zYYyMaa3hUxSRxkYUSBcfH-LGuNdDWR8), más videos de YouTube en español.

**Cómo está armado:**
- Cada día de clase tiene **lectura**, **videos por tema** y una **práctica de 5 preguntas** que se califica sola de 0 a 20. El promedio de las prácticas de la semana es la **nota semanal**.
- **3 horas diarias**, repartidas así: 1 h de video, 1 h 30 min de práctica en IntelliJ y 30 min de ejercicios o repaso.
- **Semana 1 (días 1 a 7): solo Java básico**, sin POO pesada ni Spring, para que la entrada sea suave para los dos.
- **Semana 2 (días 8 a 15):** POO, Spring Boot, base de datos y Spring Security. Es la parte más intensa.
- Sábados = examen, domingos = trabajo. El día 15 es un simulacro final.
- Día 1 = lunes 21/12/2026. Los días 25/12 y 01/01 son feriados: si no estudian, pasen ese día al siguiente.
- Notas de 0 a 20.

**Cursos de video base** (se usan durante varios días):
- Java básico: [Curso JAVA para principiantes (playlist)](https://www.youtube.com/playlist?list=PLQxX2eiEaqbwxYrMUJ6gRz82mLzUeeJy9) · alternativa en un solo video: [Java desde cero, curso completo](https://www.youtube.com/watch?v=JOAqpdM36wI)
- POO: [Curso Programación Orientada a Objetos con Java (playlist)](https://www.youtube.com/playlist?list=PLQxX2eiEaqbwNP20GMMCjRslRq2lOLWlg)
- Spring Boot con PostgreSQL: [Spring Boot + JPA + PostgreSQL + API REST (playlist)](https://www.youtube.com/playlist?list=PLI4dAv2GvnrQ-aiqTCi4e_O3kEbEz-4DZ)
- Spring Security: [Spring Security 6 + Spring Boot 3 + JWT desde lo básico](https://www.youtube.com/watch?v=5MBYlYSczGg)

Cada día además trae un enlace "Buscar más videos" con la búsqueda exacta en YouTube, por si el video del curso no les convence.

---

## Semana 1: Java básico (entrada suave)

### Día 1 · lun 21/12 · Instalación y Hola Mundo
- Instalar JDK 17 y configurar JAVA_HOME
- Instalar IntelliJ IDEA (licencia gratis con correo UPC)
- Crear el primer proyecto y ejecutar HolaMundo
- Qué es una variable; imprimir con `System.out.println`
- **Videos exactos:** [Instalar JDK 17 y JAVA_HOME](https://www.youtube.com/watch?v=Zi3nDD7KNEg), [Instalar IntelliJ IDEA](https://www.youtube.com/watch?v=QxRF-jMMvos), [Primer Hola Mundo en IntelliJ](https://www.youtube.com/watch?v=WB3K_7yBwa8)
- **Material de la profesora:** [Manual de instalación v2](https://drive.google.com/file/d/1Gjcf4MIWR6MpY9LI7zLbyyCpd7G1DMhW/view), [Lista de software](https://drive.google.com/file/d/1I0UqOQqaniREt0MwmlfX7mDtz-8JYrdA/view), [S1-TA ejercicio 1](https://drive.google.com/file/d/1SMTC0g5-lf9NiQMlkHipuMk03iFuUu6p/view)

### Día 2 · mar 22/12 · Variables, tipos y operadores
- Tipos: `int`, `double`, `boolean`, `char`, `String`
- Operadores aritméticos, de comparación y lógicos
- Leer datos del teclado con `Scanner`
- Ejercicios: calculadora simple, convertir soles a dólares, área de figuras
- **Videos exactos:** [Tipos de datos y variables](https://www.youtube.com/watch?v=ZJEHc8oQw_0), [Operadores](https://www.youtube.com/watch?v=fMw1vvk_EyI), [Scanner](https://www.youtube.com/watch?v=qjfUNeDwTrU)
- **Material:** [Links de ejemplos Java](https://drive.google.com/file/d/1b-jl-lMcwR-ZDXHMmOCFKMQFAlsPLQzW/view)

### Día 3 · mié 23/12 · Condicionales
- `if`, `else if`, `else`
- `switch`
- Ejercicios: mayor de tres números, nota aprobada o desaprobada, menú de opciones
- **Videos exactos:** [if, else y else if](https://www.youtube.com/watch?v=0PJyBc2BcjQ), [switch-case](https://www.youtube.com/watch?v=ZcXajnnsm3I), [Comparar String con equals](https://www.youtube.com/watch?v=WSQvaPHsm64)

### Día 4 · jue 24/12 · Bucles
- `for`, `while`, `do-while`
- `break` y `continue`
- Ejercicios: tabla de multiplicar, suma de 1 a N, adivinar un número, menú que se repite
- **Videos exactos:** [for, while y do-while](https://www.youtube.com/watch?v=gZq4_4wcPIs), [while, do-while, break y continue](https://www.youtube.com/watch?v=vYjMMJTVgic)

### Día 5 · vie 25/12 · Arreglos, métodos y String
- Arreglos: crear, llenar y recorrer
- Métodos con parámetros y `return`
- Métodos útiles de `String` (`length`, `equals`, `toUpperCase`, `substring`)
- Repaso general de la semana para el examen
- **Videos exactos:** [Arreglos](https://www.youtube.com/watch?v=KZwMRL2q6O8), [Métodos con retorno y parámetros](https://www.youtube.com/watch?v=8jLYX-5e_cU), [Operaciones con String](https://www.youtube.com/watch?v=OhFvZXuGeII)
- **Material:** [Libros](https://drive.google.com/file/d/16aAQY6N9hL6vxD7FcG1t51B9lmPE71v-/view)

### Día 6 · sáb 26/12 · EXAMEN 1: Java básico
- 3 horas, sin ver soluciones: variables, condicionales, bucles, arreglos y métodos
- Corregir juntos y anotar errores en la bitácora

### Día 7 · dom 27/12 · TRABAJO 1: programa en consola
- Un programa con menú (por ejemplo, registro de notas de alumnos) usando arreglos, métodos, condicionales y bucles
- Cada uno hace el suyo y luego se revisan mutuamente

---

## Semana 2: de POO a Spring Security

### Día 8 · lun 28/12 · POO completa
- Clases, objetos, constructores, encapsulamiento (getters y setters)
- Herencia, polimorfismo, clases abstractas e interfaces
- `ArrayList` de objetos
- Taller S1-TA completo: Automovil, AutoElectrico y reto Vehiculo
- **Videos:** [Curso POO con Java (playlist)](https://www.youtube.com/playlist?list=PLQxX2eiEaqbwNP20GMMCjRslRq2lOLWlg) · [Buscar más videos](https://www.youtube.com/results?search_query=programacion+orientada+a+objetos+java+espa%C3%B1ol)
- **Material:** [s1-JAVAPOO](https://drive.google.com/file/d/170QWSYHx-TKOGbULrrfWaFIwmkwsUZ5F/view), [S1-TA](https://drive.google.com/file/d/1SMTC0g5-lf9NiQMlkHipuMk03iFuUu6p/view), [demoPOO.zip](https://drive.google.com/file/d/134i5TjtqJuw5wBbYh0KQ3eOKw28NoY4x/view)

### Día 9 · mar 29/12 · REST y primer Spring Boot
- Qué es HTTP, REST, JSON y los verbos GET/POST/PUT/DELETE
- Crear proyecto en Spring Initializr (Maven, Java 17, Spring Web, DevTools)
- CRUD de Producto con lista en memoria (S2-TA) y pruebas en Postman
- **Videos:** primeros videos de la playlist Spring Boot + PostgreSQL · [Buscar más videos](https://www.youtube.com/results?search_query=spring+boot+3+api+rest+desde+cero+espa%C3%B1ol)
- **Material:** [S2-API](https://drive.google.com/file/d/1yS6I08GalOuQPNKPBmuEo0vrC7XURRZv/view), [S2-TA](https://drive.google.com/file/d/1eGbieoGc5snpNfXV0TwYMaT7xhISdals/view), [demoVI.zip](https://drive.google.com/file/d/1ofz9A35qUV0VyEJ0xOVL24OxRCk8ahg-/view)

### Día 10 · mié 30/12 · JPA y PostgreSQL
- Instalar PostgreSQL y crear la base de datos
- `application.properties`, `@Entity`, `@Id`, `@GeneratedValue`, Lombok
- Repository con `JpaRepository`
- **Videos exactos:** [Instalar JDK 17 y JAVA_HOME](https://www.youtube.com/watch?v=Zi3nDD7KNEg), [Instalar IntelliJ IDEA](https://www.youtube.com/watch?v=QxRF-jMMvos), [Primer Hola Mundo en IntelliJ](https://www.youtube.com/watch?v=WB3K_7yBwa8)
- **Material:** [S3-JPA](https://drive.google.com/file/d/1oq8bHt1zIw3I-AvvS_BnsqkeeLMg8ki2/view), [S3-TA1](https://drive.google.com/file/d/1w93BWuUmXim-GV1fUnfdOmFzcs59REGK/view), [demoVI_completa_miercoles](https://drive.google.com/file/d/1ur7AWuij4es0MKdDYG3oAM86ZrkymIvh/view)

### Día 11 · jue 31/12 · Capas, DTO, relaciones y Swagger
- Paquetes entities / dtos / repositories / servicesinterfaces / servicesimplements / controllers
- DTOs, `@ManyToOne`, `@Query`
- Swagger (springdoc) y validaciones con `@Valid`
- **Videos exactos:** [Instalar JDK 17 y JAVA_HOME](https://www.youtube.com/watch?v=Zi3nDD7KNEg), [Instalar IntelliJ IDEA](https://www.youtube.com/watch?v=QxRF-jMMvos), [Primer Hola Mundo en IntelliJ](https://www.youtube.com/watch?v=WB3K_7yBwa8)
- **Material:** [S3-TA2](https://drive.google.com/file/d/1N9NpqpvwnJSuDSMr8rPhzN-fplidYfqb/view), [S4-TA1](https://drive.google.com/file/d/1tb_WWBzbII5pe8J3_Afrr5a0BEB4RoOi/view), [demoVI_09_09_26](https://drive.google.com/file/d/1eEc_83BGkwLUCX7vbbMgB8LNzpf9gjMl/view), [ActividadIndividualVI](https://drive.google.com/file/d/1_2MKEjUq39xSK9oePbBIgKt3vi9c02xD/view)

### Día 12 · vie 01/01 · Spring Security y JWT
- Autenticación vs autorización, roles, BCrypt
- Users y Roles, `SecurityFilterChain`, `UserDetailsService`
- Login que genera JWT y filtro que lo valida
- **Videos exactos:** [Instalar JDK 17 y JAVA_HOME](https://www.youtube.com/watch?v=Zi3nDD7KNEg), [Instalar IntelliJ IDEA](https://www.youtube.com/watch?v=QxRF-jMMvos), [Primer Hola Mundo en IntelliJ](https://www.youtube.com/watch?v=WB3K_7yBwa8)
- **Material:** [S4-SEC](https://drive.google.com/file/d/1BSqA0xmJdbYMqg0bXXn4sTzSCnQcyCgb/view), [S4-TA2](https://drive.google.com/file/d/1nt6C4nt5JOfyYtJw46DvCdCyiaiu3NoV/view), [S4-TA3](https://drive.google.com/file/d/1Wf8L6ZGOnIAa2ielxcmGz_iVgieGUJIa/view), [demoVI_seguridad.rar](https://drive.google.com/file/d/1dKTdHobRB2thO-2BEWU1ToFjUWzLFjNg/view)

### Día 13 · sáb 02/01 · EXAMEN 2: tipo PC1 (API REST con JPA)
- Resolver una versión de la PC1 en 3 horas y comparar con la solución
- **Material:** [Carpeta PC1](https://drive.google.com/drive/folders/17jCedZ5-pxYjVPi4-kf-FVDFSCx7wd3H), [PC1 v1](https://drive.google.com/file/d/1DPi-c67Z9mCEtWxBXKbO63L0bYGRv3w6/view), [PC1 v2](https://drive.google.com/file/d/1FyHg071x7QwMcpZT7bQKOJYdvfbkgq1y/view), [pc1-web-202620.zip](https://drive.google.com/file/d/1Iqf1R0AMeg_0VmMAHqAXCL2JTNY94jlY/view)

### Día 14 · dom 03/01 · TRABAJO 2: Spring Security individual
- Resolver el trabajo de la profesora y proteger endpoints por rol
- **Material:** [Trabajo individual Spring Security](https://drive.google.com/file/d/1N8xxuYRW5Ez8vulmXVRpQDGGNXZXFoW_/view)

### Día 15 · lun 04/01 · Roles con @PreAuthorize y simulacro de EP
- `@EnableMethodSecurity` y `@PreAuthorize`
- Simulacro completo con practicaEP o EP práctico A/B
- **Videos exactos:** [Instalar JDK 17 y JAVA_HOME](https://www.youtube.com/watch?v=Zi3nDD7KNEg), [Instalar IntelliJ IDEA](https://www.youtube.com/watch?v=QxRF-jMMvos), [Primer Hola Mundo en IntelliJ](https://www.youtube.com/watch?v=WB3K_7yBwa8)
- **Material:** [demoVI_roles_aplicados](https://drive.google.com/file/d/1JSFFzvdqjjWTwIecneVpIf--ynOh3CAy/view), [EjerciciosIndividualesSeguridad](https://drive.google.com/file/d/17WSQNe9d1OE7RmgBt56EPX6pPNvNl2EK/view), [practicaEP](https://drive.google.com/file/d/1SEbFwuja-0Q9PEgP6V2rLWUfvP78u6QA/view), [EP práctico A](https://drive.google.com/file/d/1zCtkY1UMVO2CjKq6sYY2BXF3DHu2vsGl/view), [EP práctico B](https://drive.google.com/file/d/1W0bUXoqGgT6lwE9B6oTvXJConxEdQNk-/view), [Exámenes recopilados EP](https://drive.google.com/file/d/11KzZhngqSGFzUyd_KU88gXJiXMiKgSlT/view)

---

## Evaluaciones

| Día | Fecha | Evaluación | Tipo |
|---|---|---|---|
| 6 | sáb 26/12 | Java básico | Examen |
| 7 | dom 27/12 | Programa en consola con menú | Trabajo |
| 13 | sáb 02/01 | Tipo PC1: API REST + JPA | Examen |
| 14 | dom 03/01 | Spring Security individual | Trabajo |
| 15 | lun 04/01 | Simulacro de Examen Parcial | Examen |

## Ojo con la semana 2
Con 3 horas diarias, la semana 2 está muy cargada (POO en un día, Security en un día). Si se atrasan, la opción más sana es usar el domingo 03/01 para terminar Security en vez del trabajo, y dejar el trabajo de Security para el día 15.
