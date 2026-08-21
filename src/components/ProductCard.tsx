'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function ProductCard({
  name,
  category,
  price,
  image,
  badge,
  rating = 4,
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
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative bg-white rounded-2xl p-5 shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-48 w-full rounded-xl overflow-hidden flex items-center justify-center bg-gray-50">
        <motion.div
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full h-full flex items-center justify-center"
        >
          <Image
            src={image}
            alt={name}
            width={400}
            height={240}
            className="object-contain max-h-full max-w-full"
          />
        </motion.div>

        {badge && (
          <motion.span
            className="absolute top-3 left-3 rounded-full bg-accent text-xs font-bold text-gray-900 px-3 py-1 shadow-sm"
            animate={{ y: isHovered ? -2 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {badge}
          </motion.span>
        )}

        <motion.button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-sm transition-all duration-300 hover:scale-110"
          animate={{
            color: isWishlisted ? '#ef4444' : '#9ca3af',
            rotate: isWishlisted ? [0, -15, 15, -15, 15, 0] : 0,
          }}
          transition={{ duration: 0.4 }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </motion.button>

        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      </div>

      <div className="mt-4">
        <p className="text-xs font-medium text-primary uppercase tracking-wide">{category}</p>
        <h3 className="mt-1 font-semibold text-gray-900 group-hover:text-primary transition-colors">{name}</h3>

        <div className="mt-2 flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <motion.svg
              key={i}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill={i < rating ? '#f6b042' : 'none'}
              stroke="#f6b042"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ scale: isHovered && i < rating ? 1.2 : 1 }}
              transition={{ delay: i * 0.03 }}
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </motion.svg>
          ))}
          <span className="ml-1 text-xs text-gray-500">({rating}.0)</span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div>
            {price ? (
              <motion.span
                className="text-lg font-bold text-primary"
                animate={{ scale: isHovered ? 1.05 : 1 }}
                transition={{ duration: 0.2 }}
              >
                ₦{typeof price === 'number' ? price.toLocaleString() : price}
              </motion.span>
            ) : (
              <span className="text-sm text-gray-500">View in store</span>
            )}
          </div>
          <motion.button
            className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:shadow-lg active:scale-95"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              animate={{ x: isHovered ? 2 : 0 }}
              transition={{ duration: 0.2 }}
            >
              Add to Cart
            </motion.span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
