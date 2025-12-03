import { Module } from "@nestjs/common";
import { companyModules } from "./company/comapny.module";

@Module({
  imports: [companyModules],
})
export class apiModules {}
