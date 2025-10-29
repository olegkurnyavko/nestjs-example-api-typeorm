import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
    getAllUsers(): any[] {
        return [1, 2, 3];
    }

    getUserProfile(id: number): any[] {
        return [id];
    }
}
