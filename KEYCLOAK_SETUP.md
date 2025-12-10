# Keycloak React POC - Setup Guide

## Overview
This React application demonstrates integration with Keycloak for authentication and authorization. It includes protected routes, user profile management, and token handling.

## Current Configuration

### Environment Variables (`.env`)
```
REACT_APP_KEYCLOAK_URL=http://localhost:8180
REACT_APP_KEYCLOAK_REALM=master
REACT_APP_KEYCLOAK_CLIENT_ID=react-webapp
```

## Keycloak Server Setup Requirements

### 1. Client Configuration in Keycloak Admin Console

1. **Access Admin Console**: `http://localhost:8180/admin`
2. **Select Realm**: `master` (or your custom realm)
3. **Create/Configure Client**:
   - **Client ID**: `react-webapp`
   - **Client Type**: `OpenID Connect`
   - **Client authentication**: `Off` (public client)
   - **Authorization**: `Off`
   - **Authentication flow**: Enable `Standard flow` and `Direct access grants`

### 2. Client Settings
```json
{
  "clientId": "react-webapp",
  "enabled": true,
  "clientAuthenticatorType": "client-secret",
  "rootUrl": "http://localhost:3000",
  "homeUrl": "http://localhost:3000",
  "redirectUris": [
    "http://localhost:3000/callback"
  ],
  "postLogoutRedirectUris": [
    "http://localhost:3000/logout"
  ],
  "webOrigins": [
    "http://localhost:3000"
  ],
  "publicClient": true,
  "protocol": "openid-connect",
  "attributes": {
    "pkce.code.challenge.method": "S256"
  }
}
```

### 3. CORS Configuration
- **Root URL**: `http://localhost:3000`
- **Home URL**: `http://localhost:3000`
- **Valid Redirect URIs**: `http://localhost:3000/callback`
- **Valid Post Logout Redirect URIs**: `http://localhost:3000/logout`
- **Web Origins**: `http://localhost:3000`

## Application Features

### ✅ Implemented Features
- **Authentication Flow**: Login/logout with Keycloak
- **Protected Routes**: `/profile` requires authentication
- **Token Management**: Automatic token refresh
- **User Profile**: Display user information from token
- **SSO Support**: Silent check for existing sessions
- **Responsive Design**: Mobile-friendly interface

### 🔧 Key Components

1. **AuthContext** (`src/contexts/AuthContext.js`)
   - Manages authentication state
   - Handles token refresh
   - Provides auth methods to components

2. **ProtectedRoute** (`src/components/ProtectedRoute.js`)
   - Wraps protected components
   - Redirects to login if unauthenticated

3. **Header** (`src/components/Header.js`)
   - Navigation with auth status
   - Login/logout buttons

4. **Pages**:
   - **Home** (`src/pages/Home.js`): Landing page with auth status
   - **Profile** (`src/pages/Profile.js`): User profile and token details

## Running the Application

### Prerequisites
- Node.js (v14+)
- Keycloak server running on `http://localhost:8180`
- Properly configured Keycloak client

### Start Development Server
```bash
cd keycloak-react-poc
npm start
```

The app will be available at `http://localhost:3000`

## Testing Authentication

### 1. Unauthenticated State
- Visit `http://localhost:3000`
- Should see welcome page with login button
- Accessing `/profile` should show authentication required

### 2. Authentication Flow
- Click "Login" button
- Redirected to Keycloak login page
- After successful login, redirected back to app
- Header shows user info and logout option

### 3. Protected Route Access
- Navigate to `/profile`
- Should display user information and token details
- Account management button opens Keycloak account console

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure Web Origins includes `http://localhost:3000`
   - Check Valid Redirect URIs configuration

2. **Client Not Found**
   - Verify client ID matches: `react-webapp`
   - Ensure client is enabled in Keycloak

3. **Connection Refused**
   - Confirm Keycloak is running on port 8180
   - Check firewall settings

4. **Token Issues**
   - Verify client is configured as public
   - Check PKCE settings are enabled

### Debug Information
- Open browser dev tools
- Check console for Keycloak initialization logs
- Use `/profile` page debug section to view token data

## Security Considerations

- **Public Client**: No client secret required
- **PKCE**: Code challenge method S256 enabled
- **Token Refresh**: Automatic refresh before expiration
- **CORS**: Properly configured for localhost development

## Next Steps for Production

1. **Environment Configuration**:
   - Update Keycloak URL for production
   - Configure proper realm and client
   - Set up HTTPS

2. **Security Enhancements**:
   - Configure proper CORS origins
   - Set up client authentication if needed
   - Implement proper error handling

3. **Deployment**:
   - Build production bundle
   - Configure web server
   - Set up SSL certificates
