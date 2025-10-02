import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateSedeOperativaDto {
  @ApiProperty({ description: 'Código de la sede', example: '01' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(2)
  codSede: string;

  @ApiProperty({ description: 'Nombre de la sede', example: 'Sede Central Lima' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  sede: string;

  @ApiProperty({ description: 'ID de la sede', example: 1, required: false })
  @IsOptional()
  id?: number;

  @ApiProperty({ description: 'Usuario creador', example: 1, required: false })
  @IsOptional()
  usucre?: number;

  @ApiProperty({ description: 'Fecha de creación', example: '2025-01-01', required: false })
  @IsString()
  @IsOptional()
  @MaxLength(35)
  feccre?: string;

  @ApiProperty({ description: 'Usuario de registro', example: 1, required: false })
  @IsOptional()
  usureg?: number;

  @ApiProperty({ description: 'Fecha de registro', example: '2025-01-01', required: false })
  @IsString()
  @IsOptional()
  @MaxLength(35)
  fecreg?: string;

  @ApiProperty({ description: 'Fecha de envío', example: '2025-01-01', required: false })
  @IsString()
  @IsOptional()
  @MaxLength(35)
  fecenv?: string;
}
