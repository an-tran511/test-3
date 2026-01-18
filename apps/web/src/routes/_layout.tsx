import { createFileRoute, Outlet } from '@tanstack/solid-router';
import { SidebarProvider, Sidebar, SidebarInset } from '@erp/ui';
export const Route = createFileRoute('/_layout')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SidebarProvider>
      <Sidebar>Hello "/_layout"!</Sidebar>
      <SidebarInset>
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
}
