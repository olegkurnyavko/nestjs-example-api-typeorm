import { Test, TestingModule } from '@nestjs/testing';
import { MeProfileController } from './me-profile.controller';

describe('MeProfileController', () => {
  let controller: MeProfileController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MeProfileController],
    }).compile();

    controller = module.get<MeProfileController>(MeProfileController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
