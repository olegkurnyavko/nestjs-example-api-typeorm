import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserRole } from '../user/user.entity';

@Controller()
export class AuthController {

    constructor(private readonly authService: AuthService) { }

    @Post('signup')
    async signup(
        @Body() body: { email: string, password: string, name?: string, role?: UserRole }
    ) {

        const { email, password, name, role } = body;

        const data = await this.authService.signup(email, password, name, role);

        return data;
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
