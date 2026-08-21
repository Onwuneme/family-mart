'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { categories, products } from '@/data/familyMart';
import ProductCard from './ProductCard';

export default function CategoryNav() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>(categories[0].id);

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter((p) => {
        const cat = categories.find((c) => c.id === activeCategory);
        return cat && p.category.toLowerCase() === cat.name.toLowerCase();
      });

  return (
    <section id="products" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-sm uppercase tracking-widest text-primary font-medium">Shop by category</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">Fresh Finds For Every Aisle</h2>
          <p className="mt-4 text-gray-600">From farm-fresh produce to household essentials, find everything you need under one roof.</p>
        </motion.div>

        <div className="mt-10 relative">
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollRef.current?.scrollBy({ left: -200, behavior: 'smooth' })}
              className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:border-primary hover:text-primary"
              aria-label="Scroll categories left"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div
              ref={scrollRef}
              className="flex-1 flex gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
            <button
              onClick={() => setActiveCategory('all')}
              className={`snap-start shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                activeCategory === 'all'
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`snap-start shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <button
            onClick={() => scrollRef.current?.scrollBy({ left: 200, behavior: 'smooth' })}
            className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:border-primary hover:text-primary"
            aria-label="Scroll categories right"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p, i) => (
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
  );
}
