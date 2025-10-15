import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Recipe } from './recipe.service';

export enum MealType {
  LUNCH = 'lunch',
  DINNER = 'dinner'
}

export interface Menu {
  id: string;
  date: Date;
  mealType: MealType;
  recipeId: string;
  recipe: Recipe;
  userId: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateMenuDto {
  date: string;
  mealType: MealType;
  recipeId: string;
  notes?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private apiUrl = `${environment.apiUrl}/menus`;

  constructor(private http: HttpClient) {}

  getAll(startDate?: Date, endDate?: Date): Observable<Menu[]> {
    let params = new HttpParams();
    if (startDate) {
      params = params.set('startDate', startDate.toISOString().split('T')[0]);
    }
    if (endDate) {
      params = params.set('endDate', endDate.toISOString().split('T')[0]);
    }
    return this.http.get<Menu[]>(this.apiUrl, { params });
  }

  getOne(id: string): Observable<Menu> {
    return this.http.get<Menu>(`${this.apiUrl}/${id}`);
  }

  create(menu: CreateMenuDto): Observable<Menu> {
    return this.http.post<Menu>(this.apiUrl, menu);
  }

  update(id: string, menu: Partial<CreateMenuDto>): Observable<Menu> {
    return this.http.patch<Menu>(`${this.apiUrl}/${id}`, menu);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

