import { IsNumber, IsOptional, IsString, IsUUID } from "class-validator";

export class UpdateSaleDto {
  @IsString()
  @IsOptional()
  payment?: string;

  @IsString()
  @IsOptional()
  status?: string;

  @IsNumber()
  @IsOptional()
  total?: number;

  @IsOptional()
  @IsUUID()
  sellerId?: string;
}
