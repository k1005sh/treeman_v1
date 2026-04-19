import { motion } from 'motion/react';
import { SiteContent } from '@/types';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import * as React from 'react';
import { useCallback } from 'react';
import { Button } from '@/components/ui/button';

interface AboutProps {
  content: SiteContent['about'];
}

export default function About({ content }: AboutProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    align: 'start',
    slidesToScroll: 1,
    containScroll: 'trimSnaps',
    loop: true
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-900 mb-4"
            >
              {content.title}
            </motion.h2>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full h-12 w-12 border-zinc-200 hover:bg-zinc-50"
              onClick={scrollPrev}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full h-12 w-12 border-zinc-200 hover:bg-zinc-50"
              onClick={scrollNext}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4">
            {content.items.map((item, index) => (
              <div 
                key={item.id} 
                className="flex-[0_0_100%] min-w-0 pl-4 sm:flex-[0_0_80%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
              >
                <motion.a
                  href={item.linkUrl}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative block aspect-[4/5] rounded-3xl overflow-hidden bg-zinc-100 border border-zinc-200"
                >
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-400">
                      No image
                    </div>
                  )}
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
                      </div>
                      <div className="bg-white/20 backdrop-blur-md p-1.5 rounded-full transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shrink-0 ml-2">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </motion.a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
