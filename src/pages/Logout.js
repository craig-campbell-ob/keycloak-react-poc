import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Small delay to show logout message, then redirect to home
    const timer = setTimeout(() => {
      navigate('/', { replace: true });
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="page">
      <div className="container">
        <div className="auth-required">
          <h2>Logged Out Successfully</h2>
          <p>You have been successfully logged out of the application.</p>
          <p>Redirecting to home page...</p>
          <div className="loading-container">
            <div className="loading-spinner">
              Redirecting...
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logout;
