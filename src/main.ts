import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';

import { NotFoundFilter } from './common/filters/not-found.filter';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.useGlobalFilters(new NotFoundFilter());

  const config = app.get(ConfigService);
  const port   = config.get<number>('PORT', 3000);

  await app.listen(port);
  
}
bootstrap();
