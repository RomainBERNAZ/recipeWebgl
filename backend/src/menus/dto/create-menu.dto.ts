import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsUUID, IsString, IsOptional } from 'class-validator';
import { MealType } from '../entities/menu.entity';

export class CreateMenuDto {
  @ApiProperty({ example: '2024-03-15' })
  @IsDateString()
  date: string;

  @ApiProperty({ enum: MealType, example: MealType.LUNCH })
  @IsEnum(MealType)
  mealType: MealType;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsUUID()
  recipeId: string;

  @ApiProperty({ example: 'Add extra vegetables', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}

