'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  business,
  categories,
  products,
  promotions,
  instagramPosts,
} from '../data/familyMart';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCategory((prev) => (prev + 1) % categories.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <section className="relative min-h-[600px] overflow-hidden text-white">
        {/* Background video */}
        <video
          src="/videos/hero-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Black 50% overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-sm font-medium text-gray-200">
                {business.name.toUpperCase()}
              </p>

              <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold leading-tight">
                Your everyday shopping, elevated.
              </h1>

              <p className="mt-4 text-gray-200 max-w-xl">
                Quality products and everyday essentials thoughtfully curated
                for your home. Browse categories and visit our store for
                friendly service and reliable stock.
              </p>

              <div className="mt-6 flex gap-3">
                <a
                  href="#products"
                  className="inline-flex items-center px-5 py-3 rounded-md text-white border border-primary shadow duration-75 transition hover:border-white/50 "
                  style={{ backgroundColor: business.colors.primary }}
                >
                  Shop With Us
                </a>

                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-4 py-3 rounded-md border border-white/50 hover:bg-primary duration-75 transition  text-white"
                >
                  Visit Our Instagram
                </a>
              </div>

              <div className="mt-6 flex gap-6 text-sm text-gray-200">
                <div>
                  <strong>Phone</strong>
                  <div>{business.phone ?? 'Not provided'}</div>
                </div>

                <div>
                  <strong>Address</strong>
                  <div>{business.address ?? 'Not provided'}</div>
                </div>
              </div>
            </div>

            {/* Hero image */}
            <div className="order-first md:order-last">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="/images/hero-pic1.jpg"
                  alt="Hero image"
                  width={900}
                  height={600}
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex gap-6">
              <div className="flex items-center gap-3">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 7h18"
                    stroke="#0b6e4f"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
                <div>
                  <div className="text-sm font-semibold">Quality Products</div>
                  <div className="text-sm text-gray-600">
                    Carefully selected items
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 6v12"
                    stroke="#0b6e4f"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
                <div>
                  <div className="text-sm font-semibold">
                    Everyday Essentials
                  </div>
                  <div className="text-sm text-gray-600">
                    Staples for home & kitchen
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 12h16"
                    stroke="#0b6e4f"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
                <div>
                  <div className="text-sm font-semibold">
                    Convenient Shopping
                  </div>
                  <div className="text-sm text-gray-600">
                    Simple, friendly service
                  </div>
                </div>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              Follow us on Instagram:{' '}
              <a href={business.instagram} className="text-primary-600">
                @familymart_ng
              </a>
            </div>
          </div>
        </div>
      </section>

      <section >
        <section id="about" className="relative py-20 overflow-hidden">
          {/* Background video */}
          <video
            src="/videos/bg-video2.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Black 50% overlay */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Content */}
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="text-white">
              <p className="text-sm uppercase tracking-widest text-yellow-300 font-medium">
                About Family Mart
              </p>

              <h2 className="mt-2 text-3xl md:text-4xl font-bold">
                Everything you need, all in one place.
              </h2>

              <p className="mt-4 text-gray-200 leading-relaxed">
                Family Mart is focused on providing quality everyday essentials
                to customers. Browse our selection of groceries, beverages,
                snacks, personal care products and more.
              </p>
            </div>

            {/* Category slideshow */}
            <div className="relative h-[320px] md:h-[380px] rounded-2xl overflow-hidden shadow-2xl group">
              <Image
                src={categories[activeCategory].image}
                alt={categories[activeCategory].name}
                fill
                priority
                className="object-cover transition-all duration-1000 group-hover:scale-105"
              />

              {/* Image gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Category information */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-sm uppercase tracking-widest text-yellow-300 font-medium">
                  Family Mart
                </p>

                <h3 className="mt-1 text-3xl md:text-4xl font-extrabold text-white">
                  {categories[activeCategory].name}
                </h3>

                <p className="mt-2 text-sm text-gray-200">
                  {categories[activeCategory].description}
                </p>
              </div>

              {/* Slide indicators */}
              <div className="absolute bottom-5 right-5 flex gap-1.5">
                {categories.map((_, index) => (
                  <span
                    key={index}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      index === activeCategory
                        ? 'w-8 bg-yellow-400'
                        : 'w-2 bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="bg-gray-50 py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Product Categories</h2>
              <Link href="#products" className="text-sm text-gray-600">
                See all
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {categories.map((c) => (
                <div
                  key={c.id}
                  className="group relative h-[250px] overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
                >
                  {/* Image */}
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Top category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-gray-800 shadow-sm">
                      Family Mart
                    </span>
                  </div>

                  {/* Arrow */}
                  <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-gray-900 shadow-sm transition-all duration-300 group-hover:bg-yellow-400 group-hover:rotate-45">
                    <span className="text-lg">↗</span>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-md">
                      {c.name}
                    </h3>

                    <p className="mt-2 max-w-[90%] text-sm leading-relaxed text-gray-200">
                      {c.description}
                    </p>

                    {/* Bottom line */}
                    <div className="mt-4 h-[2px] w-0 bg-yellow-400 transition-all duration-500 group-hover:w-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </section>

      <section id="featured" className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Featured Products</h2>
            <div className="text-sm text-gray-600">
              Visit the store for in-person pricing
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((p) => (
              <article
                key={p.id}
                className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition"
              >
                <div className="h-44 w-full rounded-md overflow-hidden flex items-center justify-center bg-white">
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={400}
                    height={240}
                    className="object-contain"
                  />
                </div>
                <h3 className="mt-3 font-semibold">{p.name}</h3>
                <p className="text-sm text-gray-600">{p.category}</p>
                <div className="mt-3">
                  {p.price ? (
                    <div className="font-semibold">₦{p.price}</div>
                  ) : (
                    <div className="text-sm text-gray-500">View in store</div>
                  )}
                </div>
                <div className="mt-4">
                  <a
                    className="inline-block px-4 py-2 rounded-md border text-sm"
                    href="#contact"
                  >
                    Contact
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="offers"
        className="bg-gradient-to-r from-white to-gray-50 py-12"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold">Special Offers</h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {promotions.map((promo) => (
              <div
                key={promo.id}
                className="rounded-lg overflow-hidden shadow-sm bg-white p-4"
              >
                <div className="flex gap-4">
                  <div className="w-32 flex-shrink-0">
                    <Image
                      src={promo.image}
                      alt={promo.title}
                      width={160}
                      height={120}
                      className="object-cover rounded"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold">{promo.title}</h3>
                    <p className="text-sm text-gray-600 mt-2">
                      {promo.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="instagram" className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Follow Family Mart</h2>
            <a
              href={business.instagram}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-600"
            >
              @familymart_ng
            </a>
          </div>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {instagramPosts.map((p, i) => (
              <a
                key={i}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-square overflow-hidden rounded-2xl bg-gray-100"
              >
                {p.type === 'video' ? (
                  <video
                    src={p.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <Image
                    src={p.image}
                    alt="Family Mart Instagram post"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                )}

                {/* Instagram-style overlay */}
                <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/30" />

                <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-gray-800 opacity-0 transition-all duration-300 group-hover:opacity-100">
                  View on Instagram ↗
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

   <section id="contact" className="py-12 bg-gray-50">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
    
    <div>
      <h2 className="text-2xl font-bold">Contact & Location</h2>

      <p className="mt-3 text-gray-600">
        Phone: {business.phone ?? "Not provided"}
      </p>

      <p className="mt-1 text-gray-600">
        Email: {business.email ?? "Not provided"}
      </p>

      <p className="mt-1 text-gray-600">
        Address: {business.address ?? "Not provided"}
      </p>

      <div className="mt-6 flex gap-3">
        <a
          href={business.instagram}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center px-4 py-2 rounded-md border"
        >
          Instagram
        </a>

        {business.whatsapp ? (
          <a
            href={`https://wa.me/${business.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center px-4 py-2 rounded-md"
            style={{
              backgroundColor: "#25D366",
              color: "#fff",
            }}
          >
            Chat on WhatsApp
          </a>
        ) : (
          <a
            href="#"
            className="inline-flex items-center px-4 py-2 rounded-md border text-sm text-gray-600"
          >
            Chat (configure number)
          </a>
        )}
      </div>
    </div>

    {/* Google Map */}
    <div className="rounded-2xl overflow-hidden bg-white shadow-lg h-64 md:h-full min-h-[300px]">
      <iframe
        src={`https://www.google.com/maps?q=${encodeURIComponent(
          business.address ?? "Family Mart Nigeria"
        )}&output=embed`}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        title="Family Mart Location"
      />
    </div>

  </div>
</section>
    </>
  );
}
