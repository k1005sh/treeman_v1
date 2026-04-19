import { useState } from 'react';
import { Menu, X, TreePine } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  onAdminClick: () => void;
  brandName: string;
}

export default function Navbar({ onAdminClick, brandName }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <TreePine className="h-8 w-8 text-emerald-600" />
            <span className="text-2xl font-bold tracking-tighter text-zinc-900">{brandName}</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-600 hover:text-emerald-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Button 
              variant="outline" 
              size="sm"
              onClick={onAdminClick}
              className="border-zinc-300 text-zinc-700 hover:bg-zinc-50"
            >
              Admin
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-600"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-zinc-200 py-4 px-4 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-base font-medium text-zinc-600 hover:text-emerald-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-2">
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => {
                setIsOpen(false);
                onAdminClick();
              }}
            >
              Admin
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
