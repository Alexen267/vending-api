import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from "@nestjs/common";
import { SaleService } from "./sale.service";
import { CreateSaleDto } from "./dto/create-sale.dto";
import { UpdateSaleDto } from "./dto/update-sale.dto";

@Controller("sale")
export class SaleController {
  constructor(private readonly saleService: SaleService) {}

  @Get()
  findAll() {
    return this.saleService.findAll();
  }

  @Get(":id")
  findOne(@Param("id", new ParseUUIDPipe()) id: string) {
    return this.saleService.findOne(id);
  }

  @Post()
  create(@Body() sale: CreateSaleDto) {
    return this.saleService.create(sale);
  }

  @Patch(":id")
  update(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() sale: UpdateSaleDto,
  ) {
    return this.saleService.update(id, sale);
  }

  @Delete(":id")
  delete(@Param("id", new ParseUUIDPipe()) id: string) {
    return this.saleService.delete(id);
  }
}
