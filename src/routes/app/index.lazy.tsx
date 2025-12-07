import { createLazyFileRoute, useNavigate } from '@tanstack/solid-router';

export const Route = createLazyFileRoute('/app/')({
  component: RouteComponent
});

function RouteComponent() {
  const navigate = useNavigate();

  const handleTimeClick = () => {
    navigate({ to: '/app/dashboard' });
  };

  return (
    <div onClick={handleTimeClick} style={{ cursor: 'pointer' }}>
      Hello "/app/"!
    </div>
  );
}
