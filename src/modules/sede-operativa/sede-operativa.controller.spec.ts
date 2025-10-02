import type { TestingModule } from '@nestjs/testing';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { SedeOperativaController } from './sede-operativa.controller';
import { SedeOperativaService } from './sede-operativa.service';
import { SedeOperativa } from './entities/sede-operativa.entity';

describe('SedeOperativaController', () => {
  let controller: SedeOperativaController;
  let service: SedeOperativaService;

  beforeEach(async () => {
    const mockRepository = {
      findOne: jest.fn(),
      find: jest.fn(),
      save: jest.fn(),
      merge: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [SedeOperativaController],
      providers: [
        SedeOperativaService,
        {
          provide: getRepositoryToken(SedeOperativa),
          useValue: mockRepository,
        },
      ],
    }).compile();

    controller = module.get<SedeOperativaController>(SedeOperativaController);
    service = module.get<SedeOperativaService>(SedeOperativaService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should have service injected', () => {
    expect(service).toBeDefined();
  });
});
