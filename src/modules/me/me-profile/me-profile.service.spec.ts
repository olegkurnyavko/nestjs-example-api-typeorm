import { Test, TestingModule } from '@nestjs/testing';
import { MeProfileService } from './me-profile.service';

describe('MeProfileService', () => {
  let service: MeProfileService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MeProfileService],
    }).compile();

    service = module.get<MeProfileService>(MeProfileService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
