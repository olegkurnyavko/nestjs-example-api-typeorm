import { Controller, Post } from '@nestjs/common';

@Controller()
export class AuthController {

    @Post('signup')
    signup(): { message: string, errCode: number, data: any[] } {
        return { "message": "Пользователь зарегистрирован", "errCode": 0, "data": [] };
    }

    @Post('signin')
    signin(): { message: string, errCode: number, token: string } {
        return { "message": "Аутентификация выполнена", "errCode": 0, "token": "" };
    }

    @Post('recovery')
    recovery(): { message: string, errCode: number; } {
        return { "message": "Пароль восстановлен", "errCode": 0, };
    }
}
