import { Module } from '@nestjs/common';
import { TaskService } from './task.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../user/user.entity';
import { Task } from './task.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Task])],
  providers: [TaskService],
  exports: [TaskService],
})
export class TaskModule {}
