import { describe, it, expect } from 'vitest';
import {
  MASKED_AMOUNT,
  MASKED_AXIS_TICK,
  formatCurrency,
  isEditableTarget,
} from './currency';

describe('currency utility', () => {
  describe('formatCurrency', () => {
    const expectedPositive = new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(150000);

    const expectedNegative = new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(-50000);

    const expectedAbs = new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(50000);

    it('formats visible amounts in IDR', () => {
      expect(formatCurrency(150000)).toBe(expectedPositive);
    });

    it('masks amounts with MASKED_AMOUNT when hide is true (ignoring prefix and sign)', () => {
      expect(formatCurrency(150000, { hide: true })).toBe(MASKED_AMOUNT);
      expect(formatCurrency(150000, { hide: true, prefix: '+' })).toBe(MASKED_AMOUNT);
      expect(formatCurrency(-50000, { hide: true, absolute: true, prefix: '-' })).toBe(MASKED_AMOUNT);
      expect(MASKED_AXIS_TICK).toBe('••••');
    });

    it('prepends prefix when visible', () => {
      expect(formatCurrency(150000, { prefix: '+' })).toBe(`+${expectedPositive}`);
    });

    it('supports absolute option for negative numbers', () => {
      expect(formatCurrency(-50000)).toBe(expectedNegative);
      expect(formatCurrency(-50000, { absolute: true })).toBe(expectedAbs);
      expect(formatCurrency(-50000, { absolute: true, prefix: '+' })).toBe(`+${expectedAbs}`);
    });
  });

  describe('isEditableTarget', () => {
    it('returns true for INPUT, TEXTAREA, SELECT, and contentEditable elements', () => {
      expect(isEditableTarget({ tagName: 'INPUT' } as unknown as EventTarget)).toBe(true);
      expect(isEditableTarget({ tagName: 'input' } as unknown as EventTarget)).toBe(true);
      expect(isEditableTarget({ tagName: 'TEXTAREA' } as unknown as EventTarget)).toBe(true);
      expect(isEditableTarget({ tagName: 'SELECT' } as unknown as EventTarget)).toBe(true);
      expect(isEditableTarget({ tagName: 'DIV', isContentEditable: true } as unknown as EventTarget)).toBe(true);
    });

    it('returns false for non-editable elements or null', () => {
      expect(isEditableTarget(null)).toBe(false);
      expect(isEditableTarget({ tagName: 'DIV', isContentEditable: false } as unknown as EventTarget)).toBe(false);
      expect(isEditableTarget({ tagName: 'BUTTON' } as unknown as EventTarget)).toBe(false);
    });
  });
});
