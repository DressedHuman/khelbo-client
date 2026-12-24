'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/useAuth';
import { Loading, ErrorMessage } from '@/components/States';

const menus = {
  player: [
    { href: '/dashboard', label: 'Overview' },
    { href: '/dashboard/bookings', label: 'My bookings' },
  ],
  owner: [
    { href: '/dashboard', label: 'Overview' },
    { href: '/dashboard/bookings', label: 'Booking requests' },
    { href: '/dashboard/turfs', label: 'My turfs' },
  ],
  admin: [
    { href: '/dashboard', label: 'Overview' },
    { href: '/dashboard/users', label: 'Users' },
    { href: '/dashboard/bookings', label: 'All bookings' },
    { href: '/dashboard/payments', label: 'Payments' },
  ],
};

export default function DashboardLayout({ children }) {
  const { user, isPending, error } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const menu = menus[user?.role] || [];
  const isActive = ({ href }) =>
    href === '/dashboard' ? pathname === href : pathname.startsWith(href);
  const allowed = menu.some(isActive);

  useEffect(() => {
    if (isPending || error) return;
    if (!user) router.replace(`/login?redirect=${pathname}`);
    else if (!allowed) router.replace('/dashboard');
  }, [isPending, error, user, allowed, pathname, router]);

  if (error) return <div className="page"><ErrorMessage error={error} /></div>;
  if (!allowed) return <Loading />;

  return (
    <div className="page grid items-start gap-6 md:grid-cols-[12rem_1fr]">
      <nav className="flex gap-1 overflow-x-auto md:flex-col">
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-md px-3 py-2 font-medium whitespace-nowrap ${
              isActive(item) ? 'bg-pitch text-white' : 'hover:bg-line'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
