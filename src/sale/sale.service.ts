import { Injectable, NotFoundException } from "@nestjs/common";
import { Repository } from "typeorm";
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
    return await this.saleRepo
      .createQueryBuilder("sale")
      .leftJoinAndSelect("sale.seller", "seller")
      .leftJoinAndSelect("sale.client", "client")
      .getMany();
  }

  async findOne(id: string) {
    const result = await this.saleRepo
      .createQueryBuilder("sale")
      .leftJoinAndSelect("sale.seller", "seller")
      .leftJoinAndSelect("sale.client", "client")
      .where("sale.id = :id", { id })
      .getOne();

    if (!result) throw new NotFoundException();
    return result;
  }

  async create(dto: CreateSaleDto) {
    const sale = this.saleRepo.create({
      payment: dto.payment,
      status: dto.status,
      total: dto.total,
      client: dto.clientId ? { id: dto.clientId } : undefined,
      seller: { id: dto.sellerId },
    });
    return await this.saleRepo.save(sale);
  }

  async update(id: string, dto: UpdateSaleDto) {
    const result = await this.saleRepo.findOneBy({ id });
    if (!result) throw new NotFoundException();
    return await this.saleRepo.update({ id }, { ...dto });
  }

  async delete(id: string) {
    const result = await this.saleRepo.findOneBy({ id });
    if (!result) throw new NotFoundException();
    return await this.saleRepo.delete({ id });
  }
}
