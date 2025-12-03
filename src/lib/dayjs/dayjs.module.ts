import { Module } from "@nestjs/common";
import { DateService } from "./dayjs.service";

@Module({
  providers: [DateService],
  exports: [DateService],
})
export class DateModule {}
