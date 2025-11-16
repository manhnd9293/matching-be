import { Injectable, Logger } from '@nestjs/common';
import { ISendMailOptions, MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  constructor(
    private configService: ConfigService,
    private mailerService: MailerService,
  ) {}

  async sendMail(sendOptions: ISendMailOptions) {
    this.logger.log(`Start sending email`);
    this.logger.log({
      sendOptions,
    });
    await this.mailerService.sendMail(sendOptions);
    this.logger.log(`Finish sending email success`);
    return 'success';
  }
}
