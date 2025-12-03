import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { Employee } from "./company.model";

@Injectable()
export class companyRepo {
  constructor(
    @InjectModel(Employee)
    private employeeModel: typeof Employee,
  ) {}

  async getAllData() {
    return await this.employeeModel.findAll();
  }
}
