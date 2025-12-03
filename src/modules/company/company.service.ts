import { Injectable, NotFoundException } from "@nestjs/common";
import { companyRepo } from "./company.repo";

@Injectable()
export class companService {
  constructor(private readonly repo: companyRepo) {}

  async get() {
    const data: Array<object> = await this.repo.getAllData();
    if (data.length < 0) {
      throw new NotFoundException("Company Details Not Found");
    }
    return data;
  }
}
