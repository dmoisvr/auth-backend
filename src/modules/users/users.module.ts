import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { BcryptModule } from '../bcrypt/bcrypt.module.js';

@Module({
    imports: [PrismaModule, BcryptModule],
    providers: [UsersService],
    exports: [UsersService],
})
export class UsersModule {}
