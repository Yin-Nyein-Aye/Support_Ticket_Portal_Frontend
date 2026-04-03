import { createBrowserRouter } from "react-router";
import Layout from "../pages/Layout";
import Spinner from "../components/Spinner";
import { lazy, Suspense } from "react";
import ErrorBoundaries from "../components/ErrorBoundaries";
import ErrorPage from "../pages/ErrorPage";

const AuthPortal      = lazy(() => import("../pages/AuthPortal"));
const AgentDashboard  = lazy(() => import("../pages/AgentDashboard"));
const ClientDashboard = lazy(() => import("../pages/ClientDashboard"));
const VerifyEmail     = lazy(() => import("../components/auth/VerifyEmail"));

const withSuspense = (Component) => (
  <ErrorBoundaries>
    <Suspense fallback={<Spinner />}>
      <Component />
    </Suspense>
  </ErrorBoundaries>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: withSuspense(AuthPortal),
      },
      {
        path: "/verify-email",
        element: withSuspense(VerifyEmail),
      },
      {
        path: "/client-dashboard",
        element: withSuspense(ClientDashboard),
      },
      {
        path: "/agent-dashboard",
        element: withSuspense(AgentDashboard),
      },
    ],
  },
]);

export default router;