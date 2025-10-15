import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RecipeService, Recipe } from '../../core/services/recipe.service';
import { MenuService, Menu } from '../../core/services/menu.service';
import { AuthService, User } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  recentRecipes: Recipe[] = [];
  upcomingMenus: Menu[] = [];
  loading = true;

  constructor(
    private authService: AuthService,
    private recipeService: RecipeService,
    private menuService: MenuService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.currentUserValue;
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    // Load recent recipes
    this.recipeService.getAll().subscribe({
      next: (recipes) => {
        this.recentRecipes = recipes.slice(0, 3);
      },
      error: (error) => console.error('Error loading recipes:', error)
    });

    // Load upcoming menus
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    this.menuService.getAll(today, nextWeek).subscribe({
      next: (menus) => {
        this.upcomingMenus = menus.slice(0, 5);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading menus:', error);
        this.loading = false;
      }
    });
  }

  navigateToRecipes(): void {
    this.router.navigate(['/recipes']);
  }

  navigateToMenus(): void {
    this.router.navigate(['/menus']);
  }

  navigateToNewRecipe(): void {
    this.router.navigate(['/recipes/new']);
  }
}

