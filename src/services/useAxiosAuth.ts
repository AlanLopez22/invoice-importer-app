// ============================================================================
// Hook to connect Auth0's getAccessTokenSilently to the Axios instance.
// Call this once in your App component.
// ============================================================================

import { useEffect, useRef } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { setTokenGetter, setUnauthorizedHandler } from "./api";

export function useAxiosAuth() {
  const { getAccessTokenSilently, loginWithRedirect } = useAuth0();
  const initialized = useRef(false);

  // Set the token getter immediately (not inside useEffect) to avoid
  // race conditions where an API call fires before the effect runs.
  if (!initialized.current) {
    setTokenGetter(getAccessTokenSilently);
    initialized.current = true;
  }

  useEffect(() => {
    // On 401, force a re-login
    setUnauthorizedHandler(() => {
      loginWithRedirect();
    });
  }, [loginWithRedirect]);
}
