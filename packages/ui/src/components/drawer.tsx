import { splitProps, type JSX, type Component } from 'solid-js';
import * as DrawerPrimitive from '@corvu/drawer';
import { cn } from '@erp/ui/lib/cn';

/* --------------------------------------------
 * Root & Basic Components
 * ------------------------------------------ */
const Drawer = DrawerPrimitive.Root || DrawerPrimitive;
const DrawerTrigger = DrawerPrimitive.Trigger;
const DrawerPortal = DrawerPrimitive.Portal;
const DrawerClose = DrawerPrimitive.Close;

/* --------------------------------------------
 * Types
 * ------------------------------------------ */
type DrawerOverlayProps = {
  class?: string;
} & JSX.HTMLAttributes<HTMLDivElement>;

type DrawerContentProps = {
  class?: string;
  children?: JSX.Element;
} & JSX.HTMLAttributes<HTMLDivElement>;

/* --------------------------------------------
 * Overlay Component
 * ------------------------------------------ */
const DrawerOverlay: Component<DrawerOverlayProps> = (props) => {
  const [local, rest] = splitProps(props, ['class']);
  const drawerContext = DrawerPrimitive.useContext();

  return (
    <DrawerPrimitive.Overlay
      class={cn(
        'fixed inset-0 z-50 data-transitioning:transition-colors data-transitioning:duration-300',
        local.class,
      )}
      style={{
        'background-color': `rgb(0 0 0 / ${0.8 * drawerContext.openPercentage()})`,
      }}
      {...rest}
    />
  );
};

/* --------------------------------------------
 * Content Component
 * ------------------------------------------ */
const DrawerContent: Component<DrawerContentProps> = (props) => {
  const [local, rest] = splitProps(props, ['class', 'children']);

  return (
    <DrawerPortal>
      <DrawerOverlay />
      <DrawerPrimitive.Content
        class={cn(
          'fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[10px] border bg-background after:absolute after:inset-x-0 after:top-full after:h-1/2 after:bg-inherit data-transitioning:transition-transform data-transitioning:duration-300 md:select-none',
          local.class,
        )}
        {...rest}
      >
        <div class="mx-auto mt-4 h-2 w-[100px] rounded-full bg-muted" />
        {local.children}
      </DrawerPrimitive.Content>
    </DrawerPortal>
  );
};

/* --------------------------------------------
 * Header Component
 * ------------------------------------------ */
const DrawerHeader: Component<JSX.HTMLAttributes<HTMLDivElement>> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return <div class={cn('grid gap-1.5 p-4 text-center sm:text-left', local.class)} {...rest} />;
};

/* --------------------------------------------
 * Footer Component
 * ------------------------------------------ */
const DrawerFooter: Component<JSX.HTMLAttributes<HTMLDivElement>> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return <div class={cn('mt-auto flex flex-col gap-2 p-4', local.class)} {...rest} />;
};

/* --------------------------------------------
 * Title Component
 * ------------------------------------------ */
type DrawerTitleProps = {
  class?: string;
} & JSX.HTMLAttributes<HTMLDivElement>;

const DrawerTitle: Component<DrawerTitleProps> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return (
    <DrawerPrimitive.Label
      class={cn('text-lg font-semibold leading-none tracking-tight', local.class)}
      {...rest}
    />
  );
};

/* --------------------------------------------
 * Description Component
 * ------------------------------------------ */
type DrawerDescriptionProps = {
  class?: string;
} & JSX.HTMLAttributes<HTMLDivElement>;

const DrawerDescription: Component<DrawerDescriptionProps> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return (
    <DrawerPrimitive.Description
      class={cn('text-sm text-muted-foreground', local.class)}
      {...rest}
    />
  );
};

/* --------------------------------------------
 * Exports
 * ------------------------------------------ */
export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
};
