import { Injectable, Inject } from "@nestjs/common";
import { Pool } from "pg";
import databaseConfig from "./database.config";
import type { ConfigType } from "@nestjs/config";

@Injectable()
export class DataBaseService {
  private pool: Pool;
  constructor(
    @Inject(databaseConfig.KEY)
    private dbConfig: ConfigType<typeof databaseConfig>,
  ) {
    this.pool = new Pool({
      user: this.dbConfig.user,
      host: this.dbConfig.host,
      database: this.dbConfig.database,
      password: this.dbConfig.password,
      port: this.dbConfig.port,
    });
  }

  query(query: string, params?: any[]) {
    return this.pool.query(query, params);
  }
}
