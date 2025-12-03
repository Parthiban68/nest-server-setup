import { ConfigService } from "@nestjs/config";

export const mailConfig = (config: ConfigService) => ({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: config.get<string>("mail.user"),
    pass: config.get<string>("mail.pass"),
  },
});
