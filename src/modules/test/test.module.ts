import { Module } from '@nestjs/common';
import { TestController } from './test.controller.js';
import { UsersModule } from '../users/users.module.js';
import { BcryptModule } from '../bcrypt/bcrypt.module.js';
import { TokensModule } from '../tokens/tokens.module.js';
import { EmailsModule } from '../emails/emails.module.js';

@Module({
    imports: [UsersModule, BcryptModule, TokensModule, EmailsModule],
    controllers: [TestController],
})
export class TestModule {}
