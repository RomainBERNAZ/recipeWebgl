import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RecipeService, Recipe } from '../../../core/services/recipe.service';

@Component({
  selector: 'app-recipe-form',
  templateUrl: './recipe-form.component.html',
  styleUrls: ['./recipe-form.component.scss']
})
export class RecipeFormComponent implements OnInit {
  recipeForm!: FormGroup;
  loading = false;
  error = '';
  isEditMode = false;
  recipeId?: string;
  selectedFile?: File;

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private recipeService: RecipeService
  ) {}

  ngOnInit(): void {
    this.initForm();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.recipeId = id;
      this.loadRecipe(id);
    }
  }

  initForm(): void {
    this.recipeForm = this.formBuilder.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      duration: [30, [Validators.required, Validators.min(1)]],
      ingredients: this.formBuilder.array([this.createIngredient()])
    });
  }

  createIngredient(): FormGroup {
    return this.formBuilder.group({
      value: ['', Validators.required]
    });
  }

  get ingredients(): FormArray {
    return this.recipeForm.get('ingredients') as FormArray;
  }

  addIngredient(): void {
    this.ingredients.push(this.createIngredient());
  }

  removeIngredient(index: number): void {
    if (this.ingredients.length > 1) {
      this.ingredients.removeAt(index);
    }
  }

  loadRecipe(id: string): void {
    this.recipeService.getOne(id).subscribe({
      next: (recipe) => {
        this.recipeForm.patchValue({
          title: recipe.title,
          description: recipe.description,
          duration: recipe.duration
        });

        // Clear and populate ingredients
        this.ingredients.clear();
        recipe.ingredients.forEach(ingredient => {
          this.ingredients.push(this.formBuilder.group({
            value: [ingredient, Validators.required]
          }));
        });
      },
      error: (error) => {
        this.error = error.message || 'Erreur lors du chargement de la recette';
      }
    });
  }

  onFileSelected(event: Event): void {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      this.selectedFile = target.files[0];
    }
  }

  onSubmit(): void {
    if (this.recipeForm.invalid) {
      return;
    }

    this.loading = true;
    this.error = '';

    const formValue = this.recipeForm.value;
    const recipeData = {
      title: formValue.title,
      description: formValue.description,
      duration: formValue.duration,
      ingredients: formValue.ingredients.map((ing: any) => ing.value)
    };

    const saveOperation = this.isEditMode && this.recipeId
      ? this.recipeService.update(this.recipeId, recipeData)
      : this.recipeService.create(recipeData);

    saveOperation.subscribe({
      next: (recipe) => {
        // If there's a file to upload
        if (this.selectedFile) {
          this.recipeService.uploadImage(recipe.id, this.selectedFile).subscribe({
            next: () => {
              this.router.navigate(['/recipes', recipe.id]);
            },
            error: (error) => {
              console.error('Error uploading image:', error);
              this.router.navigate(['/recipes', recipe.id]);
            }
          });
        } else {
          this.router.navigate(['/recipes', recipe.id]);
        }
      },
      error: (error) => {
        this.error = error.message || 'Une erreur est survenue';
        this.loading = false;
      }
    });
  }

  cancel(): void {
    if (this.isEditMode && this.recipeId) {
      this.router.navigate(['/recipes', this.recipeId]);
    } else {
      this.router.navigate(['/recipes']);
    }
  }

  get f() {
    return this.recipeForm.controls;
  }
}

