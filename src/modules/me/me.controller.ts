import { Controller, Get, Post, Patch, Delete, Body } from '@nestjs/common';

@Controller()
export class MeController {

    @Get()
    getProfile(): { "message": string, "errCode": number, "data": any[] } {
        return {"message": "Мой профиль", "errCode": 0, "data": []}
    }

    @Patch()
    updateProfile(): { "message": string, "errCode": number, "data": any[] } {
        return {"message": "Мой профиль обновлен", "errCode": 0, "data": []}
    }
    
    @Delete()
    deleteProfile(): { "message": string, "errCode": number} {
        return {"message": "Мой профиль удален", "errCode": 0}
    }

    @Post('task')
    createTask(@Body() body: { title: string, dueDate: string, userId: number }): any {
        return { "message": "Задача создана", "errCode": 0, "data": [] }
    }

    @Get('task')
    getTasks(): any {
        return { "message": "Все задачи пользователя", "errCode": 0, "data": [] }
    }
}
