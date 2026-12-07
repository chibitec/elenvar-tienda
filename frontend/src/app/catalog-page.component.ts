import { CurrencyPipe } from '@angular/common';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, catchError, debounceTime, of, switchMap } from 'rxjs';
import { Category, CatalogService, Product } from './services/catalog.service';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-catalog-page',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './catalog-page.component.html',
  styleUrl: './catalog-page.component.scss',
})
export class CatalogPage implements OnInit {
  private readonly catalog = inject(CatalogService);
  protected readonly cart = inject(CartService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly filterChanges = new Subject<void>();

  protected readonly categories = signal<Category[]>([]);
  protected readonly products = signal<Product[]>([]);
  protected readonly searchTerm = signal('');
  protected readonly selectedCategory = signal<number | null>(null);
  protected readonly loading = signal(true);
  protected readonly categoriesLoading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly categoryError = signal('');

  ngOnInit(): void {
    this.catalog.getCategories()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (categories) => {
          this.categories.set(categories);
          this.categoriesLoading.set(false);
        },
        error: () => {
          this.categoryError.set('No pudimos cargar las categorías. Intenta actualizar la página.');
          this.categoriesLoading.set(false);
        },
      });

    this.filterChanges.pipe(
      debounceTime(180),
      switchMap(() => {
        this.loading.set(true);
        this.errorMessage.set('');
        return this.catalog.getProducts(this.searchTerm(), this.selectedCategory()).pipe(
          catchError(() => {
            this.errorMessage.set('No pudimos conectar con la tienda. Revisa que la API esté disponible e inténtalo de nuevo.');
            return of([] as Product[]);
          }),
        );
      }),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe((products) => {
      this.products.set(products);
      this.loading.set(false);
    });

    this.filterChanges.next();
  }

  protected onSearch(value: string): void {
    this.searchTerm.set(value);
    this.filterChanges.next();
  }

  protected selectCategory(categoryId: number | null): void {
    this.selectedCategory.set(categoryId);
    this.filterChanges.next();
  }

  protected onImageError(event: Event): void {
    const image = event.target;
    if (image instanceof HTMLImageElement) {
      image.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 800"%3E%3Crect width="640" height="800" fill="%23e8e4dc"/%3E%3Cpath d="M0 620 190 430l125 125 105-105 220 220v130H0z" fill="%23d8cfbd"/%3E%3Ccircle cx="460" cy="210" r="58" fill="%23c5bcaa"/%3E%3C/svg%3E';
    }
  }
}
