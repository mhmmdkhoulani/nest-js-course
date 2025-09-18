import { IsBoolean, IsInt, IsString, Length } from 'class-validator';

export class CreatePropertyDto {
  @IsString()
  @Length(3, 50, {
    message: 'Name must be between 3 and 50 characters',
    groups: ['create'],
  })
  @Length(3, 4, {
    message: 'Name must be between 3 and 4 characters',
    groups: ['update'],
  })
  name: string;

  @IsInt()
  price: number;

  @IsString()
  description: string;

  @IsBoolean()
  isAvailable: boolean;
}
