/* Lecturas y practicas por dia.
   lectura: secciones con parrafos. El texto entre `comillas invertidas` se muestra como codigo.
   practica: preguntas de opcion multiple. "ok" es el indice de la respuesta correcta (desde 0).
   La practica se califica sola de 0 a 20 y el promedio de la semana es la nota semanal. */

window.AULA_CONTENIDO = {
  1: {
    lectura: [
      { titulo: "Qué es Java y por qué lo usamos", parrafos: [
        "Java es un lenguaje de programación creado para que un mismo programa funcione en Windows, Mac o Linux sin cambiar el código. Lo logra porque el código no se ejecuta directamente en tu computadora: primero se compila a un formato intermedio llamado bytecode, y luego la Máquina Virtual de Java (JVM) lo ejecuta.",
        "En el curso lo usamos porque Spring Boot, el framework con el que se hacen las APIs del backend, está hecho en Java. Todo lo que aprendan esta semana es la base para la semana 2.",
      ]},
      { titulo: "JDK, JRE y JVM", parrafos: [
        "El JDK (Java Development Kit) es el kit para programar: trae el compilador `javac`, la JVM y las librerías. Es lo que se instala hoy. La versión que pide la profesora es la 17.",
        "La variable de entorno `JAVA_HOME` le dice a Windows y a otros programas dónde está instalado el JDK. Si está mal configurada, Maven y Spring Boot no van a funcionar más adelante.",
      ]},
      { titulo: "IntelliJ IDEA", parrafos: [
        "IntelliJ es el editor (IDE) donde van a escribir, ejecutar y depurar el código. Con el correo UPC pueden pedir la licencia gratuita de la versión Ultimate, que es la que se usa con Spring Boot.",
        "Para crear un proyecto: New Project, lenguaje Java, sistema de construcción IntelliJ o Maven, y elegir el JDK 17. El código va dentro de la carpeta `src`.",
      ]},
      { titulo: "La estructura de un programa", parrafos: [
        "Todo programa en Java vive dentro de una clase. El nombre de la clase pública debe ser igual al nombre del archivo: la clase `HolaMundo` va en `HolaMundo.java`.",
        "El programa empieza en el método `public static void main(String[] args)`. Lo que está entre sus llaves es lo que se ejecuta. Cada instrucción termina en punto y coma.",
        "`System.out.println(\"texto\")` imprime en la consola y salta de línea. `System.out.print` imprime sin saltar de línea.",
      ]},
      { titulo: "Errores comunes del primer día", parrafos: [
        "Olvidar el punto y coma, escribir `system` en minúscula (Java distingue mayúsculas y minúsculas), o que el nombre de la clase no coincida con el del archivo. IntelliJ subraya en rojo estos errores antes de ejecutar.",
      ]},
    ],
    practica: [
      { q: "¿Qué herramienta necesitas instalar para programar en Java?", ops: ["El JDK", "Solo el navegador", "Microsoft Word", "PostgreSQL"], ok: 0, exp: "El JDK trae el compilador y la JVM." },
      { q: "¿Para qué sirve la variable JAVA_HOME?", ops: ["Para guardar contraseñas", "Para indicar dónde está instalado el JDK", "Para abrir IntelliJ más rápido", "Para conectarse a internet"], ok: 1, exp: "Maven y Spring Boot la usan para encontrar Java." },
      { q: "¿Dónde empieza a ejecutarse un programa en Java?", ops: ["En la primera línea del archivo", "En el método main", "En cualquier método público", "En el import"], ok: 1, exp: "El punto de entrada es public static void main(String[] args)." },
      { q: "Si la clase se llama Saludo, ¿cómo debe llamarse el archivo?", ops: ["saludo.txt", "Main.java", "Saludo.java", "Cualquier nombre"], ok: 2, exp: "El archivo debe tener el mismo nombre que la clase pública." },
      { q: "¿Qué hace System.out.println(\"Hola\");?", ops: ["Lee un dato del teclado", "Imprime Hola y salta de línea", "Crea una variable Hola", "Cierra el programa"], ok: 1, exp: "println imprime y luego pasa a la siguiente línea." },
    ],
  },
  2: {
    lectura: [
      { titulo: "Variables", parrafos: [
        "Una variable es un espacio en memoria con un nombre donde guardas un dato. En Java siempre se declara el tipo antes del nombre: `int edad = 20;`. El tipo no puede cambiar después.",
        "Los nombres se escriben en camelCase: empiezan en minúscula y cada palabra nueva en mayúscula, por ejemplo `notaFinal` o `precioTotal`.",
      ]},
      { titulo: "Tipos de datos básicos", parrafos: [
        "`int` para enteros (5, -3, 2026). `double` para decimales (3.75, 15.5). `boolean` solo puede ser `true` o `false`. `char` guarda un solo carácter entre comillas simples: `'A'`.",
        "`String` guarda texto entre comillas dobles: `\"Hola\"`. Se escribe con mayúscula porque no es un tipo primitivo, es una clase.",
        "Con `final` creas una constante que no puede cambiar: `final double IGV = 0.18;`.",
      ]},
      { titulo: "Operadores", parrafos: [
        "Aritméticos: `+ - * /` y `%` (resto de la división). Cuidado: entre dos `int` la división es entera, así que `7 / 2` da `3`. Para obtener `3.5` uno de los dos debe ser `double`: `7 / 2.0`.",
        "De comparación: `==`, `!=`, `>`, `<`, `>=`, `<=`. Devuelven un `boolean`.",
        "Lógicos: `&&` (y), `||` (o), `!` (no). Por ejemplo `nota >= 13 && asistencia > 70`.",
        "Abreviados: `x++` suma 1, `x += 5` es lo mismo que `x = x + 5`.",
      ]},
      { titulo: "Leer datos con Scanner", parrafos: [
        "Para leer lo que escribe el usuario se usa la clase `Scanner`. Primero se importa con `import java.util.Scanner;` y se crea con `Scanner sc = new Scanner(System.in);`.",
        "Luego se lee según el tipo: `sc.nextInt()` para enteros, `sc.nextDouble()` para decimales, `sc.next()` para una palabra y `sc.nextLine()` para una línea completa.",
        "Truco: después de un `nextInt()` queda un salto de línea pendiente. Si luego usas `nextLine()`, agrega un `sc.nextLine();` vacío antes para limpiarlo.",
      ]},
    ],
    practica: [
      { q: "¿Qué tipo usarías para guardar el precio 12.50?", ops: ["int", "double", "boolean", "char"], ok: 1, exp: "double guarda números con decimales." },
      { q: "¿Cuánto vale 7 / 2 si ambos son int?", ops: ["3.5", "4", "3", "Da error"], ok: 2, exp: "Entre enteros la división descarta los decimales." },
      { q: "¿Qué devuelve 10 % 3?", ops: ["3", "1", "0", "3.33"], ok: 1, exp: "% es el resto de la división: 10 = 3 x 3 + 1." },
      { q: "¿Qué método de Scanner lee un número entero?", ops: ["nextLine()", "nextInt()", "readInt()", "next()"], ok: 1, exp: "nextInt() lee un int." },
      { q: "¿Cuál es el resultado de (5 > 3) && (2 > 4)?", ops: ["true", "false", "5", "Error"], ok: 1, exp: "&& necesita que ambas sean verdaderas; 2 > 4 es falso." },
    ],
  },
  3: {
    lectura: [
      { titulo: "Tomar decisiones con if", parrafos: [
        "`if` ejecuta un bloque solo si la condición es verdadera. La condición va entre paréntesis y siempre es un `boolean`.",
        "`else` es lo que pasa si la condición es falsa. `else if` permite revisar otra condición. Java revisa de arriba hacia abajo y ejecuta solo el primer bloque que se cumpla, por eso el orden importa.",
      ]},
      { titulo: "Ejemplo con la escala de 0 a 20", parrafos: [
        "Si la nota es 13 o más está aprobado; si es 11 o 12 está en riesgo; si no, desaprobado. Primero se pregunta por `nota >= 13`, luego por `nota >= 11`, y el `else` cubre el resto.",
        "Si pusieras primero `nota >= 11`, una nota de 18 entraría ahí y nunca llegaría a la condición de aprobado.",
      ]},
      { titulo: "Comparar textos", parrafos: [
        "Los `String` no se comparan con `==`, porque `==` compara si son el mismo objeto en memoria y no el contenido. Se usa `texto.equals(\"si\")` o `texto.equalsIgnoreCase(\"SI\")` para ignorar mayúsculas.",
      ]},
      { titulo: "switch", parrafos: [
        "`switch` es útil cuando comparas una variable contra varios valores fijos, como las opciones de un menú. Cada caso se escribe con `case` y termina con `break`. Si olvidas el `break`, se ejecutan también los casos siguientes.",
        "`default` es lo que se ejecuta si ningún caso coincide, como el `else` del `if`.",
        "Desde Java 14 existe la forma corta con flecha: `case 1 -> System.out.println(\"Sumar\");`, que no necesita `break`.",
      ]},
    ],
    practica: [
      { q: "Con nota = 12, ¿qué imprime: if (nota >= 13) \"Aprobado\" else if (nota >= 11) \"Riesgo\" else \"Desaprobado\"?", ops: ["Aprobado", "Riesgo", "Desaprobado", "Nada"], ok: 1, exp: "12 no es >= 13, pero sí es >= 11." },
      { q: "¿Cómo se comparan correctamente dos String?", ops: ["a == b", "a.equals(b)", "a = b", "a.compare(b) == true"], ok: 1, exp: "equals compara el contenido del texto." },
      { q: "En un switch, ¿qué pasa si olvidas el break?", ops: ["Da error de compilación", "Se ejecutan también los casos siguientes", "No pasa nada", "Se sale del programa"], ok: 1, exp: "Sin break la ejecución sigue al siguiente case." },
      { q: "¿Qué parte del switch se ejecuta si ningún case coincide?", ops: ["else", "default", "break", "case 0"], ok: 1, exp: "default funciona como el else." },
      { q: "¿Qué tipo debe tener la condición de un if?", ops: ["int", "String", "boolean", "double"], ok: 2, exp: "La condición siempre es verdadera o falsa." },
    ],
  },
  4: {
    lectura: [
      { titulo: "Para qué sirven los bucles", parrafos: [
        "Un bucle repite instrucciones. En vez de escribir 12 veces una línea para la tabla de multiplicar, escribes una y la repites 12 veces.",
      ]},
      { titulo: "for", parrafos: [
        "Se usa cuando sabes cuántas veces repetir. Tiene tres partes separadas por punto y coma: inicio, condición y cambio. `for (int i = 1; i <= 10; i++)` empieza en 1, repite mientras `i <= 10` y suma 1 en cada vuelta.",
      ]},
      { titulo: "while y do-while", parrafos: [
        "`while (condicion) { ... }` repite mientras la condición sea verdadera. Revisa la condición antes de entrar, así que puede no ejecutarse nunca.",
        "`do { ... } while (condicion);` ejecuta primero y revisa después, así que siempre se ejecuta al menos una vez. Es ideal para menús: muestras las opciones, lees la elección y repites hasta que elija salir.",
        "Cuidado con los bucles infinitos: si la condición nunca se vuelve falsa, el programa no termina. En IntelliJ se detiene con el botón cuadrado rojo.",
      ]},
      { titulo: "break y continue", parrafos: [
        "`break` sale del bucle de inmediato. `continue` salta al siguiente ciclo sin ejecutar lo que falta de la vuelta actual.",
      ]},
      { titulo: "Acumuladores y contadores", parrafos: [
        "Un acumulador es una variable que va sumando: se crea en 0 antes del bucle y dentro se hace `suma += valor;`. Un contador cuenta cuántas veces pasa algo: `contador++`. Con ambos puedes sacar promedios.",
      ]},
    ],
    practica: [
      { q: "¿Cuántas veces se repite for (int i = 0; i < 5; i++)?", ops: ["4", "5", "6", "Infinitas"], ok: 1, exp: "i toma 0, 1, 2, 3 y 4." },
      { q: "¿Qué bucle se ejecuta al menos una vez sí o sí?", ops: ["for", "while", "do-while", "Ninguno"], ok: 2, exp: "do-while revisa la condición al final." },
      { q: "¿Qué hace break dentro de un bucle?", ops: ["Pasa a la siguiente vuelta", "Sale del bucle", "Reinicia el bucle", "Pausa el programa"], ok: 1, exp: "break termina el bucle." },
      { q: "int suma = 0; for (int i = 1; i <= 4; i++) suma += i; ¿Cuánto vale suma?", ops: ["4", "6", "10", "11"], ok: 2, exp: "1 + 2 + 3 + 4 = 10." },
      { q: "¿Qué pasa con while (true) sin break?", ops: ["No compila", "Se ejecuta una vez", "Es un bucle infinito", "Se salta"], ok: 2, exp: "La condición nunca es falsa." },
    ],
  },
  5: {
    lectura: [
      { titulo: "Arreglos", parrafos: [
        "Un arreglo guarda varios valores del mismo tipo bajo un solo nombre. Se crea con un tamaño fijo: `int[] notas = new int[5];` o directamente con valores: `int[] notas = {15, 12, 18};`.",
        "Cada elemento se accede por su posición (índice), que empieza en 0. En un arreglo de 3 elementos los índices son 0, 1 y 2. Pedir `notas[3]` lanza el error `ArrayIndexOutOfBoundsException`.",
        "`notas.length` da el tamaño. Para recorrerlo: `for (int i = 0; i < notas.length; i++)` o el for mejorado `for (int n : notas)`.",
      ]},
      { titulo: "Métodos", parrafos: [
        "Un método es un bloque de código con nombre que puedes llamar varias veces. Sirve para no repetir código y para dividir el programa en partes pequeñas.",
        "Se declara así: `static double promedio(int[] notas) { ... }`. `double` es lo que devuelve, `promedio` es el nombre y lo que está entre paréntesis son los parámetros. Con `return` se devuelve el resultado.",
        "Si no devuelve nada se usa `void`. Por ahora los métodos llevan `static` porque se llaman desde `main` sin crear objetos; eso cambia en la semana 2 con POO.",
      ]},
      { titulo: "String y sus métodos", parrafos: [
        "`length()` da la cantidad de caracteres. `toUpperCase()` y `toLowerCase()` cambian a mayúsculas o minúsculas. `charAt(0)` devuelve el primer carácter. `substring(0, 3)` devuelve los caracteres desde la posición 0 hasta antes de la 3. `contains(\"ja\")` dice si contiene un texto.",
        "Los String no se modifican: `nombre.toUpperCase()` devuelve un texto nuevo, así que hay que guardarlo: `nombre = nombre.toUpperCase();`.",
      ]},
      { titulo: "Para el examen de mañana", parrafos: [
        "Repasen: tipos de datos y división entera, if y switch, los tres bucles, arreglos con su índice desde 0, métodos con return y equals para comparar texto. Hagan al menos un ejercicio de cada tema sin mirar la solución.",
      ]},
    ],
    practica: [
      { q: "En int[] a = {4, 8, 15}; ¿cuánto vale a[1]?", ops: ["4", "8", "15", "Error"], ok: 1, exp: "Los índices empiezan en 0, así que a[1] es el segundo." },
      { q: "¿Qué devuelve a.length si a = {4, 8, 15}?", ops: ["2", "3", "15", "4"], ok: 1, exp: "Hay 3 elementos." },
      { q: "¿Qué palabra se usa cuando un método no devuelve nada?", ops: ["null", "void", "empty", "return"], ok: 1, exp: "void indica que no hay valor de retorno." },
      { q: "¿Qué devuelve \"Spring\".substring(0, 3)?", ops: ["Spr", "Spri", "pri", "S"], ok: 0, exp: "Desde la posición 0 hasta antes de la 3." },
      { q: "¿Qué error sale al pedir a[3] en un arreglo de 3 elementos?", ops: ["NullPointerException", "ArrayIndexOutOfBoundsException", "NumberFormatException", "Ninguno"], ok: 1, exp: "El último índice válido es 2." },
    ],
  },
  6: {
    lectura: [
      { titulo: "Cómo hacer el examen", parrafos: [
        "Pongan el cronómetro en 3 horas y no miren soluciones ni videos. Lean todo el enunciado primero, empiecen por lo que saben y dejen lo difícil para el final.",
        "Al terminar, comparen sus soluciones, anoten en la bitácora qué se equivocaron y pongan la nota en Exámenes y trabajos.",
      ]},
      { titulo: "Lo que entra", parrafos: [
        "Variables y tipos, operadores (incluida la división entera y el %), Scanner, if, else if, switch, for, while, do-while, arreglos, métodos con parámetros y return, y métodos de String.",
      ]},
    ],
  },
  7: {
    lectura: [
      { titulo: "El trabajo de hoy", parrafos: [
        "Un programa de consola con menú que se repite (do-while + switch). Ejemplo: registro de notas de 5 alumnos guardadas en un arreglo, con opciones para ingresar notas, mostrar todas, mostrar el promedio, mostrar la nota más alta y salir.",
        "Cada opción debe ser un método. Validen las entradas: notas entre 0 y 20 y opciones del menú que existan.",
        "Cuando terminen, intercambien programas y prueben el del otro intentando romperlo con datos raros.",
      ]},
    ],
  },
  8: {
    lectura: [
      { titulo: "Clases y objetos", parrafos: [
        "Una clase es un molde y un objeto es algo creado con ese molde. La clase `Automovil` define qué tiene un auto (atributos: marca, modelo, año) y qué hace (métodos: acelerar, frenar). Con `new Automovil(...)` creas un objeto concreto.",
        "El constructor es un método especial con el mismo nombre de la clase que se ejecuta al crear el objeto. `this.marca = marca;` asigna el parámetro al atributo del objeto.",
      ]},
      { titulo: "Encapsulamiento", parrafos: [
        "Los atributos se declaran `private` para que nadie los cambie directamente. Se leen con getters (`getMarca()`) y se modifican con setters (`setAnio(2024)`), donde puedes validar los datos.",
      ]},
      { titulo: "Herencia y polimorfismo", parrafos: [
        "Con `extends` una clase hereda atributos y métodos de otra: `AutoElectrico extends Automovil`. En el constructor del hijo se llama al del padre con `super(...)`.",
        "Polimorfismo es que un mismo método se comporte distinto según el objeto. Con `@Override` el hijo redefine un método del padre.",
        "Una clase `abstract` no se puede instanciar y puede tener métodos sin cuerpo que los hijos deben implementar. Una `interface` define solo qué métodos debe tener una clase, y una clase la cumple con `implements`.",
      ]},
      { titulo: "ArrayList", parrafos: [
        "A diferencia del arreglo, `ArrayList<Automovil> autos = new ArrayList<>();` crece solo. Se usa `add`, `get(i)`, `remove(i)` y `size()`. En Spring Boot vas a ver listas todo el tiempo.",
      ]},
    ],
    practica: [
      { q: "¿Qué es un objeto?", ops: ["Un archivo .java", "Una instancia creada a partir de una clase", "Un tipo primitivo", "Un método"], ok: 1, exp: "La clase es el molde y el objeto lo que se crea con new." },
      { q: "¿Para qué sirve private en un atributo?", ops: ["Para que sea más rápido", "Para que solo se acceda desde la misma clase", "Para que sea constante", "Para que no se guarde"], ok: 1, exp: "Es la base del encapsulamiento." },
      { q: "¿Qué palabra se usa para heredar de otra clase?", ops: ["implements", "extends", "inherits", "super"], ok: 1, exp: "class Hijo extends Padre." },
      { q: "¿Qué hace super(marca, modelo, anio) en el constructor del hijo?", ops: ["Crea otro objeto", "Llama al constructor del padre", "Borra el padre", "Nada"], ok: 1, exp: "Inicializa la parte heredada." },
      { q: "¿Cómo se agrega un elemento a un ArrayList?", ops: ["lista.push(x)", "lista.add(x)", "lista[0] = x", "lista.insert(x)"], ok: 1, exp: "add agrega al final." },
    ],
  },
  9: {
    lectura: [
      { titulo: "Qué es una API REST", parrafos: [
        "Un backend recibe pedidos (requests) por HTTP y responde con datos, normalmente en JSON. Cada recurso tiene una URL, por ejemplo `/productos`, y la acción depende del verbo: GET para leer, POST para crear, PUT para actualizar y DELETE para borrar.",
        "Los códigos de estado dicen cómo salió: 200 OK, 201 creado, 400 petición mal hecha, 401 sin autenticar, 403 sin permiso, 404 no encontrado, 500 error del servidor.",
      ]},
      { titulo: "Spring Boot", parrafos: [
        "Spring Boot arma un servidor web con muy poca configuración. Se crea en start.spring.io con Maven, Java 17 y las dependencias Spring Web y DevTools. Al ejecutar la clase con `@SpringBootApplication`, el servidor queda en `http://localhost:8080`.",
        "`@RestController` marca una clase que responde peticiones. `@RequestMapping(\"/productos\")` define la ruta base y `@GetMapping`, `@PostMapping`, `@PutMapping` y `@DeleteMapping` cada operación. `@RequestBody` convierte el JSON en objeto y `@PathVariable` lee valores de la URL como `/productos/{id}`.",
      ]},
    ],
    practica: [
      { q: "¿Qué verbo HTTP se usa para crear un recurso?", ops: ["GET", "POST", "DELETE", "PATCH"], ok: 1, exp: "POST crea." },
      { q: "¿Qué anotación marca una clase que responde peticiones REST?", ops: ["@Service", "@Entity", "@RestController", "@Repository"], ok: 2, exp: "@RestController devuelve datos, normalmente JSON." },
      { q: "¿Qué código HTTP significa no encontrado?", ops: ["200", "201", "404", "500"], ok: 2, exp: "404 Not Found." },
      { q: "¿Qué anotación lee el {id} de la URL /productos/{id}?", ops: ["@RequestBody", "@PathVariable", "@Param", "@Id"], ok: 1, exp: "@PathVariable toma valores de la ruta." },
      { q: "¿En qué puerto corre Spring Boot por defecto?", ops: ["3000", "5432", "8080", "80"], ok: 2, exp: "Tomcat embebido usa 8080." },
    ],
  },
  10: {
    lectura: [
      { titulo: "JPA y PostgreSQL", parrafos: [
        "JPA permite trabajar con la base de datos usando clases de Java en vez de escribir SQL a mano. Una clase con `@Entity` se convierte en una tabla, y cada atributo en una columna. `@Id` marca la llave primaria y `@GeneratedValue(strategy = GenerationType.IDENTITY)` hace que se genere sola.",
        "La conexión se configura en `application.properties` con la URL, usuario y clave de PostgreSQL. Con `spring.jpa.hibernate.ddl-auto=update` las tablas se crean o actualizan solas.",
      ]},
      { titulo: "Repository", parrafos: [
        "Una interfaz que extiende `JpaRepository<Entidad, TipoDelId>` ya trae `findAll`, `findById`, `save` y `deleteById` sin escribir código. Spring la inyecta donde la necesites.",
        "Inyección de dependencias: en vez de crear objetos con `new`, Spring los crea y te los pasa por el constructor o con `@Autowired`.",
      ]},
    ],
    practica: [
      { q: "¿Qué anotación convierte una clase en una tabla?", ops: ["@Table", "@Entity", "@Column", "@Repository"], ok: 1, exp: "@Entity la mapea a una tabla." },
      { q: "¿Qué marca la llave primaria?", ops: ["@Key", "@Primary", "@Id", "@GeneratedValue"], ok: 2, exp: "@Id; @GeneratedValue solo genera el valor." },
      { q: "¿Qué método de JpaRepository guarda una entidad?", ops: ["insert()", "save()", "persist()", "add()"], ok: 1, exp: "save inserta o actualiza." },
      { q: "¿Dónde se configura la conexión a PostgreSQL?", ops: ["pom.xml", "application.properties", "Main.java", "index.html"], ok: 1, exp: "spring.datasource.url, username y password." },
      { q: "¿Qué hace ddl-auto=update?", ops: ["Borra la base", "Crea o actualiza tablas según las entidades", "Hace backup", "Nada"], ok: 1, exp: "Hibernate ajusta las tablas al iniciar." },
    ],
  },
  11: {
    lectura: [
      { titulo: "Arquitectura en capas", parrafos: [
        "La profesora organiza el proyecto en paquetes: `entities` (tablas), `repositories` (acceso a datos), `servicesinterfaces` y `servicesimplements` (lógica de negocio), `dtos` (lo que entra y sale por la API) y `controllers` (los endpoints).",
        "El flujo es: el controller recibe la petición, llama al service, el service usa el repository y devuelve el resultado. Cada capa tiene una sola responsabilidad.",
      ]},
      { titulo: "DTO, relaciones y consultas", parrafos: [
        "Un DTO es una clase sencilla con solo los datos que quieres exponer; así no devuelves la entidad completa. ModelMapper copia los datos de la entidad al DTO.",
        "`@ManyToOne` con `@JoinColumn` relaciona tablas, por ejemplo muchos alumnos pertenecen a un curso. `@Query` permite escribir consultas JPQL propias.",
      ]},
      { titulo: "Swagger y validaciones", parrafos: [
        "Con la dependencia `springdoc-openapi` se genera una página en `/swagger-ui.html` para probar todos los endpoints sin Postman. Con `@Valid` y anotaciones como `@NotBlank` o `@Min(0)` se validan los datos de entrada.",
      ]},
    ],
    practica: [
      { q: "¿Qué capa recibe las peticiones HTTP?", ops: ["Repository", "Service", "Controller", "Entity"], ok: 2, exp: "El controller expone los endpoints." },
      { q: "¿Para qué sirve un DTO?", ops: ["Crear tablas", "Transportar solo los datos necesarios en la API", "Conectarse a la base", "Encriptar"], ok: 1, exp: "Evita exponer la entidad completa." },
      { q: "Muchos alumnos pertenecen a un curso. En Alumno, ¿qué anotación va?", ops: ["@OneToMany", "@ManyToOne", "@OneToOne", "@ManyToMany"], ok: 1, exp: "Muchos (alumnos) a uno (curso)." },
      { q: "¿En qué ruta se abre Swagger con springdoc?", ops: ["/swagger-ui.html", "/api", "/docs.pdf", "/h2-console"], ok: 0, exp: "springdoc publica /swagger-ui.html." },
      { q: "¿Qué anotación activa las validaciones en un @RequestBody?", ops: ["@Check", "@Valid", "@NotNull", "@Validate"], ok: 1, exp: "@Valid dispara las reglas como @NotBlank." },
    ],
  },
  12: {
    lectura: [
      { titulo: "Autenticación y autorización", parrafos: [
        "Autenticación es comprobar quién eres (usuario y contraseña). Autorización es decidir qué puedes hacer según tu rol (ADMIN, ALUMNO). Spring Security se encarga de ambas.",
        "Las contraseñas nunca se guardan en texto plano: se guardan cifradas con `BCryptPasswordEncoder`.",
      ]},
      { titulo: "JWT", parrafos: [
        "Al hacer login correcto el servidor devuelve un token JWT. El cliente lo envía en cada petición en la cabecera `Authorization: Bearer <token>`. Un filtro revisa el token antes de llegar al controller. Así el servidor no guarda sesión (STATELESS).",
        "Piezas que verán en el demo de la profesora: entidades Users y Roles, `UserDetailsService` que carga el usuario, `SecurityFilterChain` que define qué rutas son públicas, el utilitario que genera y valida el token y el filtro que lo lee.",
      ]},
    ],
    practica: [
      { q: "¿Qué es la autenticación?", ops: ["Decidir qué puede hacer un usuario", "Comprobar quién es el usuario", "Cifrar la base", "Crear roles"], ok: 1, exp: "La autorización es lo otro." },
      { q: "¿Cómo se guardan las contraseñas?", ops: ["En texto plano", "Cifradas con BCrypt", "En el JWT", "En application.properties"], ok: 1, exp: "BCryptPasswordEncoder." },
      { q: "¿En qué cabecera viaja el JWT?", ops: ["Content-Type", "Authorization: Bearer", "Accept", "Cookie: jwt"], ok: 1, exp: "Authorization: Bearer <token>." },
      { q: "¿Qué código devuelve un usuario autenticado sin el rol necesario?", ops: ["200", "401", "403", "404"], ok: 2, exp: "403 Forbidden; 401 es sin autenticar." },
      { q: "¿Qué significa STATELESS en la configuración?", ops: ["El servidor no guarda sesión", "No hay base de datos", "No hay roles", "No hay login"], ok: 0, exp: "Cada petición se valida con el token." },
    ],
  },
  13: { lectura: [{ titulo: "Cómo hacer el examen", parrafos: ["Lean la PC1 completa, armen primero las entidades y repositorios, luego services y controllers, y prueben cada endpoint en Postman o Swagger antes de pasar al siguiente. Al final comparen con la solución de la profesora."] }] },
  14: { lectura: [{ titulo: "El trabajo de hoy", parrafos: ["Partan del demo de seguridad de la profesora. Creen al menos dos roles, protejan endpoints distintos para cada rol y prueben que un usuario sin permiso recibe 403."] }] },
  15: {
    lectura: [
      { titulo: "@PreAuthorize", parrafos: [
        "Con `@EnableMethodSecurity` en la configuración, puedes poner `@PreAuthorize(\"hasAuthority('ADMIN')\")` encima de cada método del controller para decidir qué rol puede usarlo. Para varios roles: `hasAnyAuthority('ADMIN','ALUMNO')`.",
      ]},
      { titulo: "Simulacro", parrafos: [
        "Hagan el EP práctico completo con tiempo. Lo que no salga, anótenlo en la bitácora como tema débil para repasar antes del examen real.",
      ]},
    ],
  },
};
