import { createFileRoute } from '@tanstack/solid-router';
import { Button } from '@erp/ui';

export const Route = createFileRoute('/_layout/')({
  component: Home,
});

function Home() {
  return (
    <div class="p-2">
      <h3>Welcome Home!</h3>
      <Button>Click me</Button>
    </div>
  );
}
