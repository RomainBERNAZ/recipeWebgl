import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recipe } from './entities/recipe.entity';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';

@Injectable()
export class RecipesService {
  constructor(
    @InjectRepository(Recipe)
    private recipesRepository: Repository<Recipe>,
  ) {}

  async create(createRecipeDto: CreateRecipeDto, userId: string): Promise<Recipe> {
    const recipe = this.recipesRepository.create({
      ...createRecipeDto,
      userId,
    });
    return this.recipesRepository.save(recipe);
  }

  async findAll(userId?: string): Promise<Recipe[]> {
    const where = userId ? { userId } : {};
    return this.recipesRepository.find({
      where,
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Recipe> {
    const recipe = await this.recipesRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!recipe) {
      throw new NotFoundException(`Recipe with ID ${id} not found`);
    }

    return recipe;
  }

  async update(id: string, updateRecipeDto: UpdateRecipeDto, userId: string): Promise<Recipe> {
    const recipe = await this.findOne(id);

    if (recipe.userId !== userId) {
      throw new ForbiddenException('You can only update your own recipes');
    }

    Object.assign(recipe, updateRecipeDto);
    return this.recipesRepository.save(recipe);
  }

  async updateImage(id: string, imageUrl: string, userId: string): Promise<Recipe> {
    const recipe = await this.findOne(id);

    if (recipe.userId !== userId) {
      throw new ForbiddenException('You can only update your own recipes');
    }

    recipe.imageUrl = imageUrl;
    return this.recipesRepository.save(recipe);
  }

  async remove(id: string, userId: string): Promise<void> {
    const recipe = await this.findOne(id);

    if (recipe.userId !== userId) {
      throw new ForbiddenException('You can only delete your own recipes');
    }

    await this.recipesRepository.delete(id);
  }
}

