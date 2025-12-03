import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Injectable,
} from "@nestjs/common";
import { loggerService } from "src/core/logger/logger.service";

interface ErrorResponse {
  error: string;
  message?: string;
}

@Catch()
@Injectable()
export class GlobalExceptionFilter implements ExceptionFilter {
  constructor(private logger: loggerService) {}
  catch(exception: any, host: ArgumentsHost): void {
    const hostSwitch = host.switchToHttp();
    const response = hostSwitch.getResponse();

    const status =
      exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

    const erroMessage =
      exception instanceof HttpException
        ? exception.getResponse()
        : {
            error: exception.message || "Internal Server Break",
            messsage: exception.cause?.message,
          };

    this.logger.error("internal server errror", erroMessage);

    response.status(status).json({ statusCode: status, errorResponse: erroMessage });
  }
}
