export interface SiteContent {
  general: {
    brandName: string;
  };
  hero: {
    title: string;
    subtitle: string;
    ctaText: string;
    imageUrl: string;
    stat1Number: string;
    stat1Label: string;
    stat2Number: string;
    stat2Label: string;
  };
  about: {
    title: string;
    subtitle: string;
    items: {
      id: string;
      title: string;
      description: string;
      imageUrl: string;
      linkUrl: string;
    }[];
  };
  contact: {
    email: string;
    phone: string;
    address: string;
    footerDescription: string;
    socialLinks: {
      id: string;
      platform: 'Instagram' | 'Facebook' | 'Twitter' | 'Youtube';
      url: string;
    }[];
  };
  updatedAt?: string;
}

export const DEFAULT_CONTENT: SiteContent = {
  general: {
    brandName: "TreeMan",
  },
  hero: {
    title: "TreeMan: Premium Christmas Tree Rentals",
    subtitle: "Bring the magic of Christmas to your home or office without the hassle. We deliver, set up, and collect.",
    ctaText: "View Collections",
    imageUrl: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&q=80&w=2000",
    stat1Number: "Premium",
    stat1Label: "Quality Trees",
    stat2Number: "Eco",
    stat2Label: "Sustainable",
  },
  about: {
    title: "Our Christmas Philosophy",
    subtitle: "We believe in making the holiday season magical and sustainable for everyone.",
    items: [
      {
        id: '1',
        title: "Premium Selection",
        description: "Hand-picked Nordmann Firs from sustainable farms, ensuring the highest quality for your home.",
        imageUrl: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&q=80&w=1000",
        linkUrl: "#collections"
      },
      {
        id: '2',
        title: "Eco-Friendly Approach",
        description: "Our trees are 100% sustainable and we handle the collection and recycling after the holidays.",
        imageUrl: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&q=80&w=1000",
        linkUrl: "#sustainability"
      },
      {
        id: '3',
        title: "Hassle-Free Service",
        description: "From delivery to setup and final collection, we take care of everything so you can enjoy the magic.",
        imageUrl: "https://images.unsplash.com/photo-1544239649-4238bf797e5c?auto=format&fit=crop&q=80&w=1000",
        linkUrl: "#how-it-works"
      },
      {
        id: '4',
        title: "Custom Decoration",
        description: "We offer professional decoration services to match your brand or home aesthetic.",
        imageUrl: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&q=80&w=1000",
        linkUrl: "#decoration"
      },
      {
        id: '5',
        title: "Corporate Packages",
        description: "Bulk rentals and coordinated installations for offices, hotels, and retail spaces.",
        imageUrl: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&q=80&w=1000",
        linkUrl: "#corporate"
      }
    ],
  },
  contact: {
    email: "contact@treeman.rentals",
    phone: "+82 02-1234-5678",
    address: "Seoul, South Korea",
    footerDescription: "Premium Christmas tree rental service. We bring the holiday spirit to your doorstep with zero hassle.",
    socialLinks: [
      { id: '1', platform: 'Instagram', url: 'https://instagram.com' },
      { id: '2', platform: 'Facebook', url: 'https://facebook.com' },
    ],
  },
};
