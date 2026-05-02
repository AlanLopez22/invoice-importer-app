import { useAuth0 } from "@auth0/auth0-react";
import { Navigate } from "react-router-dom";

const LoginPage = () => {
  const { loginWithRedirect, isAuthenticated, isLoading } = useAuth0();

  if (isLoading) return <div>Loading...</div>;
  if (isAuthenticated) return <Navigate to="/dashboard" />;
  
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 bg-gray-50 dark:bg-gray-900">
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Invoice Manager</h1>
      <button
        onClick={() => loginWithRedirect()}
        className="px-4 py-2 bg-[#c41010] text-white rounded hover:bg-[#a30d0d]"
      >
        Login with Auth0
      </button>
    </div>
  );
};

export default LoginPage;