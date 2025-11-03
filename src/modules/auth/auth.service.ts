import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User, UserRole } from '../user/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {

    constructor(@InjectRepository(User) private readonly userRepo: Repository<User> ){ }

    async signup(email: string, password: string, name?: string, role?: UserRole): Promise<any> {
        
        const user = await this.userRepo.findOneBy({ email });

        if (user) {
            throw new ConflictException('Пользователь с таким email уже существует');
        }

        // Хэшируем пароль
        const passwordHash = await bcrypt.hash(password, 10);
        
        // Создаем нового пользователя
        const newUser = await this.userRepo.create({
            email: email,
            name: name,
            passwordHash: passwordHash,
            role: role ?? UserRole.USER,
        });

        // Сохраняем в БД
        await this.userRepo.save(newUser);

        return { "message": "Пользователь создан", errCode: 0, data: newUser };
    }

}
