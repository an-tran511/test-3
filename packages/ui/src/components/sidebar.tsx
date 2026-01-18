import {
  createContext,
  createSignal,
  mergeProps,
  splitProps,
  useContext,
  type Accessor,
  type Component,
  type JSX,
} from 'solid-js';
import { Match, Switch } from 'solid-js';
import { cn } from '@erp/ui/lib/cn';
import { Separator } from './separator';
import { DrawerContent } from './drawer';
import * as DrawerPrimitive from '@corvu/drawer';
import useIsMobile from '@erp/ui/lib/useIsMobile';

/* --------------------------------------------
 * Constants
 * ------------------------------------------ */
const SIDEBAR_WIDTH = '14rem';

/* --------------------------------------------
 * Types
 * ------------------------------------------ */
type SidebarContext = {
  openMobile: Accessor<boolean>;
  setOpenMobile: (open: boolean) => void;
  isMobile: Accessor<boolean>;
  toggleSidebar: () => void;
};

/* --------------------------------------------
 * Context
 * ------------------------------------------ */
const SidebarContext = createContext<SidebarContext | null>(null);

function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
}

export { useSidebar };

/* --------------------------------------------
 * Mobile Detection Hook
 * ------------------------------------------ */

/* --------------------------------------------
 * Provider Component
 * ------------------------------------------ */
type SidebarProviderProps = {
  class?: string;
  style?: JSX.CSSProperties;
  children?: JSX.Element;
};

export const SidebarProvider: Component<SidebarProviderProps> = (rawProps) => {
  const [local, others] = splitProps(rawProps, ['class', 'style', 'children']);

  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = createSignal(false);

  const toggleSidebar = () => {
    if (isMobile()) {
      setOpenMobile((open) => !open);
    }
  };

  const contextValue: SidebarContext = {
    isMobile,
    openMobile,
    setOpenMobile,
    toggleSidebar,
  };

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        style={{
          '--sidebar-width': SIDEBAR_WIDTH,
          ...local.style,
        }}
        class={cn(
          'group/sidebar-wrapper flex min-h-svh w-full text-sidebar-foreground',
          local.class,
        )}
        {...others}
      >
        {local.children}
      </div>
    </SidebarContext.Provider>
  );
};

/* --------------------------------------------
 * Sidebar Component
 * ------------------------------------------ */
type SidebarProps = {
  side?: 'left' | 'right';
  class?: string;
  children?: JSX.Element;
} & JSX.HTMLAttributes<HTMLDivElement>;

export const Sidebar: Component<SidebarProps> = (rawProps) => {
  const props = mergeProps({ side: 'left' }, rawProps);
  const [local, others] = splitProps(props, ['side', 'class', 'children']);

  const { isMobile, openMobile, setOpenMobile } = useSidebar();

  return (
    <Switch>
      <Match when={isMobile()}>
        <DrawerPrimitive.Root open={openMobile()} onOpenChange={setOpenMobile}>
          <DrawerContent
            data-sidebar="sidebar"
            data-mobile="true"
            class={cn('bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden', local.class)}
            style={{
              '--sidebar-width': SIDEBAR_WIDTH,
              width: `var(--sidebar-width)`,
            }}
          >
            <div class="flex size-full flex-col">{local.children}</div>
          </DrawerContent>
        </DrawerPrimitive.Root>
      </Match>
      <Match when={!isMobile()}>
        <div
          class={cn(
            'fixed inset-y-0 z-10 hidden h-svh md:flex flex-col bg-sidebar',
            local.side === 'left'
              ? 'left-0 border-r border-sidebar-border'
              : 'right-0 border-l border-sidebar-border',
            local.class,
          )}
          style={{
            '--sidebar-width': SIDEBAR_WIDTH,
            width: `var(--sidebar-width)`,
          }}
          {...others}
        >
          {local.children}
        </div>
        {/* Spacer for desktop */}
        <div
          class={cn('hidden md:block', local.side === 'left' ? '' : '')}
          style={{
            '--sidebar-width': SIDEBAR_WIDTH,
            width: `var(--sidebar-width)`,
          }}
        />
      </Match>
    </Switch>
  );
};

/* --------------------------------------------
 * Sidebar Trigger Component
 * ------------------------------------------ */
type SidebarTriggerProps = {
  class?: string;
} & JSX.ButtonHTMLAttributes<HTMLButtonElement>;

export const SidebarTrigger: Component<SidebarTriggerProps> = (rawProps) => {
  const [local, others] = splitProps(rawProps, ['class']);
  const { toggleSidebar } = useSidebar();

  return (
    <button
      data-sidebar="trigger"
      type="button"
      class={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer hover:bg-accent hover:text-accent-foreground size-7',
        local.class,
      )}
      onClick={() => toggleSidebar()}
      {...others}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-4"
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M9 3v18" />
      </svg>
      <span class="sr-only">Toggle Sidebar</span>
    </button>
  );
};

/* --------------------------------------------
 * Sidebar Inset Component
 * ------------------------------------------ */
type SidebarInsetProps = {
  class?: string;
} & JSX.HTMLAttributes<HTMLElement>;

export const SidebarInset: Component<SidebarInsetProps> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return (
    <main
      class={cn('relative flex min-h-svh flex-1 flex-col bg-background', local.class)}
      {...rest}
    />
  );
};

/* --------------------------------------------
 * Sidebar Header Component
 * ------------------------------------------ */
type SidebarHeaderProps = {
  class?: string;
} & JSX.HTMLAttributes<HTMLDivElement>;

export const SidebarHeader: Component<SidebarHeaderProps> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return <div data-sidebar="header" class={cn('flex flex-col gap-2 p-2', local.class)} {...rest} />;
};

/* --------------------------------------------
 * Sidebar Footer Component
 * ------------------------------------------ */
type SidebarFooterProps = {
  class?: string;
} & JSX.HTMLAttributes<HTMLDivElement>;

export const SidebarFooter: Component<SidebarFooterProps> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return <div data-sidebar="footer" class={cn('flex flex-col gap-2 p-2', local.class)} {...rest} />;
};

/* --------------------------------------------
 * Sidebar Content Component
 * ------------------------------------------ */
type SidebarContentProps = {
  class?: string;
} & JSX.HTMLAttributes<HTMLDivElement>;

export const SidebarContent: Component<SidebarContentProps> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return (
    <div
      data-sidebar="content"
      class={cn('flex min-h-0 flex-1 flex-col gap-2 overflow-auto', local.class)}
      {...rest}
    />
  );
};

/* --------------------------------------------
 * Sidebar Separator Component
 * ------------------------------------------ */
type SidebarSeparatorProps = {
  class?: string;
} & JSX.HTMLAttributes<HTMLHRElement>;

export const SidebarSeparator: Component<SidebarSeparatorProps> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return (
    <Separator
      data-sidebar="separator"
      class={cn('mx-2 w-auto bg-sidebar-border', local.class)}
      {...rest}
    />
  );
};

/* --------------------------------------------
 * Exports
 * ------------------------------------------ */
