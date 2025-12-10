import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Callback = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading } = useAuth();
  const [processingTime, setProcessingTime] = useState(0);

  useEffect(() => {
    // Give Keycloak some time to process the callback
    const timer = setInterval(() => {
      setProcessingTime(prev => prev + 500);
    }, 500);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Wait for authentication to complete, then redirect to home
    if (!isLoading && processingTime >= 1000) { // Wait at least 1 second
      if (isAuthenticated) {
        // Successful authentication - redirect to home with success indication
        navigate('/?auth=success', { replace: true });
      } else if (processingTime >= 5000) { // Only fail after 5 seconds
        // Authentication failed - redirect to home with error indication
        navigate('/?auth=failed', { replace: true });
      }
    }
  }, [isAuthenticated, isLoading, processingTime, navigate]);

  return (
    <div className="page">
      <div className="container">
        <div className="loading-container">
          <div className="loading-spinner">
            Processing authentication...
          </div>
        </div>
      </div>
    </div>
  );
};

export default Callback;
