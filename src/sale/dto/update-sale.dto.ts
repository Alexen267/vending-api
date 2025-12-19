import { IsNumber, IsOptional, IsString } from 'class-validator';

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
}
