'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function CategoryCard({
  name,
  description,
  image,
  index = 0,
}: {
  name: string;
  description: string;
  image: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative h-[260px] overflow-hidden rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 cursor-pointer"
    >
      <Image
        src={image}
        alt={name}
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
          {name}
        </h3>
        <p className="mt-2 max-w-[90%] text-sm leading-relaxed text-gray-200">
          {description}
        </p>
        <div className="mt-4 h-[2px] w-0 bg-accent transition-all duration-500 group-hover:w-full" />
      </div>
    </motion.div>
  );
}
