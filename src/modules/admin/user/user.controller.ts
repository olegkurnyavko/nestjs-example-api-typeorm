import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';

@Controller()
export class UserController {

    // private readonly userService: UserService;
    // constructor(userService: UserService) {
    //     this.userService = userService;
    // }

    // Вместо длинного объявления конструктора можно сделать кратко: 
    constructor(private readonly userService: UserService) { }

    @Get()
    getAllUsers(): { message: string, errCode: number, data: any[] } {
        const data = this.userService.getAllUsers();
        return { "message": "Получены все пользователи", "errCode": 0, "data": data };
    }


    @Get(':id')
    getUserProfile(@Param('id') id: string): { message: string, errCode: number, data: any[] } {
        const data = this.userService.getUserProfile();
        return { "message": `Получены данные пользователя с id = ${id}`, "errCode": 0, "data": data };
    }
}
