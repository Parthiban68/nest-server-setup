import { Global, Module } from "@nestjs/common";
import { ResponseUtil } from "./api-response.wrapper";
import { DateService } from "src/lib/dayjs/dayjs.service";

@Global()
@Module({
  providers: [DateService, ResponseUtil],
  exports: [DateService, ResponseUtil],
})
export class ApiResponseModule {}
