// src/database/migrations/1762080596360-new-migration.ts
import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Предположения по схемам (совпадает с твоим User):
 *   - users: id (number), email (unique), password_hash, name (nullable), createdAt, updatedAt
 *   - tasks: id (number), title, description (nullable), status (строка), userId (FK -> users.id), createdAt, updatedAt
 *
 * Если у тебя в tasks FK называется иначе (например, user_id) — замени ниже имя колонки.
 */

export class NewMigration1762080596360 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        // 1) вставим пользователей с уникальным доменом, чтобы легко чистить в down()
        await queryRunner.query(`
      INSERT INTO users (email, password_hash, name, createdAt, updatedAt)
      VALUES
        ('alice@example.local', '$2b$10$dummyhashalice', 'Alice', NOW(), NOW()),
        ('bob@example.local',   '$2b$10$dummyhashbob',   'Bob',   NOW(), NOW()),
        ('eva@example.local',   '$2b$10$dummyhasheva',   'Eva',   NOW(), NOW())
    `);

        // 2) вытащим id пользователей
        const users = await queryRunner.query(`
      SELECT id, email FROM users
      WHERE email IN ('alice@example.local','bob@example.local','eva@example.local')
    `);

        const byEmail: Record<string, string> = {};
        for (const u of users) byEmail[u.email] = u.id;

        // 3) вставим задачи (по умолчанию предполагаем колонку FK: userId)
        // Если у тебя FK называется user_id — замени 'userId' на 'user_id'.
        await queryRunner.query(`
      INSERT INTO tasks (title, description, status, userId, createdAt, updatedAt)
      VALUES
        ('Write docs',    'Draft README for the project', 'TODO',        '${byEmail['alice@example.local']}', NOW(), NOW()),
        ('Fix bug #42',   'Null check in service layer',  'IN_PROGRESS', '${byEmail['alice@example.local']}', NOW(), NOW()),
        ('Add e2e tests', 'Cover auth flows',             'TODO',        '${byEmail['bob@example.local']}',   NOW(), NOW()),
        ('Refactor repo', 'Split modules',                'DONE',        '${byEmail['eva@example.local']}',   NOW(), NOW())
    `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Удаляем только то, что вставили: сначала дочерние записи
        await queryRunner.query(`
      DELETE t FROM tasks t
      JOIN users u ON u.id = t.userId
      WHERE u.email LIKE '%@example.local'
    `);

        await queryRunner.query(`
      DELETE FROM users WHERE email LIKE '%@example.local'
    `);
    }
}