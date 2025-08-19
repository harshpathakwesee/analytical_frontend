import React, { useState } from 'react';
import Dashboard from './Dashboard';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  // Replace with your own logic (could use cookies/session APIs)
  const handleLogin = (provider) => {
    window.location.href = `http://localhost:5000/auth/${provider}`;
  };

  if (!loggedIn)
    return (
      <div>
        <h2>Login</h2>
        <button onClick={() => handleLogin('instagram')}>Login with Instagram</button>
        <button onClick={() => handleLogin('youtube')}>Login with YouTube</button>
      </div>
    );

  return <Dashboard />;
}

export default App;
