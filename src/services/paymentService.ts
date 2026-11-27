import { PaymentMethod } from '../types/ecommerce';

export interface PaymentOptionInfo {
  id: PaymentMethod;
  title: string;
  subtitle: string;
  badge: string;
  isGatewayLive: boolean;
}

export const paymentService = {
  getPaymentOptions(): PaymentOptionInfo[] {
    return [
      {
        id: 'cod',
        title: 'Cash on Delivery (Islandwide)',
        subtitle: 'Pay in LKR upon courier arrival across Sri Lanka.',
        badge: 'Popular in Sri Lanka',
        isGatewayLive: false,
      },
      {
        id: 'bank-transfer',
        title: 'Direct Bank Transfer',
        subtitle:
          'Reserve your order and confirm payment via bank slip on WhatsApp (+94 77 084 7071).',
        badge: 'Manual Verification',
        isGatewayLive: false,
      },
      {
        id: 'card-demo',
        title: 'Online Card Payment (Test / Preview)',
        subtitle:
          'Gateway integration pending — records a test preview order without charging any card.',
        badge: 'Demo Mode Only',
        isGatewayLive: false,
      },
    ];
  },
};
