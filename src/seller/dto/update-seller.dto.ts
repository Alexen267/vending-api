import { IsOptional, IsString } from 'class-validator';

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
}
