# 🏛️ WISP Control - Sistema de Gestión

<p align="center">
  <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="NestJS Logo" />
</p>

<p align="center">
  <a href="#-descripción">Descripción</a> •
  <a href="#-características">Características</a> •
  <a href="#-tecnologías">Tecnologías</a> •
  <a href="#-instalación">Instalación</a> •
  <a href="#-configuración">Configuración</a> •
  <a href="#-uso">Uso</a> •
  <a href="#-api">API</a> •
  <a href="#-desarrollo">Desarrollo</a>
</p>

---

## 📋 Descripción

**WISP Control** es un sistema de gestión que proporciona funcionalidades de autenticación, gestión
de usuarios y administración de recibos. El sistema está construido con NestJS y utiliza una
arquitectura modular escalable.

### 🎯 Objetivos del Sistema

- **Autenticación segura** con JWT y roles de usuario
- **Gestión de usuarios** con perfiles completos
- **Administración de recibos de servicio**
- **API RESTful** con documentación automática
- **Arquitectura escalable** y mantenible

---

## ✨ Características

### 🔐 Autenticación y Autorización

- **JWT (JSON Web Tokens)** para autenticación stateless
- **Refresh tokens** para renovación automática de sesiones
- **Sistema de roles** (admin, super-user, user)
- **Guards personalizados** para protección de rutas
- **Decoradores** para simplificar la autenticación

### 👥 Gestión de Usuarios

- **Perfiles completos** con información personal e institucional
- **Validación robusta** de datos con class-validator
- **Estados de usuario** (activo/inactivo)

### 🛠️ Herramientas de Desarrollo

- **ESLint** - Análisis estático de código
- **Prettier** - Formateo automático
- **Husky** - Git hooks para calidad
- **Commitlint** - Validación de commits
- **Jest** - Testing unitario y e2e
- **Swagger** - Documentación automática

---

## 🚀 Tecnologías

### Backend

- **[NestJS](https://nestjs.com/)** - Framework Node.js progresivo
- **[TypeScript](https://www.typescriptlang.org/)** - Tipado estático
- **[TypeORM](https://typeorm.io/)** - ORM para TypeScript
- **[SQL Server](https://www.microsoft.com/en-us/sql-server)** - Base de datos
- **[JWT](https://jwt.io/)** - Autenticación
- **[Passport](http://www.passportjs.org/)** - Estrategias de autenticación

### Herramientas de Desarrollo

- **[ESLint](https://eslint.org/)** - Linter
- **[Prettier](https://prettier.io/)** - Formateador
- **[Husky](https://typicode.github.io/husky/)** - Git hooks
- **[Jest](https://jestjs.io/)** - Testing
- **[Swagger](https://swagger.io/)** - Documentación API

---

## 📦 Instalación

### Prerrequisitos

- **Node.js**: v22.18.0 (especificado en `.nvmrc`)
- **npm**: v10.0.0 o superior
- **SQL Server**: Instancia configurada y accesible

### Usando nvm (recomendado)

```bash
# Instalar la versión correcta de Node
nvm install
nvm use

# Verificar la versión
node --version
```

### Instalación del proyecto

```bash
# Clonar el repositorio
git clone <repository-url>
cd wisp-control

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env-example .env
# Editar .env con tus configuraciones
```

---

## ⚙️ Configuración

### Variables de Entorno

Crea un archivo `.env` basado en `.env-example`:

```env
# Configuración de la aplicación
NODE_ENV=development
PORT=3000

# Configuración de base de datos
MSSQL_HOST=localhost
MSSQL_PORT=1433
MSSQL_DB=tu_base_de_datos
MSSQL_USER=tu_usuario
MSSQL_PASSWORD=tu_contraseña

# Configuración de autenticación
JWT_SECRET=tu_secreto_jwt_muy_seguro_de_al_menos_32_caracteres
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Configuración CORS
CORS_ORIGINS=http://localhost:3000,https://tu-dominio.com

# Versión de API
API_VERSION=v1
```

---

## 🚀 Uso

### Desarrollo

```bash
# Modo desarrollo con hot-reload
npm run start:dev

# Modo debug
npm run start:debug

# Verificar código
npm run code:check

# Formatear código
npm run code:fix
```

### Producción

```bash
# Construir la aplicación
npm run build

# Ejecutar en producción
npm run start:prod
```

### Testing

```bash
# Tests unitarios
npm run test

# Tests e2e
npm run test:e2e

# Coverage
npm run test:cov

# Tests en modo watch
npm run test:watch
```

---

## 📚 API

### Documentación Swagger

Una vez iniciada la aplicación, la documentación interactiva estará disponible en:

```
http://localhost:3000/api/v1
```

### Endpoints Principales

#### 🔐 Autenticación (`/api/v1/auth`)

| Método | Endpoint        | Descripción      | Autenticación |
| ------ | --------------- | ---------------- | ------------- |
| `POST` | `/login`        | Iniciar sesión   | No            |
| `POST` | `/refresh`      | Renovar token    | No            |
| `GET`  | `/check-status` | Verificar estado | Sí            |

#### 👥 Usuarios (`/api/v1/auth/users`)

| Método   | Endpoint   | Descripción        | Autenticación |
| -------- | ---------- | ------------------ | ------------- |
| `GET`    | `/`        | Listar usuarios    | Sí (Admin)    |
| `GET`    | `/profile` | Perfil del usuario | Sí            |
| `POST`   | `/`        | Crear usuario      | Sí (Admin)    |
| `PUT`    | `/profile` | Actualizar perfil  | Sí            |
| `DELETE` | `/:id`     | Eliminar usuario   | Sí (Admin)    |

### Autenticación

Para endpoints protegidos, incluye el token JWT en el header:

```http
Authorization: Bearer <tu_token_jwt>
```

### Ejemplos de Uso

#### Login

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "dni": "12345678",
    "password": "tu_contraseña"
  }'
```

#### Obtener perfil

```bash
curl -X GET http://localhost:3000/api/v1/auth/users/profile \
  -H "Authorization: Bearer <tu_token>"
```

---

## 🛠️ Desarrollo

### Estructura del Proyecto

```
src/
├── common/                 # Utilidades comunes
│   ├── filters/           # Filtros globales
│   ├── interceptors/      # Interceptores
│   └── transformers/      # Transformadores
├── config/                # Configuración
│   ├── database.config.ts # Configuración DB
│   └── env.validation.ts  # Validación de env
├── modules/               # Módulos de la aplicación
│   ├── auth/             # Autenticación y usuarios
└── main.ts               # Punto de entrada
```

### Convenciones de Código

#### Commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

```bash
# Formato: tipo(scope): descripción
feat(auth): agregar validación de DNI
fix(api): corregir error en endpoint de usuarios
docs(readme): actualizar instrucciones de instalación
```

#### Estructura de Módulos

Cada módulo sigue esta estructura:

```
modules/nombre-modulo/
├── dto/                   # Data Transfer Objects
├── entities/              # Entidades de base de datos
├── interfaces/            # Interfaces TypeScript
├── decorators/            # Decoradores personalizados
├── guards/                # Guards de autorización
├── strategies/            # Estrategias de autenticación
├── types/                 # Tipos TypeScript
├── nombre-modulo.controller.ts
├── nombre-modulo.service.ts
└── nombre-modulo.module.ts
```

### Scripts Disponibles

```bash
# Desarrollo
npm run start:dev          # Iniciar en modo desarrollo
npm run start:debug        # Iniciar en modo debug

# Calidad de código
npm run lint               # Ejecutar ESLint
npm run lint:check         # Verificar sin corregir
npm run format             # Formatear con Prettier
npm run format:check       # Verificar formato
npm run code:check         # Verificar todo el código
npm run code:fix           # Corregir todo automáticamente

# Testing
npm run test               # Tests unitarios
npm run test:watch         # Tests en modo watch
npm run test:cov           # Coverage
npm run test:e2e           # Tests e2e

# Build
npm run build              # Construir aplicación
npm run build:check        # Verificar sin construir
```

### Git Hooks

El proyecto incluye hooks de Git configurados con Husky:

- **pre-commit**: Ejecuta linting y formateo automático
- **commit-msg**: Valida el formato de los commits

### VS Code

El proyecto incluye configuración optimizada para VS Code:

- **Configuración de ESLint** integrada
- **Formateo automático** con Prettier
- **Snippets** personalizados
- **Configuración de debugging**

---

## 🧪 Testing

### Configuración

El proyecto utiliza Jest para testing con las siguientes configuraciones:

- **Tests unitarios**: `*.spec.ts`
- **Tests e2e**: `test/*.e2e-spec.ts`
- **Coverage**: Generado en `coverage/`

### Ejecutar Tests

```bash
# Todos los tests
npm run test

# Tests específicos
npm run test -- --testNamePattern="AuthService"

# Tests con coverage
npm run test:cov

# Tests e2e
npm run test:e2e
```

---

## 🚀 Despliegue

### Preparación para Producción

1. **Configurar variables de entorno** de producción
2. **Construir la aplicación**:
   ```bash
   npm run build
   ```
3. **Verificar la construcción**:
   ```bash
   npm run build:check
   ```

### Variables de Entorno de Producción

```env
NODE_ENV=production
PORT=3000
MSSQL_HOST=tu_servidor_db
MSSQL_DB=tu_base_datos_prod
JWT_SECRET=secreto_muy_seguro_produccion
CORS_ORIGINS=https://tu-dominio.com
```

---

## 📝 Changelog

### v1.0.0

- ✅ Sistema de autenticación JWT
- ✅ Gestión de usuarios con roles
- ✅ Documentación Swagger
- ✅ Testing unitario y e2e
- ✅ Herramientas de desarrollo configuradas

---

## 🤝 Contribución

1. **Fork** el proyecto
2. **Crea** una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** tus cambios (`git commit -m 'feat: add some AmazingFeature'`)
4. **Push** a la rama (`git push origin feature/AmazingFeature`)
5. **Abre** un Pull Request

### Guías de Contribución

- Sigue las convenciones de commits
- Asegúrate de que todos los tests pasen
- Mantén la cobertura de tests alta
- Documenta los cambios importantes
