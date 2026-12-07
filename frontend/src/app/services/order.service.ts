import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface CheckoutCustomer {
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
}

export interface OrderLineInput {
  producto_id: number;
  cantidad: number;
}

export interface OrderSummary {
  id: number;
  fecha: string;
  estado: string;
  total: number | string;
  cliente_id: number;
  cliente_nombre: string;
  cliente_email: string;
}

export interface OrderLine {
  id?: number;
  cantidad: number;
  precio_unitario: number | string;
  producto_id: number;
  producto_nombre: string;
  imagen_url: string | null;
}

export interface CheckoutReceipt {
  id: number;
  fecha: string;
  estado: string;
  total: number | string;
  detalle: OrderLine[];
}

const RECEIPT_KEY = 'elenvar-last-receipt';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiBaseUrl;

  checkout(cliente: CheckoutCustomer, detalle: OrderLineInput[]): Observable<CheckoutReceipt> {
    return this.http.post<CheckoutReceipt>(this.apiUrl + '/pedidos/checkout', { cliente, detalle }).pipe(
      tap((receipt) => this.saveReceipt(receipt)),
    );
  }

  getConfirmation(id: number): CheckoutReceipt | null {
    try {
      if (typeof sessionStorage === 'undefined') return null;
      const saved = JSON.parse(sessionStorage.getItem(RECEIPT_KEY) ?? 'null') as CheckoutReceipt | null;
      return saved?.id === id ? saved : null;
    } catch {
      return null;
    }
  }

  private saveReceipt(receipt: CheckoutReceipt): void {
    try { sessionStorage.setItem(RECEIPT_KEY, JSON.stringify(receipt)); }
    catch { /* La confirmación se mostrará durante la navegación aunque no pueda persistirse. */ }
  }
}
