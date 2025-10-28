import { Module } from '@nestjs/common';
import { MeProfileController } from './me-profile.controller';
import { MeProfileService } from './me-profile.service';

@Module({
  controllers: [MeProfileController],
  providers: [MeProfileService]
})
export class MeProfileModule {}
