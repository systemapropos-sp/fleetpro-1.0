#!/bin/bash

# Script para configurar y subir el proyecto a GitHub
# Uso: ./github-setup.sh

echo "🚀 FleetPro - GitHub Setup Script"
echo "=================================="
echo ""

# Colores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Verificar si git está instalado
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git no está instalado. Por favor instala Git primero.${NC}"
    exit 1
fi

echo -e "${BLUE}📋 Instrucciones para subir a GitHub:${NC}"
echo ""
echo "1. Crea un nuevo repositorio en GitHub:"
echo "   https://github.com/new"
echo ""
echo "2. Ingresa el nombre del repositorio (ej: fleetpro)"
echo ""
echo "3. NO inicialices el repositorio con README, .gitignore o licencia"
echo ""
echo "4. Copia la URL del repositorio (HTTPS o SSH)"
echo ""

# Pedir URL del repositorio
read -p "🔗 Ingresa la URL de tu repositorio de GitHub: " REPO_URL

if [ -z "$REPO_URL" ]; then
    echo -e "${RED}❌ URL no válida${NC}"
    exit 1
fi

echo ""
echo -e "${YELLOW}⚙️  Configurando repositorio...${NC}"
echo ""

# Inicializar git si no existe
if [ ! -d ".git" ]; then
    git init --initial-branch=main
fi

# Agregar todos los archivos
git add .

# Verificar si hay cambios para commitear
if git diff --cached --quiet; then
    echo -e "${YELLOW}⚠️  No hay cambios para commitear${NC}"
else
    # Hacer commit
    git commit -m "🎉 Initial commit: FleetPro - Sistema de Gestión de Flotas"
    echo -e "${GREEN}✅ Commit realizado exitosamente${NC}"
fi

# Configurar remote
echo ""
echo -e "${YELLOW}🔗 Conectando con GitHub...${NC}"
git remote remove origin 2>/dev/null || true
git remote add origin "$REPO_URL"

# Verificar conexión
echo ""
echo -e "${YELLOW}📤 Subiendo código a GitHub...${NC}"
if git push -u origin main; then
    echo ""
    echo -e "${GREEN}✅ ¡Proyecto subido exitosamente!${NC}"
    echo ""
    echo -e "${BLUE}🌐 Tu repositorio está disponible en:${NC}"
    echo "   $REPO_URL"
    echo ""
    echo -e "${BLUE}🚀 Para desplegar en Vercel/Netlify:${NC}"
    echo "   1. Conecta tu cuenta de GitHub"
    echo "   2. Selecciona este repositorio"
    echo "   3. Configura el build command: npm run build"
    echo "   4. Configura el output directory: dist"
else
    echo ""
    echo -e "${RED}❌ Error al subir el código${NC}"
    echo ""
    echo "Posibles soluciones:"
    echo "1. Verifica que la URL del repositorio sea correcta"
    echo "2. Asegúrate de tener permisos de escritura"
    echo "3. Si usas HTTPS, configura tus credenciales de GitHub"
    echo "4. Si usas SSH, asegúrate de tener configurada tu clave SSH"
    echo ""
    echo "Para configurar autenticación:"
    echo "  - HTTPS: git config --global credential.helper cache"
    echo "  - SSH: https://docs.github.com/es/authentication/connecting-to-github-with-ssh"
fi

echo ""
echo -e "${BLUE}📚 Comandos útiles:${NC}"
echo "  git status          - Ver estado del repositorio"
echo "  git log             - Ver historial de commits"
echo "  git pull            - Obtener cambios remotos"
echo "  git push            - Subir cambios locales"
echo ""
