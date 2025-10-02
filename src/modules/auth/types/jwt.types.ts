/**
 * Tipos y configuraciones para JWT
 *
 * Este archivo contiene las definiciones de tipos y configuraciones
 * para el manejo de JWT en la aplicación.
 */

import type { JwtVerifyOptions } from '@nestjs/jwt';

/**
 * Configuración estándar para verificar tokens JWT
 */
export const JWT_VERIFY_OPTIONS: JwtVerifyOptions = {
  algorithms: ['HS256'],
  issuer: 'ENA-API',
  audience: 'ENA-Client',
};

/**
 * Tipos de tokens JWT
 */
export enum JwtTokenType {
  ACCESS = 'access',
  REFRESH = 'refresh',
}
