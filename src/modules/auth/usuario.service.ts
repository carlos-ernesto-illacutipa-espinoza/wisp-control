import { ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUsuarioDto, UpdateUsuarioDto } from './dto';
import { Usuario } from './entities/usuario.entity';

@Injectable()
export class UsuarioService {
  private readonly logger = new Logger('UsuarioService');
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto) {
    try {
      // Verificar si el usuario ya existe
      const existingUsuario = await this.usuarioRepository.findOne({
        where: [{ usuario: createUsuarioDto.usuario }, { dni: createUsuarioDto.dni }],
      });

      if (existingUsuario) {
        throw new ConflictException('El usuario o DNI ya existe');
      }

      const savedUser = await this.usuarioRepository.save(createUsuarioDto);

      return savedUser;
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new Error('Error al crear el usuario');
    }
  }

  async findAll(usuario: Usuario) {
    const usuarios = await this.usuarioRepository.find({
      relations: ['sedeOperativa'],
    });
    this.logger.log(usuario);
    return usuarios;
  }

  async findOne(id: number) {
    const usuario = await this.usuarioRepository.findOne({
      where: { id },
      relations: ['sedeOperativa'],
    });
    if (!usuario) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return usuario;
  }

  async getUsuarioByName(nombreUsuario: string) {
    const usuario = await this.usuarioRepository.findOne({
      where: { usuario: nombreUsuario },
      relations: ['sedeOperativa'],
    });
    return usuario;
  }

  async update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    try {
      const usuario = await this.findOne(id);
      if (usuario === undefined || usuario === null) {
        throw new NotFoundException('Usuario no encontrado');
      }
      const updatedUser = this.usuarioRepository.merge(usuario, updateUsuarioDto);
      const savedUser = await this.usuarioRepository.save(updatedUser);
      return savedUser;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new Error('Error al actualizar el usuario');
    }
  }

  async remove(id: number) {
    try {
      const usuario = await this.usuarioRepository.findOne({ where: { id } });

      if (!usuario) {
        throw new NotFoundException('Usuario no encontrado');
      }

      await this.usuarioRepository.remove(usuario);
      return { message: 'User deleted' };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new Error('Error al eliminar el usuario');
    }
  }
}
