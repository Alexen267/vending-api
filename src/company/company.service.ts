import { Inject, Injectable } from "@nestjs/common";
import { DataSource, Repository } from "typeorm";
import { Company } from "./company.entity";
import { CreateCompanyDto } from "./dto/create-company.dto";
import { UpdateCompanyDto } from "./dto/update-company.dto";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class CompanyService {
  constructor(
    @InjectRepository(Company)
    private readonly companyRepo: Repository<Company>
  ) {}

  async findAll() {
    return await this.companyRepo.find();
  }

  async findOne(id: string) {
    return await this.companyRepo.findOneBy({ id });
  }

  async create(dto: CreateCompanyDto) {
    const newCompany = this.companyRepo.create({...dto});
    return await this.companyRepo.save(newCompany);
  }

  async update(id: string, dto: UpdateCompanyDto) {
    return await this.companyRepo.update({ id }, {...dto});
  }

  async delete(id: string) {
    return await this.companyRepo.delete({ id });
  }
}
