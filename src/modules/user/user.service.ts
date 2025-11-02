import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserService {
    constructor(@InjectRepository(User) private readonly repo: Repository<User>) { }

    async getAllUsers() {
        const data = await this.repo.find({ relations: { tasks: true } });

        return data;
    }

    async getUserProfile(id: number) {
        return await this.repo.findOne({ where: { id }, relations: { tasks: true } });
    }

    async create(data: Pick<User, 'email' | 'passwordHash' | 'name'>) {
        const user = this.repo.create(data);
        return this.repo.save(user);
    }
}