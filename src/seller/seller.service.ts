import { DataSource } from 'typeorm';
import { Seller } from './seller.entity';
import { CreateSellerDto } from './dto/create-seller.dto';
import { UpdateSellerDto } from './dto/update-seller.dto';
import { Inject } from '@nestjs/common';

export class SellerService {
  constructor(
    @Inject('DATA_SOURCE')
    private readonly datasource: DataSource,
  ) {}

  async findAll() {
    return await this.datasource.getRepository(Seller).find();
  }

  async findOne(id: string) {
    return await this.datasource.getRepository(Seller).findOneBy({ id });
  }

  async create(seller: CreateSellerDto) {
    return await this.datasource.getRepository(Seller).save(seller);
  }

  async update(id: string, seller: UpdateSellerDto) {
    return await this.datasource.getRepository(Seller).update({ id }, seller);
  }

  async delete(id: string) {
    return await this.datasource.getRepository(Seller).delete({ id });
  }
}
