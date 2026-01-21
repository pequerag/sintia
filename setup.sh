#!/bin/bash

# ==========================================
# SINTIA - Script de Instalación (Linux/Mac)
# ==========================================

set -e

# Colores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}"
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                                                           ║"
echo "║   🛡️  SINTIA - Sistema de Monitoreo Inteligente          ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Verificar Docker
echo -e "${YELLOW}[1/4] Verificando Docker...${NC}"
if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Docker no está instalado.${NC}"
    echo "   Instala Docker desde: https://docs.docker.com/get-docker/"
    exit 1
fi
echo -e "${GREEN}✓ Docker encontrado${NC}"

# Verificar Docker Compose
echo -e "${YELLOW}[2/4] Verificando Docker Compose...${NC}"
if ! docker compose version &> /dev/null && ! command -v docker-compose &> /dev/null; then
    echo -e "${RED}❌ Docker Compose no está disponible.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Docker Compose encontrado${NC}"

# Crear archivo .env si no existe
echo -e "${YELLOW}[3/4] Configurando entorno...${NC}"
if [ ! -f .env ]; then
    cp .env.example .env
    echo -e "${GREEN}✓ Archivo .env creado${NC}"
else
    echo -e "${GREEN}✓ Archivo .env ya existe${NC}"
fi

# Iniciar servicios
echo -e "${YELLOW}[4/4] Iniciando servicios Docker...${NC}"
echo ""

if docker compose version &> /dev/null; then
    docker compose up -d --build
else
    docker-compose up -d --build
fi

echo ""
echo -e "${GREEN}╔═══════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║           ✅ INSTALACIÓN COMPLETADA                       ║${NC}"
echo -e "${GREEN}╚═══════════════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${BLUE}Servicios disponibles:${NC}"
echo -e "  🌐 Frontend:    ${GREEN}http://localhost${NC}"
echo -e "  📡 API Docs:    ${GREEN}http://localhost:8000/docs${NC}"
echo ""
echo -e "${BLUE}Credenciales de prueba:${NC}"
echo -e "  Usuario: ${YELLOW}admin${NC} / Contraseña: ${YELLOW}admin123${NC}"
echo ""
echo -e "${BLUE}Comandos útiles:${NC}"
echo -e "  Ver logs:     ${YELLOW}docker compose logs -f${NC}"
echo -e "  Detener:      ${YELLOW}docker compose down${NC}"
echo -e "  Reiniciar:    ${YELLOW}docker compose restart${NC}"
echo ""

# Esperar a que los servicios estén listos
echo -e "${YELLOW}Esperando a que los servicios estén listos...${NC}"
sleep 10

# Verificar que los servicios estén corriendo
if curl -s http://localhost:8000/api/v1/resumen > /dev/null 2>&1; then
    echo -e "${GREEN}✓ API está funcionando${NC}"
else
    echo -e "${YELLOW}⏳ La API aún está iniciando, espera unos segundos...${NC}"
fi

# Abrir navegador (opcional)
if command -v xdg-open &> /dev/null; then
    xdg-open http://localhost &> /dev/null &
elif command -v open &> /dev/null; then
    open http://localhost &> /dev/null &
fi

echo -e "${GREEN}¡Listo! Abriendo navegador...${NC}"
