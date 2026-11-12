import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import KeyvRedis from '@keyv/redis';
import { PrismaModule } from './modules/prisma/prisma.module.js';
import { envs } from './config/envs.js';

@Module({
    imports: [
        CacheModule.registerAsync({
            isGlobal: true,
            useFactory: () => {
                return {
                    ttl: 5000,
                    stores: [new KeyvRedis(envs.REDIS_URL)],
                };
            },
        }),
        PrismaModule,
    ],
    controllers: [],
    providers: [],
})
export class AppModule {}
