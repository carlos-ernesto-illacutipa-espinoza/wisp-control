import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { normalizeString, trimString } from '../../../common/transformers';

export class CreateUsuarioDto {
  @ApiProperty({ description: 'Nombre de usuario único', example: 'jperez' })
  @IsString()
  @IsNotEmpty()
  @MinLength(3, { message: 'El nombre de usuario debe tener al menos 3 caracteres' })
  @MaxLength(25, { message: 'El nombre de usuario no puede exceder 25 caracteres' })
  @Matches(/^[a-zA-Z0-9_-]+$/, {
    message: 'El nombre de usuario solo puede contener letras, números, guiones y guiones bajos',
  })
  @Transform(({ value }) => normalizeString(value))
  usuario: string;

  @ApiProperty({ description: 'Contraseña del usuario', example: 'Password123!' })
  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
  @MaxLength(128, { message: 'La contraseña no puede exceder 128 caracteres' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, {
    message:
      'La contraseña debe contener al menos una mayúscula, una minúscula, un número y un carácter especial',
  })
  password: string;

  @ApiProperty({ description: 'Nombres del usuario', example: 'Juan Carlos' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @Transform(({ value }) => trimString(value))
  prenombres: string;

  @ApiProperty({ description: 'Apellido paterno', example: 'Pérez' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @Transform(({ value }) => trimString(value))
  apellidoPaterno: string;

  @ApiProperty({ description: 'Apellido materno', example: 'García', required: false })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  @Transform(({ value }) => trimString(value))
  apellidoMaterno?: string;

  @ApiProperty({ description: 'Cargo del usuario', example: 'Administrador', required: false })
  @IsString()
  @IsOptional()
  @MaxLength(35)
  usuarioCargo?: string;

  @ApiProperty({ description: 'DNI del usuario', example: '12345678' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{8}$/, { message: 'El DNI debe tener exactamente 8 dígitos' })
  @Transform(({ value }) => trimString(value))
  dni: string;

  @ApiProperty({
    description: 'Correo institucional',
    example: 'jperez@ena.edu.pe',
    required: false,
  })
  @IsEmail({}, { message: 'Debe ser un correo electrónico válido' })
  @IsOptional()
  @MaxLength(80)
  @Transform(({ value }) => normalizeString(value))
  correoInstitucional?: string;

  @ApiProperty({ description: 'Correo personal', example: 'jperez@gmail.com' })
  @IsEmail({}, { message: 'Debe ser un correo electrónico válido' })
  @IsNotEmpty()
  @MaxLength(80)
  @Transform(({ value }) => normalizeString(value))
  correoPersonal: string;

  @ApiProperty({ description: 'Número de celular', example: '987654321' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{9,15}$/, { message: 'El celular debe tener entre 9 y 15 dígitos' })
  celular: string;

  @ApiProperty({ description: 'Roles del usuario', example: ['user'], type: [String] })
  @IsArray()
  @ArrayMinSize(1, { message: 'El usuario debe tener al menos un rol' })
  @IsString({ each: true })
  roles: string[] = ['user'];

  @ApiProperty({ description: 'Código de sede', example: '01', required: false })
  @IsString()
  @IsOptional()
  @MaxLength(2)
  codSede?: string;
}
