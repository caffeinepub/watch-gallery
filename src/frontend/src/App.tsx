import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import HomePage from './pages/HomePage';
import WatchDetailPage from './pages/WatchDetailPage';
import AddWatchPage from './pages/AddWatchPage';
import Layout from './components/Layout';

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const watchDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/watch/$id',
  component: WatchDetailPage,
});

const addWatchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/add-watch',
  component: AddWatchPage,
});

const routeTree = rootRoute.addChildren([indexRoute, watchDetailRoute, addWatchRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
