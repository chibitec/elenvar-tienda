import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Category, Product } from './catalog.service';
import { OrderLine, OrderSummary } from './order.service';

export interface ProductInput {
  nombre: string;
  descripcion: string;
  precio: number;
  imagen_url: string;
  categoria_id: number;
  talla: string;
  color: string;
}

export interface CategoryInput {
  nombre: string;
  descripcion: string;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiBaseUrl;

  getProducts(): Observable<Product[]> { return this.http.get<Product[]>(`${this.apiUrl}/productos`); }
  getCategories(): Observable<Category[]> { return this.http.get<Category[]>(`${this.apiUrl}/categorias`); }
  getOrders(): Observable<OrderSummary[]> { return this.http.get<OrderSummary[]>(`${this.apiUrl}/pedidos`); }
  getOrderLines(id: number): Observable<OrderLine[]> { return this.http.get<OrderLine[]>(`${this.apiUrl}/detalle-pedido/${id}`); }

  createProduct(value: ProductInput): Observable<Product> { return this.http.post<Product>(`${this.apiUrl}/productos`, value); }
  updateProduct(id: number, value: ProductInput): Observable<Product> { return this.http.put<Product>(`${this.apiUrl}/productos/${id}`, value); }
  deleteProduct(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/productos/${id}`); }

  createCategory(value: CategoryInput): Observable<Category> { return this.http.post<Category>(`${this.apiUrl}/categorias`, value); }
  updateCategory(id: number, value: CategoryInput): Observable<Category> { return this.http.put<Category>(`${this.apiUrl}/categorias/${id}`, value); }
  deleteCategory(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/categorias/${id}`); }

  updateOrderState(id: number, estado: string): Observable<OrderSummary> {
    return this.http.put<OrderSummary>(`${this.apiUrl}/pedidos/${id}/estado`, { estado });
  }
}
