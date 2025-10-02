import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSedeOperativaDto } from './dto/create-sede-operativa.dto';
import { UpdateSedeOperativaDto } from './dto/update-sede-operativa.dto';
import { SedeOperativa } from './entities/sede-operativa.entity';

@Injectable()
export class SedeOperativaService {
  // private readonly logger = new Logger('SedeOperativaService');

  constructor(
    @InjectRepository(SedeOperativa)
    private readonly sedeOperativaRepository: Repository<SedeOperativa>,
  ) {}

  async create(createSedeOperativaDto: CreateSedeOperativaDto) {
    try {
      // Verificar si la sede ya existe
      const existingSede = await this.sedeOperativaRepository.findOne({
        where: { codSede: createSedeOperativaDto.codSede },
      });

      if (existingSede) {
        throw new ConflictException('La sede con este código ya existe');
      }

      const savedSede = await this.sedeOperativaRepository.save(createSedeOperativaDto);

      return savedSede;
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new Error('Error al crear la sede operativa');
    }
  }

  async findAll() {
    const sedes = await this.sedeOperativaRepository.find({
      order: { codSede: 'ASC' },
    });

    return sedes;
  }

  async findOne(codSede: string) {
    const sede = await this.sedeOperativaRepository.findOne({
      where: { codSede },
    });
    if (!sede) {
      throw new NotFoundException(`Sede operativa con código ${codSede} no encontrada`);
    }
    return sede;
  }

  async update(codSede: string, updateSedeOperativaDto: UpdateSedeOperativaDto) {
    try {
      const sede = await this.findOne(codSede);
      if (sede === undefined || sede === null) {
        throw new NotFoundException('Sede operativa no encontrada');
      }
      const updatedSede = this.sedeOperativaRepository.merge(sede, updateSedeOperativaDto);
      const savedSede = await this.sedeOperativaRepository.save(updatedSede);
      return savedSede;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new Error('Error al actualizar la sede operativa');
    }
  }

  async remove(codSede: string) {
    try {
      const sede = await this.sedeOperativaRepository.findOne({ where: { codSede } });

      if (!sede) {
        throw new NotFoundException('Sede operativa no encontrada');
      }

      await this.sedeOperativaRepository.remove(sede);
      return { message: 'Sede operativa eliminada' };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new Error('Error al eliminar la sede operativa');
    }
  }
}
