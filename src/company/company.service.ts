import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";
import { Company } from "./company.entity";
import { CreateCompanyDto } from "./dto/create-company.dto";
import { UpdateCompanyDto } from "./dto/update-company.dto";

@Injectable()
export class CompanyService {
  constructor(
    @Inject("DATA_SOURCE")
    private readonly datasource: DataSource
  ) {}

  async findAll() {
    return await this.datasource.getRepository(Company).find();
  }

  async findOne(id: string) {
    return await this.datasource.getRepository(Company).findOneBy({ id });
  }

  async create(company: CreateCompanyDto) {
    return await this.datasource.getRepository(Company).save(company);
  }

  async update(id: string, company: UpdateCompanyDto) {
    return await this.datasource.getRepository(Company).update({ id }, company);
  }

  async delete(id: string) {
    return await this.datasource.getRepository(Company).delete({ id });
  }
}
