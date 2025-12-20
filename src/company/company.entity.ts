import { Seller } from "src/seller/seller.entity";
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";

@Entity()
export class Company {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ length: 255 })
  name: string;

  @Column({ type: "text", nullable: true })
  description: string;

  @Column({ length: 150 })
  nif: string;

  @OneToMany(() => Seller, (seller) => seller.company, {
    cascade: true,
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  sellers: Seller[];

  @CreateDateColumn()
  createdAt: Date;
}
