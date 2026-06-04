import { Skeleton } from "@/components/ui/skeleton";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const SleepPage = lazy(() => import("@/pages/SleepPage"));
const SoundscapesPage = lazy(() => import("@/pages/SoundscapesPage"));
const WakePage = lazy(() => import("@/pages/WakePage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const StatisticsPage = lazy(() => import("@/pages/StatisticsPage"));
const SensorPage = lazy(() => import("@/pages/SensorPage"));

function PageLoader() {
  return (
    <div className="flex flex-col gap-4 p-6 pt-8">
      <Skeleton className="h-8 w-48 bg-primary/10" />
      <Skeleton className="h-48 w-full bg-primary/5 rounded-2xl" />
      <Skeleton className="h-24 w-full bg-primary/5 rounded-2xl" />
      <Skeleton className="h-24 w-full bg-primary/5 rounded-2xl" />
    </div>
  );
}

const rootRoute = createRootRoute();

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/sleep" });
  },
  component: () => null,
});

const sleepRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sleep",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SleepPage />
    </Suspense>
  ),
});

const soundscapesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/soundscapes",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SoundscapesPage />
    </Suspense>
  ),
});

const wakeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/wake",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <WakePage />
    </Suspense>
  ),
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AboutPage />
    </Suspense>
  ),
});

const statisticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/statistics",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <StatisticsPage />
    </Suspense>
  ),
});

const sensorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sensor",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SensorPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  sleepRoute,
  soundscapesRoute,
  wakeRoute,
  aboutRoute,
  statisticsRoute,
  sensorRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
