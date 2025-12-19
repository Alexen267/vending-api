import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";
import { Sale } from "./sale.entity";
import { CreateSaleDto } from "./dto/create-sale.dto";
import { UpdateSaleDto } from "./dto/update-sale.dto";

@Injectable()
export class SaleService {
  constructor(
    @Inject("DATA_SOURCE")
    private readonly datasource: DataSource
  ) {}

  async findAll() {
    return await this.datasource
      .getRepository(Sale)
      .createQueryBuilder("sale")
      .leftJoinAndSelect("sale.client", "client")
      .getMany();
  }

  async findOne(id: string) {
    return await this.datasource.getRepository(Sale).findOneBy({ id });
  }

  async create(dto: CreateSaleDto) {
    return await this.datasource.getRepository(Sale).save({
      payment: dto.payment,
      status: dto.status,
      total: dto.total,
      clientId: dto.client,
    });
  }

  async update(id: string, sale: UpdateSaleDto) {
    return await this.datasource.getRepository(Sale).update({ id }, sale);
  }

  async delete(id: string) {
    return await this.datasource.getRepository(Sale).delete({ id });
  }
}
