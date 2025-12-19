import { Sale } from "src/sale/sale.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Client {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ length: 150 })
  name: string;

  @Column({ length: 150 })
  bi: string;

  @Column("int")
  age: number;

  @OneToMany(() => Sale, (sale) => sale.client, {
    cascade: true,
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  sales: Sale[];
}
