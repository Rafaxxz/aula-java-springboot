/* Contenido del plan de 15 dias.
   Basado en el material de la profesora (Arquitectura de Aplicaciones Web, 1ASI0705)
   y en videos de YouTube en espanol. Ver docs/plan-15-dias.md */

window.AULA_DATA = (function () {
  const yt = (titulo, id) => ({ tipo: "video", titulo, id });
  const pl = (titulo, list) => ({ tipo: "playlist", titulo, list });
  const busca = (titulo, q) => ({ tipo: "buscar", titulo, q });
  const doc = (titulo, id, ext) => ({ titulo, id, ext });
  const carpeta = (titulo, id) => ({ titulo, id, ext: "carpeta" });

  const V = {
    instalar: yt("Instalar IntelliJ IDEA y JDK 17 en Windows", "QxRF-jMMvos"),
    javaCompleto: yt("Java desde cero: curso completo para principiantes", "JOAqpdM36wI"),
    javaPlaylist: pl("Curso Java para principiantes (lista)", "PLQxX2eiEaqbwxYrMUJ6gRz82mLzUeeJy9"),
    pooPlaylist: pl("Curso de POO con Java (lista)", "PLQxX2eiEaqbwNP20GMMCjRslRq2lOLWlg"),
    springPlaylist: pl("Spring Boot + JPA + PostgreSQL + API REST (lista)", "PLI4dAv2GvnrQ-aiqTCi4e_O3kEbEz-4DZ"),
    springCrud: yt("Spring Boot desde cero: CRUD con JPA y validación", "FuOMo-btSk8"),
    security: yt("Spring Security 6 + Spring Boot 3 + JWT desde lo básico", "5MBYlYSczGg"),
  };

  const M = {
    manual: doc("Manual de instalación v2", "1Gjcf4MIWR6MpY9LI7zLbyyCpd7G1DMhW", "pdf"),
    software: doc("Lista de software del curso", "1I0UqOQqaniREt0MwmlfX7mDtz-8JYrdA", "txt"),
    linksJava: doc("Links de ejemplos Java", "1b-jl-lMcwR-ZDXHMmOCFKMQFAlsPLQzW", "txt"),
    libros: doc("Libros recomendados", "16aAQY6N9hL6vxD7FcG1t51B9lmPE71v-", "txt"),
    s1intro: doc("S1 · Introducción al curso", "1VlrTYX_Y1c7AI3efBYUEB-ZpGH5IZKAP", "pdf"),
    s1poo: doc("S1 · Java orientado a objetos", "170QWSYHx-TKOGbULrrfWaFIwmkwsUZ5F", "pdf"),
    s1ta: doc("S1 · Taller Java POO", "1SMTC0g5-lf9NiQMlkHipuMk03iFuUu6p", "pdf"),
    demoPOO: doc("demoPOO (proyecto)", "134i5TjtqJuw5wBbYh0KQ3eOKw28NoY4x", "zip"),
    s2api: doc("S2 · API REST", "1yS6I08GalOuQPNKPBmuEo0vrC7XURRZv", "pdf"),
    s2ta: doc("S2 · Taller API REST en memoria", "1eGbieoGc5snpNfXV0TwYMaT7xhISdals", "pdf"),
    demoVIppt: doc("demoVI · diapositivas", "1e4011mx0d0sgGu7BQnuTn3_NRbkhWBSb", "pptx"),
    demoVI2: doc("demoVI semana 2 (proyecto)", "1ofz9A35qUV0VyEJ0xOVL24OxRCk8ahg-", "zip"),
    demoVIc: doc("demoVI completa (proyecto)", "1ur7AWuij4es0MKdDYG3oAM86ZrkymIvh", "zip"),
    actVI: doc("Actividad individual VI", "1_2MKEjUq39xSK9oePbBIgKt3vi9c02xD", "docx"),
    s3jpa: doc("S3 · Spring Data JPA", "1oq8bHt1zIw3I-AvvS_BnsqkeeLMg8ki2", "pdf"),
    s3ta1: doc("S3 · Taller JPA y logs", "1w93BWuUmXim-GV1fUnfdOmFzcs59REGK", "pdf"),
    s3ta2: doc("S3 · Taller 2", "1N9NpqpvwnJSuDSMr8rPhzN-fplidYfqb", "pdf"),
    demoVI09: doc("demoVI 09/09 (proyecto)", "1eEc_83BGkwLUCX7vbbMgB8LNzpf9gjMl", "zip"),
    s4ta1: doc("S4 · Taller Swagger", "1tb_WWBzbII5pe8J3_Afrr5a0BEB4RoOi", "pdf"),
    s4sec: doc("S4 · Spring Security", "1BSqA0xmJdbYMqg0bXXn4sTzSCnQcyCgb", "pdf"),
    s4ta2: doc("S4 · Taller 2 Security", "1nt6C4nt5JOfyYtJw46DvCdCyiaiu3NoV", "pdf"),
    s4ta3: doc("S4 · Taller 3 Security", "1Wf8L6ZGOnIAa2ielxcmGz_iVgieGUJIa", "pdf"),
    demoSec: doc("demoVI seguridad (proyecto)", "1dKTdHobRB2thO-2BEWU1ToFjUWzLFjNg", "rar"),
    trabSec: doc("Trabajo individual Spring Security", "1N8xxuYRW5Ez8vulmXVRpQDGGNXZXFoW_", "docx"),
    roles: doc("demoVI roles aplicados (proyecto)", "1JSFFzvdqjjWTwIecneVpIf--ynOh3CAy", "zip"),
    ejSeg: doc("Ejercicios individuales de seguridad", "17WSQNe9d1OE7RmgBt56EPX6pPNvNl2EK", "docx"),
    practEP: doc("Práctica para el EP", "1SEbFwuja-0Q9PEgP6V2rLWUfvP78u6QA", "docx"),
    pc1f: carpeta("Carpeta PC1", "17jCedZ5-pxYjVPi4-kf-FVDFSCx7wd3H"),
    pc1a: doc("PC1 versión 1", "1DPi-c67Z9mCEtWxBXKbO63L0bYGRv3w6", "docx"),
    pc1b: doc("PC1 versión 2", "1FyHg071x7QwMcpZT7bQKOJYdvfbkgq1y", "docx"),
    pc1sol: doc("PC1 solución (proyecto)", "1Iqf1R0AMeg_0VmMAHqAXCL2JTNY94jlY", "zip"),
    epA: doc("EP práctico A", "1zCtkY1UMVO2CjKq6sYY2BXF3DHu2vsGl", "docx"),
    epB: doc("EP práctico B", "1W0bUXoqGgT6lwE9B6oTvXJConxEdQNk-", "docx"),
    epRec: doc("Exámenes recopilados EP", "11KzZhngqSGFzUyd_KU88gXJiXMiKgSlT", "zip"),
  };

  // bloque: v = video (1 h), p = practica (1 h 30 min), e = ejercicios (30 min)
  const t = (bloque, titulo, detalle, vid) => ({ bloque, titulo, detalle: detalle || "", vid });

  const dias = [
    {
      semana: 1, titulo: "Instalación y Hola Mundo",
      resumen: "Dejar listo el entorno y ejecutar el primer programa en Java.",
      temas: [
        t("v", "Instalar JDK 17 y configurar JAVA_HOME", "Video exacto del tema.", 0),
        t("v", "Instalar IntelliJ IDEA", "Licencia gratis con correo UPC.", 1),
        t("p", "Crear el primer proyecto y ejecutar HolaMundo", "Taller S1, ejercicio 1.", 2),
        t("p", "Imprimir con System.out.println y declarar variables", "Probar varios mensajes y valores."),
        t("e", "Dejar instalados PostgreSQL y Postman", "Se usan desde la semana 2."),
      ],
      videos: [yt("Instalar JDK 17 y configurar JAVA_HOME y PATH", "Zi3nDD7KNEg"), V.instalar, yt("Tu primer Hola Mundo en IntelliJ IDEA", "WB3K_7yBwa8"), V.javaCompleto],
      material: [M.manual, M.software, M.s1intro, M.s1ta],
      codigo: { archivo: "HolaMundo.java", texto:
`public class HolaMundo {
    public static void main(String[] args) {
        System.out.println("Hola, Mundo en Java");
        String nombre = "Day";
        int dia = 1;
        System.out.println("Hola " + nombre + ", hoy es el dia " + dia);
    }
}` },
      retos: ["Imprime tu nombre, tu edad y tu carrera en tres líneas.", "Cambia el mensaje y vuelve a ejecutar con el botón Run de IntelliJ."],
    },
    {
      semana: 1, titulo: "Variables, tipos y operadores",
      resumen: "Guardar datos, operar con ellos y leer valores del teclado.",
      temas: [
        t("v", "Tipos de datos: int, double, boolean, char y String", "", 0),
        t("v", "Operadores aritméticos, de comparación y lógicos", "", 1),
        t("p", "Leer datos del teclado con Scanner", "", 2),
        t("e", "Ejercicios: calculadora simple, soles a dólares, área de figuras"),
      ],
      videos: [yt("Tipos de datos y variables en Java", "ZJEHc8oQw_0"), yt("Operadores aritméticos, relacionales y lógicos", "fMw1vvk_EyI"), yt("Leer datos desde el teclado con Scanner", "qjfUNeDwTrU"), busca("Buscar más: variables y Scanner", "java variables tipos de datos scanner español")],
      material: [M.linksJava],
      codigo: { archivo: "Calculadora.java", texto:
`import java.util.Scanner;

public class Calculadora {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Primer numero: ");
        double a = sc.nextDouble();
        System.out.print("Segundo numero: ");
        double b = sc.nextDouble();
        System.out.println("Suma: " + (a + b));
        System.out.println("Promedio: " + (a + b) / 2);
    }
}` },
      retos: ["Pide un monto en soles y muéstralo en dólares (tipo de cambio 3.75).", "Pide base y altura y muestra el área de un triángulo."],
    },
    {
      semana: 1, titulo: "Condicionales",
      resumen: "Tomar decisiones en el programa con if y switch.",
      temas: [
        t("v", "if, else if y else", "", 0),
        t("v", "switch", "", 1),
        t("p", "Programa: nota aprobada o desaprobada (escala 0 a 20)"),
        t("e", "Ejercicios: mayor de tres números y menú de opciones"),
      ],
      videos: [yt("Condicionales: if, else y else if", "0PJyBc2BcjQ"), yt("Condicional switch-case", "ZcXajnnsm3I"), yt("Comparar String con equals", "WSQvaPHsm64"), busca("Buscar más: if, else y switch", "java if else switch español principiantes")],
      material: [M.linksJava],
      codigo: { archivo: "Nota.java", texto:
`import java.util.Scanner;

public class Nota {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Ingresa tu nota: ");
        int nota = sc.nextInt();
        if (nota >= 13) {
            System.out.println("Aprobado");
        } else if (nota >= 11) {
            System.out.println("En riesgo");
        } else {
            System.out.println("Desaprobado");
        }
    }
}` },
      retos: ["Lee tres números y muestra el mayor.", "Haz un menú con switch: 1 sumar, 2 restar, 3 salir."],
    },
    {
      semana: 1, titulo: "Bucles",
      resumen: "Repetir instrucciones con for, while y do-while.",
      temas: [
        t("v", "for, while y do-while", "", 0),
        t("v", "break y continue", "", 1),
        t("p", "Tabla de multiplicar y suma de 1 a N"),
        t("e", "Ejercicios: adivinar un número y menú que se repite"),
      ],
      videos: [yt("Ciclos for, while y do-while", "gZq4_4wcPIs"), yt("While, do-while, break y continue", "vYjMMJTVgic"), busca("Buscar más: bucles en Java", "java bucles for while do while español")],
      material: [M.linksJava],
      codigo: { archivo: "Tabla.java", texto:
`public class Tabla {
    public static void main(String[] args) {
        int n = 7;
        for (int i = 1; i <= 12; i++) {
            System.out.println(n + " x " + i + " = " + (n * i));
        }
    }
}` },
      retos: ["Pide N y muestra la suma de 1 a N con un while.", "Repite un menú con do-while hasta que el usuario elija salir."],
    },
    {
      semana: 1, titulo: "Arreglos, métodos y String",
      resumen: "Guardar varios datos, ordenar el código en métodos y repasar para el examen.",
      temas: [
        t("v", "Arreglos: crear, llenar y recorrer", "", 0),
        t("v", "Métodos con parámetros y return", "", 1),
        t("p", "Métodos de String: length, equals, toUpperCase, substring", "", 2),
        t("e", "Repaso general de la semana para el examen"),
      ],
      videos: [yt("Arreglos (arrays) en Java", "KZwMRL2q6O8"), yt("Métodos con retorno y parámetros", "8jLYX-5e_cU"), yt("Operaciones con String", "OhFvZXuGeII"), busca("Buscar más: arreglos y métodos", "java arreglos y metodos español principiantes")],
      material: [M.linksJava, M.libros],
      codigo: { archivo: "Promedio.java", texto:
`public class Promedio {
    static double promedio(int[] notas) {
        int suma = 0;
        for (int n : notas) {
            suma += n;
        }
        return (double) suma / notas.length;
    }

    public static void main(String[] args) {
        int[] notas = {15, 12, 18, 14};
        System.out.println("Promedio: " + promedio(notas));
    }
}` },
      retos: ["Crea un método que reciba un arreglo y devuelva la nota más alta.", "Compara dos String con equals y explica por qué no se usa ==."],
    },
    {
      semana: 1, titulo: "Examen 1: Java básico", eval: "Examen",
      resumen: "3 horas sin ver soluciones: variables, condicionales, bucles, arreglos y métodos.",
      temas: [
        t("p", "Resolver el examen en 3 horas"),
        t("e", "Corregir juntos y anotar los errores en la bitácora"),
        t("e", "Registrar la nota en Exámenes y trabajos"),
      ],
      videos: [V.javaCompleto],
      material: [M.linksJava],
      retos: ["Anota los tres temas donde más te equivocaste."],
    },
    {
      semana: 1, titulo: "Trabajo 1: programa en consola", eval: "Trabajo",
      resumen: "Un programa con menú, por ejemplo un registro de notas de alumnos.",
      temas: [
        t("p", "Menú con opciones usando do-while y switch"),
        t("p", "Guardar datos en arreglos y calcular con métodos"),
        t("e", "Revisar el programa del otro y registrar la nota"),
      ],
      videos: [V.javaPlaylist],
      material: [M.linksJava],
      retos: ["Agrega una opción que muestre el promedio y la nota más alta."],
    },
    {
      semana: 2, titulo: "Programación orientada a objetos",
      resumen: "Clases, objetos, encapsulamiento, herencia, polimorfismo e interfaces.",
      temas: [
        t("v", "Clases, objetos y constructores", "Taller S1, ejercicio 2.", 0),
        t("v", "Encapsulamiento: private, getters y setters", "Taller S1, ejercicio 3."),
        t("p", "Herencia, polimorfismo y clases abstractas", "AutoElectrico y reto Vehiculo del taller S1."),
        t("e", "Interfaces y ArrayList de objetos"),
      ],
      videos: [V.pooPlaylist, busca("Buscar más: POO en Java", "programacion orientada a objetos java español")],
      material: [M.s1poo, M.s1ta, M.demoPOO],
      codigo: { archivo: "Automovil.java", texto:
`public class Automovil {
    private String marca;
    private String modelo;
    private int anio;

    public Automovil(String marca, String modelo, int anio) {
        this.marca = marca;
        this.modelo = modelo;
        this.anio = anio;
    }

    public String getMarca() { return marca; }
    public int getAnio() { return anio; }
    public void setAnio(int anio) { this.anio = anio; }
}` },
      retos: ["Crea la clase abstracta Vehiculo con encender() y apagar() y haz que Automovil herede de ella.", "Guarda tres autos en un ArrayList y recórrelo."],
    },
    {
      semana: 2, titulo: "REST y primer Spring Boot",
      resumen: "Qué es una API REST y cómo crear la primera con Spring Boot.",
      temas: [
        t("v", "HTTP, REST, JSON y los verbos GET, POST, PUT y DELETE"),
        t("v", "Crear el proyecto en Spring Initializr", "Maven, Java 17, Spring Web y DevTools."),
        t("p", "CRUD de Producto con lista en memoria", "Taller S2, ejercicios 2 y 3."),
        t("e", "Probar los endpoints en Postman"),
      ],
      videos: [V.springPlaylist, busca("Buscar más: Spring Boot API REST", "spring boot 3 api rest desde cero español")],
      material: [M.s2api, M.s2ta, M.demoVIppt, M.demoVI2],
      codigo: { archivo: "ProductoController.java", texto:
`@RestController
@RequestMapping("/productos")
public class ProductoController {
    private List<Producto> productos = new ArrayList<>();

    @GetMapping
    public List<Producto> listar() {
        return productos;
    }

    @PostMapping
    public Producto crear(@RequestBody Producto producto) {
        producto.setId((long) (productos.size() + 1));
        productos.add(producto);
        return producto;
    }
}` },
      retos: ["Agrega PUT /productos/{id} y DELETE /productos/{id}.", "Agrega búsqueda por nombre: GET /productos?nombre=Laptop."],
    },
    {
      semana: 2, titulo: "Spring Data JPA y PostgreSQL",
      resumen: "Guardar los datos en una base de datos real.",
      temas: [
        t("v", "Crear la base de datos y configurar application.properties"),
        t("v", "Entidades con @Entity, @Id, @GeneratedValue y Lombok"),
        t("p", "Repository con JpaRepository y servicio", "Taller S3, ejercicios 3 y 4."),
        t("e", "Probar el CRUD con la base de datos en Postman"),
      ],
      videos: [V.springCrud, V.springPlaylist, busca("Buscar más: JPA con PostgreSQL", "spring boot jpa postgresql español")],
      material: [M.s3jpa, M.s3ta1, M.demoVIc],
      codigo: { archivo: "application.properties", texto:
`spring.datasource.url=jdbc:postgresql://localhost:5432/aula_db
spring.datasource.username=postgres
spring.datasource.password=tu_clave
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true` },
      retos: ["Crea la entidad Alumno (id, nombre, nota) con su repositorio.", "Lista en Postman los alumnos guardados."],
    },
    {
      semana: 2, titulo: "Capas, DTO, relaciones y Swagger",
      resumen: "Ordenar el proyecto como lo pide la profesora y documentar la API.",
      temas: [
        t("v", "Paquetes: entities, dtos, repositories, servicesinterfaces, servicesimplements, controllers"),
        t("p", "DTOs y relaciones con @ManyToOne"),
        t("p", "Consultas con @Query y validaciones con @Valid"),
        t("e", "Swagger con springdoc y Actividad individual VI"),
      ],
      videos: [V.springCrud, busca("Buscar más: capas y DTO", "spring boot dto service repository capas español"), busca("Buscar más: Swagger", "spring boot 3 swagger springdoc español")],
      material: [M.s3ta2, M.s4ta1, M.demoVI09, M.actVI],
      codigo: { archivo: "AlumnoRepository.java", texto:
`public interface AlumnoRepository extends JpaRepository<Alumno, Integer> {

    @Query("SELECT a FROM Alumno a WHERE a.nota >= :minima")
    List<Alumno> aprobados(@Param("minima") int minima);
}` },
      retos: ["Agrega la entidad Curso y relaciona Alumno con @ManyToOne.", "Abre swagger-ui.html y prueba todos los endpoints."],
    },
    {
      semana: 2, titulo: "Spring Security y JWT",
      resumen: "Proteger la API con usuario, contraseña, roles y token.",
      temas: [
        t("v", "Autenticación vs autorización, roles y BCrypt", "", 0),
        t("p", "Entidades Users y Roles, UserDetailsService"),
        t("p", "SecurityFilterChain, login que genera JWT y filtro que lo valida"),
        t("e", "Probar login y endpoints protegidos en Postman"),
      ],
      videos: [V.security, busca("Buscar más: Spring Security JWT", "spring security 6 jwt spring boot 3 español")],
      material: [M.s4sec, M.s4ta2, M.s4ta3, M.demoSec],
      codigo: { archivo: "SecurityConfig.java", texto:
`@Bean
public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http.csrf(csrf -> csrf.disable())
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/login").permitAll()
            .anyRequest().authenticated())
        .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        .addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class);
    return http.build();
}` },
      retos: ["Crea dos usuarios con roles distintos y prueba el login de cada uno.", "Explica con tus palabras qué viaja dentro del JWT."],
    },
    {
      semana: 2, titulo: "Examen 2: tipo PC1", eval: "Examen",
      resumen: "Resolver una versión de la PC1 de la profesora en 3 horas.",
      temas: [
        t("p", "Resolver la PC1 en 3 horas"),
        t("e", "Comparar con la solución de la profesora"),
        t("e", "Registrar la nota y los errores"),
      ],
      videos: [V.springCrud],
      material: [M.pc1a, M.pc1b, M.pc1sol, M.pc1f],
      retos: ["Anota qué te faltó para terminar a tiempo."],
    },
    {
      semana: 2, titulo: "Trabajo 2: Spring Security individual", eval: "Trabajo",
      resumen: "Resolver el trabajo individual de la profesora.",
      temas: [
        t("p", "Resolver el trabajo individual de Spring Security"),
        t("p", "Proteger los endpoints por rol"),
        t("e", "Entregar y registrar la nota"),
      ],
      videos: [V.security],
      material: [M.trabSec, M.s4sec, M.demoSec],
      retos: ["Prueba que un usuario sin rol ADMIN reciba 403."],
    },
    {
      semana: 2, titulo: "Roles con @PreAuthorize y simulacro de EP", eval: "Examen",
      resumen: "Cerrar Spring Security y hacer un simulacro completo del examen parcial.",
      temas: [
        t("v", "@EnableMethodSecurity y @PreAuthorize"),
        t("p", "Ejercicios individuales de seguridad"),
        t("p", "Simulacro completo: práctica EP o EP práctico A/B"),
        t("e", "Repaso final: anotar los temas débiles"),
      ],
      videos: [V.security, busca("Buscar más: @PreAuthorize y roles", "spring security preauthorize roles español")],
      material: [M.roles, M.ejSeg, M.practEP, M.epA, M.epB, M.epRec],
      codigo: { archivo: "AlumnoController.java", texto:
`@PreAuthorize("hasAuthority('ADMIN')")
@DeleteMapping("/{id}")
public void eliminar(@PathVariable Integer id) {
    alumnoService.eliminar(id);
}` },
      retos: ["Protege un endpoint para ADMIN y otro para ADMIN o ALUMNO."],
    },
  ];

  const evaluaciones = [
    { id: "e1", dia: 6, nombre: "Examen 1: Java básico", tipo: "Examen" },
    { id: "e2", dia: 7, nombre: "Trabajo 1: programa en consola", tipo: "Trabajo" },
    { id: "e3", dia: 13, nombre: "Examen 2: tipo PC1 (API REST con JPA)", tipo: "Examen" },
    { id: "e4", dia: 14, nombre: "Trabajo 2: Spring Security individual", tipo: "Trabajo" },
    { id: "e5", dia: 15, nombre: "Simulacro de examen parcial", tipo: "Examen" },
  ];

  return { dias, evaluaciones, carpetaProfe: "1zYYyMaa3hUxSRxkYUSBcfH-LGuNdDWR8" };
})();
