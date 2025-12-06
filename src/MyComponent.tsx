import { children } from "solid-js";

export default function MyComponent(props: any) {
  const safeChildren = children(() => props.children);

  return (
    <div
      style={{
        color: "red",
        "font-weight": 800,
        "font-size": "2rem",
      }}
    >
      Hello World
      {safeChildren()}
    </div>
  );
}
