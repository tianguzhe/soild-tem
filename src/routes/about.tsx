import { createFileRoute } from "@tanstack/solid-router";
import MyCon from "@/MyComponent";

export const Route = createFileRoute("/about")({
  component: About,
});

function About() {
  return (
    <>
      <div class="p-2 text-[#FF000F]">Hello from About!</div>
      <MyCon />
    </>
  );
}
