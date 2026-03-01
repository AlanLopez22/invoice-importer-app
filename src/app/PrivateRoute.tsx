import { SkeletonLoader } from "@/components/ui/SkeletonLoader";
import { authService } from "@/services";
import { useAppStore } from "@/store";
import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, type ReactNode } from "react";

interface PrivateRouteProps {
  children: ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const { isAuthenticated, isLoading, user, getAccessTokenSilently, loginWithRedirect } = useAuth0();
  const { setUser } = useAppStore();
  
  useEffect(() => {
    const handleAuth = async () => {
      if (isAuthenticated && user) {
        // Get the access token
        const token = await getAccessTokenSilently();

        if (token) {
          authService.setToken(token);
        }

        // Set user in store
        setUser({
          id: user.sub || '',
          name: user.name || '',
          email: user.email || ''
        });
      } else {
        setUser(null);
        authService.removeToken();
      }
    };

    handleAuth();
  }, [isAuthenticated, user, getAccessTokenSilently, setUser]);
    
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="w-96">
          <SkeletonLoader />
        </div>
      </div>
    );
  }
  if (!isAuthenticated) {
    loginWithRedirect();
    return null;
  }

  return children;
};

export default PrivateRoute;