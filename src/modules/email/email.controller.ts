import { Controller, Get } from '@nestjs/common';
import { EmailService } from './email.service';
import { ISendMailOptions } from '@nestjs-modules/mailer';

@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}
  @Get()
  smokeTest() {
    const sendMailOptions: ISendMailOptions = {
      to: 'manhnd9293@gmail.com',
      subject: 'smoke test',
      template: 'user-invite',
    };
    return this.emailService.sendMail(sendMailOptions);
  }
}
