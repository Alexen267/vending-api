import { DataSource, Repository } from "typeorm";
import { Seller } from "./seller.entity";
import { CreateSellerDto } from "./dto/create-seller.dto";
import { UpdateSellerDto } from "./dto/update-seller.dto";
import { InjectRepository } from "@nestjs/typeorm";

export class SellerService {
  constructor(
    @InjectRepository(Seller)
    private readonly sellerRepo: Repository<Seller>,
  ) {}

  async findAll() {
    return await this.sellerRepo
      .createQueryBuilder("seller")
      .leftJoinAndSelect("seller.sales", "sale")
      .getMany();
  }

  async findOne(id: string) {
    return await this.sellerRepo
      .createQueryBuilder("seller")
      .leftJoinAndSelect("seller.sales", "sale")
      .where("id = :id", { id })
      .getOne();
  }

  async create(dto: CreateSellerDto) {
    const seller = this.sellerRepo.create({
      ...dto,
      company: { id: dto.companyId },
    });
    return await this.sellerRepo.save(seller);
  }

  async update(id: string, dto: UpdateSellerDto) {
    return await this.sellerRepo.update({ id }, { ...dto });
  }

  async delete(id: string) {
    return await this.sellerRepo.delete({ id });
  }
}
