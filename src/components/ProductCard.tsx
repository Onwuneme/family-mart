'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function ProductCard({
  name,
  category,
  price,
  image,
  badge,
  rating,
  index = 0,
}: {
  name: string;
  category: string;
  price: string | number | null;
  image: string;
  badge?: string;
  rating?: number;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:-translate-y-1"
    >
      <div className="relative h-48 w-full rounded-xl overflow-hidden flex items-center justify-center bg-gray-50">
        <Image
          src={image}
          alt={name}
          width={400}
          height={240}
          className="object-contain transition-transform duration-700 group-hover:scale-110"
        />
        {badge && (
          <span className="absolute top-3 left-3 rounded-full bg-accent text-xs font-bold text-gray-900 px-3 py-1 shadow-sm">
            {badge}
          </span>
        )}
        <button
          aria-label="Add to wishlist"
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-gray-400 shadow-sm transition hover:text-red-500 hover:scale-110"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      <div className="mt-4">
        <p className="text-xs font-medium text-primary uppercase tracking-wide">{category}</p>
        <h3 className="mt-1 font-semibold text-gray-900 group-hover:text-primary transition-colors">{name}</h3>

        <div className="mt-2 flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill={i < (rating ?? 4) ? '#f6b042' : 'none'}
              stroke="#f6b042"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          ))}
          <span className="ml-1 text-xs text-gray-500">({rating ?? 4}.0)</span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div>
            {price ? (
              <span className="text-lg font-bold text-primary">₦{typeof price === 'number' ? price.toLocaleString() : price}</span>
            ) : (
              <span className="text-sm text-gray-500">View in store</span>
            )}
          </div>
          <button
            className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:bg-primary/90 hover:shadow-lg active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.article>
  );
}
