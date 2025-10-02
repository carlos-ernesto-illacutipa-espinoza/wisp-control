import { ApiProperty } from '@nestjs/swagger';

export class UsuarioInfoDto {
  @ApiProperty({ description: 'ID del usuario' })
  id: number;
}

export class AuthResponseDto {
  @ApiProperty({ description: 'Token JWT de acceso' })
  access_token: string;

  @ApiProperty({ description: 'Token de renovación' })
  refresh_token: string;

  @ApiProperty({ description: 'Tiempo de expiración del access token (segundos)' })
  expires_in: number;

  @ApiProperty({ description: 'Información del usuario autenticado' })
  usuario: UsuarioInfoDto;
}
