import { createLazyFileRoute } from '@tanstack/solid-router';

export const Route = createLazyFileRoute('/app/')({
  component: RouteComponent
});

function RouteComponent() {
  return <div>Hello "/app/"!</div>;
}
