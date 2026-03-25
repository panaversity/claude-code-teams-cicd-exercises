// File 4: Pricing service (clean, no bugs)
import { OrderItem } from "./02-order-types";

export function calculateSubtotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function calculateTax(subtotal: number, taxRate: number = 0.08): number {
  return Math.round(subtotal * taxRate * 100) / 100;
}

export function calculateDiscount(
  subtotal: number,
  couponCode: string | undefined
): number {
  if (!couponCode) return 0;

  const discounts: Record<string, number> = {
    SAVE10: 0.1,
    SAVE20: 0.2,
    WELCOME: 0.15,
  };

  const rate = discounts[couponCode.toUpperCase()] || 0;
  return Math.round(subtotal * rate * 100) / 100;
}
