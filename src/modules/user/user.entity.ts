import {
    Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn,
} from 'typeorm';
import { Task } from '../task/task.entity';

export enum UserRole {
    USER = 'user',
    ADMIN = 'admin',
}

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()  // Автоинкрементный ID 
    id: number;

    @Column({ unique: true, length: 255 })
    email: string;

    @Column({ name: 'passwordHash', length: 255 })
    passwordHash: string;

    @Column({ nullable: true, length: 100 })
    name?: string;

    @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
    role: UserRole;

    @OneToMany(() => Task, (task) => task.user, { cascade: false })
    tasks: Task[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
