import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { SellerService } from "./seller.service";
import { CreateSellerDto } from "./dto/create-seller.dto";
import { UpdateSellerDto } from "./dto/update-seller.dto";
import { PaginationDto } from "src/common/dto/pagination.dto";

@Controller("seller")
export class SellerController {
  constructor(private readonly sellerService: SellerService) {}

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.sellerService.findAll(paginationDto);
  }

  @Get(":id")
  findOne(@Param("id", new ParseUUIDPipe()) id: string) {
    return this.sellerService.findOne(id);
  }

  @Post()
  create(@Body() seller: CreateSellerDto) {
    return this.sellerService.create(seller);
  }

  @Patch(":id")
  update(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() seller: UpdateSellerDto,
  ) {
    return this.sellerService.update(id, seller);
  }

  @Delete(":id")
  delete(@Param("id", new ParseUUIDPipe()) id: string) {
    return this.sellerService.delete(id);
  }
}
