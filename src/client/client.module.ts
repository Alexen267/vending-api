import { Module } from "@nestjs/common";
import { ClientService } from "./client.service";
import { ClientController } from "./client.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Client } from "./client.entity";
import { Sale } from "src/sale/sale.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Client, Sale])],
  providers: [ClientService],
  controllers: [ClientController],
})
export class ClientModule {}
