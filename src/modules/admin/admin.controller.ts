import { Controller, Get, Post, Delete, Param, UseGuards, } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { TaskService } from '../task/task.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';

@Controller()
export class AdminController {

    constructor(private readonly userService: UserService, private readonly taskService: TaskService) { }

    @Get('user')
    @UseGuards(JwtAuthGuard) // пока для доступа можно предъявить любой валидный токен
    async getAllUsers() {
        const data = await this.userService.getAllUsers();
        return { "message": "Получены все пользователи", "errCode": 0, "data": data };
    }
    
    
    @Get('user/:id')
    @UseGuards(JwtAuthGuard) // пока для доступа можно предъявить любой валидный токен
    async getUserProfile(@Param('id') id: number) {
        const data: any = await this.userService.getUserProfile(id);
        return { "message": `Получены данные пользователя с id = ${id}`, "errCode": 0, "data": data };
    }
    
    @Get('task')
    @UseGuards(JwtAuthGuard) // пока для доступа можно предъявить любой валидный токен
    async getAllTasks() {
        const data: any[] = await this.taskService.getAllTasks();
        return { "message": "Получены все задачи", "errCode": 0, "data": data };
    }
    
    
    @Get('task/:id')
    @UseGuards(JwtAuthGuard) // пока для доступа можно предъявить любой валидный токен
    async getTask(@Param('id') id: number) {
        const data: any = await this.taskService.getTask(id);
        return { "message": `Получены данные задачи с id = ${id}`, "errCode": 0, "data": data };
    }

}
