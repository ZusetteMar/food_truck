import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateFoodDto {
  @IsString()
  @IsNotEmpty()
  name!: string;
  @IsNotEmpty()
  @IsString()
  description!: string;
  @IsNotEmpty()
  @IsNumber()
  price!: number;
  @IsNotEmpty()
  @IsString()
  image!: string;
  @IsNotEmpty()
  @IsString()
  category!: string;
}
