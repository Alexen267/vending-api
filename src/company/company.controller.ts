import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { CompanyService } from "./company.service";
import { CreateCompanyDto } from "./dto/create-company.dto";
import { PaginationDto } from "src/common/dto/pagination.dto";

@Controller("company")
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  // GET /company
  @Get()
  findAll(@Query() paginatonDto: PaginationDto) {
    return this.companyService.findAll(paginatonDto);
  }

  // GET /company/:id
  @Get(":id")
  findOne(@Param("id", new ParseUUIDPipe()) id: string) {
    return this.companyService.findOne(id);
  }

  // POST /company
  @Post()
  create(@Body() company: CreateCompanyDto) {
    return this.companyService.create(company);
  }

  // PATCH /company/:id
  @Patch(":id")
  update(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() company: CreateCompanyDto,
  ) {
    return this.companyService.update(id, company);
  }

  // DELETE /company/:id
  @Delete(":id")
  delete(@Param("id", new ParseUUIDPipe()) id: string) {
    return this.companyService.delete(id);
  }
}
