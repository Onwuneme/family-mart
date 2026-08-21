'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, animate } from 'framer-motion';
import { testimonials } from '@/data/familyMart';

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const x = useMotionValue(0);

  const goTo = (index: number) => {
    setCurrentIndex(index);
    animate(x, 0, { duration: 0.3 });
  };

  const next = () => {
    goTo((currentIndex + 1) % testimonials.length);
  };

  const prev = () => {
    goTo((currentIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="bg-white py-16 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-sm uppercase tracking-widest text-primary font-medium">Testimonials</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">What Our Customers Say</h2>
        </motion.div>

        <div className="mt-12 relative">
          <div className="relative">
            <motion.div
              className="flex gap-6"
              style={{ x }}
          drag="x"
          dragConstraints={{ left: -200, right: 200 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
                if (info.offset.x > 50) prev();
                else if (info.offset.x < -50) next();
                animate(x, 0, { duration: 0.3 });
              }}
            >
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.id}
                  className={`shrink-0 w-[300px] md:w-[400px] bg-white rounded-3xl p-8 shadow-sm border border-gray-100 transition-all duration-500 ${
                    i === currentIndex ? 'shadow-xl scale-100' : 'shadow-sm scale-95 opacity-70'
                  }`}
                  onClick={() => goTo(i)}
                  layout
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <svg
                        key={idx}
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill={idx < t.rating ? '#f6b042' : 'none'}
                        stroke="#f6b042"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>

                  <p className="text-gray-700 leading-relaxed text-lg italic">&ldquo;{t.text}&rdquo;</p>

                  <div className="mt-6 flex items-center gap-4">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full">
                      <Image
                        src={t.avatar}
                        alt={t.name}
                        width={48}
                        height={48}
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{t.name}</div>
                      <div className="text-sm text-gray-500">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:border-primary hover:text-primary"
              aria-label="Previous testimonial"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === currentIndex ? 'w-6 bg-primary' : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:border-primary hover:text-primary"
              aria-label="Next testimonial"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
