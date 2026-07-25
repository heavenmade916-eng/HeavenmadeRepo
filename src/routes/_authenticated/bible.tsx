import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/bible")({
  component: BibleLayout,
});

function BibleLayout() {
  return <Outlet />;
}
