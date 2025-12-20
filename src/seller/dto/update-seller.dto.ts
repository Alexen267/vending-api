import { IsOptional, IsString, IsUUID } from "class-validator";

export class UpdateSellerDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  nif?: string;

  @IsOptional()
  @IsUUID()
  companyId?: string;
}
