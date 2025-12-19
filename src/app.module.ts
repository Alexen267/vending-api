import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CompanyModule } from './company/company.module';
import { ClientModule } from './client/client.module';
import { SaleModule } from './sale/sale.module';
import { SellerModule } from './seller/seller.module';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    CompanyModule,
    ClientModule,
    SaleModule,
    SellerModule,
    DatabaseModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: 'config.env',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
