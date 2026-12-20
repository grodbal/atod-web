@echo off
setlocal EnableExtensions
chcp 65001 >nul

rem ============================================================
rem  publicar-atod.bat
rem  Publica ATOD en produccion (rama main) con un solo comando:
rem     .\publicar-atod.bat "Descripcion del cambio"
rem  No contiene credenciales: Git usa las que ya tenga configuradas.
rem ============================================================

rem 1. Ejecutar siempre desde la raiz del repositorio
cd /d "%~dp0"
if errorlevel 1 (
  echo ERROR: no se pudo entrar en la carpeta del repositorio.
  exit /b 1
)

rem 2. Exigir un mensaje de commit (un solo argumento entre comillas)
if "%~1"=="" (
  echo ERROR: falta el mensaje del commit.
  echo Uso: publicar-atod.bat "Descripcion del cambio"
  exit /b 1
)
if not "%~2"=="" (
  echo ERROR: el mensaje debe ir entre comillas, como un solo argumento.
  echo Uso: publicar-atod.bat "Descripcion del cambio"
  exit /b 1
)

rem Localizar git: primero el del PATH, si no el de GitHub Desktop
set "GIT=git"
where git >nul 2>nul
if errorlevel 1 (
  set "GIT="
  for /d %%D in ("%LOCALAPPDATA%\GitHubDesktop\app-*") do (
    if exist "%%D\resources\app\git\cmd\git.exe" set "GIT=%%D\resources\app\git\cmd\git.exe"
  )
)
if not defined GIT (
  echo ERROR: no se encontro Git. Instale Git o GitHub Desktop.
  exit /b 1
)

"%GIT%" rev-parse --is-inside-work-tree >nul 2>nul
if errorlevel 1 (
  echo ERROR: esta carpeta no es un repositorio Git.
  exit /b 1
)

rem 3. La rama activa debe ser main
set "RAMA="
for /f "delims=" %%B in ('"%GIT%" branch --show-current') do set "RAMA=%%B"
if /i not "%RAMA%"=="main" (
  echo ERROR: la rama activa es "%RAMA%". Debe ser main. No se publica nada.
  exit /b 1
)

rem 4 y 5. Traer cambios remotos; detenerse si falla o hay conflicto
echo.
echo Actualizando desde GitHub...
"%GIT%" pull --rebase --autostash origin main
if errorlevel 1 (
  echo.
  echo ERROR: git pull fallo o hay conflictos. Resuelva el problema y vuelva a ejecutar. No se publico nada.
  exit /b 1
)

rem 6 y 11. Mostrar cambios; si no hay, salir sin commit vacio
echo.
echo Archivos modificados:
"%GIT%" status --short
set "HAYCAMBIOS="
for /f "delims=" %%L in ('"%GIT%" status --porcelain') do set "HAYCAMBIOS=1"
if not defined HAYCAMBIOS (
  echo.
  echo No hay cambios para publicar. No se creo ningun commit.
  exit /b 0
)

rem 7. Confirmacion
echo.
echo Mensaje del commit: %~1
set "CONF="
set /p "CONF=Escriba S para publicar en produccion (cualquier otra tecla cancela): "
if /i not "%CONF%"=="S" (
  echo Cancelado. No se publico nada.
  exit /b 1
)

rem 8 y 9. Publicar; detenerse si algo falla
"%GIT%" add -A
if errorlevel 1 (
  echo ERROR: git add fallo.
  exit /b 1
)
"%GIT%" commit -m "%~1"
if errorlevel 1 (
  echo ERROR: git commit fallo.
  exit /b 1
)
"%GIT%" push origin main
if errorlevel 1 (
  echo.
  echo ERROR: git push fallo. El commit quedo en local; no se envio a GitHub.
  exit /b 1
)

rem 10. Final
echo.
echo Cambios enviados. Netlify actualizará https://atod.com.pe
exit /b 0
