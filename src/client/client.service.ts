import { Repository } from "typeorm";
import { Client } from "./client.entity";
import { CreateClientDto } from "./dto/create-client.dto";
import { UpdateClientDto } from "./dto/update-client.dto";
import { InjectRepository } from "@nestjs/typeorm";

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
    return this.clientRepo.findOneBy({ id });
  }

  async create(dto: CreateClientDto) {
    const client = this.clientRepo.create(dto);
    return await this.clientRepo.save(client);
  }

  async update(id: string, client: UpdateClientDto) {
    return await this.clientRepo.update({ id }, client);
  }

  async delete(id: string) {
    return await this.clientRepo.delete({ id });
  }
}
