import { Module } from "@nestjs/common";
import { LoggerModules } from "./logger/logger.module";
import { JwtModules } from "./jwt/jwt.modules";

@Module({
  imports: [LoggerModules, JwtModules],
})
export class CoreModules {}
