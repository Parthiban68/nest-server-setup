import { ConfigService } from "@nestjs/config";
import { SequelizeModuleOptions } from "@nestjs/sequelize";

export const sequelizeConfig = (config: ConfigService): SequelizeModuleOptions => ({
  dialect: "postgres",
  host: config.get("database.host"),
  port: config.get("database.port"),
  username: config.get("database.username"),
  password: config.get("database.password"),
  database: config.get("database.dbname"),
  autoLoadModels: true,
  synchronize: false,
  logging: console.log,
});
