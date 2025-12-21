import { Type } from "class-transformer";
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
} from "class-validator";

export class CreateSaleDto {
  @IsNotEmpty()
  @IsString()
  payment: string;

  @IsString()
  @IsOptional()
  @IsEnum(["active", "inactive"])
  status?: string;

  @IsNotEmpty()
  @IsPositive()
  @IsNumber()
  @Type(() => Number)
  total: number;

  @IsOptional()
  @IsUUID()
  clientId?: string;

  @IsNotEmpty()
  @IsUUID()
  sellerId: string;
}
