import { Barlow, Barlow_Condensed } from 'next/font/google';
import Providers from '@/components/Providers';
import Navbar from '@/components/Navbar';
import './globals.css';

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-barlow',
});
const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-barlow-condensed',
});

export const metadata = {
  title: 'Khelbo - Book a turf by the hour',
  description: 'Find a football, cricket or badminton turf and book your hour online.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-line px-4 py-6 text-center text-sm text-muted">
            Khelbo. Book the hour, bring the team.
          </footer>
        </Providers>
      </body>
    </html>
  );
}
