import { splitProps, type JSX } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@erp/ui/lib/cn';

/* --------------------------------------------
 * Base styles
 * ------------------------------------------ */
const buttonBaseStyles =
  'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors transition-transform duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer';

/* --------------------------------------------
 * Button variants
 * ------------------------------------------ */
const buttonVariants = cva(buttonBaseStyles, {
  variants: {
    variant: {
      default: 'bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/95',
      destructive:
        'bg-destructive text-destructive-foreground hover:bg-destructive/90 active:bg-destructive/95',
      outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
      secondary:
        'bg-secondary text-secondary-foreground hover:bg-secondary/80 active:bg-secondary/90',
      ghost: 'hover:bg-accent hover:text-accent-foreground',
      link: 'text-primary underline-offset-4 hover:underline',
    },
    size: {
      default: 'h-8 px-3 py-1.5 gap-1.5',
      sm: 'h-7 rounded-md px-2.5 text-xs gap-1',
      lg: 'h-9 rounded-md px-5 gap-2',
      icon: 'h-8 w-8',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

/* --------------------------------------------
 * Types
 * ------------------------------------------ */
export type ButtonProps = {
  as?: keyof JSX.IntrinsicElements;
  class?: string;
} & VariantProps<typeof buttonVariants> &
  JSX.ButtonHTMLAttributes<HTMLButtonElement> &
  JSX.AnchorHTMLAttributes<HTMLAnchorElement>;

/* --------------------------------------------
 * Component
 * ------------------------------------------ */
export function Button(props: ButtonProps) {
  const [local, rest] = splitProps(props, ['as', 'variant', 'size', 'class']);

  return (
    <Dynamic
      component={local.as ?? 'button'}
      class={cn(buttonVariants({ variant: local.variant, size: local.size }), local.class)}
      {...rest}
    />
  );
}
