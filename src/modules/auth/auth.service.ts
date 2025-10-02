import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { LoginUsuarioDto } from './dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import { Usuario } from './entities/usuario.entity';
import { IJwtPayload } from './interfaces';
import { JWT_VERIFY_OPTIONS, JwtTokenType } from './types/jwt.types';
import { UsuarioService } from './usuario.service';

// Helper function para validar payload JWT
function isValidJwtPayload(payload: unknown): payload is IJwtPayload {
  if (payload === null || typeof payload !== 'object') {
    return false;
  }

  const obj = payload as Record<string, unknown>;

  return 'id' in obj && 'type' in obj && typeof obj.id === 'number' && typeof obj.type === 'string';
}

// Helper function para convertir tiempo de expiración a segundos
function parseExpiresInToSeconds(expiresIn: string): number {
  const match = expiresIn.match(/^(\d+)([smhd])$/);
  if (!match) {
    return 900; // Default 15 minutos si no se puede parsear
  }

  const value = parseInt(match[1], 10);
  const unit = match[2];

  switch (unit) {
    case 's':
      return value;
    case 'm':
      return value * 60;
    case 'h':
      return value * 60 * 60;
    case 'd':
      return value * 24 * 60 * 60;
    default:
      return 900;
  }
}

@Injectable()
export class AuthService {
  // private readonly logger = new Logger('AuthService');
  constructor(
    private readonly usuarioService: UsuarioService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async login(loginUsuarioDto: LoginUsuarioDto): Promise<AuthResponseDto> {
    const { password, usuario } = loginUsuarioDto;

    const user = await this.usuarioService.getUsuarioByName(usuario);

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Usuario inactivo, contacte al administrador');
    }

    if (!bcrypt.compareSync(password, user.password)) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload: IJwtPayload = {
      id: user.id,
      usuario: user.usuario,
      roles: user.roles,
      isActive: user.isActive,
      type: JwtTokenType.ACCESS,
    };

    const refreshPayload: IJwtPayload = {
      id: user.id,
      type: JwtTokenType.REFRESH,
    };

    const access_token = this.getJwtToken(payload, this.configService.get('JWT_EXPIRES_IN')); // Access token corto
    const refresh_token = this.getJwtToken(
      refreshPayload,
      this.configService.get('JWT_REFRESH_EXPIRES_IN'),
    ); // Refresh token largo

    return {
      access_token,
      refresh_token,
      expires_in: parseExpiresInToSeconds(this.configService.get('JWT_EXPIRES_IN') ?? '15m'),
      usuario: { id: user.id },
    };
  }

  checkAuthStatus(user: Usuario) {
    return {
      ...user,
      token: this.getJwtToken({ id: user.id }),
    };
  }

  async refreshToken(refreshToken: string): Promise<AuthResponseDto> {
    try {
      // Verificar que el token es válido con las opciones de verificación
      const payload: unknown = this.jwtService.verify(refreshToken, JWT_VERIFY_OPTIONS);

      // Validar que el payload tiene la estructura esperada
      if (!isValidJwtPayload(payload) || payload.type !== JwtTokenType.REFRESH) {
        throw new UnauthorizedException('Token de renovación inválido');
      }

      // Buscar el usuario usando el servicio optimizado
      const user = await this.usuarioService.findOne(payload.id);

      if (!user?.isActive) {
        throw new UnauthorizedException('Usuario no válido o inactivo');
      }

      // Generar nuevos tokens
      const newPayload: IJwtPayload = {
        id: user.id,
        usuario: user.usuario,
        roles: user.roles,
        type: JwtTokenType.ACCESS,
      };

      const newRefreshPayload: IJwtPayload = {
        id: user.id,
        type: JwtTokenType.REFRESH,
      };

      const access_token = this.getJwtToken(newPayload, this.configService.get('JWT_EXPIRES_IN'));
      const refresh_token = this.getJwtToken(
        newRefreshPayload,
        this.configService.get('JWT_REFRESH_EXPIRES_IN'),
      );

      return {
        access_token,
        refresh_token,
        expires_in: parseExpiresInToSeconds(this.configService.get('JWT_EXPIRES_IN') ?? '15m'),
        usuario: { id: user.id },
      };
    } catch {
      throw new UnauthorizedException('Token de renovación inválido o expirado');
    }
  }

  private getJwtToken(payload: IJwtPayload, expiresIn?: string): string {
    const signOptions = {
      algorithm: 'HS256' as const,
      issuer: 'ENA-API',
      audience: 'ENA-Client',
      ...(expiresIn !== undefined && expiresIn !== null && expiresIn !== '' && { expiresIn }),
    };

    return this.jwtService.sign(payload, signOptions);
  }
}
