import { motion } from 'motion/react';
import { Zap, Users, BookOpen, Target, Shield, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const iconMap: Record<string, any> = {
  Zap,
  Users,
  BookOpen,
  Target,
  Shield,
  TrendingUp,
};

interface ServicesProps {
  services: {
    id: string;
    title: string;
    description: string;
    icon: string;
  }[];
}

export default function Services({ services }: ServicesProps) {
  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-900 mb-4">
            Our Ecosystem
          </h2>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            Everything you need to build deep roots and reach new heights in your professional and personal life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Zap;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-zinc-200 hover:border-emerald-500 transition-colors group">
                  <CardHeader>
                    <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                      <Icon className="h-6 w-6 text-emerald-600 group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-xl font-bold text-zinc-900">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-zinc-600 leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
