import { ClassSerializerInterceptor, Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory, Reflector } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { HttpExceptionFilter, LoggingInterceptor } from './common';
import type { EnvironmentVariables } from './config/env.validation';

async function bootstrap() {
  const logger = new Logger('bootstrap');
  const app = await NestFactory.create(AppModule);

  // Obtener ConfigService para acceder a las variables de entorno
  const configService = app.get(ConfigService<EnvironmentVariables>);

  const corsOrigins = configService.get('CORS_ORIGINS', { infer: true });
  const origins =
    corsOrigins !== undefined && corsOrigins !== null && corsOrigins !== ''
      ? corsOrigins.split(',')
      : ['http://localhost:3000'];

  app.enableCors({
    origin: origins,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    credentials: true,
    optionsSuccessStatus: 200, // Para compatibilidad con navegadores antiguos
  });

  // Configurar prefijo con versión dinámica
  const apiVersion = configService.get('API_VERSION', { infer: true }) ?? 'v1';
  app.setGlobalPrefix(`api/${apiVersion}`);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const config = new DocumentBuilder()
    .setTitle(`API ENA 2024 - ${apiVersion.toUpperCase()}`)
    .setDescription(`Endpoints de la API ENA - Versión ${apiVersion}`)
    .setVersion(apiVersion)
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(`api/${apiVersion}`, app, document);

  // Aplicar filtros e interceptores globalmente
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    new ClassSerializerInterceptor(app.get(Reflector)),
  );

  const port = Number(configService.get('PORT') as string | undefined) || 3000;
  await app.listen(port);
  logger.log(`🚀 Aplicación ejecutándose en: http://localhost:${port}`);
  logger.log(`📚 Documentación Swagger: http://localhost:${port}/api/${apiVersion}`);
}
void bootstrap();
