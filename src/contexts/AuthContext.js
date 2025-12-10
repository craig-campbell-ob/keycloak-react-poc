import React, { createContext, useContext, useState, useEffect } from 'react';
import keycloak from '../keycloak';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const initKeycloak = async () => {
      // Prevent double initialization in React StrictMode
      if (initialized || keycloak.didInitialize) {
        console.log('Keycloak already initialized, skipping...');
        setIsLoading(false);
        return;
      }

      try {
        console.log('Initializing Keycloak with config:', {
          url: process.env.REACT_APP_KEYCLOAK_URL || 'http://localhost:8080',
          realm: process.env.REACT_APP_KEYCLOAK_REALM || 'master',
          clientId: process.env.REACT_APP_KEYCLOAK_CLIENT_ID || 'react-app',
        });

        setInitialized(true);

        const authenticated = await keycloak.init({
          checkLoginIframe: false,
          pkceMethod: 'S256',
        });

        console.log('Keycloak initialization result:', authenticated);
        setIsAuthenticated(authenticated);
        
        if (authenticated) {
          console.log('User authenticated, token:', keycloak.tokenParsed);
          setUser(keycloak.tokenParsed);
          setToken(keycloak.token);
          
          // Set up token refresh
          keycloak.onTokenExpired = () => {
            keycloak.updateToken(30).then((refreshed) => {
              if (refreshed) {
                setToken(keycloak.token);
              }
            }).catch(() => {
              console.log('Failed to refresh token');
              logout();
            });
          };
        }
      } catch (error) {
        console.error('Keycloak initialization failed:', error);
        console.error('Error details:', {
          message: error.message,
          stack: error.stack,
          keycloakError: error.error,
          keycloakErrorDescription: error.error_description
        });
      } finally {
        setIsLoading(false);
      }
    };

    initKeycloak();
  }, [initialized]);

  const login = () => {
    try {
      console.log('Attempting login with Keycloak...');
      console.log('Keycloak instance:', keycloak);
      console.log('Keycloak authenticated:', keycloak.authenticated);
      console.log('Keycloak ready:', keycloak.didInitialize);
      
      if (!keycloak.didInitialize) {
        console.error('Keycloak not initialized yet');
        return;
      }
      
      const loginOptions = {
        redirectUri: window.location.origin + '/callback'
      };
      console.log('Login options:', loginOptions);
      
      keycloak.login(loginOptions).catch(error => {
        console.error('Login promise rejected:', error);
      });
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  const logout = () => {
    try {
      keycloak.logout({
        redirectUri: window.location.origin + '/logout'
      }).catch(error => {
        console.error('Logout failed:', error);
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const register = () => {
    keycloak.register();
  };

  const value = {
    isAuthenticated,
    isLoading,
    user,
    token,
    login,
    logout,
    register,
    keycloak,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
