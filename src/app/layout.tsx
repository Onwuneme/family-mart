import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { business } from '@/data/familyMart';
import Image from 'next/image';
import Link from 'next/link';
const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata:Metadata = {
  title: `${business.name} | Your Trusted Supermarket`,
  description:
    'Quality products. Everyday essentials. Convenient shopping in Nigeria.',
  openGraph: {
    title: `${business.name} | Your Trusted Supermarket`,
    description: 'Quality products. Everyday essentials. Convenient shopping.',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-sm shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src={business.name}
                alt={`${business.name} logo`}
                width={120}
                height={32}
              />
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
              <a href="#about">About</a>
              <a href="#products">Products</a>
              <a href="#offers">Offers</a>
              <a href={business.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href="#contact">Contact</a>
            </nav>
            <div className="hidden md:block">
              <a
                href="#products"
                className="inline-flex items-center px-4 py-2 rounded-md text-white"
                style={{ backgroundColor: business.colors.primary }}
              >
                Shop With Us
              </a>
            </div>
            <div className="md:hidden">
              <button aria-label="Open menu" className="p-2">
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
      <body className="min-h-full flex flex-col">{children}</body>
      <footer className="mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-t">
          <div className="flex flex-col md:flex-row md:justify-between gap-6">
            <div>
              <Image
                src={business.logo}
                alt={`${business.name} logo`}
                width={140}
                height={36}
              />
              <p className="mt-3 text-sm text-gray-600">
                Premium supermarket focused on everyday essentials and great
                service.
              </p>
            </div>
            <div className="flex gap-8 text-sm text-gray-700">
              <div>
                <h4 className="font-semibold">Navigate</h4>
                <ul className="mt-2 space-y-2">
                  <li>
                    <a href="#about">About</a>
                  </li>
                  <li>
                    <a href="#products">Products</a>
                  </li>
                  <li>
                    <a href="#offers">Offers</a>
                  </li>
                  <li>
                    <a
                      href={business.instagram}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Instagram
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold">Contact</h4>
                <ul className="mt-2 space-y-2 text-sm text-gray-600">
                  <li>Phone: {business.phone ?? 'Not provided'}</li>
                  <li>Email: {business.email ?? 'Not provided'}</li>
                  <li>Address: {business.address ?? 'Not provided'}</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-8 text-sm text-gray-500">
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </html>
  );
}
