import { applyDecorators, Type } from "@nestjs/common";
import { ApiOkResponse, ApiExtraModels, getSchemaPath } from "@nestjs/swagger";

export function ApiResponseDTO<TModel extends Type<any>>(model: TModel) {
  return applyDecorators(
    ApiExtraModels(model),
    ApiOkResponse({
      schema: {
        $ref: getSchemaPath(model),
      },
    }),
  );
}
