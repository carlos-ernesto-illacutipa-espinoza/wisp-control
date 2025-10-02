import { plainToClass, Transform } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  Max,
  Min,
  MinLength,
  validateSync,
} from 'class-validator';

export enum Environment {
  Development = 'development',
  Production = 'production',
  Test = 'test',
}

export class EnvironmentVariables {
  @IsEnum(Environment)
  NODE_ENV: Environment = Environment.Development;

  @IsNumber()
  @Transform(({ value }) => parseInt(value as string, 10))
  PORT: number = 3000;

  @IsString()
  @MinLength(32, { message: 'JWT_SECRET debe tener al menos 32 caracteres por seguridad' })
  JWT_SECRET: string;

  @IsString()
  @Matches(/^\d+[smhd]$/, { message: 'JWT_EXPIRES_IN debe tener formato válido (ej: 15m, 1h, 7d)' })
  JWT_EXPIRES_IN: string = '15m';

  @IsString()
  @Matches(/^\d+[smhd]$/, {
    message: 'JWT_REFRESH_EXPIRES_IN debe tener formato válido (ej: 7d, 30d)',
  })
  JWT_REFRESH_EXPIRES_IN: string = '7d';

  @IsString()
  @IsNotEmpty({ message: 'MSSQL_HOST es requerido' })
  MSSQL_HOST: string;

  @IsNumber()
  @Transform(({ value }) => parseInt(value as string, 10))
  @Min(1, { message: 'MSSQL_PORT debe ser un puerto válido' })
  @Max(65535, { message: 'MSSQL_PORT debe ser un puerto válido' })
  MSSQL_PORT: number = 1433;

  @IsString()
  @IsNotEmpty({ message: 'MSSQL_DB es requerido' })
  MSSQL_DB: string;

  @IsString()
  @IsOptional()
  MSSQL_USER?: string;

  @IsString()
  @IsOptional()
  MSSQL_PASSWORD?: string;

  // Variables opcionales para CORS
  @IsString()
  @IsOptional()
  @Matches(/^https?:\/\/[^\s,]+(?:,\s*https?:\/\/[^\s,]+)*$/, {
    message:
      'CORS_ORIGINS debe ser URLs válidas separadas por comas (ej: http://localhost:3000,https://example.com)',
  })
  CORS_ORIGINS?: string;

  // API Versioning
  @IsString()
  @IsOptional()
  @Matches(/^v\d+$/, { message: 'API_VERSION debe tener formato v1, v2, etc.' })
  API_VERSION?: string = 'v1';
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToClass(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    const errorMessages = errors
      .map((error) => Object.values(error.constraints ?? {}).join(', '))
      .join('; ');

    throw new Error(`Configuración inválida: ${errorMessages}`);
  }

  return validatedConfig;
}
