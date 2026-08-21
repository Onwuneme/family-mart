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

const footerCategories = [
  'Fresh Produce',
  'Fruits',
  'Vegetables',
  'Meat & Seafood',
  'Bakery',
  'Dairy',
  'Beverages',
  'Snacks',
  'Household',
  'Personal Care',
];

const footerLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Offers', href: '#offers' },
  { label: 'Contact', href: '#contact' },
  { label: 'Instagram', href: business.instagram, external: true },
];

const customerService = [
  'Help Center',
  'Shipping & Delivery',
  'Returns Policy',
  'Privacy Policy',
  'Terms of Service',
];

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
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
              <div className="lg:col-span-2">
                <Image
                  src={business.logo}
                  alt={`${business.name} logo`}
                  width={140}
                  height={36}
                  className="h-9 w-auto"
                />
                <p className="mt-4 max-w-sm text-sm text-gray-600 leading-relaxed">
                  Premium supermarket focused on everyday essentials and great service.
                  Quality you can trust, prices you&apos;ll love.
                </p>
                <div className="mt-6 flex gap-4">
                  <a
                    href={business.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition hover:text-primary hover:shadow-md"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    aria-label="Facebook"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition hover:text-primary hover:shadow-md"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    aria-label="Twitter"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition hover:text-primary hover:shadow-md"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    </svg>
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900">Navigate</h4>
                <ul className="mt-4 space-y-3 text-sm text-gray-600">
                  {footerLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noreferrer' : undefined}
                        className="transition hover:text-primary"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900">Categories</h4>
                <ul className="mt-4 space-y-3 text-sm text-gray-600">
                  {footerCategories.map((cat) => (
                    <li key={cat}>
                      <a href="#products" className="transition hover:text-primary">
                        {cat}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900">Customer Service</h4>
                <ul className="mt-4 space-y-3 text-sm text-gray-600">
                  {customerService.map((item) => (
                    <li key={item}>
                      <a href="#" className="transition hover:text-primary">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <h4 className="font-semibold text-gray-900">Contact</h4>
                  <ul className="mt-3 space-y-2 text-sm text-gray-600">
                    <li>Phone: {business.phone ?? 'Not provided'}</li>
                    <li>Email: {business.email ?? 'Not provided'}</li>
                    <li>Address: {business.address ?? 'Not provided'}</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-500">
                © {new Date().getFullYear()} {business.name}. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-gray-500">
                <a href="#" className="transition hover:text-gray-900">Privacy Policy</a>
                <a href="#" className="transition hover:text-gray-900">Terms of Service</a>
                <a href="#" className="transition hover:text-gray-900">Cookie Policy</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
