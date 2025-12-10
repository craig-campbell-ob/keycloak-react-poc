// Keycloak connectivity test utility
export const testKeycloakConnection = async () => {
  const keycloakUrl = process.env.REACT_APP_KEYCLOAK_URL || 'http://localhost:8180';
  const realm = process.env.REACT_APP_KEYCLOAK_REALM || 'master';
  
  console.log('Testing Keycloak connectivity...');
  console.log('Keycloak URL:', keycloakUrl);
  console.log('Realm:', realm);
  
  try {
    // Test 1: Check if Keycloak server is reachable
    const serverResponse = await fetch(`${keycloakUrl}/realms/${realm}/.well-known/openid-configuration`);
    
    if (!serverResponse.ok) {
      throw new Error(`Server responded with status: ${serverResponse.status}`);
    }
    
    const config = await serverResponse.json();
    console.log('✅ Keycloak server is reachable');
    console.log('OpenID Configuration:', config);
    
    return {
      success: true,
      config,
      message: 'Keycloak server is reachable and realm exists'
    };
    
  } catch (error) {
    console.error('❌ Keycloak connectivity test failed:', error);
    
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return {
        success: false,
        error: 'Network error - Cannot reach Keycloak server',
        suggestion: 'Check if Keycloak is running on http://localhost:8180'
      };
    }
    
    return {
      success: false,
      error: error.message,
      suggestion: 'Check Keycloak URL and realm configuration'
    };
  }
};
