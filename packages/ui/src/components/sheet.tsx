import { splitProps, type JSX, type Component } from 'solid-js';
import * as Dialog from '@corvu/dialog';
import { cva } from 'class-variance-authority';
import { cn } from '@erp/ui/lib/cn';

/* --------------------------------------------
 * Root & Basic Components
 * ------------------------------------------ */
const Sheet = Dialog.Root;
const SheetTrigger = Dialog.Trigger;
const SheetClose = Dialog.Close;

/* --------------------------------------------
 * Portal Variants
 * ------------------------------------------ */
const portalVariants = cva('fixed inset-0 z-50 flex', {
  variants: {
    position: {
      top: 'items-start',
      bottom: 'items-end',
      left: 'justify-start',
      right: 'justify-end',
    },
  },
  defaultVariants: {
    position: 'right',
  },
});

/* --------------------------------------------
 * Types
 * ------------------------------------------ */
type PortalProps = {
  position?: 'top' | 'bottom' | 'left' | 'right';
  children?: JSX.Element;
};

type SheetOverlayProps = {
  class?: string;
} & JSX.HTMLAttributes<HTMLDivElement>;

type SheetContentProps = {
  position?: 'top' | 'bottom' | 'left' | 'right';
  class?: string;
  children?: JSX.Element;
} & JSX.HTMLAttributes<HTMLDivElement>;

/* --------------------------------------------
 * Portal Component
 * ------------------------------------------ */
const SheetPortal: Component<PortalProps> = (props) => {
  const [local] = splitProps(props, ['position', 'children']);

  return (
    <Dialog.Portal>
      <div class={portalVariants({ position: local.position })}>{local.children}</div>
    </Dialog.Portal>
  );
};

/* --------------------------------------------
 * Overlay Component
 * ------------------------------------------ */
const SheetOverlay: Component<SheetOverlayProps> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return (
    <Dialog.Overlay
      class={cn(
        'fixed inset-0 z-50 bg-black/80 data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0',
        local.class,
      )}
      {...rest}
    />
  );
};

/* --------------------------------------------
 * Sheet Variants
 * ------------------------------------------ */
const sheetVariants = cva(
  'fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-closed:duration-300 data-open:duration-500 data-open:animate-in data-closed:animate-out',
  {
    variants: {
      position: {
        top: 'inset-x-0 top-0 border-b data-closed:slide-out-to-top data-open:slide-in-from-top',
        bottom:
          'inset-x-0 bottom-0 border-t data-closed:slide-out-to-bottom data-open:slide-in-from-bottom',
        left: 'inset-y-0 left-0 h-full w-3/4 border-r data-closed:slide-out-to-left data-open:slide-in-from-left sm:max-w-sm',
        right:
          'inset-y-0 right-0 h-full w-3/4 border-l data-closed:slide-out-to-right data-open:slide-in-from-right sm:max-w-sm',
      },
    },
    defaultVariants: {
      position: 'right',
    },
  },
);

/* --------------------------------------------
 * Content Component
 * ------------------------------------------ */
const SheetContent: Component<SheetContentProps> = (props) => {
  const [local, rest] = splitProps(props, ['position', 'class', 'children']);

  return (
    <SheetPortal position={local.position}>
      <SheetOverlay />
      <Dialog.Content
        class={cn(
          sheetVariants({ position: local.position }),
          'max-h-screen overflow-y-auto',
          local.class,
        )}
        {...rest}
      >
        {local.children}
        <SheetClose class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4"
          >
            <path d="M18 6l-12 12" />
            <path d="M6 6l12 12" />
          </svg>
          <span class="sr-only">Close</span>
        </SheetClose>
      </Dialog.Content>
    </SheetPortal>
  );
};

/* --------------------------------------------
 * Header Component
 * ------------------------------------------ */
const SheetHeader: Component<JSX.HTMLAttributes<HTMLDivElement>> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return (
    <div class={cn('flex flex-col space-y-2 text-center sm:text-left', local.class)} {...rest} />
  );
};

/* --------------------------------------------
 * Footer Component
 * ------------------------------------------ */
const SheetFooter: Component<JSX.HTMLAttributes<HTMLDivElement>> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return (
    <div
      class={cn('flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2', local.class)}
      {...rest}
    />
  );
};

/* --------------------------------------------
 * Title Component
 * ------------------------------------------ */
type SheetTitleProps = {
  class?: string;
} & JSX.HTMLAttributes<HTMLHeadingElement>;

const SheetTitle: Component<SheetTitleProps> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return (
    <Dialog.Label class={cn('text-lg font-semibold text-foreground', local.class)} {...rest} />
  );
};

/* --------------------------------------------
 * Description Component
 * ------------------------------------------ */
type SheetDescriptionProps = {
  class?: string;
} & JSX.HTMLAttributes<HTMLParagraphElement>;

const SheetDescription: Component<SheetDescriptionProps> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return <Dialog.Description class={cn('text-sm text-muted-foreground', local.class)} {...rest} />;
};

/* --------------------------------------------
 * Exports
 * ------------------------------------------ */
export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
