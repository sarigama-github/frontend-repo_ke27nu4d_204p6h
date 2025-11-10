import { useEffect, useState } from 'react';

const slides = [
  {
    src:
      'https://images.unsplash.com/photo-1576158114158-8a5f2829e8c3?q=80&w=1600&auto=format&fit=crop',
    alt: 'Intricate Indonesian batik textile pattern',
    title: 'Batik Heritage',
    subtitle: 'Celebrate local artistry while managing your assets',
  },
  {
    src:
      'https://images.unsplash.com/photo-1548786811-b5e9c9c0f2c2?q=80&w=1600&auto=format&fit=crop',
    alt: 'Borobudur temple at sunrise with misty hills',
    title: 'Java Landmarks',
    subtitle: 'Context-rich insights for roads and bridges',
  },
  {
    src:
      'https://images.unsplash.com/photo-1564632007686-3f3bd2d96d3a?q=80&w=1600&auto=format&fit=crop',
    alt: 'Wayang kulit (shadow puppet) performance details',
    title: 'Wayang Traditions',
    subtitle: 'A modern system with deep local roots',
  },
];

export default function HeroBanner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full">
      <div className="max-w-6xl mx-auto px-4">
        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <div className="relative h-56 md:h-72 w-full">
            {/* Slides */}
            {slides.map((s, i) => (
              <img
                key={s.src}
                src={s.src}
                alt={s.alt}
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
                  i === index ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent"></div>

            {/* Text overlay that updates with slide */}
            <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 text-white">
              <h1 className="text-xl md:text-2xl font-semibold drop-shadow-sm">
                {slides[index].title}
              </h1>
              <p className="text-sm md:text-base text-slate-100/90">
                {slides[index].subtitle}
              </p>
            </div>
          </div>

          {/* Decorative batik strip */}
          <div className="relative h-10 md:h-12 w-full bg-[url('https://images.unsplash.com/photo-1760764541302-e3955fbc6b2b?ixid=M3w3OTkxMTl8MHwxfHNlYXJjaHwxfHxjZXJhbWljJTIwcG90dGVyeSUyMGhhbmRtYWRlfGVufDB8MHx8fDE3NjI2OTY2NDJ8MA&ixlib=rb-4.1.0&w=1600&auto=format&fit=crop&q=80')] bg-cover bg-center"></div>
        </div>
      </div>
    </div>
  );
}
