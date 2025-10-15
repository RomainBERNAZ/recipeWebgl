import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RecipeService, Recipe } from '../../../core/services/recipe.service';

@Component({
  selector: 'app-recipe-detail',
  templateUrl: './recipe-detail.component.html',
  styleUrls: ['./recipe-detail.component.scss']
})
export class RecipeDetailComponent implements OnInit {
  recipe?: Recipe;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recipeService: RecipeService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadRecipe(id);
    }
  }

  loadRecipe(id: string): void {
    this.recipeService.getOne(id).subscribe({
      next: (recipe) => {
        this.recipe = recipe;
        this.loading = false;
      },
      error: (error) => {
        this.error = error.message || 'Erreur lors du chargement de la recette';
        this.loading = false;
      }
    });
  }

  editRecipe(): void {
    if (this.recipe) {
      this.router.navigate(['/recipes', this.recipe.id, 'edit']);
    }
  }

  deleteRecipe(): void {
    if (!this.recipe) return;

    if (confirm('Êtes-vous sûr de vouloir supprimer cette recette ?')) {
      this.recipeService.delete(this.recipe.id).subscribe({
        next: () => {
          this.router.navigate(['/recipes']);
        },
        error: (error) => {
          alert('Erreur lors de la suppression: ' + error.message);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/recipes']);
  }
}

