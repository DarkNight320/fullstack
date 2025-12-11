import Head from 'next/head';
import { useEffect, useState } from 'react';

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';

type User = { id: number; email: string; name?: string };

export default function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState('');

  async function loadProfile() {
    const res = await fetch(`${BACKEND}/user/profile`, { credentials: 'include' });
    const data = await res.json();
    if (data.ok) {
      setUser(data.user);
      setName(data.user.name || '');
    } else {
      setUser(null);
      if (res.status === 401) window.location.href = '/';
    }
  }

  useEffect(() => { loadProfile(); }, []);

  async function save() {
    const res = await fetch(`${BACKEND}/user/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ name }),
    });
    const data = await res.json();
    if (data.ok) setUser(data.user);
  }

  return (
    <div style={{ padding: 40 }}>
      <Head><title>Profile</title></Head>
      <h1>Profile</h1>
      {user ? (
        <div>
          <div><b>Email:</b> {user.email}</div>
          <div style={{ marginTop: 8 }}>
            <label><b>Name:</b></label>
            <input value={name} onChange={(e) => setName(e.target.value)} style={{ marginLeft: 8 }} />
          </div>
          <div style={{ marginTop: 12 }}>
            <button onClick={save}>Save</button>
          </div>
        </div>
      ) : (
        <div>Loading...</div>
      )}
    </div>
  );
}
