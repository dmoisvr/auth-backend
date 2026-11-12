import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

@Global() // So we can have to import it on each file.
@Module({
    providers: [PrismaService],
    exports: [PrismaService],
})
export class PrismaModule {}
