import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { corsConfig } from "./config/cors.config";
import rateLimit from "express-rate-limit";
import { ratelimitConfig } from "./config/rate-limit.config";
import { LoggingInterceptor } from "./core/logger/logging.interceptor";
import { setupSwagger } from "./config/swagger/swagger.setup";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  if (process.env.NODE_ENV === "production") {
    app.enableCors(corsConfig);
    app.use(rateLimit(ratelimitConfig));
  } else {
    app.enableCors({ origin: "*" });
    setupSwagger(app);
  }

  app.useGlobalInterceptors(app.get(LoggingInterceptor));
  const port: number = Number(process.env.PORT ?? 3000);
  await app.listen(port, () => {
    console.log(`app is runing in port ${port}`);
  });
}
bootstrap();
