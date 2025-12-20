import { IsInt, IsNotEmpty, IsString } from "class-validator";

export class CreateClientDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsInt()
  age: number;

  @IsNotEmpty()
  @IsString()
  bi: string;
}
