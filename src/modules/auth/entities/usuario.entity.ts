import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { SedeOperativa } from '../../sede-operativa/entities/sede-operativa.entity';

@Entity('usuario', { schema: 'adm' })
export class Usuario {
  @ApiProperty({ description: 'ID único del usuario', example: 1 })
  @PrimaryGeneratedColumn({ name: 'Id' })
  id: number;

  @ApiProperty({ description: 'Nombre de usuario único', example: 'jperez' })
  @Column({ name: 'usuario', type: 'varchar', length: 25, unique: true })
  usuario: string;

  @Exclude()
  @Column({ name: 'password', type: 'varchar', length: 100 })
  password: string;

  @ApiProperty({ description: 'Nombres del usuario', example: 'Juan Carlos' })
  @Column({ name: 'prenombres', type: 'varchar', length: 50 })
  prenombres: string;

  @ApiProperty({ description: 'Apellido paterno', example: 'Pérez' })
  @Column({ name: 'apellidoPaterno', type: 'varchar', length: 50 })
  apellidoPaterno: string;

  @ApiProperty({ description: 'Apellido materno', example: 'García', required: false })
  @Column({ name: 'apellidoMaterno', type: 'varchar', length: 50, nullable: true })
  apellidoMaterno: string;

  @ApiProperty({ description: 'Fecha de registro', example: '2025-01-01T00:00:00.000Z' })
  @Column({ name: 'fecharegistro', type: 'datetime' })
  fecharegistro: Date;

  @ApiProperty({ description: 'Cargo del usuario', example: 'Administrador', required: false })
  @Column({ name: 'usuarioCargo', type: 'varchar', length: 35, nullable: true })
  usuarioCargo: string;

  @ApiProperty({ description: 'DNI del usuario', example: '12345678' })
  @Column({ name: 'dni', type: 'char', length: 8, unique: true })
  dni: string;

  @ApiProperty({
    description: 'Correo institucional',
    example: 'jperez@ena.edu.pe',
    required: false,
  })
  @Column({ name: 'correo_institucional', type: 'varchar', length: 80, nullable: true })
  correoInstitucional: string;

  @ApiProperty({ description: 'Correo personal', example: 'jperez@gmail.com' })
  @Column({ name: 'correo_personal', type: 'varchar', length: 80 })
  correoPersonal: string;

  @ApiProperty({ description: 'Número de celular', example: '987654321' })
  @Column({ name: 'celular', type: 'varchar', length: 15 })
  celular: string;

  @ApiProperty({ description: 'Código de sede', example: '01', required: false })
  @Column({ name: 'codSede', type: 'varchar', length: 2, nullable: true })
  codSede: string;

  @ApiProperty({ description: 'Sede operativa asociada', type: SedeOperativa, required: false })
  @OneToOne(() => SedeOperativa)
  @JoinColumn({ name: 'codSede', referencedColumnName: 'codSede' })
  sedeOperativa: SedeOperativa;

  @ApiProperty({ description: 'Roles del usuario', example: ['user', 'admin'], type: [String] })
  @Column('simple-array', { default: ['user'] })
  roles: string[];

  @ApiProperty({ description: 'Estado activo del usuario', example: true })
  @Column('bit', {
    default: true,
  })
  isActive: boolean;
}
