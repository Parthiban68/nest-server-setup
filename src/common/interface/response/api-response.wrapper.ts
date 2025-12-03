import { DateService } from "../../../lib/dayjs/dayjs.service";
import { HttpStatus, Injectable } from "@nestjs/common";
import { ApiResponse } from "./api-response.interface";

@Injectable()
export class ResponseUtil {
  constructor(private DateService: DateService) {}
  wrap<T>(data: T, statusCode: number = HttpStatus.OK): ApiResponse<T> {
    return {
      data,
      date: this.DateService.now(),
      statusCode,
    };
  }
}
