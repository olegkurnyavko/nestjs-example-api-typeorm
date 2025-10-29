import { Injectable } from '@nestjs/common';

@Injectable()
export class TaskService {

    getAllTasks(): any[] {
        return [1,2,3];
    }

    getTask(id: number): any[] {
        return [id];
    }

    getTasks(): any[] {
        return [];
    }

}
