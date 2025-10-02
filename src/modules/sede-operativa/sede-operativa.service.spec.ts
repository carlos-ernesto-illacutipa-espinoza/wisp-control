import type { TestingModule } from '@nestjs/testing';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import type { Repository } from 'typeorm';
import { SedeOperativaService } from './sede-operativa.service';
import { SedeOperativa } from './entities/sede-operativa.entity';

describe('SedeOperativaService', () => {
  let service: SedeOperativaService;
  let repository: Repository<SedeOperativa>;

  beforeEach(async () => {
    const mockRepository = {
      findOne: jest.fn(),
      find: jest.fn(),
      save: jest.fn(),
      merge: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SedeOperativaService,
        {
          provide: getRepositoryToken(SedeOperativa),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<SedeOperativaService>(SedeOperativaService);
    repository = module.get<Repository<SedeOperativa>>(getRepositoryToken(SedeOperativa));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should have repository injected', () => {
    expect(repository).toBeDefined();
  });
});
