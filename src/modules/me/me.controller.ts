import { Controller, Get, Post, Patch, Delete, Body, UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';

@Controller()
export class MeController {

    @Get()
    @UseGuards(JwtAuthGuard)
    getProfile(@CurrentUser() user: { sub: number, email: string, role: string }): { "message": string, "errCode": number, "data": any } {
        return {"message": "Мой профиль", "errCode": 0, "data": user}
    }
    
    @Patch()
    @UseGuards(JwtAuthGuard)
    updateProfile(@CurrentUser() user: { sub: number, email: string, role: string }): { "message": string, "errCode": number, "data": any } {
        return {"message": "Мой профиль обновлен", "errCode": 0, "data": user}
    }
    
    @Delete()
    @UseGuards(JwtAuthGuard)
    deleteProfile(@CurrentUser() user: { sub: number, email: string, role: string }): { "message": string, "errCode": number} {
        return {"message": "Мой профиль удален", "errCode": 0}
    }
    
    @Post('task')
    @UseGuards(JwtAuthGuard)
    createTask(@CurrentUser() user: { sub: number, email: string, role: string }, @Body() body: { title: string, dueDate: string, userId: number }): any {
        return { "message": "Задача создана", "errCode": 0, "data": user }
    }
    
    @Get('task')
    @UseGuards(JwtAuthGuard)
    getTasks(@CurrentUser() user: { sub: number, email: string, role: string },): any {
        return { "message": "Все задачи пользователя", "errCode": 0, "data": user }
    }
}
