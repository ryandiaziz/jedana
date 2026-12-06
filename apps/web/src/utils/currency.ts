export const MASKED_AMOUNT = '••••••';
export const MASKED_AXIS_TICK = '••••';

export interface FormatCurrencyOptions {
  hide?: boolean;
  absolute?: boolean;
  prefix?: string;
}

export function formatCurrency(amount: number, options?: FormatCurrencyOptions): string {
  if (options?.hide) {
    return MASKED_AMOUNT;
  }

  const value = options?.absolute ? Math.abs(amount) : amount;
  const formatted = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value);

  return options?.prefix ? `${options.prefix}${formatted}` : formatted;
}

export function isEditableTarget(target: EventTarget | null): boolean {
  if (!target || typeof target !== 'object') {
    return false;
  }

  const element = target as Partial<HTMLElement>;
  const tagName = element.tagName?.toUpperCase();
  if (tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT') {
    return true;
  }

  return element.isContentEditable === true;
}
