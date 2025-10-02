import { PartialType } from '@nestjs/mapped-types';
import { CreateSedeOperativaDto } from './create-sede-operativa.dto';

export class UpdateSedeOperativaDto extends PartialType(CreateSedeOperativaDto) {}
