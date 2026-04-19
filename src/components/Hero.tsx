import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  content: {
    title: string;
    subtitle: string;
    ctaText: string;
    imageUrl: string;
    stat1Number: string;
    stat1Label: string;
    stat2Number: string;
    stat2Label: string;
  };
}

export default function Hero({ content }: HeroProps) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      {content.imageUrl && (
        <div className="absolute inset-0 z-0">
          <img 
            src={content.imageUrl} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-10 drop-shadow-sm">
            {content.title.split(':').map((part, i) => (
              <span key={i} className={i === 0 ? "block" : "block text-emerald-400"}>
                {part}{i === 0 && content.title.includes(':') ? ':' : ''}
              </span>
            ))}
          </h1>
        </motion.div>
      </div>
    </section>
  );
}
