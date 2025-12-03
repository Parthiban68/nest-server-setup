import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { DataBaseService } from "./database.service";
import databaseConfig from "./database.config";

@Module({
  imports: [ConfigModule.forFeature(databaseConfig)],
  providers: [DataBaseService],
  exports: [DataBaseService],
})
export class DatabaseModules {}
