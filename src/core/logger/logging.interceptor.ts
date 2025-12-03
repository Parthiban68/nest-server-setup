import { Injectable, NestInterceptor, ExecutionContext, Logger, CallHandler } from "@nestjs/common";
import { tap } from "rxjs/operators";
import { loggerService } from "./logger.service";

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private logger = new Logger("HTTP");
  constructor(private loggerInfo: loggerService) {}
  intercept(context: ExecutionContext, next: CallHandler<any>) {
    const req = context.switchToHttp().getRequest();
    const requestId = req.requestId;

    const { method, url, body, query } = req;
    const start = Date.now();

    return next.handle().pipe(
      tap(() => {
        const ms = Date.now() - start;
        // this.loggerInfo.log("dsff", [])
        this.logger.log(
          "sfs",
          JSON.stringify({
            requestId,
            method,
            url,
            body,
            query,
            duration: ms,
          }),
        );
      }),
    );
  }
}
