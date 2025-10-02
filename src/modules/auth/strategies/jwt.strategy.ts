import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy, StrategyOptions } from 'passport-jwt';
import { IJwtPayload } from '../interfaces';
import { JwtTokenType } from '../types/jwt.types';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  // Cache en memoria para usuarios desactivados
  private static readonly deactivatedUsers = new Set<number>();

  constructor(configService: ConfigService) {
    const jwtSecret = configService.get<string>('JWT_SECRET');

    if (jwtSecret === undefined || jwtSecret === null || jwtSecret === '') {
      throw new Error('JWT_SECRET no está configurado en las variables de entorno');
    }

    const strategyOptions: StrategyOptions = {
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
      algorithms: ['HS256'],
    };

    super(strategyOptions);
  }

  validate(payload: IJwtPayload) {
    // Validar que el payload tiene la estructura correcta
    if (payload === undefined || payload === null || typeof payload.id !== 'number') {
      throw new UnauthorizedException('Token inválido - Payload malformado');
    }

    try {
      // Validar que el token es de tipo 'access' (no refresh)
      if (payload.type && payload.type !== JwtTokenType.ACCESS) {
        throw new UnauthorizedException('Token inválido - Tipo de token incorrecto');
      }

      // Verificar si el usuario está en el cache de desactivados
      if (JwtStrategy.deactivatedUsers.has(payload.id)) {
        throw new UnauthorizedException('Usuario desactivado, contacte al administrador');
      }

      // Validar usuario activo desde el token (SIN CONSULTA BD)
      if (payload.isActive === false) {
        throw new UnauthorizedException('Usuario inactivo, contacte al administrador');
      }

      // Retornar datos del payload (SIN CONSULTA BD)
      return {
        id: payload.id,
        usuario: payload.usuario ?? undefined,
        roles: payload.roles ?? [],
        isActive: payload.isActive ?? true,
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException('Error al validar el token.');
    }
  }

  // Método estático para desactivar usuario (cache en memoria)
  static deactivateUser(userId: number): void {
    JwtStrategy.deactivatedUsers.add(userId);
  }

  // Método estático para reactivar usuario (remover del cache)
  static reactivateUser(userId: number): void {
    JwtStrategy.deactivatedUsers.delete(userId);
  }

  // Método estático para limpiar el cache (útil para testing)
  static clearDeactivatedCache(): void {
    JwtStrategy.deactivatedUsers.clear();
  }
}
