import { DataSource, Repository } from "typeorm";
import { Seller } from "./seller.entity";
import { CreateSellerDto } from "./dto/create-seller.dto";
import { UpdateSellerDto } from "./dto/update-seller.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { NotFoundException } from "@nestjs/common";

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
    const result = await this.sellerRepo
      .createQueryBuilder("seller")
      .leftJoinAndSelect("seller.sales", "sale")
      .where("seller.id = :id", { id })
      .getOne();

    if (!result) throw new NotFoundException();
    return result;
  }

  async create(dto: CreateSellerDto) {
    const seller = this.sellerRepo.create({
      ...dto,
      company: { id: dto.companyId },
    });
    return await this.sellerRepo.save(seller);
  }

  async update(id: string, dto: UpdateSellerDto) {
    const result = await this.sellerRepo.findOneBy({ id });
    if (!result) throw new NotFoundException();
    return await this.sellerRepo.update({ id }, { ...dto });
  }

  async delete(id: string) {
    const result = await this.sellerRepo.findOneBy({ id });
    if (!result) throw new NotFoundException();
    return await this.sellerRepo.delete({ id });
  }
}
