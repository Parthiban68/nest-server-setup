import { Module } from "@nestjs/common";
import { companyController } from "./company.controller";
import { companService } from "./company.service";
import { companyRepo } from "./company.repo";
import { Employee } from "./company.model";
import { SequelizeModule } from "@nestjs/sequelize";
import { DateService } from "src/lib/dayjs/dayjs.service";
import { ResponseUtil } from "src/common/interface/response/api-response.wrapper";

@Module({
  imports: [SequelizeModule.forFeature([Employee])],
  controllers: [companyController],
  providers: [companService, companyRepo, DateService, ResponseUtil],
})
export class companyModules {}
