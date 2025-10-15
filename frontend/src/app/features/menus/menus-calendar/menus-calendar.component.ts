import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuService, Menu, MealType } from '../../../core/services/menu.service';
import { RecipeService, Recipe } from '../../../core/services/recipe.service';

interface CalendarDay {
  date: Date;
  lunch?: Menu;
  dinner?: Menu;
  isToday: boolean;
}

@Component({
  selector: 'app-menus-calendar',
  templateUrl: './menus-calendar.component.html',
  styleUrls: ['./menus-calendar.component.scss']
})
export class MenusCalendarComponent implements OnInit {
  calendarDays: CalendarDay[] = [];
  currentWeekStart: Date = new Date();
  menus: Menu[] = [];
  recipes: Recipe[] = [];
  loading = true;
  showAddModal = false;
  selectedDate?: Date;
  selectedMealType?: MealType;
  
  // Expose MealType enum to template
  MealType = MealType;

  constructor(
    private menuService: MenuService,
    private recipeService: RecipeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.setCurrentWeek();
    this.loadRecipes();
    this.loadMenus();
  }

  setCurrentWeek(): void {
    const today = new Date();
    const day = today.getDay();
    const diff = today.getDate() - day + (day === 0 ? -6 : 1); // Start from Monday
    this.currentWeekStart = new Date(today.setDate(diff));
    this.currentWeekStart.setHours(0, 0, 0, 0);
  }

  loadRecipes(): void {
    this.recipeService.getAll().subscribe({
      next: (recipes) => {
        this.recipes = recipes;
      },
      error: (error) => console.error('Error loading recipes:', error)
    });
  }

  loadMenus(): void {
    const weekEnd = new Date(this.currentWeekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);

    this.menuService.getAll(this.currentWeekStart, weekEnd).subscribe({
      next: (menus) => {
        this.menus = menus;
        this.buildCalendar();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading menus:', error);
        this.loading = false;
      }
    });
  }

  buildCalendar(): void {
    this.calendarDays = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 7; i++) {
      const date = new Date(this.currentWeekStart);
      date.setDate(date.getDate() + i);

      const dateStr = date.toISOString().split('T')[0];
      const lunch = this.menus.find(m => 
        new Date(m.date).toISOString().split('T')[0] === dateStr && 
        m.mealType === MealType.LUNCH
      );
      const dinner = this.menus.find(m => 
        new Date(m.date).toISOString().split('T')[0] === dateStr && 
        m.mealType === MealType.DINNER
      );

      this.calendarDays.push({
        date,
        lunch,
        dinner,
        isToday: date.getTime() === today.getTime()
      });
    }
  }

  previousWeek(): void {
    this.currentWeekStart.setDate(this.currentWeekStart.getDate() - 7);
    this.loadMenus();
  }

  nextWeek(): void {
    this.currentWeekStart.setDate(this.currentWeekStart.getDate() + 7);
    this.loadMenus();
  }

  openAddModal(date: Date, mealType: MealType): void {
    this.selectedDate = date;
    this.selectedMealType = mealType;
    this.showAddModal = true;
  }

  closeAddModal(): void {
    this.showAddModal = false;
    this.selectedDate = undefined;
    this.selectedMealType = undefined;
  }

  addMenu(recipeId: string): void {
    if (!this.selectedDate || !this.selectedMealType) return;

    const menuData = {
      date: this.selectedDate.toISOString().split('T')[0],
      mealType: this.selectedMealType,
      recipeId
    };

    this.menuService.create(menuData).subscribe({
      next: () => {
        this.closeAddModal();
        this.loadMenus();
      },
      error: (error) => {
        alert('Erreur lors de l\'ajout: ' + error.message);
      }
    });
  }

  deleteMenu(menuId: string, event: Event): void {
    event.stopPropagation();
    
    if (confirm('Êtes-vous sûr de vouloir supprimer ce repas ?')) {
      this.menuService.delete(menuId).subscribe({
        next: () => {
          this.loadMenus();
        },
        error: (error) => {
          alert('Erreur lors de la suppression: ' + error.message);
        }
      });
    }
  }

  getDayName(date: Date): string {
    return date.toLocaleDateString('fr-FR', { weekday: 'long' });
  }

  getDateLabel(date: Date): string {
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  }
}

