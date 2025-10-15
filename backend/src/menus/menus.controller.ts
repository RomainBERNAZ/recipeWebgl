import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { MenusService } from './menus.service';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('menus')
@Controller('menus')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new menu entry' })
  create(@Body() createMenuDto: CreateMenuDto, @Request() req) {
    return this.menusService.create(createMenuDto, req.user.userId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all menus' })
  @ApiQuery({ name: 'startDate', required: false, type: String })
  @ApiQuery({ name: 'endDate', required: false, type: String })
  findAll(@Request() req, @Query('startDate') startDate?: string, @Query('endDate') endDate?: string) {
    if (startDate && endDate) {
      return this.menusService.findByDateRange(
        req.user.userId,
        new Date(startDate),
        new Date(endDate),
      );
    }
    return this.menusService.findAll(req.user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a menu by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.menusService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a menu' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateMenuDto: UpdateMenuDto,
    @Request() req,
  ) {
    return this.menusService.update(id, updateMenuDto, req.user.userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a menu' })
  remove(@Param('id', ParseUUIDPipe) id: string, @Request() req) {
    return this.menusService.remove(id, req.user.userId);
  }
}

