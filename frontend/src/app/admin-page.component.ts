import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AdminService, CategoryInput, ProductInput } from './services/admin.service';
import { Category, Product } from './services/catalog.service';
import { OrderLine, OrderSummary } from './services/order.service';
import { AdminAuthService } from './services/admin-auth.service';

type AdminSection = 'productos' | 'categorias' | 'pedidos';

@Component({
  selector: 'app-admin-page',
  imports: [CurrencyPipe, DatePipe, ReactiveFormsModule, RouterLink],
  templateUrl: './admin-page.component.html',
  styleUrl: './admin-page.component.scss',
})
export class AdminPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly admin = inject(AdminService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly auth = inject(AdminAuthService);

  protected readonly section = signal<AdminSection>('productos');
  protected readonly products = signal<Product[]>([]);
  protected readonly categories = signal<Category[]>([]);
  protected readonly orders = signal<OrderSummary[]>([]);
  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly message = signal('');
  protected readonly errorMessage = signal('');
  protected readonly editingProductId = signal<number | null>(null);
  protected readonly editingCategoryId = signal<number | null>(null);
  protected readonly expandedOrderId = signal<number | null>(null);
  protected readonly orderLines = signal<OrderLine[]>([]);
  protected readonly selectedStates = signal<Record<number, string>>({});

  protected readonly productForm = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(150)]],
    descripcion: [''],
    precio: [0, [Validators.required, Validators.min(0.01)]],
    imagen_url: ['', [Validators.maxLength(255)]],
    categoria_id: [0, [Validators.required, Validators.min(1)]],
    talla: ['', [Validators.maxLength(20)]],
    color: ['', [Validators.maxLength(30)]],
  });

  protected readonly categoryForm = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    descripcion: [''],
  });

  ngOnInit(): void { this.refresh(); }

  protected logout(): void {
    this.auth.logout();
    void this.router.navigate(['/admin/login']);
  }

  protected refresh(): void {
    this.loading.set(true);
    forkJoin({
      products: this.admin.getProducts(),
      categories: this.admin.getCategories(),
      orders: this.admin.getOrders(),
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ products, categories, orders }) => {
        this.products.set(products);
        this.categories.set(categories);
        this.orders.set(orders);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('No pudimos cargar la información administrativa. Revisa que la API esté activa.');
      },
    });
  }

  protected selectSection(section: AdminSection): void {
    this.section.set(section);
    this.message.set('');
    this.errorMessage.set('');
  }

  protected editProduct(product: Product): void {
    this.editingProductId.set(product.id);
    this.productForm.setValue({
      nombre: product.nombre,
      descripcion: product.descripcion ?? '',
      precio: Number(product.precio),
      imagen_url: product.imagen_url ?? '',
      categoria_id: product.categoria_id,
      talla: product.talla ?? '',
      color: product.color ?? '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected cancelProductEdit(): void {
    this.editingProductId.set(null);
    this.productForm.reset({ nombre: '', descripcion: '', precio: 0, imagen_url: '', categoria_id: 0, talla: '', color: '' });
  }

  protected saveProduct(): void {
    if (this.productForm.invalid) { this.productForm.markAllAsTouched(); return; }
    this.saving.set(true);
    const value: ProductInput = this.productForm.getRawValue();
    const id = this.editingProductId();
    const request = id ? this.admin.updateProduct(id, value) : this.admin.createProduct(value);
    request.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.saving.set(false);
        this.message.set(id ? 'Producto actualizado.' : 'Producto creado.');
        this.cancelProductEdit();
        this.refresh();
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  protected deleteProduct(product: Product): void {
    if (!window.confirm(`¿Eliminar “${product.nombre}” del catálogo?`)) return;
    this.admin.deleteProduct(product.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => { this.message.set('Producto eliminado.'); this.refresh(); },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  protected editCategory(category: Category): void {
    this.editingCategoryId.set(category.id);
    this.categoryForm.setValue({ nombre: category.nombre, descripcion: category.descripcion ?? '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected cancelCategoryEdit(): void {
    this.editingCategoryId.set(null);
    this.categoryForm.reset({ nombre: '', descripcion: '' });
  }

  protected saveCategory(): void {
    if (this.categoryForm.invalid) { this.categoryForm.markAllAsTouched(); return; }
    this.saving.set(true);
    const value: CategoryInput = this.categoryForm.getRawValue();
    const id = this.editingCategoryId();
    const request = id ? this.admin.updateCategory(id, value) : this.admin.createCategory(value);
    request.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.saving.set(false);
        this.message.set(id ? 'Categoría actualizada.' : 'Categoría creada.');
        this.cancelCategoryEdit();
        this.refresh();
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  protected deleteCategory(category: Category): void {
    if (!window.confirm(`¿Eliminar la categoría “${category.nombre}”?`)) return;
    this.admin.deleteCategory(category.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => { this.message.set('Categoría eliminada.'); this.refresh(); },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  protected toggleOrder(order: OrderSummary): void {
    if (this.expandedOrderId() === order.id) { this.expandedOrderId.set(null); return; }
    this.expandedOrderId.set(order.id);
    this.admin.getOrderLines(order.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (lines) => this.orderLines.set(lines),
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  protected setOrderState(id: number, estado: string): void {
    this.selectedStates.update((states) => ({ ...states, [id]: estado }));
  }

  protected saveOrderState(order: OrderSummary): void {
    const estado = this.selectedStates()[order.id] ?? order.estado;
    this.admin.updateOrderState(order.id, estado).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => { this.message.set(`Estado del pedido #${order.id} actualizado.`); this.refresh(); },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  protected orderState(order: OrderSummary): string {
    return this.selectedStates()[order.id] ?? order.estado;
  }

  private showError(error: HttpErrorResponse): void {
    this.saving.set(false);
    this.errorMessage.set(error.error?.error || 'No se pudo completar la operación. Revisa los datos e inténtalo de nuevo.');
  }
}
