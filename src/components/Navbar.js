'use client';

import Link from 'next/link';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/useAuth';

export default function Navbar() {
  const { user, setUser } = useAuth();

  const logout = async () => {
    await api('/auth/logout', 'POST');
    setUser(null);
  };

  return (
    <header className="bg-pitch text-white">
      <nav className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4 sm:gap-6">
        <Link href="/" className="mr-auto font-display text-2xl font-bold">
          Khelbo
        </Link>
        <Link href="/turfs">Turfs</Link>
        {user ? (
          <>
            <Link href="/dashboard">Dashboard</Link>
            <button onClick={logout}>Log out</button>
          </>
        ) : (
          <Link href="/login">Log in</Link>
        )}
      </nav>
    </header>
  );
}
