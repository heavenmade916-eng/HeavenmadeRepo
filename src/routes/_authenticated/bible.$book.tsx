import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/bible/$book")({
  component: BookLayout,
});

function BookLayout() {
  return <Outlet />;
}
