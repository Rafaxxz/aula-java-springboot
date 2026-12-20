import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.awt.Desktop;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Map;
import java.util.concurrent.Executors;

/**
 * Servidor local del aula virtual.
 *
 * Sirve la carpeta "aula" en http://localhost:5500 y guarda el avance en SQLite
 * (archivo datos/aula.db). El aula envia cada cambio al instante y tambien al cerrar la pestana.
 *
 * Se ejecuta sin compilar (Java 17 o superior):
 *   java -cp servidor/lib/sqlite-jdbc-3.55.0.0.jar servidor/Servidor.java
 *
 * API
 *   GET  /api/estado   devuelve todas las filas guardadas
 *   POST /api/guardar  recibe filas y guarda solo las que son mas nuevas (por ts)
 *   POST /api/borrar   borra todo el avance (boton "Borrar todo" del aula)
 *
 * Formato de cada fila (una por linea, separada por tabulaciones):
 *   persona  tipo  clave  ts  datos(JSON)
 */
public class Servidor {

    static final int PUERTO = 5500;
    static final Path RAIZ = Paths.get("aula").toAbsolutePath().normalize();
    static final Path DB = Paths.get("datos", "aula.db").toAbsolutePath();
    static Connection conexion;

    static final Map<String, String> TIPOS = Map.of(
            ".html", "text/html; charset=utf-8",
            ".css", "text/css; charset=utf-8",
            ".js", "application/javascript; charset=utf-8",
            ".json", "application/json; charset=utf-8",
            ".svg", "image/svg+xml",
            ".png", "image/png",
            ".ico", "image/x-icon");

    public static void main(String[] args) throws Exception {
        if (!Files.isDirectory(RAIZ)) {
            System.out.println("No se encontro la carpeta 'aula'. Ejecuta el servidor desde la carpeta del repositorio.");
            return;
        }
        Files.createDirectories(DB.getParent());
        conexion = DriverManager.getConnection("jdbc:sqlite:" + DB);
        try (Statement st = conexion.createStatement()) {
            st.execute("PRAGMA journal_mode=WAL");
            st.execute("""
                    CREATE TABLE IF NOT EXISTS registro (
                        persona TEXT NOT NULL,
                        tipo    TEXT NOT NULL,
                        clave   TEXT NOT NULL,
                        ts      INTEGER NOT NULL,
                        datos   TEXT NOT NULL,
                        PRIMARY KEY (persona, tipo, clave)
                    )""");
        }

        HttpServer server;
        try {
            server = HttpServer.create(new InetSocketAddress("127.0.0.1", PUERTO), 0);
        } catch (IOException e) {
            System.out.println("El puerto " + PUERTO + " ya esta en uso. Puede que el aula ya este abierta.");
            abrirNavegador();
            return;
        }
        server.createContext("/api/estado", Servidor::estado);
        server.createContext("/api/guardar", Servidor::guardar);
        server.createContext("/api/borrar", Servidor::borrar);
        server.createContext("/", Servidor::archivo);
        server.setExecutor(Executors.newFixedThreadPool(4));
        server.start();

        Runtime.getRuntime().addShutdownHook(new Thread(() -> {
            server.stop(0);
            try { conexion.close(); } catch (SQLException ignored) { }
            System.out.println("Servidor detenido. El avance quedo guardado en " + DB);
        }));

        System.out.println();
        System.out.println("  Aula virtual en http://localhost:" + PUERTO);
        System.out.println("  Base de datos: " + DB);
        System.out.println("  No cierres esta ventana mientras uses el aula.");
        System.out.println();
        abrirNavegador();
    }

    static void estado(HttpExchange ex) throws IOException {
        StringBuilder sb = new StringBuilder();
        synchronized (Servidor.class) {
            try (Statement st = conexion.createStatement();
                 ResultSet rs = st.executeQuery("SELECT persona, tipo, clave, ts, datos FROM registro")) {
                while (rs.next()) {
                    sb.append(rs.getString(1)).append('\t').append(rs.getString(2)).append('\t')
                      .append(rs.getString(3)).append('\t').append(rs.getLong(4)).append('\t')
                      .append(rs.getString(5)).append('\n');
                }
            } catch (SQLException e) {
                responder(ex, 500, "text/plain; charset=utf-8", ("Error: " + e.getMessage()).getBytes(StandardCharsets.UTF_8));
                return;
            }
        }
        responder(ex, 200, "text/plain; charset=utf-8", sb.toString().getBytes(StandardCharsets.UTF_8));
    }

    static void guardar(HttpExchange ex) throws IOException {
        if (!"POST".equalsIgnoreCase(ex.getRequestMethod())) {
            responder(ex, 405, "text/plain", new byte[0]);
            return;
        }
        String cuerpo = new String(leer(ex.getRequestBody()), StandardCharsets.UTF_8);
        int guardadas = 0;
        String sql = """
                INSERT INTO registro (persona, tipo, clave, ts, datos) VALUES (?, ?, ?, ?, ?)
                ON CONFLICT (persona, tipo, clave) DO UPDATE SET ts = excluded.ts, datos = excluded.datos
                WHERE excluded.ts > registro.ts""";
        synchronized (Servidor.class) {
            try (PreparedStatement ps = conexion.prepareStatement(sql)) {
                conexion.setAutoCommit(false);
                for (String linea : cuerpo.split("\n")) {
                    String[] c = linea.split("\t", 5);
                    if (c.length < 5) continue;
                    ps.setString(1, c[0]);
                    ps.setString(2, c[1]);
                    ps.setString(3, c[2]);
                    ps.setLong(4, Long.parseLong(c[3].trim()));
                    ps.setString(5, c[4]);
                    guardadas += ps.executeUpdate();
                }
                conexion.commit();
            } catch (SQLException | NumberFormatException e) {
                try { conexion.rollback(); } catch (SQLException ignored) { }
                responder(ex, 400, "text/plain; charset=utf-8", ("Error: " + e.getMessage()).getBytes(StandardCharsets.UTF_8));
                return;
            } finally {
                try { conexion.setAutoCommit(true); } catch (SQLException ignored) { }
            }
        }
        responder(ex, 200, "text/plain; charset=utf-8", String.valueOf(guardadas).getBytes(StandardCharsets.UTF_8));
    }

    static void borrar(HttpExchange ex) throws IOException {
        if (!"POST".equalsIgnoreCase(ex.getRequestMethod())) {
            responder(ex, 405, "text/plain", new byte[0]);
            return;
        }
        synchronized (Servidor.class) {
            try (Statement st = conexion.createStatement()) {
                st.executeUpdate("DELETE FROM registro WHERE tipo <> 'me'");
            } catch (SQLException e) {
                responder(ex, 500, "text/plain; charset=utf-8", ("Error: " + e.getMessage()).getBytes(StandardCharsets.UTF_8));
                return;
            }
        }
        responder(ex, 200, "text/plain; charset=utf-8", "ok".getBytes(StandardCharsets.UTF_8));
    }

    static void archivo(HttpExchange ex) throws IOException {
        String ruta = URI.create(ex.getRequestURI().getRawPath()).getPath();
        if (ruta == null || ruta.equals("/")) ruta = "/index.html";
        Path archivo = RAIZ.resolve(ruta.substring(1)).normalize();
        if (!archivo.startsWith(RAIZ) || !Files.isRegularFile(archivo)) {
            responder(ex, 404, "text/plain; charset=utf-8", "No encontrado".getBytes(StandardCharsets.UTF_8));
            return;
        }
        String nombre = archivo.getFileName().toString();
        String ext = nombre.contains(".") ? nombre.substring(nombre.lastIndexOf('.')).toLowerCase() : "";
        responder(ex, 200, TIPOS.getOrDefault(ext, "application/octet-stream"), Files.readAllBytes(archivo));
    }

    static void responder(HttpExchange ex, int codigo, String tipo, byte[] cuerpo) throws IOException {
        ex.getResponseHeaders().set("Content-Type", tipo);
        ex.getResponseHeaders().set("Cache-Control", "no-cache");
        ex.sendResponseHeaders(codigo, cuerpo.length == 0 ? -1 : cuerpo.length);
        if (cuerpo.length > 0) {
            try (OutputStream os = ex.getResponseBody()) { os.write(cuerpo); }
        }
        ex.close();
    }

    static byte[] leer(InputStream in) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        in.transferTo(out);
        return out.toByteArray();
    }

    static void abrirNavegador() {
        String url = "http://localhost:" + PUERTO;
        if (System.getenv("AULA_SIN_NAVEGADOR") != null) return;
        try {
            if (Desktop.isDesktopSupported() && Desktop.getDesktop().isSupported(Desktop.Action.BROWSE)) {
                Desktop.getDesktop().browse(new URI(url));
                return;
            }
        } catch (Exception ignored) { }
        try {
            String os = System.getProperty("os.name").toLowerCase();
            if (os.contains("win")) new ProcessBuilder("cmd", "/c", "start", url).start();
            else if (os.contains("mac")) new ProcessBuilder("open", url).start();
            else new ProcessBuilder("xdg-open", url).start();
        } catch (IOException e) {
            System.out.println("Abre tu navegador en " + url);
        }
    }
}
