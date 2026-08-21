import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { business } from '@/data/familyMart';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import MobileMenu from '@/components/MobileMenu';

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
  { label: 'Testimonials', href: '#testimonials' },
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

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
                <a href="#testimonials" className="transition hover:text-gray-900">Testimonials</a>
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
              <MobileMenu />
            </div>
          </div>
        </header>
        <main id="main-content" className="flex-1">{children}</main>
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
