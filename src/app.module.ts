import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import KeyvRedis from '@keyv/redis';
import { PrismaModule } from './modules/prisma/prisma.module.js';
import { envs } from './config/envs.js';
import { UsersModule } from './modules/users/users.module.js';
import { TestModule } from './modules/test/test.module.js';
import { BcryptModule } from './modules/bcrypt/bcrypt.module.js';
import { SessionsModule } from './modules/sessions/sessions.module.js';
import { TokensModule } from './modules/tokens/tokens.module.js';
import { EmailsModule } from './modules/emails/emails.module.js';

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
        UsersModule,
        TestModule,
        BcryptModule,
        SessionsModule,
        TokensModule,
        EmailsModule,
    ],
    controllers: [],
    providers: [],
})
export class AppModule {}
