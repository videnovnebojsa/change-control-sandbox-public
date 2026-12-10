import { describe, expect, it } from 'vitest';
import { page } from '../src/orders/list';

const orders = [1, 2, 3, 4, 5].map((id) => ({ id, total: id * 10 }));

describe('page', () => {
  it('returns the first page', () => {
    expect(page(orders, 1, 2)).toHaveLength(2);
  });

  it('returns the remaining items on the last page', () => {
    expect(page(orders, 3, 2)).toEqual([{ id: 5, total: 50 }]);
  });
});
