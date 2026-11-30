import { expect, test } from 'bun:test';

import { calculateTotal } from '../src/total';

test('adds synthetic order amounts', () => {
  expect(calculateTotal([4, 7, 3])).toBe(14);
});

test('an empty order has no total', () => {
  expect(calculateTotal([])).toBe(0);
});
