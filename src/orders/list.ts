export interface Order {
  id: number;
  total: number;
}

export function page(orders: Order[], pageNumber: number, size: number): Order[] {
  const start = (pageNumber - 1) * size;
  return orders.slice(start, start + size);
}

export function isEmpty(orders: unknown[]): boolean {
  return orders.length === 0;
}
