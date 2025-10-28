import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
    getAllUsers(): any[] {
        return [1,2,3];
    }

    getUserProfile(): any[] {
        return [4,5,6];
    }
}
