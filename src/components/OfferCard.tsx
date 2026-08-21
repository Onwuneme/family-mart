'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function OfferCard({
  title,
  description,
  image,
  badge,
  index = 0,
}: {
  title: string;
  description: string;
  image: string;
  badge?: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative h-[320px] overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
    >
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {badge && (
        <div className="absolute top-5 left-5">
          <span className="rounded-full bg-accent text-xs font-bold text-gray-900 px-4 py-1.5 shadow-lg">
            {badge}
          </span>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-200 max-w-lg">
          {description}
        </p>
        <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent transition group-hover:gap-3">
          Shop Now
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </div>
      </div>
    </motion.div>
  );
}
