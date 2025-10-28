import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {

  // Полная форма объявления конструктора
  // private readonly configService: ConfigService;
  // constructor(configService: ConfigService) {
  //   this.configService = configService;
  // }

  // Краткая форма объявления конструктора
  constructor(private readonly configService: ConfigService) { }
  
  getHello(): string {

    // Подключим переменные окружения
    const port = this.configService.get<number>('PORT2', 3000)
    console.log( 'PORT2:', port);
    
    return 'Hello World!';
  }
}
