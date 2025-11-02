// Настройки инструмента командной строки

import { ConfigModule, ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';

// import { User } from '../../modules/user/user.entity'; // 👈 путь к сущностям
// import { Task } from '../../modules/task/task.entity'; // 👈 путь к сущностям

ConfigModule.forRoot({ envFilePath: '.env', });
const configService = new ConfigService();

export const AppDataSource = new DataSource({
    type: 'mysql',
    host: configService.get<string>('DB_HOST'),
    port: configService.get<number>('DB_PORT'),
    username: configService.get<string>('DB_USER'),
    password: configService.get<string>('DB_PASSWORD'),
    database: configService.get<string>('DB_NAME'),
    synchronize: false,
    logging: false,
    entities: ['dist/modules/**/*.entity.js'],
    migrations: ['dist/database/migrations/*.js'],
});

// Обратите внимание, что путь к миграциям указывает на папку dist, содержащую скомпилированные файлы,
// т.к. в конечном итоге миграции надоб будет использовать в "боевой" среде (т.е. на продакшене),
// где никаких ts-файлов нет, есть только js-файлы.

// Заметим, что изначально миграции создаются в src/database/migrations, но потом после компиляции 
// они появляются в 'dist/database/migrations'.

// Т.о. перед применением миграции обязательно скомпилировать проект.
