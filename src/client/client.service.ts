import { Repository } from "typeorm";
import { Client } from "./client.entity";
import { CreateClientDto } from "./dto/create-client.dto";
import { UpdateClientDto } from "./dto/update-client.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { NotFoundException } from "@nestjs/common";

export class ClientService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepo: Repository<Client>,
  ) {}

  async findAll() {
    return await this.clientRepo
      .createQueryBuilder("client")
      .leftJoinAndSelect("client.sales", "sale")
      .getMany();
  }

  async findOne(id: string) {
    const result = await this.clientRepo
      .createQueryBuilder("client")
      .leftJoinAndSelect("client.sales", "sale")
      .where("client.id = :id", { id })
      .getOne();

    if (!result) throw new NotFoundException();
    return result;
  }

  async create(dto: CreateClientDto) {
    const client = this.clientRepo.create(dto);
    return await this.clientRepo.save(client);
  }

  async update(id: string, client: UpdateClientDto) {
    const result = await this.clientRepo.findOneBy({ id });

    if (!result) throw new NotFoundException();
    return await this.clientRepo.update({ id }, client);
  }

  async delete(id: string) {
    const result = await this.clientRepo.findOneBy({ id });
    if (!result) throw new NotFoundException();
    return await this.clientRepo.delete({ id });
  }
}
