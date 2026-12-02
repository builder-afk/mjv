import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

function RoutePendingSkeleton() {
  return (
    <div className="container-tight py-16 space-y-8 animate-pulse" aria-hidden="true">
      <div className="h-4 w-36 rounded bg-neutral-200" />
      <div className="h-12 w-3/4 max-w-xl rounded-xl bg-neutral-200" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-64 rounded-2xl bg-neutral-100" />
        ))}
      </div>
    </div>
  );
}

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultPendingComponent: RoutePendingSkeleton,
  });

  return router;
};
