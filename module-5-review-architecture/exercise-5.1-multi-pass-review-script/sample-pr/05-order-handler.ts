// File 5: Order handler (contains interface contract bug with file 2)
import { CreateOrderRequest, OrderResponse } from "./02-order-types";
import { calculateSubtotal, calculateTax, calculateDiscount } from "./04-pricing-service";

export async function createOrder(
  req: CreateOrderRequest
): Promise<OrderResponse> {
  const subtotal = calculateSubtotal(req.items);
  const discount = calculateDiscount(subtotal, req.couponCode);
  const taxableAmount = subtotal - discount;
  const tax = calculateTax(taxableAmount);
  const total = taxableAmount + tax;

  // BUG: Interface contract violation with file 2.
  // OrderResponse requires a "discount" field, but this response
  // omits it. The frontend will crash when accessing response.discount.
  const response: OrderResponse = {
    orderId: generateId(),
    items: req.items,
    subtotal,
    // discount field is MISSING here - breaks the OrderResponse contract
    tax,
    total,
    status: "pending",
    createdAt: new Date().toISOString(),
  } as OrderResponse;  // The 'as' cast hides the type error

  return response;
}

function generateId(): string {
  return `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
}
