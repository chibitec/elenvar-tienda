import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CheckoutReceipt, OrderLine, OrderService } from './services/order.service';

@Component({
  selector: 'app-order-confirmation-page',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './order-confirmation-page.component.html',
  styleUrl: './order-confirmation-page.component.scss',
})
export class OrderConfirmationPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly orders = inject(OrderService);

  protected readonly order = signal<CheckoutReceipt | null>(null);
  protected readonly lines = signal<OrderLine[]>([]);
  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');

  protected lineTotal(line: OrderLine): number {
    return Number(line.precio_unitario) * line.cantidad;
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isInteger(id) || id <= 0) {
      this.loading.set(false);
      this.errorMessage.set('El número de pedido no es válido.');
      return;
    }

    const receipt = this.orders.getConfirmation(id);
    if (!receipt) {
      this.loading.set(false);
      this.errorMessage.set('No encontramos una confirmación reciente para ese pedido.');
      return;
    }
    this.order.set(receipt);
    this.lines.set(receipt.detalle);
    this.loading.set(false);
  }
}
