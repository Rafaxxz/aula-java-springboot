#!/bin/sh
# Mac o Linux: abre el aula con Java y SQLite
cd "$(dirname "$0")"
exec java -cp servidor/lib/sqlite-jdbc-3.55.0.0.jar servidor/Servidor.java
