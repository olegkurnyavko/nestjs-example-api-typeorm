import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User, UserRole } from '../user/user.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

    constructor(
        @InjectRepository(User) private readonly userRepo: Repository<User>,
        private readonly jwtService: JwtService
    ) { }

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

    async signin(email: string, password: string) {

        // Проверяем, есть ли пользователь с таким email
        const user = await this.userRepo.findOneBy({ email });

        if ( !user ) {
            throw new UnauthorizedException('Ошибка авторизации: неверный логин или пароль');
        }

        // Проверяем пароль
        const isOk = await bcrypt.compare(password, user.passwordHash);
        if ( !isOk ) {
            throw new UnauthorizedException('Ошибка авторизации: неверный логин или пароль');
        }

        // Выдаем токен
        const payload = { sub: user.id, email: user.email, role: user.role };
        const accessToken = await this.jwtService.signAsync(payload)

        return { "message": "Аутентификация выполнена", "errCode": 0, "token": accessToken };
    }

}
