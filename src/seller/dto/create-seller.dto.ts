import { IsOptional, IsString, IsUUID } from "class-validator";

export class CreateSellerDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  nif: string;

  @IsUUID()
  companyId: string;
}
