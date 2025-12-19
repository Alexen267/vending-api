import { DataSource } from "typeorm";
import { Client } from "./client.entity";
import { CreateClientDto } from "./dto/create-client.dto";
import { UpdateClientDto } from "./dto/update-client.dto";
import { Inject } from "@nestjs/common";

export class ClientService {
  constructor(
    @Inject("DATA_SOURCE")
    private readonly datasource: DataSource
  ) {}

  async findAll() {
    return await this.datasource
      .getRepository(Client)
      .createQueryBuilder("client")
      .leftJoinAndSelect("client.sales", "sale")
      .getMany();
  }

  async findOne(id: string) {
    return this.datasource.getRepository(Client).findOneBy({ id });
  }

  async create(client: CreateClientDto) {
    return await this.datasource.getRepository(Client).save(client);
  }

  async update(id: string, client: UpdateClientDto) {
    return await this.datasource.getRepository(Client).update({ id }, client);
  }

  async delete(id: string) {
    return await this.datasource.getRepository(Client).delete({ id });
  }
}
