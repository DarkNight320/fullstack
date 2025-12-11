import Head from 'next/head';
import { useEffect } from 'react';

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';

export default function Signin() {
  useEffect(() => {
    console.log('NEXT_PUBLIC_GOOGLE_CLIENT_ID=', CLIENT_ID);

    if (!CLIENT_ID) {
      console.error('Missing NEXT_PUBLIC_GOOGLE_CLIENT_ID environment variable');
      return;
    }

    // Load Google Identity Services
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      // @ts-ignore
      if (window.google) {
        // @ts-ignore
        window.google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: handleCredentialResponse,
        });
        // @ts-ignore
        window.google.accounts.id.renderButton(document.getElementById('gbtn'), { theme: 'outline', size: 'large' });
      }
    };

    return () => { document.body.removeChild(script); };
  }, []);

  async function handleCredentialResponse(response: any) {
    const idToken = response?.credential;
    if (!idToken) return;
    await fetch(`${BACKEND}/auth/login/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
      credentials: 'include',
    });
    window.location.href = '/profile';
  }

  return (
    <div style={{ padding: 40 }}>
      <Head>
        <title>Sign in</title>
      </Head>
      <h1>Sign in</h1>
      {!CLIENT_ID ? (
        <div style={{ color: 'crimson' }}>Error: NEXT_PUBLIC_GOOGLE_CLIENT_ID is not set. Check `.env` and restart the dev server.</div>
      ) : (
        <div id="gbtn"></div>
      )}
    </div>
  );
}
