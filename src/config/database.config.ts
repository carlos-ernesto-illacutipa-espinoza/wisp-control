import type { ConfigService } from '@nestjs/config';
import type { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Usuario } from '../modules/auth/entities/usuario.entity';
import { SedeOperativa } from '../modules/sede-operativa/entities/sede-operativa.entity';
import { Environment, type EnvironmentVariables } from './env.validation';

export const getDatabaseConfig = (
  configService: ConfigService<EnvironmentVariables>,
): TypeOrmModuleOptions => {
  const isDevelopment = configService.get('NODE_ENV', { infer: true }) === Environment.Development;
  const isProduction = configService.get('NODE_ENV', { infer: true }) === Environment.Production;

  return {
    type: 'mssql' as const,
    host: configService.get('MSSQL_HOST', { infer: true })!,
    port: parseInt(configService.get('MSSQL_PORT', '1433'), 10),
    username: configService.get('MSSQL_USER', { infer: true }),
    password: configService.get('MSSQL_PASSWORD', { infer: true }),
    database: configService.get('MSSQL_DB', { infer: true })!,
    entities: [Usuario, SedeOperativa],
    synchronize: false, // CRÍTICO: Nunca usar en producción
    logging: isDevelopment ? ['query', 'error'] : ['error'], // Logging más granular
    maxQueryExecutionTime: 5000, // Timeout de 5 segundos para queries lentas
    options: {
      encrypt: isProduction, // Solo encriptar en producción
      trustServerCertificate: !isProduction, // Solo en desarrollo
      // requestTimeout no está disponible en MSSQL options
      connectTimeout: 15000, // 15 segundos para conectar
      // Usar autenticación de Windows si no hay username/password
      ...(configService.get('MSSQL_USER', { infer: true }) !== undefined &&
      configService.get('MSSQL_USER', { infer: true }) !== null &&
      configService.get('MSSQL_USER', { infer: true }) !== ''
        ? {}
        : { integratedSecurity: true }),
    },
  } as TypeOrmModuleOptions;
};
