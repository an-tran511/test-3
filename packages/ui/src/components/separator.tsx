import { splitProps, type JSX } from 'solid-js';
import { cn } from '@erp/ui/lib/cn';

/* --------------------------------------------
 * Types
 * ------------------------------------------ */
export type SeparatorProps = {
  orientation?: 'horizontal' | 'vertical';
  class?: string;
} & JSX.HTMLAttributes<HTMLHRElement>;

/* --------------------------------------------
 * Component
 * ------------------------------------------ */
export function Separator(props: SeparatorProps) {
  const [local, rest] = splitProps(props, ['class', 'orientation']);

  return (
    <hr
      role="separator"
      aria-orientation={local.orientation ?? 'horizontal'}
      class={cn(
        'shrink-0 bg-border',
        (local.orientation ?? 'horizontal') === 'vertical' ? 'h-full w-px' : 'h-px w-full',
        local.class,
      )}
      {...rest}
    />
  );
}
