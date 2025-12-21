import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { DataSource, Repository } from "typeorm";
import { Company } from "./company.entity";
import { CreateCompanyDto } from "./dto/create-company.dto";
import { UpdateCompanyDto } from "./dto/update-company.dto";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class CompanyService {
  constructor(
    @InjectRepository(Company)
    private readonly companyRepo: Repository<Company>,
  ) {}

  async findAll() {
    return await this.companyRepo
      .createQueryBuilder("company")
      .leftJoinAndSelect("company.sellers", "seller")
      .getMany();
  }

  async findOne(id: string) {
    const result = await this.companyRepo
      .createQueryBuilder("company")
      .leftJoinAndSelect("company.sellers", "seller")
      .where("company.id = :id", { id })
      .getOne();

    if (!result) throw new NotFoundException();
    return result;
  }

  async create(dto: CreateCompanyDto) {
    const newCompany = this.companyRepo.create({ ...dto });
    return await this.companyRepo.save(newCompany);
  }

  async update(id: string, dto: UpdateCompanyDto) {
    const result = await this.companyRepo.findOneBy({ id });
    if (!result) throw new NotFoundException();
    return await this.companyRepo.update({ id }, { ...dto });
  }

  async delete(id: string) {
    const result = await this.companyRepo.findOneBy({ id });
    if (!result) throw new NotFoundException();
    return await this.companyRepo.delete({ id });
  }
}
