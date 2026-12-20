@echo off
rem Abre el aula virtual en http://localhost:5500
rem Con Java 17 o superior guarda el avance en SQLite (datos\aula.db).
rem Sin Java, se abre igual y guarda en el navegador.
cd /d "%~dp0"
set "JAVA=java"
if defined JAVA_HOME if exist "%JAVA_HOME%\bin\java.exe" set "JAVA=%JAVA_HOME%\bin\java.exe"

"%JAVA%" -version >nul 2>nul
if errorlevel 1 goto sinjava

echo Iniciando el aula con Java y SQLite...
"%JAVA%" -cp "servidor\lib\sqlite-jdbc-3.55.0.0.jar" servidor\Servidor.java
goto fin

:sinjava
echo No se encontro Java. El aula se abre sin SQLite (guarda en el navegador).
echo Cuando instalen el JDK 17 en el dia 1, vuelve a abrir este archivo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0servidor.ps1"

:fin
pause
