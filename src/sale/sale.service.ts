import { Injectable } from "@nestjs/common";
import { DataSource, Repository } from "typeorm";
import { Sale } from "./sale.entity";
import { CreateSaleDto } from "./dto/create-sale.dto";
import { UpdateSaleDto } from "./dto/update-sale.dto";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class SaleService {
  constructor(
    @InjectRepository(Sale)
    private readonly saleRepo: Repository<Sale>,
  ) {}

  async findAll() {
    return await this.saleRepo.find();
  }

  async findOne(id: string) {
    return await this.saleRepo.findOneBy({ id });
  }

  async create(dto: CreateSaleDto) {
    const sale = this.saleRepo.create({
      payment: dto.payment,
      status: dto.status,
      total: dto.total,
      client: { id: dto.clientId },
    });
    return await this.saleRepo.save(sale);
  }

  async update(id: string, sale: UpdateSaleDto) {
    return await this.saleRepo.update({ id }, sale);
  }

  async delete(id: string) {
    return await this.saleRepo.delete({ id });
  }
}
