import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { usePreferences } from '../../../context';
import { cn } from '../../../utils/cn';
import { formatCurrency, MASKED_AMOUNT } from '../../../utils/currency';

export interface SensitiveAmountProps {
  amount: number;
  prefix?: string;
  absolute?: boolean;
  className?: string;
  peekDurationMs?: number;
}

export default function SensitiveAmount({
  amount,
  prefix,
  absolute = false,
  className,
  peekDurationMs = 3000,
}: SensitiveAmountProps) {
  const { hideAmounts } = usePreferences();
  const [isPeeking, setIsPeeking] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const effectivePeeking = hideAmounts && isPeeking;

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!hideAmounts && isPeeking) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      const resetId = setTimeout(() => {
        setIsPeeking(false);
      }, 0);
      return () => clearTimeout(resetId);
    }
  }, [hideAmounts, isPeeking]);

  if (!hideAmounts) {
    return <span className={className}>{formatCurrency(amount, { absolute, prefix })}</span>;
  }

  const togglePeek = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (effectivePeeking) {
      setIsPeeking(false);
      return;
    }

    setIsPeeking(true);
    timeoutRef.current = setTimeout(() => {
      setIsPeeking(false);
      timeoutRef.current = null;
    }, peekDurationMs);
  };

  const handleClick = (e: MouseEvent<HTMLSpanElement>) => {
    e.stopPropagation();
    togglePeek();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLSpanElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      togglePeek();
    }
  };

  return (
    <span
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      title={effectivePeeking ? 'Click to hide' : 'Click to peek (3s)'}
      aria-label={effectivePeeking ? 'Amount temporarily visible, click to hide' : 'Hidden amount, click to peek'}
      className={cn(
        'cursor-pointer select-none rounded-md transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
        className
      )}
    >
      {effectivePeeking ? formatCurrency(amount, { absolute, prefix }) : MASKED_AMOUNT}
    </span>
  );
}
