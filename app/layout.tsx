import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'X Analytics Panel',
  description: 'Professional X (Twitter) analytics dashboard for tracking your performance and competitors',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-x-black antialiased">
        <div className="fixed inset-0 grid-pattern opacity-50 pointer-events-none" />
        <div className="fixed inset-0 noise-overlay pointer-events-none" />
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
