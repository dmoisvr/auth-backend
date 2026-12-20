import { Body, Controller, Post } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import type { CreateUserInterface } from '../users/interfaces/users.interface.js';
import { BcryptService } from '../bcrypt/bcrypt.service.js';
import { TokensService } from '../tokens/tokens.service.js';
import { AuthorizationToken } from '../../common/enums/authorization-token.enum.js';
import { EmailsService } from '../emails/emails.service.js';

@Controller('test')
export class TestController {
    constructor(
        private readonly usersService: UsersService,
        private readonly bcrypt: BcryptService,
        private readonly tokens: TokensService,
        private readonly emails: EmailsService,
    ) {}

    @Post()
    async test(@Body() data: CreateUserInterface) {
        return await this.usersService.create(data);
    }

    // compare hash
    @Post('test2')
    async test2() {
        const password = '12345';
        const hash =
            '$2b$10$29./eJijUUIGkWnDPKZ1meJuySL9e2JHrg1CsbQbsIeoXdzXj7WSO';

        return await this.bcrypt.compare(password, hash);
    }

    // tokens
    @Post('test3')
    async test3() {
        return await this.tokens.generateToken({
            userId: 'df69e18f-1961-43f5-8aae-fa32daa8f974',
            type: AuthorizationToken.CONFIRM_EMAIL,
        });
    }

    // validate token
    @Post('test4')
    async test4() {
        return await this.tokens.validateToken({
            userId: 'df69e18f-1961-43f5-8aae-fa32daa8f974',
            type: AuthorizationToken.CONFIRM_EMAIL,
            token: '154937',
        });
    }

    // revoke token
    @Post('test5')
    async test5() {
        return await this.tokens.revokeToken({
            userId: 'df69e18f-1961-43f5-8aae-fa32daa8f974',
            type: AuthorizationToken.CONFIRM_EMAIL,
        });
    }

    // send email
    @Post('test6')
    async test6() {
        return await this.emails.sendEmail({
            to: ['d_droid87@outlook.com'],
            subject: 'Esto es un correo de pruena',
            html: '<strong>Hola Zorra</strong>',
        });
    }

    // send batch emails
    @Post('test7')
    async test7() {
        return await this.emails.sendBatcEmail([
            {
                to: ['d_droid87@outlook.com'],
                subject: 'Esto es un correo de pruena',
                html: '<strong>Hola Zorra</strong>',
            },
        ]);
    }
}
