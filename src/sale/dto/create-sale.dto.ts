import { Type } from "class-transformer";
import { IsNumber, IsString, IsUUID } from "class-validator";

export class CreateSaleDto {
  @IsString()
  payment: string;

  @IsString()
  status: string;

  @Type(() => Number)
  @IsNumber()
  total: number;

  @IsUUID("4")
  client: string;
}
