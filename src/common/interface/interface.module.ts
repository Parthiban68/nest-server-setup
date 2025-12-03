import { Module } from "@nestjs/common";
import { ApiResponseModule } from "./response/api-response.module";

@Module({
  imports: [ApiResponseModule],
})
export class InterfaceModule {}
