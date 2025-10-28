import { Controller, Get, Patch, Delete } from '@nestjs/common';

@Controller()
export class MeProfileController {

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

}
