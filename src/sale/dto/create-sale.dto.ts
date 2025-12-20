import { Type } from "class-transformer";
import { IsNumber, IsOptional, IsString, IsUUID } from "class-validator";

export class CreateSaleDto {
  @IsString()
  payment: string;

  @IsString()
  @IsOptional()
  status: string;

  @Type(() => Number)
  @IsNumber()
  total: number;

  @IsUUID()
  clientId: string;
}
