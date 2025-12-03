import { DocumentBuilder } from "@nestjs/swagger";

export const createSwaggerConfig = () =>
  new DocumentBuilder()
    .setTitle("CFO360.ai")
    .setDescription("Finance + AI powered API documentation")
    .setVersion("1.0")
    .addBearerAuth(
      {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
      "JWT",
    )
    .addServer("http://localhost:3001", "Local environment")
    .build();
