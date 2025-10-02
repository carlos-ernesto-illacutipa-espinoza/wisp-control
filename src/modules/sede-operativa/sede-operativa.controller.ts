import { Body, Controller, Delete, Get, Param, Patch, Post, ValidationPipe } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Auth } from '../auth/decorators';
import { CreateSedeOperativaDto } from './dto/create-sede-operativa.dto';
import { UpdateSedeOperativaDto } from './dto/update-sede-operativa.dto';
import { SedeOperativa } from './entities/sede-operativa.entity';
import { SedeOperativaService } from './sede-operativa.service';

@ApiTags('Sedes Operativas')
@Auth()
@ApiBearerAuth()
@Controller('sede-operativa')
export class SedeOperativaController {
  constructor(private readonly sedeOperativaService: SedeOperativaService) {}

  @Post('sedes')
  @ApiOperation({ summary: 'Crear nueva sede operativa' })
  @ApiResponse({
    status: 201,
    description: 'Sede operativa creada exitosamente',
    type: SedeOperativa,
  })
  @ApiResponse({ status: 409, description: 'La sede con este código ya existe' })
  create(@Body() body: CreateSedeOperativaDto) {
    return this.sedeOperativaService.create(body);
  }

  @Get('sedes')
  @ApiOperation({ summary: 'Obtener todas las sedes operativas' })
  @ApiResponse({
    status: 200,
    description: 'Lista de sedes operativas obtenida exitosamente',
    type: [SedeOperativa],
  })
  findAll() {
    return this.sedeOperativaService.findAll();
  }

  @Get('sedes/:codSede')
  @ApiOperation({ summary: 'Obtener sede operativa por código' })
  @ApiResponse({
    status: 200,
    description: 'Sede operativa encontrada',
    type: SedeOperativa,
  })
  @ApiResponse({ status: 404, description: 'Sede operativa no encontrada' })
  findOne(@Param('codSede') codSede: string) {
    return this.sedeOperativaService.findOne(codSede);
  }

  @Patch('sedes/:codSede')
  @ApiOperation({ summary: 'Actualizar sede operativa' })
  @ApiResponse({
    status: 200,
    description: 'Sede operativa actualizada exitosamente',
    type: SedeOperativa,
  })
  @ApiResponse({ status: 404, description: 'Sede operativa no encontrada' })
  update(
    @Param('codSede') codSede: string,
    @Body(ValidationPipe) updateSedeOperativaDto: UpdateSedeOperativaDto,
  ) {
    return this.sedeOperativaService.update(codSede, updateSedeOperativaDto);
  }

  @Delete('sedes/:codSede')
  @ApiOperation({ summary: 'Eliminar sede operativa' })
  @ApiResponse({ status: 200, description: 'Sede operativa eliminada exitosamente' })
  @ApiResponse({ status: 404, description: 'Sede operativa no encontrada' })
  remove(@Param('codSede') codSede: string) {
    return this.sedeOperativaService.remove(codSede);
  }
}
