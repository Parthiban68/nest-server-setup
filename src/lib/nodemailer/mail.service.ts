import { Injectable } from "@nestjs/common";
import nodemailer, { Transporter } from "nodemailer";
import { mailConfig } from "./mail.config";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class MailService {
  private readonly transporter: Transporter;

  constructor(private config: ConfigService) {
    this.transporter = nodemailer.createTransport(mailConfig(this.config));
  }

  async sendMail(options: {
    to: string;
    subject: string;
    text?: string;
    html?: string;
  }): Promise<string> {
    const mailOption = {
      from: `no-reply <info@gmail.com>`,
      ...options,
    };

    await this.transporter.sendMail(mailOption);

    return `Email sent to ${options.to}`;
  }
}
