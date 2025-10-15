import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, Min, IsArray, ArrayMinSize } from 'class-validator';

export class CreateRecipeDto {
  @ApiProperty({ example: 'Spaghetti Carbonara' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'A classic Italian pasta dish' })
  @IsString()
  description: string;

  @ApiProperty({ example: 30, description: 'Duration in minutes' })
  @IsInt()
  @Min(1)
  duration: number;

  @ApiProperty({ example: ['200g spaghetti', '100g pancetta', '2 eggs', 'Parmesan cheese'] })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  ingredients: string[];
}

