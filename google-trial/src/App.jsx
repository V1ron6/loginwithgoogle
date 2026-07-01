import { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';

function App() {
  const [user, setUser] = useState(null);

  const handleSuccess = async (credentialResponse) => {
    const res = await fetch('http://localhost:4000/auth/google', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken: credentialResponse.credential }),
    });
    const data = await res.json();
    console.log(data);
    if (data.status === 'success') setUser(data.data.user);
  };

  return (
    <div style={{ padding: 40 }}>
      {user ? (
        <p>Logged in as {user.email}</p>
      ) : (
        <GoogleLogin onSuccess={handleSuccess} onError={() => console.log('failed')} />
      )}
    </div>
  );
}

export default App;
