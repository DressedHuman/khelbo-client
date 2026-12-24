'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GoogleLogin } from '@react-oauth/google';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/useAuth';

export default function AuthForm({ mode, redirect }) {
  const isRegister = mode === 'register';
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();
  const router = useRouter();

  // Only allow paths inside this site.
  const nextPage = /^\/[\w-]/.test(redirect) ? redirect : '/dashboard';
  const query = `?redirect=${encodeURIComponent(nextPage)}`;

  const signIn = async (path, body) => {
    setLoading(true);
    try {
      await setUser(await api(path, 'POST', body));
      router.replace(nextPage);
    } catch (err) {
      toast.error(err.message);
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    signIn(`/auth/${mode}`, Object.fromEntries(new FormData(e.target)));
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-6 text-5xl">{isRegister ? 'Create account' : 'Log in'}</h1>

      <form onSubmit={handleSubmit} className="card space-y-4 p-6">
        {isRegister && (
          <>
            <label className="block">
              <span className="label">Name</span>
              <input name="name" required minLength={2} maxLength={50} className="input" />
            </label>
            <label className="block">
              <span className="label">I want to</span>
              <select name="role" className="input">
                <option value="player">Book turfs</option>
                <option value="owner">List my turf</option>
              </select>
            </label>
          </>
        )}
        <label className="block">
          <span className="label">Email</span>
          <input name="email" type="email" required className="input" />
        </label>
        <label className="block">
          <span className="label">Password</span>
          <input
            name="password"
            type="password"
            required
            minLength={isRegister ? 6 : 1}
            maxLength={72}
            className="input"
          />
        </label>
        <button disabled={loading} className="btn w-full">
          {isRegister ? 'Create account' : 'Log in'}
        </button>
        {process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID && (
          <GoogleLogin
            onSuccess={({ credential }) => signIn('/auth/google', { credential })}
            onError={() => toast.error('Google login failed')}
          />
        )}
      </form>

      <p className="mt-4 text-center">
        {isRegister ? 'Already have an account? ' : 'New here? '}
        <Link
          href={(isRegister ? '/login' : '/register') + query}
          className="font-medium text-grass underline"
        >
          {isRegister ? 'Log in' : 'Create account'}
        </Link>
      </p>
    </div>
  );
}
