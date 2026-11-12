import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { envs } from './config/index.js';
import { Logger, ValidationPipe, VersioningType } from '@nestjs/common';
import cookieParser from 'cookie-parser';

async function bootstrap() {
    const logger = new Logger('App - Auth');

    const app = await NestFactory.create(AppModule, {
        rawBody: true,
    });

    app.use(cookieParser());

    app.setGlobalPrefix('api');

    app.enableVersioning({
        type: VersioningType.URI,
        defaultVersion: '1',
    });

    app.enableCors({
        origin: envs.ALLOWED_ORIGINS,
        credentials: true,
        // methods: ['GET', 'POST', 'PUT', 'DETE', 'OPTIONS'],
        // allowedHeaders: ['Content-Type', 'Authorization']
    });

    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        }),
    );

    await app.listen(envs.PORT);
    logger.log(`App running on PORT: ${String(envs.PORT)}`);
}

bootstrap();
