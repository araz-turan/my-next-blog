import type {Metadata} from 'next';
import {Barlow_Condensed, Geist} from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const barlow = Barlow_Condensed({
  variable: '--font-barlow',
  weight: '700',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'My Blog',
  description: 'Notes on the things I learn as a front-end developer.',
};

export default function RootLayout({children}: LayoutProps<'/'>) {
  return (
    <html
      lang='en'
      className={`${geistSans.variable} ${barlow.variable} antialiased`}
    >
      <body className='min-h-screen'>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
