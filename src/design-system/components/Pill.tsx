import React from 'react';
import { clsx } from 'clsx';
import { X } from 'lucide-react';

export interface PillProps {
  /** Pill content/label */
  children: React.ReactNode;
  /** Whether the pill is selected/active */
  selected?: boolean;
  /** Visual variant */
  variant?: 'default' | 'brand' | 'outline';
  /** Size */
  size?: 'small' | 'medium' | 'large';
  /** Icon to show before text */
  icon?: React.ReactNode;
  /** Show as removable with X button */
  removable?: boolean;
  /** Click handler - makes pill interactive */
  onClick?: () => void;
  /** Remove handler */
  onRemove?: () => void;
  /** Disabled state */
  disabled?: boolean;
  /** Additional className */
  className?: string;
}

/**
 * Pill Component (SLDS 2 Cosmos Theme)
 * 
 * Used for toggleable filters, tags, and selections.
 * 
 * @example
 * <Pill selected onClick={() => setFilter('sales')}>Sales Cloud</Pill>
 * <Pill icon={<CloudIcon />}>Marketing Cloud</Pill>
 * <PillGroup>
 *   <Pill selected>Active</Pill>
 *   <Pill>Inactive</Pill>
 * </PillGroup>
 */
export const Pill: React.FC<PillProps> = ({
  children,
  selected = false,
  variant = 'default',
  size = 'medium',
  icon,
  removable = false,
  onClick,
  onRemove,
  disabled = false,
  className,
}) => {
  const isInteractive = !!onClick;

  const sizeStyles = {
    small: 'h-6 px-2 text-xs gap-1',
    medium: 'h-8 px-3 text-sm gap-1.5',
    large: 'h-10 px-4 text-sm gap-2',
  };

  const iconSizes = {
    small: 'w-3.5 h-3.5',
    medium: 'w-4 h-4',
    large: 'w-5 h-5',
  };

  // Base styles
  const baseStyles = `
    inline-flex items-center justify-center
    font-medium rounded-full
    transition-all duration-150
    whitespace-nowrap
  `;

  // Variant + selected state styles
  const variantStyles = {
    default: selected
      ? `
          bg-[var(--slds-g-color-brand-base-50)] 
          text-white
          border border-transparent
        `
      : `
          bg-[var(--slds-g-color-neutral-base-95)]
          text-[var(--slds-g-color-neutral-base-40)]
          border border-[var(--slds-g-color-neutral-base-90)]
          hover:bg-[var(--slds-g-color-neutral-base-90)]
          hover:text-[var(--slds-g-color-neutral-base-30)]
        `,
    brand: selected
      ? `
          bg-[var(--slds-g-color-brand-base-50)] 
          text-white
          border border-transparent
        `
      : `
          bg-[var(--slds-g-color-brand-base-90)]
          text-[var(--slds-g-color-brand-base-40)]
          border border-[var(--slds-g-color-brand-base-80)]
          hover:bg-[var(--slds-g-color-brand-base-80)]
        `,
    outline: selected
      ? `
          bg-[var(--slds-g-color-brand-base-50)] 
          text-white
          border border-[var(--slds-g-color-brand-base-50)]
        `
      : `
          bg-transparent
          text-[var(--slds-g-color-neutral-base-40)]
          border border-[var(--slds-g-color-neutral-base-80)]
          hover:border-[var(--slds-g-color-neutral-base-60)]
          hover:text-[var(--slds-g-color-neutral-base-30)]
        `,
  };

  const interactiveStyles = isInteractive
    ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--slds-g-color-brand-base-50)]/30 focus:ring-offset-1'
    : '';

  const disabledStyles = disabled
    ? 'opacity-50 cursor-not-allowed pointer-events-none'
    : '';

  const Component = isInteractive ? 'button' : 'span';

  return (
    <Component
      type={isInteractive ? 'button' : undefined}
      onClick={!disabled ? onClick : undefined}
      disabled={disabled}
      className={clsx(
        baseStyles,
        sizeStyles[size],
        variantStyles[variant],
        interactiveStyles,
        disabledStyles,
        className
      )}
    >
      {icon && (
        <span className={clsx('flex-shrink-0', iconSizes[size])}>
          {icon}
        </span>
      )}
      {children}
      {removable && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className="flex-shrink-0 ml-0.5 hover:opacity-70 transition-opacity rounded-full p-0.5"
          aria-label="Remove"
        >
          <X className={iconSizes[size]} />
        </button>
      )}
    </Component>
  );
};

Pill.displayName = 'Pill';

/**
 * Pill Group - Container for multiple pills
 */
export interface PillGroupProps {
  children: React.ReactNode;
  /** Layout direction */
  direction?: 'horizontal' | 'vertical';
  /** Gap between pills */
  gap?: 'small' | 'medium' | 'large';
  /** Wrap pills to next line */
  wrap?: boolean;
  className?: string;
}

export const PillGroup: React.FC<PillGroupProps> = ({
  children,
  direction = 'horizontal',
  gap = 'small',
  wrap = true,
  className,
}) => {
  const gapStyles = {
    small: 'gap-1.5',
    medium: 'gap-2',
    large: 'gap-3',
  };

  return (
    <div
      className={clsx(
        'flex',
        direction === 'horizontal' ? 'flex-row' : 'flex-col',
        wrap && direction === 'horizontal' && 'flex-wrap',
        gapStyles[gap],
        className
      )}
    >
      {children}
    </div>
  );
};

PillGroup.displayName = 'PillGroup';

