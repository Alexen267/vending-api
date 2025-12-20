import { Client } from "src/client/client.entity";
import { Seller } from "src/seller/seller.entity";
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";

@Entity()
export class Sale {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "decimal", default: 0 })
  total: number;

  @Column({ length: 150 })
  payment: string;

  @Column({ type: "enum", enum: ["active", "inactive"], default: "active" })
  status: string;

  @ManyToOne(() => Client, (client) => client.sales, { nullable: true })
  client: Client;

  @ManyToOne(() => Seller, (seller) => seller.sales)
  seller: Seller;

  @CreateDateColumn()
  createdAt: Date;
}
