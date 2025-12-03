import { Global, Module, MiddlewareConsumer } from "@nestjs/common";
import { WinstonModule } from "nest-winston";

import { winstonConfig } from "./winston.config";
import { loggerService } from "./logger.service";
import { RequestContextMiddleware } from "./request-context.middleware";
import { LoggingInterceptor } from "./logging.interceptor";

@Global()
@Module({
  imports: [WinstonModule.forRoot(winstonConfig())],
  providers: [loggerService, LoggingInterceptor],
  exports: [loggerService, LoggingInterceptor],
})
export class LoggerModules {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestContextMiddleware).forRoutes("*");
  }
}
