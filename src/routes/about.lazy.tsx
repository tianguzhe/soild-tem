import MyCon from '@/MyComponent';
import { createLazyFileRoute } from '@tanstack/solid-router';

export const Route = createLazyFileRoute('/about')({
  component: About
});

function About() {
  return (
    <>
      <div class="p-2 text-[#FF000F]">Hello from About!</div>
      <MyCon />
    </>
  );
}
