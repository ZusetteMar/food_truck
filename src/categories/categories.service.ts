import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

export interface Category {
  id: number;
  [key: string]: any;
}

@Injectable()
export class CategoriesService {
  private categories: Category[] = [];
  private idCounter = 1;

  create(createCategoryDto: CreateCategoryDto) {
    const newCategory: Category = {
      id: this.idCounter++,
      ...createCategoryDto,
    };
    this.categories.push(newCategory);
    return newCategory;
  }

  findAll() {
    return this.categories;
  }

  findOne(id: number) {
    const category = this.categories.find((cat) => cat.id === id);
    if (!category) {
      throw new NotFoundException(`La categoría con ID #${id} no existe.`);
    }
    return category;
  }

  update(id: number, updateCategoryDto: UpdateCategoryDto) {
    const category = this.findOne(id);
    const index = this.categories.findIndex((cat) => cat.id === id);

    const updatedCategory = {
      ...category,
      ...updateCategoryDto,
    };

    this.categories[index] = updatedCategory;
    return updatedCategory;
  }

  remove(id: number) {
    this.findOne(id);

    const index = this.categories.findIndex((cat) => cat.id === id);
    const deletedCategory = this.categories[index];

    this.categories.splice(index, 1);
    return {
      message: `Categoría con ID #${id} eliminada con éxito`,
      deletedCategory,
    };
  }
}
