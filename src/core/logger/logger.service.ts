import { Inject, Injectable, LoggerService } from "@nestjs/common";
import { Logger } from "winston";
import { WINSTON_MODULE_NEST_PROVIDER } from "nest-winston";

@Injectable()
export class loggerService implements LoggerService {
  static info(arg: string) {
    throw new Error("Method not implemented.");
  }
  constructor(
    @Inject(WINSTON_MODULE_NEST_PROVIDER)
    private readonly logger: Logger,
  ) {}

  info(message: any, context?: object) {
    this.logger.info(message, { context });
  }

  log(message: any, context: any) {
    this.logger.info(message, { context });
  }

  error(message: any, context: any) {
    this.logger.error(message, { context });
  }

  warn(message: any, context: any) {
    this.logger.warn(message, { context });
  }
}
