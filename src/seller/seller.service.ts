import { DataSource, Repository } from 'typeorm';
import { Seller } from './seller.entity';
import { CreateSellerDto } from './dto/create-seller.dto';
import { UpdateSellerDto } from './dto/update-seller.dto';
import { InjectRepository } from '@nestjs/typeorm';

export class SellerService {
  constructor(
    @InjectRepository(Seller)
    private readonly sellerRepo: Repository<Seller>,
  ) {}

  async findAll() {
    return await this.sellerRepo.find();
  }

  async findOne(id: string) {
    return await this.sellerRepo.findOneBy({ id });
  }

  async create(seller: CreateSellerDto) {
    return await this.sellerRepo.save(seller);
  }

  async update(id: string, seller: UpdateSellerDto) {
    return await this.sellerRepo.update({ id }, seller);
  }

  async delete(id: string) {
    return await this.sellerRepo.delete({ id });
  }
}
