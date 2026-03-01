import { Auth0Provider } from "@auth0/auth0-react";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
  type RouteObject,
} from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import AdminLayout from "@/components/AdminLayout";
import { CustomersPage } from "@/features";
import LoginPage from "@/features/auth/LoginPage";
import InvoicesPage from "@/features/invoices/InvoicesPage";
import { Dashboard } from "@/features/Dashboard";
import type { ErrorInfo } from "react";
import { ErrorBoundary } from "@/components/error/ErrorBoundary";
import { RouteErrorBoundary } from "@/components/error/RouteErrorBoundary";
import { auth0Config } from "@/types";
import { useAxiosAuth } from "@/services/useAxiosAuth";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    element: (
      <PrivateRoute>
        <AdminLayout />
      </PrivateRoute>
    ),
    children: [
      { path: "dashboard", element: <Dashboard /> },
      {
        path: "customers",
        element: (
          <RouteErrorBoundary>
            <CustomersPage />
          </RouteErrorBoundary>
        ),
      },
      { path: "invoices", element: <InvoicesPage /> },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
];

const router = createBrowserRouter(routes);

const handleError = (error: Error, errorInfo: ErrorInfo) => {
  // Log to your error reporting service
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
      <ErrorBoundary onError={handleError}>
        <AppInner />
      </ErrorBoundary>
    </Auth0Provider>
  );
};

// This component is a CHILD of Auth0Provider, so useAuth0() works here
const AppInner: React.FC = () => {
  useAxiosAuth();
  return <RouterProvider router={router} />;
};

export default App;
