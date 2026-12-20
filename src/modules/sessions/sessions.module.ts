import { Module } from '@nestjs/common';
import { SessionsService } from './sessions.service.js';
import { SessionsController } from './sessions.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
    imports: [PrismaModule],
    controllers: [SessionsController],
    providers: [SessionsService],
    exports: [SessionsModule],
})
export class SessionsModule {}
