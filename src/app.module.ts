import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CompanyModule } from './company/company.module';
import { ClientModule } from './client/client.module';
import { SaleModule } from './sale/sale.module';
import { SellerModule } from './seller/seller.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Sale } from './sale/sale.entity';
import { Company } from './company/company.entity';
import { Client } from './client/client.entity';
import { Seller } from './seller/seller.entity';

@Module({
  imports: [
    CompanyModule,
    ClientModule,
    SaleModule,
    SellerModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: 'config.env',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      synchronize: true,
      entities: [Sale, Company, Client, Seller]
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
