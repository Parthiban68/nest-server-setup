import { Module } from "@nestjs/common";
import { APP_FILTER } from "@nestjs/core";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { SequelizeModule } from "@nestjs/sequelize";

import { apiModules } from "./modules/api.module";
import envConfig from "./config/env.config";
import { LibaryModules } from "./lib/lib.module";
import { CoreModules } from "./core/core.module";
import { GlobalExceptionFilter } from "./common/filter/global-exception.filter";
import { sequelizeConfig } from "./config/sequelize/sequelize.config";
import { CommonModule } from "./common/common.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [`.env.${process.env.NODE_ENV}`],
      load: [envConfig],
    }),
    SequelizeModule.forRootAsync({
      inject: [ConfigService],
      useFactory: sequelizeConfig,
    }),
    apiModules,
    LibaryModules,
    CoreModules,
    CommonModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
  ],
})
export class AppModule {}
