import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { companService } from "./company.service";
import { FileInterceptor } from "@nestjs/platform-express";
import { createMulterConfig } from "src/lib/multer/multer.config";
import { imageFilter } from "src/lib/multer/multer.filter";
import { DateService } from "src/lib/dayjs/dayjs.service";
import { ApiTags } from "@nestjs/swagger";
import { ApiAuth } from "src/common/decorators/swagger.decorator/swagger-auth.decorator";
import { JwtAuthGuard } from "src/common/guards/jwt-auth.guard";
import { ResponseUtil } from "src/common/interface/response/api-response.wrapper";

@ApiTags("api/v1/company")
@Controller("api/v1/company")
export class companyController {
  constructor(
    private readonly companService: companService,
    private readonly dayjs: DateService,
    private readonly wrap: ResponseUtil,
  ) {}

  @ApiAuth()
  @UseGuards(JwtAuthGuard)
  @Get("/getallcompany")
  async getHello() {
    try {
      const data: object = await this.companService.get();
      return this.wrap.wrap(data);
    } catch (error) {
      console.log(error);

      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new Error("somthing went wrong", { cause: error });
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post("/logo")
  @UseInterceptors(FileInterceptor("cmp_logo", createMulterConfig("logo", imageFilter)))
  uploadLogo(@UploadedFile() file: Express.Multer.File, @Body() body: string) {
    return this.wrap.wrap({ body: body, date: this.dayjs.now() });
  }
}
