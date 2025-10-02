import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { SedeOperativa } from './entities/sede-operativa.entity';
import { SedeOperativaController } from './sede-operativa.controller';
import { SedeOperativaService } from './sede-operativa.service';

@Module({
  imports: [TypeOrmModule.forFeature([SedeOperativa]), AuthModule],
  controllers: [SedeOperativaController],
  providers: [SedeOperativaService],
  exports: [SedeOperativaService],
})
export class SedeOperativaModule {}
