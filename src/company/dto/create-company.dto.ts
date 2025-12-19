import { IsOptional, IsString } from 'class-validator';

export class CreateCompanyDto {
  @IsString()
  name: string;

  @IsString()
  nif: string;

  @IsOptional()
  @IsString()
  description: string;
}
