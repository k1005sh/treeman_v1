import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

interface TestimonialsProps {
  testimonials: {
    id: string;
    name: string;
    role: string;
    content: string;
    avatarUrl: string;
  }[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section id="testimonials" className="py-24 bg-zinc-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl" />
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            Voices of Growth
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            See how the TreeMan ecosystem has transformed the lives and careers of our members.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-800/50 backdrop-blur-sm p-8 rounded-2xl border border-zinc-700 relative"
            >
              <Quote className="absolute top-6 right-8 h-8 w-8 text-emerald-500/20" />
              <p className="text-lg text-zinc-300 mb-8 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                {testimonial.avatarUrl ? (
                  <img
                    src={testimonial.avatarUrl}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-zinc-700 border-2 border-emerald-500 flex items-center justify-center text-xs font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-sm text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
