import { useEffect, useState } from 'react';

async function request(path, options = {}) {
  const response = await fetch(`/api/auth${path}`, {
    ...options,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options.headers }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Request failed.');
  return data;
}

export default function App() {
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('Checking your session…');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    request('/me').then(data => {
      setUser(data.user);
      setMessage('');
    }).catch(() => setMessage(''));
  }, []);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const data = await request(`/${mode}`, { method: 'POST', body: JSON.stringify({ email, password }) });
      setUser(data.user);
      setPassword('');
      setShowPassword(false);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setBusy(true);
    try {
      await request('/logout', { method: 'POST' });
      setUser(null);
      setMessage('You are signed out.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return <main className="card">
    <p className="eyebrow">A MERN starter project</p>
    <h1>{user ? 'You’re signed in' : mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
    {user ? <>
      <p className="welcome">Signed in as <strong>{user.email}</strong></p>
      <button className="primary" onClick={logout} disabled={busy}>Sign out</button>
    </> : <>
      <p className="subtle">Use your email and password to {mode === 'login' ? 'sign in' : 'create an account'}.</p>
      <form onSubmit={submit}>
        <label>Email<input type="email" autoComplete="email" required maxLength="254" value={email} onChange={event => setEmail(event.target.value)} /></label>
        <label>Password
          <span className="password-field">
            <input type={showPassword ? 'text' : 'password'} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required minLength="8" maxLength="128" value={password} onChange={event => setPassword(event.target.value)} />
            <button type="button" className="visibility-toggle" aria-pressed={showPassword} onClick={() => setShowPassword(value => !value)}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </span>
          {mode === 'register' && <span className="hint">Use 8–128 characters.</span>}
        </label>
        <button className="primary" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}</button>
      </form>
      <button className="switch" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setMessage(''); setShowPassword(false); }}>
        {mode === 'login' ? 'Need an account? Register' : 'Already registered? Sign in'}
      </button>
    </>}
    <p className="message" role="status">{message}</p>
  </main>;
}
