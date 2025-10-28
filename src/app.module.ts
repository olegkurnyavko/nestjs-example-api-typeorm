import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AdminModule } from './modules/admin/admin.module';
import { RouterModule } from '@nestjs/core';

import { UserModule } from './modules/admin/user/user.module';
import { TaskModule } from './modules/admin/task/task.module';
import { AuthModule } from './modules/auth/auth.module';
import { MeModule } from './modules/me/me.module';
import { MeProfileModule } from './modules/me/me-profile/me-profile.module';
import { MeTaskModule } from './modules/me/me-task/me-task.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, },),
    RouterModule.register([{
      path: 'admin',
      module: AdminModule,
      children: [
        {path: 'user', module: UserModule},
        {path: 'task', module: TaskModule},
      ]
    },
    {
      path: 'me',
      module: MeModule,
      children: [
        {path: 'profile', module: MeProfileModule},
        {path: 'task', module: MeTaskModule},
      ]
        
    },
    {
      path: 'auth',
      module: AuthModule,
    },]),
    AdminModule,
    AuthModule,
    MeModule,
  ],
})
export class AppModule {}
