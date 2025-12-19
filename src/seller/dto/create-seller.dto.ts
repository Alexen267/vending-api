import { IsOptional, IsString } from 'class-validator';

export class CreateSellerDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsString()
  nif: string;
}
