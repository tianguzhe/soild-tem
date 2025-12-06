/* @refresh reload */
import { RouterProvider, createRouter } from "@tanstack/solid-router";
import { render } from "solid-js/web";
import "./index.css";

import { routeTree } from "./routeTree.gen";

// Create a new router instance
const router = createRouter({ routeTree });

// Register the router instance for type safety
declare module "@tanstack/solid-router" {
  interface Register {
    router: typeof router;
  }
}

const root = document.getElementById("root");

render(() => <RouterProvider router={router} />, root!);
