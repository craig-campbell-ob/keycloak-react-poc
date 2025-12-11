import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSearchParams } from 'react-router-dom';
import { testKeycloakConnection } from '../utils/keycloakTest';
import axios from 'axios';
import keycloak from "../keycloak";

const Home = () => {
  const { isAuthenticated, user, login } = useAuth();
  const [searchParams] = useSearchParams();
  const [authMessage, setAuthMessage] = useState('');
  const [messageType, setMessageType] = useState('error');
  const [connectionTest, setConnectionTest] = useState(null);
  const [backendData, setBackendData] = useState('');

  useEffect(() => {
    const authStatus = searchParams.get('auth');
    if (authStatus === 'failed') {
      setAuthMessage('Authentication failed. Please try again.');
      setMessageType('error');
      // Clear the message after 5 seconds
      setTimeout(() => setAuthMessage(''), 5000);
    } else if (authStatus === 'success') {
      setAuthMessage('Successfully logged in!');
      setMessageType('success');
      // Clear the message after 3 seconds
      setTimeout(() => setAuthMessage(''), 3000);
    }
  }, [searchParams]);

  const handleConnectionTest = async () => {
    setConnectionTest({ testing: true });
    const result = await testKeycloakConnection();
    setConnectionTest(result);
  };

 const fetchBackendData = async()  =>{
    try {
      const response = await axios.get('http://localhost:8080/secure-rest/api/protected', { headers: { 'Authorization': ' Bearer ' + keycloak.token } });
      console.log(response.data);
      setBackendData(response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <h1>Welcome to Keycloak React POC</h1>
        
        {authMessage && (
          <div className={`auth-message ${messageType}`}>
            {authMessage}
          </div>
        )}
        
        {isAuthenticated ? (
          <div className="authenticated-content">
            <div className="welcome-card">
              <h2>Hello, {user?.preferred_username || user?.name}!</h2>
              <p>You are successfully authenticated with Keycloak.</p>
              
              <div className="user-details">
                <h3>User Information:</h3>
                <ul>
                  <li><strong>Username:</strong> {user?.preferred_username}</li>
                  <li><strong>Email:</strong> {user?.email}</li>
                  <li><strong>First Name:</strong> {user?.given_name}</li>
                  <li><strong>Last Name:</strong> {user?.family_name}</li>
                  <li><strong>Realm:</strong> {user?.iss?.split('/').pop()}</li>
                </ul>
              </div>
                <div className="button-group">
                    <button onClick={fetchBackendData} className="test-button">
                        Access REST API
                    </button>
                </div>
                <div className="user-details">
                    <h3>REST API Response:</h3>
                    <ul>
                        <li><strong>JTI:</strong> {backendData.jti}</li>
                    </ul>
                </div>
            </div>

          </div>

        ) : (
          <div className="unauthenticated-content">
            <div className="intro-card">
              <h2>Keycloak Integration Demo</h2>
              <p>
                This is a proof of concept demonstrating React integration with Keycloak 
                for authentication and authorization.
              </p>
              
              <div className="features">
                <h3>Features:</h3>
                <ul>
                  <li>Single Sign-On (SSO) authentication</li>
                  <li>Protected routes</li>
                  <li>User profile management</li>
                  <li>Token-based security</li>
                  <li>Automatic token refresh</li>
                </ul>
              </div>
              
              <div className="button-group">
                <button onClick={login} className="cta-button">
                  Get Started - Login with Keycloak
                </button>
                <button onClick={handleConnectionTest} className="test-button">
                  Test Keycloak Connection
                </button>
              </div>
            </div>
            
            {connectionTest && (
              <div className="connection-test-card">
                <h3>Connection Test Results</h3>
                {connectionTest.testing ? (
                  <div className="loading-container">
                    <div className="loading-spinner">Testing connection...</div>
                  </div>
                ) : connectionTest.success ? (
                  <div className="auth-message success">
                    ✅ {connectionTest.message}
                  </div>
                ) : (
                  <div className="auth-message error">
                    ❌ {connectionTest.error}
                    <br />
                    <strong>Suggestion:</strong> {connectionTest.suggestion}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
