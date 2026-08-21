import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { business } from '@/data/familyMart';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: `${business.name} | Your Trusted Supermarket`,
  description:
    'Quality products. Everyday essentials. Convenient shopping in Nigeria.',
  openGraph: {
    title: `${business.name} | Your Trusted Supermarket`,
    description: 'Quality products. Everyday essentials. Convenient shopping.',
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/80 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <Image
                  src={business.logo}
                  alt={`${business.name} logo`}
                  width={140}
                  height={36}
                  className="h-9 w-auto"
                />
              </Link>
              <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                <a href="#about" className="transition hover:text-gray-900">About</a>
                <a href="#products" className="transition hover:text-gray-900">Products</a>
                <a href="#offers" className="transition hover:text-gray-900">Offers</a>
                <a href={business.instagram} target="_blank" rel="noreferrer" className="transition hover:text-gray-900">Instagram</a>
                <a href="#contact" className="transition hover:text-gray-900">Contact</a>
              </nav>
              <div className="hidden md:block">
                <a
                  href="#products"
                  className="inline-flex items-center rounded-full px-5 py-2 text-sm font-medium text-white transition hover:opacity-90"
                  style={{ backgroundColor: business.colors.primary }}
                >
                  Shop With Us
                </a>
              </div>
              <div className="md:hidden">
                <button aria-label="Open menu" className="rounded-lg p-2 transition hover:bg-gray-100">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row md:justify-between gap-8">
              <div>
                <Image
                  src={business.logo}
                  alt={`${business.name} logo`}
                  width={140}
                  height={36}
                  className="h-9 w-auto"
                />
                <p className="mt-3 max-w-xs text-sm text-gray-600">
                  Premium supermarket focused on everyday essentials and great
                  service.
                </p>
              </div>
              <div className="flex gap-8 text-sm text-gray-700">
                <div>
                  <h4 className="font-semibold text-gray-900">Navigate</h4>
                  <ul className="mt-3 space-y-2">
                    <li>
                      <a href="#about" className="text-gray-600 transition hover:text-gray-900">About</a>
                    </li>
                    <li>
                      <a href="#products" className="text-gray-600 transition hover:text-gray-900">Products</a>
                    </li>
                    <li>
                      <a href="#offers" className="text-gray-600 transition hover:text-gray-900">Offers</a>
                    </li>
                    <li>
                      <a
                        href={business.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-600 transition hover:text-gray-900"
                      >
                        Instagram
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Contact</h4>
                  <ul className="mt-3 space-y-2 text-sm text-gray-600">
                    <li>Phone: {business.phone ?? 'Not provided'}</li>
                    <li>Email: {business.email ?? 'Not provided'}</li>
                    <li>Address: {business.address ?? 'Not provided'}</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-10 border-t border-gray-200 pt-6 text-sm text-gray-500">
              © {new Date().getFullYear()} {business.name}. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
