import { Module } from "@nestjs/common";
import { MailModules } from "./nodemailer/mail.module";
import { DateModule } from "./dayjs/dayjs.module";

@Module({
  imports: [MailModules, DateModule],
})
export class LibaryModules {}
