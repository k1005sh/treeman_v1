import { TreePine, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import { SiteContent } from '@/types';

interface FooterProps {
  contact: SiteContent['contact'];
  brandName: string;
}

const IconMap: Record<string, any> = {
  Instagram,
  Facebook,
  Twitter,
  Youtube,
};

export default function Footer({ contact, brandName }: FooterProps) {
  return (
    <footer className="bg-white border-t border-zinc-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <TreePine className="h-8 w-8 text-emerald-600" />
              <span className="text-2xl font-bold tracking-tighter text-zinc-900">{brandName}</span>
            </div>
            <p className="text-zinc-500 leading-relaxed">
              {contact.footerDescription}
            </p>
            <div className="flex gap-4">
              {contact.socialLinks?.map((link) => {
                const Icon = IconMap[link.platform] || Instagram;
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-emerald-600 transition-colors"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-zinc-900 mb-6">Quick Links</h3>
            <ul className="space-y-4 text-zinc-500">
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-emerald-600 transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-emerald-600 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-zinc-900 mb-6">Contact</h3>
            <ul className="space-y-4 text-zinc-500">
              <li>{contact.email}</li>
              <li>{contact.phone}</li>
              <li>{contact.address}</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-zinc-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-400">
          <p>© {new Date().getFullYear()} {brandName}. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-zinc-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
