import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';

import { AdminModule } from './modules/admin/admin.module';
import { MeModule } from './modules/me/me.module';
import { AuthModule } from './modules/auth/auth.module';

import { UserModule } from './modules/user/user.module';
import { TaskModule } from './modules/task/task.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, },),
    RouterModule.register([{
      path: 'admin',
      module: AdminModule,
    },
    {
      path: 'me',
      module: MeModule,
    },
    {
      path: 'auth',
      module: AuthModule,
    }
    ]),
    AdminModule, 
    MeModule, 
    AuthModule, 
    UserModule, 
    TaskModule,
  ],
})
export class AppModule {}
