// File 2: Type definitions (part of the interface contract)
// This file defines OrderResponse with a "discount" field

export interface OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderResponse {
  orderId: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;  // NOTE: This field exists in the type definition
  tax: number;
  total: number;
  status: "pending" | "confirmed" | "shipped" | "delivered";
  createdAt: string;
}

export interface CreateOrderRequest {
  customerId: string;
  items: OrderItem[];
  couponCode?: string;
}
