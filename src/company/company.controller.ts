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
} from "@nestjs/common";
import { CompanyService } from "./company.service";
import { CreateCompanyDto } from "./dto/create-company.dto";

@Controller("company")
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  // GET /company
  @Get()
  findAll() {
    return this.companyService.findAll();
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
