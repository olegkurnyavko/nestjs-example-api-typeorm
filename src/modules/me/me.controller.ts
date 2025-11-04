import { Controller, Get, Post, Patch, Delete, Body, UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';

@Controller()
@UseGuards(JwtAuthGuard)
export class MeController {

    @Get()
    getProfile(@CurrentUser() user: { sub: number, email: string, role: string }): { "message": string, "errCode": number, "data": any } {
        return {"message": "Мой профиль", "errCode": 0, "data": user}
    }
    
    @Patch()
    updateProfile(@CurrentUser() user: { sub: number, email: string, role: string }): { "message": string, "errCode": number, "data": any } {
        return {"message": "Мой профиль обновлен", "errCode": 0, "data": user}
    }
    
    @Delete()
    deleteProfile(@CurrentUser() user: { sub: number, email: string, role: string }): { "message": string, "errCode": number} {
        return {"message": "Мой профиль удален", "errCode": 0}
    }
    
    @Post('task')
    createTask(@CurrentUser() user: { sub: number, email: string, role: string }, @Body() body: { title: string, dueDate: string, userId: number }): any {
        return { "message": "Задача создана", "errCode": 0, "data": user }
    }
    
    @Get('task')
    getTasks(@CurrentUser() user: { sub: number, email: string, role: string },): any {
        return { "message": "Все задачи пользователя", "errCode": 0, "data": user }
    }
}
