import { Module } from '@nestjs/common';

import { MeTaskModule } from './me-task/me-task.module';
import { MeProfileModule } from './me-profile/me-profile.module';

@Module({
  imports: [MeTaskModule, MeProfileModule]
})
export class MeModule {}
