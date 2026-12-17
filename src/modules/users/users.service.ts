import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import {
    CreateUserInterface,
    GetUserInterface,
    UpdateUserInterface,
} from './interfaces/users.interface.js';
import { BcryptService } from '../bcrypt/bcrypt.service.js';

@Injectable()
export class UsersService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly bcrypt: BcryptService,
    ) {}

    private async validateEmail(email: string) {
        const user = await this.prisma.user.findUnique({
            where: {
                email,
            },
            select: {
                email: true,
            },
        });

        if (!user) return;

        console.log(':O');

        throw new BadRequestException('This user is already registred');
    }

    async create({
        name,
        lastName,
        avatar,
        email,
        backupEmail,
        phone,
        password,
        country,
        language,
        emailConfirm,
        backupEmailConfirm,
        phoneConfirm,
        twoFactorEnabled,
        twoFactorSecret,
        status,
        authProvider,
    }: CreateUserInterface) {
        await this.validateEmail(email);

        if (!password) {
            throw new BadRequestException('There are missing fields');
        }

        return await this.prisma.user.create({
            data: {
                name,
                lastName,
                avatar,
                email,
                backupEmail,
                phone,
                password: await this.bcrypt.hash(password),
                country,
                language,
                emailConfirm,
                backupEmailConfirm,
                phoneConfirm,
                twoFactorEnabled,
                twoFactorSecret,
                status,
                authProvider,
            },
        });
    }

    async update({ id, password, email, ...data }: UpdateUserInterface) {
        await this.findOne({ id });

        if (email) {
            await this.validateEmail(email);
        }

        return this.prisma.user.update({
            where: { id },
            data: {
                ...data,
                password: password && (await this.bcrypt.hash(password)),
                email: email && email,
            },
        });
    }

    async findOne({ email, id }: GetUserInterface) {
        const user = await this.prisma.user.findUnique({
            where: {
                id,
                email,
            },
        });

        if (!user) {
            throw new NotFoundException('user not found');
        }

        return user;
    }

    async delete(id: string) {
        await this.findOne({ id });
        return this.prisma.user.delete({
            where: { id },
        });
    }
}
