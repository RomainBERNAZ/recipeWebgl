import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RecipeService, Recipe } from '../../../core/services/recipe.service';

@Component({
  selector: 'app-recipes-list',
  templateUrl: './recipes-list.component.html',
  styleUrls: ['./recipes-list.component.scss']
})
export class RecipesListComponent implements OnInit {
  recipes: Recipe[] = [];
  loading = true;
  error = '';

  constructor(
    private recipeService: RecipeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRecipes();
  }

  loadRecipes(): void {
    this.recipeService.getAll().subscribe({
      next: (recipes) => {
        this.recipes = recipes;
        this.loading = false;
      },
      error: (error) => {
        this.error = error.message || 'Erreur lors du chargement des recettes';
        this.loading = false;
      }
    });
  }

  viewRecipe(id: string): void {
    this.router.navigate(['/recipes', id]);
  }

  createRecipe(): void {
    this.router.navigate(['/recipes/new']);
  }

  deleteRecipe(id: string, event: Event): void {
    event.stopPropagation();
    
    if (confirm('Êtes-vous sûr de vouloir supprimer cette recette ?')) {
      this.recipeService.delete(id).subscribe({
        next: () => {
          this.recipes = this.recipes.filter(r => r.id !== id);
        },
        error: (error) => {
          alert('Erreur lors de la suppression: ' + error.message);
        }
      });
    }
  }
}

