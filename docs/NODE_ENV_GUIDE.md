# 🌍 Guía Completa de NODE_ENV

## 📋 Resumen

Esta guía explica cómo usar correctamente la variable `NODE_ENV` en diferentes entornos y las
consideraciones importantes para el despliegue en producción.

---

## 🎯 ¿Qué es NODE_ENV?

`NODE_ENV` es una variable de entorno estándar que indica en qué entorno se está ejecutando la
aplicación Node.js. Es ampliamente utilizada por frameworks, librerías y herramientas para ajustar
su comportamiento.

### Valores Estándar:

- **`development`** - Entorno de desarrollo
- **`production`** - Entorno de producción
- **`test`** - Entorno de pruebas

---

## 🔧 Configuración Actual en el Proyecto

### 1. **Definición en `env.validation.ts`**

```typescript
export enum Environment {
  Development = 'development',
  Production = 'production',
  Test = 'test',
}

export class EnvironmentVariables {
  @IsEnum(Environment)
  NODE_ENV: Environment = Environment.Development;
  // ...
}
```

### 2. **Uso en `database.config.ts`**

```typescript
export const getDatabaseConfig = (configService: ConfigService): TypeOrmModuleOptions => {
  return {
    // ...
    logging: configService.get('NODE_ENV') === Environment.Development,
    options: {
      encrypt: configService.get('NODE_ENV') === Environment.Production,
      // ...
    },
  };
};
```

### 3. **Uso en `logging.interceptor.ts`**

```typescript
// Log del body solo en desarrollo
if (
  process.env.NODE_ENV === 'development' &&
  Object.keys(body ?? {}).length > 0 &&
  !url.includes('/auth/login')
) {
  this.logger.debug(`📝 Request Body: ${JSON.stringify(body)}`);
}
```

### 4. **Uso en `http-exception.filter.ts`**

```typescript
// Mostrar detalles del error solo en desarrollo
const errorResponse = {
  statusCode: status,
  timestamp: new Date().toISOString(),
  path: request.url,
  method: request.method,
  message,
  ...(process.env.NODE_ENV === 'development' && { error }),
};
```

---

## 🚀 Configuración por Entorno

### **Desarrollo (Development)**

```bash
# .env
NODE_ENV=development
PORT=3000
MSSQL_HOST=localhost
MSSQL_DB=ENA2025_WEB_DEV
JWT_SECRET=dev_secret_key_32_characters_minimum
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
```

**Características:**

- ✅ Logging detallado habilitado
- ✅ Swagger UI disponible
- ✅ Errores detallados en respuestas
- ✅ Sin encriptación de base de datos
- ✅ Tokens JWT con tiempo corto para testing

### **Producción (Production)**

```bash
# .env
NODE_ENV=production
PORT=3000
MSSQL_HOST=prod-db-server.com
MSSQL_DB=ENA2025_WEB_PROD
JWT_SECRET=super_secure_production_secret_key_64_characters_minimum
JWT_EXPIRES_IN=1h
JWT_REFRESH_EXPIRES_IN=7d
```

**Características:**

- ❌ Logging detallado deshabilitado
- ✅ Swagger UI disponible (para documentación y testing)
- ❌ Errores detallados ocultos
- ✅ Encriptación de base de datos habilitada
- ✅ Tokens JWT con tiempo apropiado para producción

### **Testing (Test)**

```bash
# .env.test
NODE_ENV=test
PORT=3001
MSSQL_HOST=localhost
MSSQL_DB=ENA2025_WEB_TEST
JWT_SECRET=test_secret_key_32_characters_minimum
JWT_EXPIRES_IN=5m
JWT_REFRESH_EXPIRES_IN=1h
```

---

## 🏭 Consideraciones para Producción

### **1. Seguridad**

#### **Variables de Entorno Críticas:**

```bash
# ❌ NUNCA en código fuente
JWT_SECRET=tu_secret_super_seguro_minimo_64_caracteres
MSSQL_PASSWORD=password_super_seguro
```

#### **Configuración de Base de Datos:**

```typescript
// ✅ En producción: encriptación habilitada
encrypt: configService.get('NODE_ENV') === Environment.Production;
```

### **2. Logging y Monitoreo**

#### **Logging Interceptor:**

```typescript
// ✅ Solo logs básicos en producción
if (process.env.NODE_ENV === 'development') {
  this.logger.debug(`📝 Request Body: ${JSON.stringify(body)}`);
}
```

#### **Error Handling:**

```typescript
// ✅ Errores detallados solo en desarrollo
...(process.env.NODE_ENV === 'development' && { error })
```

### **3. Performance**

#### **Swagger UI:**

```typescript
// ✅ Swagger disponible en todos los entornos
const config = new DocumentBuilder()
  .setTitle('API ENA 2024')
  .setDescription('Endpoints de la API ENA')
  .setVersion('1.0')
  .addBearerAuth()
  .build();

const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api', app, document);
```

#### **Database Logging:**

```typescript
// ✅ Sin logging de queries en producción
logging: configService.get('NODE_ENV') === Environment.Development;
```

### **4. Configuración de CORS**

```typescript
// ✅ CORS restrictivo en producción
app.enableCors({
  origin:
    process.env.NODE_ENV === 'production' ? ['https://tu-dominio.com'] : ['http://localhost:3000'],
  credentials: true,
});
```

---

## 🔄 Mejoras Recomendadas

### **1. Configuración de Swagger**

```typescript
// src/main.ts
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Swagger disponible en todos los entornos
  const config = new DocumentBuilder()
    .setTitle('API ENA 2024')
    .setDescription('Endpoints de la API ENA')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  logger.log(`📚 Documentación Swagger: http://localhost:${process.env.PORT ?? 3000}/api`);
}
```

### **2. Configuración de CORS Mejorada**

```typescript
// src/main.ts
app.enableCors({
  origin:
    process.env.NODE_ENV === 'production'
      ? (process.env.CORS_ORIGINS?.split(',') ?? ['https://tu-dominio.com'])
      : ['http://localhost:3000', 'http://localhost:3001'],
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  credentials: true,
});
```

### **3. Logging Estructurado**

```typescript
// src/common/interceptors/logging.interceptor.ts
intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
  const isDevelopment = process.env.NODE_ENV === 'development';

  // Log básico en todos los entornos
  this.logger.log(`🚀 ${method} ${url} - IP: ${ip}`);

  // Log detallado solo en desarrollo
  if (isDevelopment && Object.keys(body ?? {}).length > 0) {
    this.logger.debug(`📝 Request Body: ${JSON.stringify(body)}`);
  }
}
```

---

## 📁 Estructura de Archivos por Entorno

```
backend-ena/
├── .env                    # Desarrollo (local)
├── .env.production        # Producción
├── .env.test             # Testing
├── .env-example          # Plantilla
└── docs/
    └── NODE_ENV_GUIDE.md # Esta guía
```

---

## 🚀 Scripts de Despliegue

### **package.json**

```json
{
  "scripts": {
    "start": "node dist/main",
    "start:dev": "NODE_ENV=development nest start --watch",
    "start:prod": "NODE_ENV=production node dist/main",
    "start:test": "NODE_ENV=test jest",
    "build": "nest build",
    "build:prod": "NODE_ENV=production nest build"
  }
}
```

### **Docker**

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY dist ./dist
COPY .env.production ./.env

EXPOSE 3000
CMD ["npm", "run", "start:prod"]
```

---

## ⚠️ Checklist para Producción

### **Antes del Despliegue:**

- [ ] `NODE_ENV=production` configurado
- [ ] Variables de entorno seguras configuradas
- [ ] Swagger UI disponible (para documentación)
- [ ] Logging detallado deshabilitado
- [ ] CORS configurado correctamente
- [ ] Base de datos con encriptación habilitada
- [ ] JWT secrets seguros y únicos
- [ ] Tests pasando en entorno de testing

### **Después del Despliegue:**

- [ ] Monitoreo de logs configurado
- [ ] Alertas de errores configuradas
- [ ] Backup de base de datos configurado
- [ ] SSL/TLS configurado
- [ ] Rate limiting implementado
- [ ] Health checks funcionando

---

## 🔍 Comandos Útiles

```bash
# Verificar entorno actual
echo $NODE_ENV

# Ejecutar en entorno específico
NODE_ENV=production npm run start

# Verificar variables de entorno
npm run start:dev  # development
npm run start:prod # production
npm test          # test
```

---

## 📚 Referencias

- [Node.js Environment Variables](https://nodejs.org/en/learn/command-line/how-to-read-environment-variables-from-nodejs)
- [NestJS Configuration](https://docs.nestjs.com/techniques/configuration)
- [12-Factor App](https://12factor.net/config)
- [Environment Variables Best Practices](https://blog.doppler.com/environment-variables-in-node-js)
