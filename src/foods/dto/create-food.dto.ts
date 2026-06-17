import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { Category } from '../../categories/entities/category.entity';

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
  category!: Category;
}
