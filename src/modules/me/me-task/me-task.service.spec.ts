import { Test, TestingModule } from '@nestjs/testing';
import { MeTaskService } from './me-task.service';

describe('MeTaskService', () => {
  let service: MeTaskService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MeTaskService],
    }).compile();

    service = module.get<MeTaskService>(MeTaskService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
