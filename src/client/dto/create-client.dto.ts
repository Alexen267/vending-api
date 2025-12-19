import { IsInt, IsString } from 'class-validator';

export class CreateClientDto {
  @IsString()
  name: string;

  @IsInt()
  age: number;

  @IsString()
  bi: string;
}
