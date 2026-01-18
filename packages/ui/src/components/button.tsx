import { splitProps, type JSX } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@erp/ui/lib/cn';

/* --------------------------------------------
 * Base styles
 * ------------------------------------------ */
const buttonBaseStyles =
  'inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-normal transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0';

/* --------------------------------------------
 * Button variants
 * ------------------------------------------ */
const buttonVariants = cva(buttonBaseStyles, {
  variants: {
    variant: {
      default: 'bg-primary text-primary-foreground hover:bg-primary active:bg-primary/95',
      destructive:
        'bg-destructive text-destructive-foreground hover:bg-destructive active:bg-destructive/95',
      outline:
        'border border-input bg-background hover:bg-muted/50 hover:text-foreground active:bg-muted',
      secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary active:bg-secondary',
      ghost: 'hover:bg-muted/50 hover:text-foreground active:bg-muted',
      link: 'text-primary underline-offset-4 hover:text-primary hover:underline active:text-primary',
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
