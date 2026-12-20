/* Secciones extra de lectura con ejemplos de codigo y su salida en consola.
   Se agregan al final de la lectura de cada dia (ver contenido.js). */
(function () {
  const C = window.AULA_CONTENIDO || (window.AULA_CONTENIDO = {});
  const add = (dia, secciones) => { C[dia] = C[dia] || {}; C[dia].lectura = (C[dia].lectura || []).concat(secciones); };

  add(1, [
    { titulo: "Paso a paso: instalar y comprobar Java", parrafos: [
      "1. Descarga el JDK 17 para Windows (instalador .msi o .exe) desde la página de Oracle o de Adoptium y ejecútalo con las opciones por defecto.",
      "2. Busca en Windows \"variables de entorno\", entra a Variables del sistema y crea `JAVA_HOME` con la ruta de instalación, por ejemplo `C:\\Program Files\\Java\\jdk-17`. Luego edita `Path` y agrega `%JAVA_HOME%\\bin`.",
      "3. Abre una terminal nueva (cmd) y escribe `java -version` y `javac -version`. Si ambos responden con la versión 17, quedó bien. Si dice que no se reconoce el comando, revisa el Path y vuelve a abrir la terminal.",
    ], ejemplos: [
      { titulo: "Comprobar en la terminal", codigo: "java -version\njavac -version", salida: "java version \"17.0.x\"\njavac 17.0.x" },
    ]},
    { titulo: "Paso a paso: primer proyecto en IntelliJ", parrafos: [
      "1. Abre IntelliJ y elige New Project. 2. En Name pon `semana1`, en Language elige Java y en JDK selecciona el 17. 3. Marca Add sample code para que cree un `Main` de ejemplo.",
      "4. Abre `src/Main.java`, pulsa el triángulo verde al lado de `main` o usa Shift + F10. Abajo aparece la consola con el resultado.",
      "Para crear otra clase: clic derecho en `src`, New, Java Class, y escribe el nombre con mayúscula inicial, por ejemplo `HolaMundo`.",
    ]},
    { titulo: "Ejemplos para practicar", parrafos: [
      "Copien cada ejemplo en IntelliJ, ejecútenlo y comparen con la salida. Después cambien los valores y vuelvan a ejecutar: así se aprende qué hace cada línea.",
    ], ejemplos: [
      { titulo: "println y print", codigo:
`public class Ejemplo1 {
    public static void main(String[] args) {
        System.out.println("Linea 1");
        System.out.print("Esto no salta ");
        System.out.print("de linea");
        System.out.println();
        System.out.println("Linea 3");
    }
}`, salida: "Linea 1\nEsto no salta de linea\nLinea 3" },
      { titulo: "Unir texto y números con +", codigo:
`public class Ejemplo2 {
    public static void main(String[] args) {
        String nombre = "Day";
        int horas = 3;
        System.out.println("Hola " + nombre);
        System.out.println(nombre + " estudia " + horas + " horas");
        System.out.println("Suma: " + 2 + 3);
        System.out.println("Suma: " + (2 + 3));
    }
}`, salida: "Hola Day\nDay estudia 3 horas\nSuma: 23\nSuma: 5" },
    ], nota: "Fíjense en las dos últimas líneas: sin paréntesis Java pega el 2 y el 3 como texto. Con paréntesis primero suma y luego une." },
    { titulo: "Comentarios", parrafos: [
      "Los comentarios son notas que Java ignora. `// texto` comenta una línea y `/* texto */` varias. Úsenlos para explicar qué hace cada parte, sobre todo en los exámenes.",
    ]},
  ]);

  add(2, [
    { titulo: "Ejemplos con variables y tipos", parrafos: [
      "Declarar es reservar el espacio (`int edad;`) y asignar es darle valor (`edad = 20;`). Se puede hacer todo junto: `int edad = 20;`. Una variable se puede reasignar, pero siempre con el mismo tipo.",
    ], ejemplos: [
      { titulo: "Declarar, asignar y reasignar", codigo:
`int edad = 19;
double promedio = 15.5;
boolean aprobado = true;
char seccion = 'A';
String curso = "Arquitectura Web";

System.out.println(curso + " - seccion " + seccion);
edad = edad + 1;
System.out.println("Edad el proximo ano: " + edad);
System.out.println("Aprobado: " + aprobado + ", promedio " + promedio);`, salida: "Arquitectura Web - seccion A\nEdad el proximo ano: 20\nAprobado: true, promedio 15.5" },
    ]},
    { titulo: "Conversión entre tipos (casting)", parrafos: [
      "De un tipo pequeño a uno grande la conversión es automática: un `int` cabe en un `double`. Al revés hay que forzarla con un cast y se pierden los decimales: `(int) 9.8` da `9`, no redondea.",
      "Para convertir texto a número se usa `Integer.parseInt(\"25\")` o `Double.parseDouble(\"3.5\")`. Si el texto no es un número sale el error `NumberFormatException`.",
    ], ejemplos: [
      { titulo: "Casting y división", codigo:
`int a = 7, b = 2;
System.out.println(a / b);
System.out.println(a / 2.0);
System.out.println((double) a / b);
System.out.println((int) 9.8);
System.out.println(Integer.parseInt("25") + 5);`, salida: "3\n3.5\n3.5\n9\n30" },
    ]},
    { titulo: "Operadores en acción", parrafos: [
      "El `%` sirve mucho: `n % 2 == 0` dice si un número es par, y `segundos % 60` da los segundos que sobran al pasar a minutos.",
      "`x++` y `++x` suman 1. La diferencia solo se nota si los usas dentro de otra expresión, así que por ahora úsenlos solos en su línea.",
    ], ejemplos: [
      { titulo: "Par o impar y minutos", codigo:
`int n = 17;
System.out.println(n % 2 == 0);
int totalSeg = 135;
int min = totalSeg / 60;
int seg = totalSeg % 60;
System.out.println(min + " min " + seg + " s");
int puntos = 10;
puntos += 5;
puntos++;
System.out.println(puntos);`, salida: "false\n2 min 15 s\n16" },
      { titulo: "Operadores lógicos", codigo:
`int nota = 14;
int asistencia = 60;
System.out.println(nota >= 13 && asistencia >= 70);
System.out.println(nota >= 13 || asistencia >= 70);
System.out.println(!(nota >= 13));`, salida: "false\ntrue\nfalse" },
    ]},
    { titulo: "Programa completo con Scanner", parrafos: [
      "Este es el patrón que van a repetir mucho: crear el Scanner, pedir datos con un mensaje, guardar en variables, calcular y mostrar. Lo que está después de la flecha en la salida es lo que escribe el usuario.",
    ], ejemplos: [
      { titulo: "Conversor de soles a dólares", codigo:
`import java.util.Scanner;

public class Conversor {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        final double TIPO_CAMBIO = 3.75;

        System.out.print("Tu nombre: ");
        String nombre = sc.nextLine();
        System.out.print("Monto en soles: ");
        double soles = sc.nextDouble();

        double dolares = soles / TIPO_CAMBIO;
        System.out.println(nombre + ", tienes " + dolares + " dolares");
        System.out.printf("Redondeado: %.2f dolares%n", dolares);
    }
}`, salida: "Tu nombre: -> Day\nMonto en soles: -> 150\nDay, tienes 40.0 dolares\nRedondeado: 40.00 dolares" },
    ], nota: "`printf` con `%.2f` muestra el número con 2 decimales. `%n` es un salto de línea." },
  ]);

  add(3, [
    { titulo: "Ejemplos con if", parrafos: [
      "Se pueden anidar condiciones (un if dentro de otro), pero si se vuelve difícil de leer, es mejor combinar con `&&` o `||`.",
    ], ejemplos: [
      { titulo: "Mayor de tres números", codigo:
`int a = 8, b = 15, c = 11;
int mayor;
if (a >= b && a >= c) {
    mayor = a;
} else if (b >= c) {
    mayor = b;
} else {
    mayor = c;
}
System.out.println("El mayor es " + mayor);`, salida: "El mayor es 15" },
      { titulo: "Par o impar con Scanner", codigo:
`Scanner sc = new Scanner(System.in);
System.out.print("Numero: ");
int n = sc.nextInt();
if (n % 2 == 0) {
    System.out.println(n + " es par");
} else {
    System.out.println(n + " es impar");
}`, salida: "Numero: -> 7\n7 es impar" },
    ]},
    { titulo: "Comparar String: el error más común", parrafos: [
      "Con texto leído del teclado, `==` puede dar `false` aunque se vea igual, porque compara la dirección en memoria. Siempre usen `equals`.",
    ], ejemplos: [
      { titulo: "equals y equalsIgnoreCase", codigo:
`String respuesta = "SI";
System.out.println(respuesta.equals("si"));
System.out.println(respuesta.equalsIgnoreCase("si"));
if (respuesta.equalsIgnoreCase("si")) {
    System.out.println("Continuamos");
}`, salida: "false\ntrue\nContinuamos" },
    ]},
    { titulo: "Operador ternario", parrafos: [
      "Es un if corto que devuelve un valor: `condicion ? valorSiVerdad : valorSiFalso`. Útil para mensajes simples.",
    ], ejemplos: [
      { titulo: "Ternario", codigo:
`int nota = 12;
String estado = nota >= 13 ? "Aprobado" : "Desaprobado";
System.out.println(estado);`, salida: "Desaprobado" },
    ]},
    { titulo: "Ejemplos con switch", parrafos: [
      "Varios `case` pueden compartir el mismo bloque si los pones seguidos. switch funciona con `int`, `char`, `String` y enums, pero no con `double` ni `boolean`.",
    ], ejemplos: [
      { titulo: "Menú con switch clásico", codigo:
`int opcion = 2;
double a = 10, b = 4;
switch (opcion) {
    case 1:
        System.out.println("Suma: " + (a + b));
        break;
    case 2:
        System.out.println("Resta: " + (a - b));
        break;
    case 3:
        System.out.println("Multiplicacion: " + (a * b));
        break;
    default:
        System.out.println("Opcion no valida");
}`, salida: "Resta: 6.0" },
      { titulo: "Días con switch de flecha y casos agrupados", codigo:
`String dia = "sabado";
switch (dia) {
    case "sabado", "domingo" -> System.out.println("Toca examen o trabajo");
    case "lunes" -> System.out.println("Empieza la semana");
    default -> System.out.println("Clase normal");
}`, salida: "Toca examen o trabajo" },
    ]},
  ]);

  add(4, [
    { titulo: "Ejemplos con for", parrafos: [
      "El contador puede ir hacia atrás (`i--`) o saltar de a varios (`i += 2`). Cuidado con usar `<=` o `<`: es la fuente más común de errores de una vuelta de más o de menos.",
    ], ejemplos: [
      { titulo: "Contar, contar hacia atrás y pares", codigo:
`for (int i = 1; i <= 5; i++) {
    System.out.print(i + " ");
}
System.out.println();
for (int i = 5; i >= 1; i--) {
    System.out.print(i + " ");
}
System.out.println();
for (int i = 0; i <= 10; i += 2) {
    System.out.print(i + " ");
}`, salida: "1 2 3 4 5 \n5 4 3 2 1 \n0 2 4 6 8 10 " },
      { titulo: "Suma y promedio de N notas", codigo:
`Scanner sc = new Scanner(System.in);
System.out.print("Cuantas notas: ");
int n = sc.nextInt();
int suma = 0;
for (int i = 1; i <= n; i++) {
    System.out.print("Nota " + i + ": ");
    suma += sc.nextInt();
}
System.out.println("Promedio: " + (double) suma / n);`, salida: "Cuantas notas: -> 3\nNota 1: -> 14\nNota 2: -> 17\nNota 3: -> 12\nPromedio: 14.333333333333334" },
    ]},
    { titulo: "Ejemplos con while y do-while", parrafos: [
      "Usen `while` cuando no saben cuántas vueltas habrá, por ejemplo validar que el usuario escriba una nota entre 0 y 20.",
    ], ejemplos: [
      { titulo: "Validar una entrada", codigo:
`Scanner sc = new Scanner(System.in);
System.out.print("Nota (0 a 20): ");
int nota = sc.nextInt();
while (nota < 0 || nota > 20) {
    System.out.print("Invalida, intenta otra vez: ");
    nota = sc.nextInt();
}
System.out.println("Nota registrada: " + nota);`, salida: "Nota (0 a 20): -> 25\nInvalida, intenta otra vez: -> 18\nNota registrada: 18" },
      { titulo: "Menú que se repite con do-while", codigo:
`Scanner sc = new Scanner(System.in);
int opcion;
do {
    System.out.println("1. Saludar");
    System.out.println("2. Salir");
    System.out.print("Opcion: ");
    opcion = sc.nextInt();
    if (opcion == 1) {
        System.out.println("Hola!");
    }
} while (opcion != 2);
System.out.println("Fin");`, salida: "1. Saludar\n2. Salir\nOpcion: -> 1\nHola!\n1. Saludar\n2. Salir\nOpcion: -> 2\nFin" },
    ]},
    { titulo: "break, continue y bucles anidados", parrafos: [
      "Un bucle dentro de otro se llama anidado: por cada vuelta del de afuera, el de adentro hace todas sus vueltas. Así se recorren tablas y matrices.",
    ], ejemplos: [
      { titulo: "continue y break", codigo:
`for (int i = 1; i <= 10; i++) {
    if (i % 3 == 0) continue;
    if (i > 7) break;
    System.out.print(i + " ");
}`, salida: "1 2 4 5 7 " },
      { titulo: "Bucles anidados: mini tabla", codigo:
`for (int fila = 1; fila <= 3; fila++) {
    for (int col = 1; col <= 3; col++) {
        System.out.print(fila * col + "\\t");
    }
    System.out.println();
}`, salida: "1\t2\t3\t\n2\t4\t6\t\n3\t6\t9\t" },
    ], nota: "`\\t` es una tabulación, sirve para alinear columnas." },
  ]);

  add(5, [
    { titulo: "Ejemplos con arreglos", parrafos: [
      "Patrones que salen en casi todos los exámenes: sumar, promediar, buscar el mayor y el menor, contar cuántos cumplen algo y buscar un valor.",
    ], ejemplos: [
      { titulo: "Mayor, menor y aprobados", codigo:
`int[] notas = {14, 9, 18, 12, 16};
int mayor = notas[0], menor = notas[0], aprobados = 0;
for (int n : notas) {
    if (n > mayor) mayor = n;
    if (n < menor) menor = n;
    if (n >= 13) aprobados++;
}
System.out.println("Mayor: " + mayor);
System.out.println("Menor: " + menor);
System.out.println("Aprobados: " + aprobados + " de " + notas.length);`, salida: "Mayor: 18\nMenor: 9\nAprobados: 3 de 5" },
      { titulo: "Llenar un arreglo con Scanner", codigo:
`Scanner sc = new Scanner(System.in);
String[] nombres = new String[3];
for (int i = 0; i < nombres.length; i++) {
    System.out.print("Alumno " + (i + 1) + ": ");
    nombres[i] = sc.next();
}
System.out.println(Arrays.toString(nombres));`, salida: "Alumno 1: -> Day\nAlumno 2: -> Rafael\nAlumno 3: -> Ana\n[Day, Rafael, Ana]" },
    ], nota: "Para usar `Arrays.toString` agrega `import java.util.Arrays;` arriba. Un arreglo nuevo de `int` empieza con ceros y uno de `String` con `null`." },
    { titulo: "Métodos paso a paso", parrafos: [
      "Piensen en un método como una pequeña máquina: le das datos (parámetros), hace su trabajo y te devuelve un resultado (return). Al llamarlo, los valores que pasas se llaman argumentos.",
      "Un método puede llamar a otro. Así el `main` queda corto y se lee como una lista de pasos.",
    ], ejemplos: [
      { titulo: "Métodos con y sin retorno", codigo:
`public class Notas {
    static void saludar(String nombre) {
        System.out.println("Hola " + nombre);
    }

    static double promedio(int a, int b, int c) {
        return (a + b + c) / 3.0;
    }

    static String estado(double prom) {
        if (prom >= 13) return "Aprobado";
        if (prom >= 11) return "En riesgo";
        return "Desaprobado";
    }

    public static void main(String[] args) {
        saludar("Day");
        double p = promedio(14, 12, 16);
        System.out.println("Promedio: " + p);
        System.out.println(estado(p));
    }
}`, salida: "Hola Day\nPromedio: 14.0\nAprobado" },
      { titulo: "Método que recibe un arreglo", codigo:
`static int contarMayores(int[] datos, int limite) {
    int c = 0;
    for (int d : datos) {
        if (d > limite) c++;
    }
    return c;
}

// en main:
int[] horas = {3, 2, 4, 3, 1};
System.out.println(contarMayores(horas, 2));`, salida: "3" },
    ]},
    { titulo: "Ejemplos con String", parrafos: [
      "Recuerden que las posiciones empiezan en 0 y que `substring(inicio, fin)` no incluye la posición `fin`.",
    ], ejemplos: [
      { titulo: "Métodos más usados", codigo:
`String s = "Spring Boot";
System.out.println(s.length());
System.out.println(s.toUpperCase());
System.out.println(s.charAt(0));
System.out.println(s.indexOf("Boot"));
System.out.println(s.substring(7));
System.out.println(s.replace("Boot", "Security"));
System.out.println(s.contains("ring"));
System.out.println("  hola  ".trim() + "|");`, salida: "11\nSPRING BOOT\nS\n7\nBoot\nSpring Security\ntrue\nhola|" },
      { titulo: "Recorrer un texto letra por letra", codigo:
`String palabra = "java";
int vocales = 0;
for (int i = 0; i < palabra.length(); i++) {
    char c = palabra.charAt(i);
    if ("aeiou".indexOf(c) >= 0) vocales++;
}
System.out.println("Vocales: " + vocales);`, salida: "Vocales: 2" },
    ]},
  ]);

  add(8, [
    { titulo: "Ejemplo completo de POO", parrafos: [
      "Este ejemplo junta todo lo del día: una clase abstracta, herencia, sobrescritura, una interfaz y una lista de objetos recorrida con polimorfismo.",
    ], ejemplos: [
      { titulo: "Vehiculo, Automovil y AutoElectrico", codigo:
`interface Cargable {
    void cargar();
}

abstract class Vehiculo {
    protected String marca;
    Vehiculo(String marca) { this.marca = marca; }
    abstract String encender();
}

class Automovil extends Vehiculo {
    Automovil(String marca) { super(marca); }
    @Override
    String encender() { return marca + ": motor a gasolina encendido"; }
}

class AutoElectrico extends Vehiculo implements Cargable {
    private int bateria = 40;
    AutoElectrico(String marca) { super(marca); }
    @Override
    String encender() { return marca + ": encendido en silencio (" + bateria + "%)"; }
    public void cargar() { bateria = 100; }
}

// en main:
List<Vehiculo> autos = new ArrayList<>();
autos.add(new Automovil("Toyota"));
AutoElectrico tesla = new AutoElectrico("Tesla");
autos.add(tesla);
for (Vehiculo v : autos) System.out.println(v.encender());
tesla.cargar();
System.out.println(tesla.encender());`, salida: "Toyota: motor a gasolina encendido\nTesla: encendido en silencio (40%)\nTesla: encendido en silencio (100%)" },
      { titulo: "Setter con validación", codigo:
`public void setAnio(int anio) {
    if (anio < 1990) {
        System.out.println("Anio no valido");
        return;
    }
    this.anio = anio;
}`, salida: "" },
    ]},
  ]);

  add(9, [
    { titulo: "Cómo se ve una petición y su respuesta", parrafos: [
      "En Postman eliges el verbo, escribes la URL y, para POST o PUT, en Body eliges raw y JSON. El servidor responde con un código y un cuerpo JSON.",
    ], ejemplos: [
      { titulo: "POST /productos", codigo:
`POST http://localhost:8080/productos
Content-Type: application/json

{
  "nombre": "Monitor",
  "precio": 299.99
}`, salida: "200 OK\n{\n  \"id\": 4,\n  \"nombre\": \"Monitor\",\n  \"precio\": 299.99\n}" },
      { titulo: "Responder con el código correcto usando ResponseEntity", codigo:
`@GetMapping("/{id}")
public ResponseEntity<Producto> buscar(@PathVariable Long id) {
    for (Producto p : productos) {
        if (p.getId().equals(id)) return ResponseEntity.ok(p);
    }
    return ResponseEntity.notFound().build();
}`, salida: "GET /productos/1  -> 200 OK con el producto\nGET /productos/99 -> 404 Not Found" },
    ]},
  ]);

  add(10, [
    { titulo: "Ejemplo de entidad, repositorio y servicio", parrafos: [
      "Con Lombok, `@Data` genera getters, setters y toString; `@NoArgsConstructor` y `@AllArgsConstructor` generan los constructores. JPA necesita el constructor vacío.",
    ], ejemplos: [
      { titulo: "Entidad Alumno", codigo:
`@Entity
@Table(name = "alumnos")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Alumno {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "nombre", length = 60, nullable = false)
    private String nombre;

    private int nota;
}`, salida: "Tabla creada en PostgreSQL: alumnos(id, nombre, nota)" },
      { titulo: "Repositorio con métodos por nombre", codigo:
`public interface AlumnoRepository extends JpaRepository<Alumno, Integer> {
    List<Alumno> findByNotaGreaterThanEqual(int nota);
    List<Alumno> findByNombreContainingIgnoreCase(String texto);
}`, salida: "Spring genera el SQL solo a partir del nombre del metodo" },
    ]},
  ]);

  add(11, [
    { titulo: "Ejemplo de las capas como las pide la profesora", parrafos: [
      "La interfaz del servicio define qué se puede hacer, la implementación lo hace usando el repositorio, y el controller convierte entre entidad y DTO.",
    ], ejemplos: [
      { titulo: "Service interface e implementación", codigo:
`public interface IAlumnoService {
    List<Alumno> list();
    void insert(Alumno a);
}

@Service
public class AlumnoServiceImplement implements IAlumnoService {
    @Autowired
    private AlumnoRepository aR;

    public List<Alumno> list() { return aR.findAll(); }
    public void insert(Alumno a) { aR.save(a); }
}`, salida: "" },
      { titulo: "Controller con DTO y ModelMapper", codigo:
`@RestController
@RequestMapping("/alumnos")
public class AlumnoController {
    @Autowired
    private IAlumnoService aS;

    @GetMapping
    public List<AlumnoDTO> listar() {
        return aS.list().stream().map(x -> {
            ModelMapper m = new ModelMapper();
            return m.map(x, AlumnoDTO.class);
        }).collect(Collectors.toList());
    }

    @PostMapping
    public void registrar(@Valid @RequestBody AlumnoDTO dto) {
        ModelMapper m = new ModelMapper();
        aS.insert(m.map(dto, Alumno.class));
    }
}`, salida: "" },
    ]},
  ]);

  add(12, [
    { titulo: "Flujo completo del login con JWT", parrafos: [
      "1. El cliente envía usuario y clave a `/login`. 2. Spring valida con el `UserDetailsService` y BCrypt. 3. Si es correcto, se genera el token con el usuario y sus roles. 4. El cliente guarda el token y lo envía en cada petición. 5. El filtro lo valida y deja pasar o responde 401 o 403.",
    ], ejemplos: [
      { titulo: "Login en Postman", codigo:
`POST http://localhost:8080/login
Content-Type: application/json

{ "username": "day", "password": "123" }`, salida: "200 OK\n{ \"jwttoken\": \"eyJhbGciOiJIUzUxMiJ9...\" }" },
      { titulo: "Usar el token", codigo:
`GET http://localhost:8080/alumnos
Authorization: Bearer eyJhbGciOiJIUzUxMiJ9...`, salida: "Con token valido -> 200 OK\nSin token       -> 401 o 403" },
      { titulo: "Cifrar una contraseña al registrar", codigo:
`String claveCifrada = new BCryptPasswordEncoder().encode("123");
usuario.setPassword(claveCifrada);`, salida: "$2a$10$Xb8... (un texto distinto cada vez)" },
    ]},
  ]);
})();
