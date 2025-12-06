import { createFileRoute, Outlet } from '@tanstack/solid-router';
import { createSignal } from 'solid-js';
import viteLogo from '/vite.svg';

export const Route = createFileRoute('/app')({
  component: App
});

function App() {
  const [count, setCount] = createSignal(0);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} class="logo" alt="Vite logo" />
        </a>
      </div>
      <h1>Vite + Solid</h1>
      <div class="flex min-h-svh flex-col items-center justify-center">
        <button onClick={() => setCount(count => count + 1)}>
          count is {count()}
        </button>
        <p>
          <Outlet />
        </p>
      </div>
    </>
  );
}

export default App;
