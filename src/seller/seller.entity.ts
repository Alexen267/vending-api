import { Company } from "src/company/company.entity";
import { Sale } from "src/sale/sale.entity";
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";

@Entity()
export class Seller {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ length: 150 })
  name: string;

  @Column({ length: 150 })
  nif: string;

  @Column({ type: "text", nullable: true })
  description: string;

  @ManyToOne(() => Company, (company) => company.sellers)
  company: Company;

  @OneToMany(() => Sale, (sale) => sale.seller, {
    cascade: true,
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  sales: Sale[];

  @CreateDateColumn()
  createdAt: Date;
}
