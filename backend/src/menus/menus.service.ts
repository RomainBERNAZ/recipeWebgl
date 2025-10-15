import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Menu } from './entities/menu.entity';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';

@Injectable()
export class MenusService {
  constructor(
    @InjectRepository(Menu)
    private menusRepository: Repository<Menu>,
  ) {}

  async create(createMenuDto: CreateMenuDto, userId: string): Promise<Menu> {
    const menu = this.menusRepository.create({
      ...createMenuDto,
      userId,
    });
    return this.menusRepository.save(menu);
  }

  async findAll(userId: string): Promise<Menu[]> {
    return this.menusRepository.find({
      where: { userId },
      relations: ['recipe'],
      order: { date: 'ASC' },
    });
  }

  async findByDateRange(userId: string, startDate: Date, endDate: Date): Promise<Menu[]> {
    return this.menusRepository.find({
      where: {
        userId,
        date: Between(startDate, endDate),
      },
      relations: ['recipe'],
      order: { date: 'ASC', mealType: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Menu> {
    const menu = await this.menusRepository.findOne({
      where: { id },
      relations: ['recipe', 'user'],
    });

    if (!menu) {
      throw new NotFoundException(`Menu with ID ${id} not found`);
    }

    return menu;
  }

  async update(id: string, updateMenuDto: UpdateMenuDto, userId: string): Promise<Menu> {
    const menu = await this.findOne(id);

    if (menu.userId !== userId) {
      throw new ForbiddenException('You can only update your own menus');
    }

    Object.assign(menu, updateMenuDto);
    return this.menusRepository.save(menu);
  }

  async remove(id: string, userId: string): Promise<void> {
    const menu = await this.findOne(id);

    if (menu.userId !== userId) {
      throw new ForbiddenException('You can only delete your own menus');
    }

    await this.menusRepository.delete(id);
  }
}

