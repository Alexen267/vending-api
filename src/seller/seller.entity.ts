import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Seller {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 150 })
  name: string;

  @Column({ length: 150 })
  nif: string;

  @Column({ type: 'text', nullable: true })
  description: string;
}
