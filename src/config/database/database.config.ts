import { registerAs } from "@nestjs/config";

export default registerAs("database", () => ({
  user: process.env.DB_USERNAME,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || "1432"),
  autoLoadModels: true,
  synchronize: false,
}));
