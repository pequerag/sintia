@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║   🛡️  SINTIA - Sistema de Monitoreo Inteligente           ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

:: Verificar Docker
echo [1/4] Verificando Docker...
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker no está instalado o no está corriendo.
    echo    Instala Docker Desktop desde: https://www.docker.com/products/docker-desktop
    echo.
    pause
    exit /b 1
)
echo ✓ Docker encontrado

:: Verificar Docker Compose
echo [2/4] Verificando Docker Compose...
docker compose version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker Compose no está disponible.
    pause
    exit /b 1
)
echo ✓ Docker Compose encontrado

:: Crear archivo .env si no existe
echo [3/4] Configurando entorno...
if not exist .env (
    copy .env.example .env >nul
    echo ✓ Archivo .env creado
) else (
    echo ✓ Archivo .env ya existe
)

:: Iniciar servicios
echo [4/4] Iniciando servicios Docker...
echo.
docker compose up -d --build

if %errorlevel% neq 0 (
    echo.
    echo ❌ Error al iniciar los servicios.
    pause
    exit /b 1
)

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║           ✅ INSTALACIÓN COMPLETADA                        ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
echo Servicios disponibles:
echo   🌐 Frontend:    http://localhost
echo   📡 API Docs:    http://localhost:8000/docs
echo.
echo Credenciales de prueba:
echo   Usuario: admin / Contraseña: admin123
echo.
echo Comandos útiles:
echo   Ver logs:     docker compose logs -f
echo   Detener:      docker compose down
echo   Reiniciar:    docker compose restart
echo.

:: Esperar a que los servicios estén listos
echo Esperando a que los servicios estén listos...
timeout /t 15 /nobreak >nul

:: Abrir navegador
echo Abriendo navegador...
start http://localhost

echo.
echo ¡Listo!
echo.
pause
