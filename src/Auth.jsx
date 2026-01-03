import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import Customers from './Customers';

function Auth() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const signUp = async () => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) alert(error.message);
    else alert('Signup successful');
  };

  const signIn = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) alert(error.message);
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  /* ---------- STYLES ---------- */

  const buttonStyle = {
    padding: '12px',
    borderRadius: '12px',
    border: 'none',
    backgroundColor: '#111',
    color: '#fff',
    fontSize: '15px',
    cursor: 'pointer',
    transition: 'all 0.25s ease',
  };

  const buttonHover = {
    backgroundColor: '#000',
    transform: 'translateY(-2px)',
  };

  const inputStyle = {
    padding: '12px 14px',
    borderRadius: '10px',
    border: '1px solid #444',
    backgroundColor: '#2a2a2a',
    color: '#fff',
    outline: 'none',
    fontSize: '14px',
    transition: 'all 0.25s ease',
  };

  const inputFocus = {
    border: '1px solid #5dade2',
    boxShadow: '0 0 8px rgba(93,173,226,0.6)',
  };

  /* ---------- AUTH UI ---------- */

  if (!session) {
    return (
      <div
        style={{
          height: '100vh',
          width: '100vw',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: 'linear-gradient(135deg, #a5cfdfff, #9bb2c1ff)',
        }}
      >
        <div
          style={{
            width: '360px',
            padding: '35px',
            backgroundColor: '#1e1e1e',
            borderRadius: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          }}
        >
          <h2 style={{ textAlign: 'center', color: '#fff' }}>
            Login / Signup
          </h2>

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            onFocus={(e) => Object.assign(e.target.style, inputFocus)}
            onBlur={(e) => Object.assign(e.target.style, inputStyle)}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            onFocus={(e) => Object.assign(e.target.style, inputFocus)}
            onBlur={(e) => Object.assign(e.target.style, inputStyle)}
          />

          {/* Login */}
          <button
            onClick={signIn}
            style={buttonStyle}
            onMouseEnter={(e) =>
              Object.assign(e.target.style, buttonHover)
            }
            onMouseLeave={(e) =>
              Object.assign(e.target.style, buttonStyle)
            }
          >
            Login
          </button>

          {/* Signup */}
          <button
            onClick={signUp}
            style={buttonStyle}
            onMouseEnter={(e) =>
              Object.assign(e.target.style, buttonHover)
            }
            onMouseLeave={(e) =>
              Object.assign(e.target.style, buttonStyle)
            }
          >
            Signup
          </button>
        </div>
      </div>
    );
  }

  /* ---------- LOGGED IN ---------- */

  return (
    <div style={{ padding: 20 }}>
      <h2>Logged in</h2>
      <p>{session.user.email}</p>
      <button onClick={signOut}>Logout</button>

      <Customers session={session} />
    </div>
  );
}

export default Auth;
