import { CartSummary, Order, PaymentMethod } from '../types/ecommerce';

const ORDERS_STORAGE_KEY = 'hioppa_orders_v1';

export const orderService = {
  getOrders(): Order[] {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  getOrderByNumber(orderNumber: string): Order | undefined {
    const clean = orderNumber.trim().toUpperCase();
    return this.getOrders().find((o) => o.orderNumber.toUpperCase() === clean);
  },

  createDemoOrder(params: {
    cartSummary: CartSummary;
    paymentMethod: PaymentMethod;
    customer: { fullName: string; email: string; mobile: string };
    delivery: {
      streetAddress: string;
      city: string;
      district: string;
      province: string;
      postalCode: string;
      instructions?: string;
    };
  }): Order {
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const orderNumber = `HO-${randomCode}`;

    const paymentStatus: Order['paymentStatus'] =
      params.paymentMethod === 'cod'
        ? 'Pending COD'
        : params.paymentMethod === 'bank-transfer'
          ? 'Awaiting Bank Slip'
          : 'Demo Test Mode (Unpaid)';

    const order: Order = {
      orderNumber,
      createdAt: new Date().toISOString(),
      status: 'Demo Order Recorded',
      paymentMethod: params.paymentMethod,
      paymentStatus,
      customer: params.customer,
      delivery: params.delivery,
      items: params.cartSummary.items.map((item) => ({
        productId: item.productId,
        productName: item.product.name,
        brand: item.product.brand,
        image: item.product.images[0],
        variantLabel: item.variantLabel,
        quantity: item.quantity,
        unitPriceLkr: item.unitPrice,
        lineTotalLkr: item.lineTotal,
      })),
      subtotalLkr: params.cartSummary.subtotalLkr,
      deliveryChargeLkr: params.cartSummary.deliveryChargeLkr,
      totalLkr: params.cartSummary.totalLkr,
      isDemoOrder: true,
    };

    const existing = this.getOrders();
    const updated = [order, ...existing];
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }

    return order;
  },
};
