import { Controller, Get, Param } from '@nestjs/common';
import { TaskService } from './task.service';

@Controller()
export class TaskController {

    // private readonly taskService: TaskService;
    // constructor(taskService: TaskService) {
    //     this.taskService = TaskService;
    // }

    // Вместо длинного объявления конструктора можно сделать кратко: 
    constructor(private readonly taskService: TaskService) { }

    @Get()
    getAllTasks(): {message: string, errCode: number, data: any[]} {
        const data: any[] = this.taskService.getAllTasks();
        return { "message": "Получены все задачи", "errCode": 0, "data": data };
    }

    
    @Get(':id')
    getTask(@Param('id') id: string) {
        const data: any[] = this.taskService.getTask(id);
        return { "message": `Получены данные задачи с id = ${id}`, "errCode": 0, "data": data };
    }

}