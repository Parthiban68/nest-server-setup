import { WinstonModuleOptions } from "nest-winston";
import winston from "winston";
import "winston-daily-rotate-file";

export const winstonConfig = (): WinstonModuleOptions => ({
  transports: [
    new winston.transports.DailyRotateFile({
      level: "info",
      dirname: "logs/info",
      filename: "app-%DATE%.log",
      datePattern: "YYYY-MM-DD",
      zippedArchive: true,
      maxFiles: "10d",
      maxSize: "20m",
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format((info) => (info.level === "info" ? info : false))(),
        winston.format.json(),
      ),
    }),

    new winston.transports.DailyRotateFile({
      level: "error",
      dirname: "logs/error",
      filename: "error-%DATE%.log",
      datePattern: "YYYY-MM-DD",
      zippedArchive: true,
      maxFiles: "10d",
      maxSize: "20m",
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format((info) => (info.level === "error" ? info : false))(),
        winston.format.json(),
      ),
    }),
  ],
});
