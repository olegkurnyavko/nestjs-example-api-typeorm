// src/common/guards/roles.guard.ts
import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private readonly reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (!requiredRoles || requiredRoles.length === 0) {
            // Роль не требуется — пускаем
            return true;
        }

        const req = context.switchToHttp().getRequest();
        const user = req.user; // ← приходит из JwtStrategy.validate()

        if (!user?.role) {
            throw new ForbiddenException('Недостаточно прав');
        }

        // Если у вас массив ролей у пользователя — адаптируйте проверку под includes()
        const ok = requiredRoles.includes(user.role);
        if (!ok) {
            throw new ForbiddenException('Недостаточно прав');
        }

        return true;
    }
}