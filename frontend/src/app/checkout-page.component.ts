import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartItem, CartService } from './services/cart.service';
import { OrderService } from './services/order.service';

@Component({
  selector: 'app-checkout-page',
  imports: [CurrencyPipe, ReactiveFormsModule, RouterLink],
  templateUrl: './checkout-page.component.html',
  styleUrl: './checkout-page.component.scss',
})
export class CheckoutPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly orders = inject(OrderService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly cart = inject(CartService);

  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly form = this.formBuilder.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.pattern(/^[0-9+()\s-]{7,30}$/)]],
    direccion: ['', [Validators.required, Validators.minLength(6)]],
  });

  protected submit(): void {
    if (this.cart.items().length === 0) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');
    const cliente = this.form.getRawValue();
    const detalle = this.cart.items().map(({ product, quantity }) => ({
      producto_id: product.id,
      cantidad: quantity,
    }));

    this.orders.checkout(cliente, detalle)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (order) => {
          this.cart.clear();
          void this.router.navigate(['/confirmacion', order.id]);
        },
        error: (error: HttpErrorResponse) => {
          this.submitting.set(false);
          this.errorMessage.set(
            error.error?.error || 'No pudimos registrar el pedido. Revisa tu conexión e inténtalo de nuevo.',
          );
        },
      });
  }

  protected lineTotal(item: CartItem): number {
    return Number(item.product.precio) * item.quantity;
  }
}
