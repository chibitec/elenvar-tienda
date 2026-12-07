import { computed, Injectable, signal } from '@angular/core';
import { Product } from './catalog.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

const STORAGE_KEY = 'elenvar-cart-v1';

@Injectable({ providedIn: 'root' })
export class CartService {
  readonly items = signal<CartItem[]>(this.readSavedCart());
  readonly itemCount = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  readonly subtotal = computed(() => this.items().reduce(
    (sum, item) => sum + Number(item.product.precio) * item.quantity,
    0,
  ));

  add(product: Product): void {
    this.items.update((items) => {
      const existing = items.find((item) => item.product.id === product.id);
      return existing
        ? items.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { product, quantity: 1 }];
    });
    this.persist();
  }

  setQuantity(productId: number, quantity: number): void {
    if (!Number.isInteger(quantity) || quantity < 1) return;
    this.items.update((items) => items.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item,
    ));
    this.persist();
  }

  remove(productId: number): void {
    this.items.update((items) => items.filter((item) => item.product.id !== productId));
    this.persist();
  }

  clear(): void {
    this.items.set([]);
    this.persist();
  }

  private readSavedCart(): CartItem[] {
    if (typeof localStorage === 'undefined') return [];
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as CartItem[];
      return Array.isArray(saved) ? saved.filter((item) =>
        item?.product && Number.isInteger(item.product.id) && Number.isInteger(item.quantity) && item.quantity > 0,
      ) : [];
    } catch {
      return [];
    }
  }

  private persist(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items()));
    } catch {
      // El carrito sigue funcionando durante la sesión aunque el navegador no permita guardarlo.
    }
  }
}
