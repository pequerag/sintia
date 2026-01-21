# 🛡️ SINTIA - Sistema Inteligente de Monitoreo

**Sistema Inteligente de Monitoreo en Tiempo Real para la Detección de Ataques a Redes, Servidores e Infraestructuras Críticas mediante Inteligencia Artificial.**

> 🎓 Proyecto de Tesis - Universidad de la Empresa (UDE) - 2025

---

## 📋 Tabla de Contenidos

- [Descripción](#-descripción)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación Rápida](#-instalación-rápida)
- [Desarrollo Local](#-desarrollo-local)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [API Endpoints](#-api-endpoints)
- [Guía de Contribución](#-guía-de-contribución)
- [Equipo](#-equipo)

---

## 📋 Descripción

SINTIA es un sistema completo de monitoreo de ciberseguridad que utiliza modelos de Machine Learning para detectar:

| Tipo de Detección | Modelo ML | Descripción |
|-------------------|-----------|-------------|
| **Ataques SQLi** | Regresión Logística | Detecta inyecciones SQL en logs HTTP |
| **Ataques de Red** | Random Forest | Detecta SCAN, SYN_FLOOD, etc. |
| **Anomalías** | IsolationForest | Detecta comportamientos anómalos |
| **Telemetría** | - | Monitorea CPU, RAM, Disco |

### Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                      SINTIA Full Stack                       │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│   │   Frontend   │───▶│   Backend    │───▶│   Database   │  │
│   │   (React)    │    │  (FastAPI)   │    │   (MySQL)    │  │
│   │  Port: 5173  │    │  Port: 8000  │    │  Port: 3307  │  │
│   └──────────────┘    └──────────────┘    └──────────────┘  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 💻 Requisitos Previos

Antes de comenzar, asegurate de tener instalado:

### Opción A: Con Docker (Recomendado)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (incluye Docker Compose)
- [Git](https://git-scm.com/downloads)

### Opción B: Sin Docker (Desarrollo local)
- [Python 3.10+](https://www.python.org/downloads/)
- [Node.js 18+](https://nodejs.org/)
- [MySQL 8.0](https://dev.mysql.com/downloads/mysql/) o acceso a servidor MySQL
- [Git](https://git-scm.com/downloads)

### IDE Recomendado
- [Visual Studio Code](https://code.visualstudio.com/)
  - Extensiones recomendadas: Python, ES7+ React, Tailwind CSS IntelliSense, Docker

---

## 🚀 Instalación Rápida

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/sintia.git
cd sintia
```

### 2. Configurar variables de entorno

```bash
# Windows
copy .env.example .env

# Linux/Mac
cp .env.example .env
```

### 3. Iniciar con Docker

```bash
docker-compose up -d --build
```

### 4. Acceder a la aplicación

| Servicio | URL | Descripción |
|----------|-----|-------------|
| 🌐 Frontend | http://localhost:5173 | Dashboard principal |
| 📡 API Docs | http://localhost:8000/docs | Documentación Swagger |
| 🗄️ phpMyAdmin | http://localhost:8080 | Administrar BD (opcional) |

### 5. Credenciales de prueba

| Usuario | Contraseña | Rol |
|---------|------------|-----|
| admin | admin123 | Administrador |
| usuario | usuario123 | Usuario |
| analista | analista123 | Analista |

---

## 🔧 Desarrollo Local

Si querés trabajar **sin Docker** para un desarrollo más ágil:

### Paso 1: Iniciar MySQL

Necesitás MySQL corriendo. Podés usar Docker solo para la BD:

```bash
docker-compose up -d db
```

O tener MySQL instalado localmente en el puerto 3306.

### Paso 2: Backend (Terminal 1)

```bash
cd backend

# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt

# Ejecutar servidor de desarrollo
uvicorn app.main:app --reload --port 8000
```

El backend estará en: http://localhost:8000

### Paso 3: Frontend (Terminal 2)

```bash
cd frontend

# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev
```

El frontend estará en: http://localhost:5173

### Paso 4: Configurar proxy para desarrollo

Creá un archivo `frontend/.env.development`:

```env
VITE_API_URL=http://localhost:8000/api/v1
```

---

## 📁 Estructura del Proyecto

```
sintia/
├── 📄 docker-compose.yml     # Orquestación de servicios
├── 📄 .env.example           # Variables de entorno (plantilla)
├── 📄 .gitignore             # Archivos ignorados por Git
├── 📄 README.md              # Este archivo
│
├── 📁 backend/               # API FastAPI (Python)
│   ├── 📁 app/
│   │   ├── 📄 main.py        # Punto de entrada
│   │   ├── 📄 config.py      # Configuración
│   │   ├── 📄 database.py    # Conexión a BD
│   │   ├── 📁 models/        # Modelos SQLAlchemy
│   │   ├── 📁 schemas/       # Esquemas Pydantic
│   │   └── 📁 routers/       # Endpoints de la API
│   ├── 📄 Dockerfile
│   ├── 📄 requirements.txt
│   └── 📄 README.md
│
├── 📁 frontend/              # Dashboard React (TypeScript)
│   ├── 📁 src/
│   │   ├── 📁 components/    # Componentes reutilizables
│   │   ├── 📁 pages/         # Páginas/Vistas
│   │   ├── 📁 services/      # Cliente API (Axios)
│   │   ├── 📁 hooks/         # Custom React Hooks
│   │   ├── 📁 context/       # React Context (Auth)
│   │   ├── 📁 types/         # Tipos TypeScript
│   │   ├── 📄 App.tsx        # Componente principal
│   │   └── 📄 main.tsx       # Punto de entrada
│   ├── 📄 Dockerfile
│   ├── 📄 package.json
│   └── 📄 nginx.conf         # Config para producción
│
└── 📁 init-db/               # Scripts SQL iniciales
    └── 📄 01-schema.sql      # Esquema y datos de prueba
```

---

## 🔌 API Endpoints

### Dashboard
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/v1/resumen` | Resumen general del dashboard |

### Anomalías
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/v1/anomalias/` | Listar anomalías (paginado) |
| GET | `/api/v1/anomalias/recientes` | Últimas anomalías |
| GET | `/api/v1/anomalias/estadisticas` | Estadísticas |
| PATCH | `/api/v1/anomalias/{id}` | Actualizar estado |

### Ataques SQLi
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/v1/ataques-sqli/` | Listar ataques (paginado) |
| GET | `/api/v1/ataques-sqli/recientes` | Últimos ataques |
| GET | `/api/v1/ataques-sqli/estadisticas` | Estadísticas |

### Ataques de Red
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/v1/ataques-red/` | Listar ataques (paginado) |
| GET | `/api/v1/ataques-red/recientes` | Últimos ataques |
| GET | `/api/v1/ataques-red/estadisticas` | Estadísticas |

### Telemetría
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/v1/telemetria/` | Listar registros (paginado) |
| GET | `/api/v1/telemetria/actual` | Métricas actuales |
| GET | `/api/v1/telemetria/historial` | Historial de métricas |

📖 **Documentación interactiva:** http://localhost:8000/docs

---

## 🤝 Guía de Contribución

### Flujo de trabajo con Git

```bash
# 1. Asegurate de estar en main y actualizado
git checkout main
git pull origin main

# 2. Crear una rama para tu feature
git checkout -b feature/nombre-de-tu-feature

# 3. Hacer cambios y commits
git add .
git commit -m "feat: descripción del cambio"

# 4. Subir la rama
git push origin feature/nombre-de-tu-feature

# 5. Crear Pull Request en GitHub
```

### Convención de commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` Nueva funcionalidad
- `fix:` Corrección de bug
- `docs:` Cambios en documentación
- `style:` Cambios de formato (sin cambio de código)
- `refactor:` Refactorización de código
- `test:` Agregar o modificar tests

### Estructura de ramas

- `main` - Rama principal, siempre estable
- `develop` - Rama de desarrollo (opcional)
- `feature/*` - Nuevas funcionalidades
- `fix/*` - Correcciones de bugs

---

## 🛠️ Comandos Útiles

### Docker

```bash
# Iniciar todos los servicios
docker-compose up -d

# Iniciar con logs visibles
docker-compose up

# Ver logs de un servicio
docker-compose logs -f api
docker-compose logs -f frontend

# Reconstruir después de cambios
docker-compose up -d --build

# Detener servicios
docker-compose down

# Detener y eliminar volúmenes (BD)
docker-compose down -v

# Iniciar solo la BD
docker-compose up -d db
```

### Frontend

```bash
cd frontend

npm install          # Instalar dependencias
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run preview      # Preview del build
```

### Backend

```bash
cd backend

pip install -r requirements.txt    # Instalar dependencias
uvicorn app.main:app --reload      # Servidor de desarrollo
```

---

## 📊 Tecnologías

### Backend
| Tecnología | Versión | Uso |
|------------|---------|-----|
| Python | 3.10+ | Lenguaje |
| FastAPI | 0.109+ | Framework web |
| SQLAlchemy | 2.0+ | ORM |
| Pydantic | 2.0+ | Validación |
| MySQL | 8.0 | Base de datos |

### Frontend
| Tecnología | Versión | Uso |
|------------|---------|-----|
| React | 18.2+ | UI Library |
| TypeScript | 5.2+ | Tipado estático |
| Vite | 5.1+ | Build tool |
| Tailwind CSS | 3.4+ | Estilos |
| Recharts | 2.12+ | Gráficos |
| Axios | 1.6+ | Cliente HTTP |
| Lucide React | 0.344+ | Iconos |

### Infraestructura
| Tecnología | Uso |
|------------|-----|
| Docker | Contenedores |
| Docker Compose | Orquestación |
| Nginx | Servidor web / Proxy |

---

## 👥 Equipo

| Nombre | Rol |
|--------|-----|
| **Juliana Cuadro** | Desarrolladora |
| **Germán Pequera** | Desarrollador |
| **Florencia Sugasti** | Desarrolladora |

**Tutor:** Mag. Angel Caffa  
**Coordinador:** Mag. Daniel Jenci

---

## 🎓 Universidad de la Empresa

Montevideo, Uruguay - 2025

Licenciatura en Informática / Ingeniería en Informática

---

## 📄 Licencia

Este proyecto es de uso académico para la Universidad de la Empresa.

---

## ❓ Problemas Comunes

### Error: "Port 3307 already in use"
```bash
# Verificar qué usa el puerto
netstat -ano | findstr :3307
# Cambiar el puerto en .env o docker-compose.yml
```

### Error: "Cannot connect to database"
```bash
# Esperar a que MySQL inicie completamente
docker-compose logs db
# Reiniciar los servicios
docker-compose restart
```

### Error: "npm install fails"
```bash
# Limpiar cache de npm
npm cache clean --force
# Eliminar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Los cambios en el código no se reflejan
```bash
# Reconstruir imágenes Docker
docker-compose up -d --build
```
