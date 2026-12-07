import { CurrencyPipe } from '@angular/common';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogService, Product } from './services/catalog.service';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-product-detail-page',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-detail-page.component.html',
  styleUrl: './product-detail-page.component.scss',
})
export class ProductDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(CatalogService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly cart = inject(CartService);

  protected readonly product = signal<Product | null>(null);
  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly addedNotice = signal('');

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isInteger(id) || id <= 0) {
      this.loading.set(false);
      this.errorMessage.set('El enlace del producto no es válido.');
      return;
    }

    this.catalog.getProduct(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (product) => {
          this.product.set(product);
          this.loading.set(false);
        },
        error: (error: { status?: number }) => {
          this.loading.set(false);
          this.errorMessage.set(
            error.status === 404
              ? 'No encontramos esta prenda en la colección.'
              : 'No pudimos cargar el producto. Intenta de nuevo en unos momentos.',
          );
        },
      });
  }

  protected addToCart(product: Product): void {
    this.cart.add(product);
    this.addedNotice.set(`${product.nombre} se agregó al carrito.`);
  }

  protected onImageError(event: Event): void {
    const image = event.target;
    if (image instanceof HTMLImageElement) {
      image.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 800"%3E%3Crect width="640" height="800" fill="%23e8e4dc"/%3E%3Cpath d="M0 620 190 430l125 125 105-105 220 220v130H0z" fill="%23d8cfbd"/%3E%3Ccircle cx="460" cy="210" r="58" fill="%23c5bcaa"/%3E%3C/svg%3E';
    }
  }
}
