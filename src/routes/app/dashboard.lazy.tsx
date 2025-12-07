import { createLazyFileRoute, useNavigate } from '@tanstack/solid-router';

export const Route = createLazyFileRoute('/app/dashboard')({
  component: RouteComponent
});

function RouteComponent() {
  return <div>Hello "/app/dashboard"!</div>;
}
