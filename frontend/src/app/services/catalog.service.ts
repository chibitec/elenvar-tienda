import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Category {
  id: number;
  nombre: string;
  descripcion: string | null;
}

export interface Product {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio: number | string;
  imagen_url: string | null;
  categoria_id: number;
  categoria_nombre: string;
  talla: string | null;
  color: string | null;
}

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiBaseUrl;

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(this.apiUrl + '/categorias');
  }

  getProducts(search = '', categoryId: number | null = null): Observable<Product[]> {
    let params = new HttpParams();
    const query = search.trim();

    if (query) params = params.set('q', query);
    if (categoryId !== null) params = params.set('categoria_id', categoryId);

    return this.http.get<Product[]>(this.apiUrl + '/productos', { params });
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(this.apiUrl + '/productos/' + id);
  }
}
