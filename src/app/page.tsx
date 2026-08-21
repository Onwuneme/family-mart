'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { business, categories, products, promotions, instagramPosts } from '@/data/familyMart';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1 },
};

function AnimatedSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ duration: 0.6, delay }}
      variants={fadeUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}

import React from 'react';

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
      <section className="relative min-h-[90vh] overflow-hidden text-white">
        <video
          src="/videos/bg-hero-main.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 flex items-center min-h-[90vh]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
            <motion.div
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
            >
              <motion.p variants={fadeUp} className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
                {business.name.toUpperCase()}
              </motion.p>

              <motion.h1 variants={fadeUp} className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.1] tracking-tight">
                Your everyday shopping,{' '}
                <span className="text-accent">elevated.</span>
              </motion.h1>

              <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg text-gray-200 leading-relaxed">
                Quality products and everyday essentials thoughtfully curated
                for your home. Browse categories and visit our store for
                friendly service and reliable stock.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#products"
                  className="inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 hover:shadow-xl"
                  style={{ backgroundColor: business.colors.primary }}
                >
                  Shop With Us
                </a>
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
                >
                  Visit Our Instagram
                </a>
              </motion.div>

              <motion.div variants={fadeUp} className="mt-10 flex gap-8 text-sm text-gray-300">
                {business.phone && (
                  <div>
                    <strong className="text-white">Phone</strong>
                    <div>{business.phone}</div>
                  </div>
                )}
                {business.address && (
                  <div>
                    <strong className="text-white">Address</strong>
                    <div>{business.address}</div>
                  </div>
                )}
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4, duration: 0.7 }}
              variants={scaleIn}
              className="hidden lg:block"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/happy-customer.jpg"
                  alt="Happy customer"
                  width={600}
                  height={500}
                  className="h-[420px] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-wrap justify-center gap-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary">
                    <path d="M3 7h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Quality Products</div>
                  <div className="text-sm text-gray-500">Carefully selected items</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary">
                    <path d="M12 6v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Everyday Essentials</div>
                  <div className="text-sm text-gray-500">Staples for home & kitchen</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary">
                    <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Convenient Shopping</div>
                  <div className="text-sm text-gray-500">Simple, friendly service</div>
                </div>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              Follow us on Instagram:{' '}
              <a href={business.instagram} className="font-medium text-primary transition hover:text-primary/80">
                @familymart_ng
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="relative overflow-hidden bg-gray-50 py-16 md:py-24">
        <video
          src="/videos/bg-cart.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gray-50/80" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest text-primary font-medium">
              About Family Mart
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
              Everything you need, all in one place.
            </h2>
            <p className="mt-5 text-gray-600 leading-relaxed text-lg">
              Family Mart is focused on providing quality everyday essentials
              to customers. Browse our selection of groceries, beverages,
              snacks, personal care products and more.
            </p>
            <div className="mt-8">
              <a
                href="#products"
                className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                style={{ backgroundColor: business.colors.primary }}
              >
                Explore Products
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="relative h-[320px] md:h-[400px] rounded-3xl overflow-hidden shadow-2xl group">
              <Image
                src={categories[activeCategory].image}
                alt={categories[activeCategory].name}
                fill
                priority
                className="object-cover transition-all duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-sm uppercase tracking-widest text-accent font-medium">
                  Family Mart
                </p>
                <h3 className="mt-1 text-3xl md:text-4xl font-extrabold text-white">
                  {categories[activeCategory].name}
                </h3>
                <p className="mt-2 text-sm text-gray-200">
                  {categories[activeCategory].description}
                </p>
              </div>
              <div className="absolute bottom-5 right-5 flex gap-1.5">
                {categories.map((_, index) => (
                  <span
                    key={index}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      index === activeCategory
                        ? 'w-8 bg-accent'
                        : 'w-2 bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section id="products" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-widest text-primary font-medium">Browse</p>
                <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">Product Categories</h2>
              </div>
              <a href="#products" className="hidden sm:inline-flex text-sm font-medium text-gray-600 transition hover:text-gray-900">
                See all
              </a>
            </div>
          </AnimatedSection>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {categories.map((c, i) => (
              <AnimatedSection key={c.id} delay={i * 0.05}>
                <div className="group relative h-[280px] overflow-hidden rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-gray-800 shadow-sm">
                      Family Mart
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-gray-900 shadow-sm transition-all duration-300 group-hover:bg-accent group-hover:rotate-45">
                    <span className="text-lg">↗</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-md">
                      {c.name}
                    </h3>
                    <p className="mt-2 max-w-[90%] text-sm leading-relaxed text-gray-200">
                      {c.description}
                    </p>
                    <div className="mt-4 h-[2px] w-0 bg-accent transition-all duration-500 group-hover:w-full" />
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section id="featured" className="bg-gray-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-widest text-primary font-medium">Fresh picks</p>
                <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">Featured Products</h2>
              </div>
              <div className="hidden sm:block text-sm text-gray-600">
                Visit the store for in-person pricing
              </div>
            </div>
          </AnimatedSection>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.05}>
                <article className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition border border-gray-100">
                  <div className="h-44 w-full rounded-xl overflow-hidden flex items-center justify-center bg-white">
                    <Image
                      src={p.image}
                      alt={p.name}
                      width={400}
                      height={240}
                      className="object-contain"
                    />
                  </div>
                  <h3 className="mt-4 font-semibold text-gray-900">{p.name}</h3>
                  <p className="text-sm text-gray-500">{p.category}</p>
                  <div className="mt-3">
                    {p.price ? (
                      <div className="font-semibold text-primary">₦{p.price}</div>
                    ) : (
                      <div className="text-sm text-gray-500">View in store</div>
                    )}
                  </div>
                  <div className="mt-4">
                    <a
                      className="inline-block rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-primary hover:text-primary"
                      href="#contact"
                    >
                      Contact
                    </a>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section
        id="offers"
        className="bg-gradient-to-b from-white to-gray-50 py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div>
              <p className="text-sm uppercase tracking-widest text-primary font-medium">Limited time</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">Special Offers</h2>
            </div>
          </AnimatedSection>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {promotions.map((promo, i) => (
              <AnimatedSection key={promo.id} delay={i * 0.05}>
                <div className="rounded-2xl overflow-hidden shadow-sm bg-white p-5 border border-gray-100 hover:shadow-md transition">
                  <div className="flex gap-4">
                    <div className="w-32 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                      <Image
                        src={promo.image}
                        alt={promo.title}
                        width={160}
                        height={120}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{promo.title}</h3>
                      <p className="text-sm text-gray-600 mt-2">
                        {promo.description}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section id="instagram" className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-widest text-primary font-medium">Social</p>
                <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">Follow Family Mart</h2>
              </div>
              <a
                href={business.instagram}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex text-sm font-medium text-gray-600 transition hover:text-gray-900"
              >
                @familymart_ng
              </a>
            </div>
          </AnimatedSection>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            {instagramPosts.map((p, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <a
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
                  <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/30" />
                  <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-gray-800 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    View on Instagram ↗
                  </div>
                </a>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 md:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <AnimatedSection>
            <div>
              <p className="text-sm uppercase tracking-widest text-primary font-medium">Get in touch</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">Contact & Location</h2>

              <div className="mt-6 space-y-3 text-gray-600">
                <p>Phone: {business.phone ?? "Not provided"}</p>
                <p>Email: {business.email ?? "Not provided"}</p>
                <p>Address: {business.address ?? "Not provided"}</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:border-primary hover:text-primary"
                >
                  Instagram
                </a>

                {business.whatsapp ? (
                  <a
                    href={`https://wa.me/${business.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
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
                    className="inline-flex items-center rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600"
                  >
                    Chat (configure number)
                  </a>
                )}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="rounded-3xl overflow-hidden bg-white shadow-lg border border-gray-100 h-64 md:h-full min-h-[300px]">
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
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
