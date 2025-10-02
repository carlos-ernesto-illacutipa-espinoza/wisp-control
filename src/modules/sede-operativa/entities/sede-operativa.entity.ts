import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('T_SEDES_OPERATIVAS', { schema: 'dbo' })
export class SedeOperativa {
  @ApiProperty({ description: 'Código de la sede', example: '01' })
  @PrimaryColumn({ name: 'COD_SEDE', type: 'varchar', length: 2 })
  codSede: string;

  @ApiProperty({ description: 'Nombre de la sede', example: 'Sede Central Lima' })
  @Column({ name: 'SEDE', type: 'varchar', length: 200 })
  sede: string;

  @ApiProperty({ description: 'ID de la sede', example: 1, required: false })
  @Column({ name: 'ID', type: 'int', nullable: true })
  id: number;

  @ApiProperty({ description: 'Usuario creador', example: 1, required: false })
  @Column({ name: 'USUCRE', type: 'int', nullable: true })
  usucre: number;

  @ApiProperty({ description: 'Fecha de creación', example: '2025-01-01', required: false })
  @Column({ name: 'FECCRE', type: 'varchar', length: 35, nullable: true })
  feccre: string;

  @ApiProperty({ description: 'Usuario de registro', example: 1, required: false })
  @Column({ name: 'USUREG', type: 'int', nullable: true })
  usureg: number;

  @ApiProperty({ description: 'Fecha de registro', example: '2025-01-01', required: false })
  @Column({ name: 'FECREG', type: 'varchar', length: 35, nullable: true })
  fecreg: string;

  @ApiProperty({ description: 'Fecha de envío', example: '2025-01-01', required: false })
  @Column({ name: 'FECENV', type: 'varchar', length: 35, nullable: true })
  fecenv: string;
}
