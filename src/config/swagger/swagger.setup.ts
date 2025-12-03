import { SwaggerModule } from "@nestjs/swagger";
import { INestApplication } from "@nestjs/common";
import { createSwaggerConfig } from "./swagger.config";

export function setupSwagger(app: INestApplication) {
  const config = createSwaggerConfig();
  const document = SwaggerModule.createDocument(app, config, {
    ignoreGlobalPrefix: false,
  });

  SwaggerModule.setup("/api/document", app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      filter: true,
      showExtension: true,
    },
    customSiteTitle: "server API Docs",
  });
}
