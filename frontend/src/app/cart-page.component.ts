import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartItem, CartService } from './services/cart.service';

@Component({
  selector: 'app-cart-page',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.scss',
})
export class CartPage {
  protected readonly cart = inject(CartService);

  protected setQuantity(productId: number, value: string): void {
    this.cart.setQuantity(productId, Number(value));
  }

  protected lineTotal(item: CartItem): number {
    return Number(item.product.precio) * item.quantity;
  }
}
