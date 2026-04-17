import { Auth0Provider } from "@auth0/auth0-react";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
  type RouteObject,
} from "react-router-dom";
import type { ErrorInfo } from "react";
import PrivateRoute from "./PrivateRoute";
import AdminLayout from "@/components/AdminLayout";
import { CustomersPage } from "@/features";
import LoginPage from "@/features/auth/LoginPage";
import InvoicesPage from "@/features/invoices/InvoicesPage";
import { Dashboard } from "@/features/Dashboard";
import { ErrorBoundary } from "@/components/error/ErrorBoundary";
import { RouteErrorBoundary } from "@/components/error/RouteErrorBoundary";
import { RouterErrorPage, InlineRouteError } from "@/components/error/RouterErrorPage";
import { auth0Config } from "@/types";
import { useAxiosAuth } from "@/services/useAxiosAuth";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <LoginPage />,
    errorElement: <RouterErrorPage />,
  },
  {
    // Shell route — renders the authenticated layout with sidebar
    element: (
      <PrivateRoute>
        <AdminLayout />
      </PrivateRoute>
    ),
    // Catches router-level errors (thrown loaders, actions, etc.) inside the shell
    errorElement: <InlineRouteError />,
    children: [
      {
        path: "dashboard",
        element: (
          <RouteErrorBoundary routeName="Dashboard">
            <Dashboard />
          </RouteErrorBoundary>
        ),
      },
      {
        path: "customers",
        element: (
          <RouteErrorBoundary routeName="Clients">
            <CustomersPage />
          </RouteErrorBoundary>
        ),
      },
      {
        path: "invoices",
        element: (
          <RouteErrorBoundary routeName="Invoices">
            <InvoicesPage />
          </RouteErrorBoundary>
        ),
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
    errorElement: <RouterErrorPage />,
  },
];

const router = createBrowserRouter(routes);

const handleError = (error: Error, errorInfo: ErrorInfo) => {
  console.error("App-level error:", error, errorInfo);
};

const App: React.FC = () => {
  return (
    <Auth0Provider
      cacheLocation="memory"
      useRefreshTokens={true}
      domain={auth0Config.domain}
      clientId={auth0Config.clientId}
      authorizationParams={auth0Config.authorizationParams}
    >
      {/* Outermost safety net — catches anything that escapes the router */}
      <ErrorBoundary onError={handleError}>
        <AppInner />
      </ErrorBoundary>
    </Auth0Provider>
  );
};

// Child of Auth0Provider so useAuth0() works inside
const AppInner: React.FC = () => {
  useAxiosAuth();
  return <RouterProvider router={router} />;
};

export default App;
