import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const Profile = () => {
  const { user, token, keycloak } = useAuth();

  const handleAccountManagement = () => {
    keycloak.accountManagement();
  };

  return (
    <div className="page">
      <div className="container">
        <h1>User Profile</h1>
        
        <div className="profile-content">
          <div className="profile-card">
            <h2>Personal Information</h2>
            <div className="profile-details">
              <div className="detail-row">
                <label>Username:</label>
                <span>{user?.preferred_username || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <label>Email:</label>
                <span>{user?.email || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <label>First Name:</label>
                <span>{user?.given_name || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <label>Last Name:</label>
                <span>{user?.family_name || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <label>Full Name:</label>
                <span>{user?.name || 'N/A'}</span>
              </div>
            </div>
          </div>

          <div className="token-card">
            <h2>Authentication Details</h2>
            <div className="profile-details">
              <div className="detail-row">
                <label>Subject ID:</label>
                <span>{user?.sub || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <label>Realm:</label>
                <span>{user?.iss?.split('/').pop() || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <label>Session State:</label>
                <span>{user?.session_state || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <label>Token Issued At:</label>
                <span>{user?.iat ? new Date(user.iat * 1000).toLocaleString() : 'N/A'}</span>
              </div>
              <div className="detail-row">
                <label>Token Expires At:</label>
                <span>{user?.exp ? new Date(user.exp * 1000).toLocaleString() : 'N/A'}</span>
              </div>
            </div>
          </div>

          <div className="roles-card">
            <h2>Roles & Permissions</h2>
            <div className="profile-details">
              <div className="detail-row">
                <label>Realm Roles:</label>
                <span>
                  {user?.realm_access?.roles ? 
                    user.realm_access.roles.join(', ') : 'None'}
                </span>
              </div>
              <div className="detail-row">
                <label>Resource Access:</label>
                <span>
                  {user?.resource_access ? 
                    Object.keys(user.resource_access).join(', ') : 'None'}
                </span>
              </div>
            </div>
          </div>

          <div className="actions-card">
            <h2>Account Management</h2>
            <p>Manage your account settings, password, and security options.</p>
            <button onClick={handleAccountManagement} className="account-btn">
              Open Keycloak Account Console
            </button>
          </div>

          <div className="debug-card">
            <h2>Debug Information</h2>
            <details>
              <summary>View Raw Token Data</summary>
              <pre className="token-data">
                {JSON.stringify(user, null, 2)}
              </pre>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
