import { Module } from '@nestjs/common';
import { MeTaskController } from './me-task.controller';
import { MeTaskService } from './me-task.service';

@Module({
  controllers: [MeTaskController],
  providers: [MeTaskService]
})
export class MeTaskModule {}
