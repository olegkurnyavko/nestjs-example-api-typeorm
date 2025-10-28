import { Controller, Get, Post, Param, Body } from '@nestjs/common';

@Controller()
export class MeTaskController {

    @Post()
    createTask(@Body() body: { title: string, dueDate: string, userId: number }): any {
        return { "message": "Задача создана", "errCode": 0, "data": [] }
    }

    @Get()
    getTasks(): any {
        return { "message": "Все задачи", "errCode": 0, "data": [] }
    }
    
}
