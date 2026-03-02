import type { Metadata } from 'next';
// import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import { Toaster } from 'react-hot-toast';
import '@/styles/globals.css';

// const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'BrewHub - Modern Coffee Shop',
  description: 'Order your favorite coffee and get it fast with BrewHub',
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
    <html lang="en">
      <body>
        <Header />
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
