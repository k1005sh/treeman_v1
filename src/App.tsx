/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Footer from '@/components/Footer';
import AdminPanel from '@/components/AdminPanel';
import { SiteContent, DEFAULT_CONTENT } from '@/types';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

export default function App() {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Fetch content from local API
  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await fetch('/api/content');
        if (response.ok) {
          const data = await response.json();
          if (Object.keys(data).length > 0) {
            setContent({
              ...DEFAULT_CONTENT,
              ...data,
              general: { ...DEFAULT_CONTENT.general, ...(data?.general || {}) },
              hero: { ...DEFAULT_CONTENT.hero, ...(data?.hero || {}) },
              about: { ...DEFAULT_CONTENT.about, ...(data?.about || {}) },
              contact: { ...DEFAULT_CONTENT.contact, ...(data?.contact || {}) },
            });
          }
        }
      } catch (error) {
        console.error('Failed to fetch content:', error);
      }
    };
    fetchContent();
  }, []);

  const handleSaveContent = async (newContent: SiteContent) => {
    try {
      const response = await fetch('/api/content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newContent,
          updatedAt: new Date().toISOString()
        }),
      });

      if (response.ok) {
        setContent(newContent);
        toast.success('Content saved successfully!');
      } else {
        throw new Error('Failed to save content');
      }
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save content');
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar onAdminClick={() => setIsAdminOpen(true)} brandName={content.general.brandName} />
      
      <main>
        <Hero content={content.hero} />
        <About content={content.about} />
      </main>

      <Footer contact={content.contact} brandName={content.general.brandName} />

      {isAdminOpen && (
        <AdminPanel
          content={content}
          onSave={handleSaveContent}
          onClose={() => setIsAdminOpen(false)}
        />
      )}

      <Toaster position="top-center" />
    </div>
  );
}

