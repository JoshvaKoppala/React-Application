import React, { useState, useEffect } from 'react';
import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'https://forma-keycloak.onrender.com/',
  realm: 'forma-realm',
  clientId: 'forma-client', // Ensure this is "Public" in Keycloak settings
});

function App() {
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    keycloak.init({ onLoad: 'check-sso' }).then((auth) => {
      setAuthenticated(auth);
      if (auth) {
        // Here is where the UI gets the token to use for Spring Boot API calls
        console.log("Access Token:", keycloak.token);
      }
    });
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Project Forma</h1>
      {authenticated ? (
        <div>
          <p>Welcome, {keycloak.tokenParsed?.preferred_username}!</p>
          <button onClick={() => keycloak.logout()}>Logout</button>
        </div>
      ) : (
        <button onClick={() => keycloak.login()}>Login to Forma</button>
      )}
    </div>
  );
}

export default App;