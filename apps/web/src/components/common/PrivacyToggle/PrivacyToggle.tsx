import { Eye, EyeOff } from 'lucide-react';
import { usePreferences } from '../../../context';
import { cn } from '../../../utils/cn';

export interface PrivacyToggleProps {
  variant?: 'sidebar' | 'icon';
  isSidebarOpen?: boolean;
  className?: string;
}

export default function PrivacyToggle({
  variant = 'icon',
  isSidebarOpen = true,
  className,
}: PrivacyToggleProps) {
  const { hideAmounts, toggleHideAmounts } = usePreferences();
  const label = hideAmounts ? 'Show Amounts' : 'Hide Amounts';
  const title = `${label} (Alt+H)`;

  if (variant === 'sidebar') {
    return (
      <button
        type="button"
        onClick={toggleHideAmounts}
        aria-label={label}
        aria-pressed={hideAmounts}
        title={title}
        className={cn(
          'w-full flex items-center justify-center gap-3 px-3 py-2 rounded-md bg-muted hover:bg-accent text-foreground transition-colors text-sm font-medium cursor-pointer',
          className
        )}
      >
        {hideAmounts ? <EyeOff size={18} className="shrink-0" /> : <Eye size={18} className="shrink-0" />}
        {isSidebarOpen && <span className="truncate whitespace-nowrap">{label}</span>}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleHideAmounts}
      aria-label={label}
      aria-pressed={hideAmounts}
      title={title}
      className={cn(
        'w-11 h-11 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl active:scale-90 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        hideAmounts
          ? 'bg-primary/15 border border-primary/30 text-primary hover:bg-primary/20'
          : 'bg-card/80 border border-border/80 text-muted-foreground hover:text-foreground hover:bg-muted',
        className
      )}
    >
      {hideAmounts ? <EyeOff size={18} className="shrink-0" /> : <Eye size={18} className="shrink-0" />}
    </button>
  );
}
