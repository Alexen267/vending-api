import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { SaleService } from './sale.service';
import { SaleController } from './sale.controller';

@Module({
  imports: [DatabaseModule],
  providers: [SaleService],
  controllers: [SaleController],
})
export class SaleModule {}
