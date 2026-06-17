import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsString()
  @IsNotEmpty()
  name!: string;
  @IsNotEmpty()
  @IsString()
  email!: string;
  @IsNotEmpty()
  @IsString()
  password!: string;
}
