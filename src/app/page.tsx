'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  business,
  categories,
  products,
  promotions,
  services,
  testimonials,
  stats,
  instagramPosts,
} from '@/data/familyMart';
import AnimatedSection from '@/components/AnimatedSection';
import CountUp from '@/components/CountUp';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import TestimonialCard from '@/components/TestimonialCard';
import OfferCard from '@/components/OfferCard';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1 },
};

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
      {/* HERO */}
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

      {/* QUICK CATEGORIES */}
      <section className="border-b border-gray-100 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm uppercase tracking-widest text-primary font-medium">Shop by category</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">Fresh Finds For Every Aisle</h2>
              <p className="mt-4 text-gray-600">From farm-fresh produce to household essentials, find everything you need under one roof.</p>
            </div>
          </AnimatedSection>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {categories.map((c, i) => (
              <CategoryCard key={c.id} name={c.name} description={c.description} image={c.image} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / WHY CHOOSE US */}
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

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Fresh Products', desc: 'Sourced daily for maximum freshness' },
                { title: 'Quality Guaranteed', desc: 'Only the best brands and produce' },
                { title: 'Affordable Prices', desc: 'Great value for every budget' },
                { title: 'Trusted Service', desc: 'Friendly staff you can rely on' },
              ].map((item) => (
                <div key={item.title} className="flex gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-accent" />
                  <div>
                    <div className="font-semibold text-gray-900">{item.title}</div>
                    <div className="text-sm text-gray-600">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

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

      {/* FEATURED PRODUCTS */}
      <section id="products" className="bg-white py-16 md:py-24">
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

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((p, i) => (
              <ProductCard
                key={p.id}
                name={p.name}
                category={p.category}
                price={p.price}
                image={p.image}
                badge={p.badge}
                rating={p.rating}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SPECIAL OFFERS */}
      <section
        id="offers"
        className="bg-gradient-to-b from-white to-gray-50 py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm uppercase tracking-widest text-primary font-medium">Limited time</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">Special Offers</h2>
              <p className="mt-4 text-gray-600">Don&apos;t miss out on these incredible deals available for a limited time only.</p>
            </div>
          </AnimatedSection>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {promotions.map((promo, i) => (
              <OfferCard
                key={promo.id}
                title={promo.title}
                description={promo.description}
                image={promo.image}
                badge={promo.badge}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SUPERMARKET EXPERIENCE */}
      <section className="relative py-16 md:py-24 bg-gray-900 text-white overflow-hidden">
        <video
          src="/videos/4081583-hd_1080_1920_30fps.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/70" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest text-accent font-medium">The Experience</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight leading-tight">
              More Than Just A <span className="text-accent">Supermarket</span>
            </h2>
            <p className="mt-6 text-gray-300 leading-relaxed text-lg">
              Step into Family Mart and discover a world of quality, variety, and value.
              From the moment you walk in, our clean, organized aisles and friendly staff
              make shopping a pleasure, not a chore.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                'Clean & Organized Aisles',
                'Friendly Staff',
                'Fresh Daily Deliveries',
                'Convenient Checkout',
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-sm font-medium text-gray-200">{feature}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/category-groceries.jpg"
                    alt="Store interior"
                    width={300}
                    height={200}
                    className="w-full h-40 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/category-beverages.jpg"
                    alt="Beverages section"
                    width={300}
                    height={200}
                    className="w-full h-40 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/category-snacks.jpg"
                    alt="Snacks aisle"
                    width={300}
                    height={200}
                    className="w-full h-40 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/happy-customer.jpg"
                    alt="Happy shopper"
                    width={300}
                    height={200}
                    className="w-full h-40 object-cover"
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* PROMOTIONAL BANNER */}
      <section className="relative py-20 md:py-28 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest text-primary font-medium">Family Mart Promise</p>
            <h2 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
              Everything You Need.{' '}
              <span className="text-accent">All in One Place.</span>
            </h2>
            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              From fresh produce to household essentials, we&apos;ve got your daily shopping covered
              with quality you can trust and prices you&apos;ll love.
            </p>
            <div className="mt-10">
              <a
                href="#products"
                className="inline-flex items-center rounded-full px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 hover:shadow-xl"
                style={{ backgroundColor: business.colors.primary }}
              >
                Start Shopping
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm uppercase tracking-widest text-primary font-medium">What we offer</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">Services Built For You</h2>
              <p className="mt-4 text-gray-600">We make shopping convenient, enjoyable, and accessible for everyone.</p>
            </div>
          </AnimatedSection>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <AnimatedSection key={service.id} delay={i * 0.05}>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={service.icon} />
                    </svg>
                  </div>
                  <h3 className="mt-4 font-semibold text-gray-900">{service.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm uppercase tracking-widest text-primary font-medium">Testimonials</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">What Our Customers Say</h2>
            </div>
          </AnimatedSection>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard
                key={t.id}
                name={t.name}
                role={t.role}
                text={t.text}
                avatar={t.avatar}
                rating={t.rating}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.id} delay={i * 0.1}>
                <div>
                  <div className="text-4xl md:text-5xl font-extrabold text-accent">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-2 text-sm md:text-base text-white/80 font-medium">
                    {stat.label}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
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

      {/* NEWSLETTER */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest text-primary font-medium">Stay updated</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">Get The Best Deals Before Everyone Else</h2>
            <p className="mt-4 text-gray-600">Subscribe to our newsletter and never miss a promotion, new arrival, or exclusive offer.</p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <form
              className="mt-8 flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="flex-1 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 hover:shadow-xl"
                style={{ backgroundColor: business.colors.primary }}
              >
                Subscribe
              </button>
            </form>
            <p className="mt-3 text-xs text-gray-500">No spam, only the good stuff. Unsubscribe anytime.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative py-16 md:py-24 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Your Everyday Shopping,{' '}
              <span className="text-accent">Made Better.</span>
            </h2>
            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Join thousands of happy customers who trust Family Mart for quality,
              value, and convenience. Visit us today and experience the difference.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="#products"
                className="inline-flex items-center rounded-full px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 hover:shadow-xl"
                style={{ backgroundColor: business.colors.primary }}
              >
                Shop Now
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-gray-200 px-8 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-primary hover:text-primary"
              >
                Contact Us
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CONTACT */}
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
