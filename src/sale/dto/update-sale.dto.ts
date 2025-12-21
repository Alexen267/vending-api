import { Type } from "class-transformer";
import {
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
} from "class-validator";

export class UpdateSaleDto {
  @IsString()
  @IsOptional()
  payment?: string;

  @IsString()
  @IsOptional()
  status?: string;

  @IsNumber()
  @IsPositive()
  @IsOptional()
  @Type(() => Number)
  total?: number;

  @IsOptional()
  @IsUUID()
  sellerId?: string;
}
