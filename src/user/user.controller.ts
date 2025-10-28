import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Controller('user')
export class UserController {

    constructor(private readonly configService: ConfigService){}

    @Get()
    getUser(): string {

        const port = this.configService.get<number>('PORT')
        console.log('PORT3: ', port);
        
        return 'Ok!'
    }

}
