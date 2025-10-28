import { Test, TestingModule } from '@nestjs/testing';
import { MeTaskController } from './me-task.controller';

describe('MeTaskController', () => {
  let controller: MeTaskController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MeTaskController],
    }).compile();

    controller = module.get<MeTaskController>(MeTaskController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
