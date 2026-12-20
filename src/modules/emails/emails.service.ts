import { BadRequestException, Injectable } from '@nestjs/common';
import { Resend } from 'resend';
// import { envs } from 'src/config/envs.js';
import { envs } from '../../config/envs.js';
import { EmailInterface } from './interfaces/email.interface.js';

@Injectable()
export class EmailsService {
    private readonly resend: Resend;

    constructor() {
        this.resend = new Resend(envs.RESEND_API_KEY);
    }

    async sendEmail({ to, subject, html }: EmailInterface) {
        try {
            return await this.resend.emails.send({
                from: `metronome2u <${envs.RESEND_FROM_EMAIL}>`,
                to,
                subject,
                html,
            });
        } catch (error) {
            throw new BadRequestException('There was an error,');
        }
    }

    async sendBatcEmail(emails: EmailInterface[]) {
        return await this.resend.batch.send(
            emails.map(({ to, subject, html }) => ({
                from: `Broder <${envs.RESEND_FROM_EMAIL}>`,
                to,
                subject,
                html,
            })),
        );
    }
}
