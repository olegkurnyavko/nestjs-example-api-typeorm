import { Controller, Get, Post, Delete, Param, } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { TaskService } from '../task/task.service';

@Controller()
export class AdminController {

    // Полная форма объявления конструктора
    // private readonly userService: UserService;
    // private readonly taskService: TaskService;
    // constructor(userService: UserService, taskService: TaskService) {
    //     this.userService = userService;
    //     this.taskService = taskService;
    // }

    // Краткая форма объявления конструктора: 
    constructor(private readonly userService: UserService, private readonly taskService: TaskService) { }

    @Get('user')
    async getAllUsers() {
        const data = await this.userService.getAllUsers();
        return { "message": "Получены все пользователи", "errCode": 0, "data": data };
    }


    @Get('user/:id')
    async getUserProfile(@Param('id') id: number) {
        const data: any = await this.userService.getUserProfile(id);
        return { "message": `Получены данные пользователя с id = ${id}`, "errCode": 0, "data": data };
    }

    @Get('task')
    async getAllTasks() {
        const data: any[] = await this.taskService.getAllTasks();
        return { "message": "Получены все задачи", "errCode": 0, "data": data };
    }


    @Get('task/:id')
    async getTask(@Param('id') id: number) {
        const data: any = await this.taskService.getTask(id);
        return { "message": `Получены данные задачи с id = ${id}`, "errCode": 0, "data": data };
    }

}
