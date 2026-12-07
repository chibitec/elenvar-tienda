import { Routes } from '@angular/router';
import { CatalogPage } from './catalog-page.component';
import { ProductDetailPage } from './product-detail-page.component';
import { CartPage } from './cart-page.component';
import { CheckoutPage } from './checkout-page.component';
import { OrderConfirmationPage } from './order-confirmation-page.component';
import { AdminPage } from './admin-page.component';
import { AdminLoginPage } from './admin-login-page.component';
import { adminAuthGuard } from './admin-auth.guard';

export const routes: Routes = [
  { path: '', component: CatalogPage, title: 'ELENVAR — Colección' },
  { path: 'producto/:id', component: ProductDetailPage, title: 'ELENVAR — Detalle de producto' },
  { path: 'carrito', component: CartPage, title: 'ELENVAR — Carrito' },
  { path: 'checkout', component: CheckoutPage, title: 'ELENVAR — Finalizar pedido' },
  { path: 'confirmacion/:id', component: OrderConfirmationPage, title: 'ELENVAR — Pedido confirmado' },
  { path: 'admin/login', component: AdminLoginPage, title: 'ELENVAR — Acceso administrativo' },
  { path: 'admin', component: AdminPage, canActivate: [adminAuthGuard], title: 'ELENVAR — Administración' },
  { path: '**', redirectTo: '' },
];
