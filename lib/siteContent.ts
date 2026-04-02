export const siteContent = {
  business: {
    name: "Simla Drinks",
    tagline: "Refreshingly Different, Authentically Indian",
    description: "Handcrafted sodas with a desi twist",
    location: "Mannargudi, Tamilnadu - 614001",
    email: "jvvinoth2@gmail.com",
    phone: "7904003326",
  },
  
  hero: {
    title: "Simla Drinks",
    subtitle: "Refreshingly Different, Authentically Indian",
    description: "Experience the perfect blend of tradition and innovation with our handcrafted sodas",
    image: "https://images.unsplash.com/photo-1437418747212-8d9709afab22?auto=format&fit=crop&w=1600&q=80",
    ctaText: "Order Now",
    ctaLink: "#contact",
  },

  products: {
    title: "Our Signature Sodas",
    subtitle: "Crafted with love, served with pride",
    items: [
      {
        name: "Orange Soda",
        description: "Bursting with natural orange essence and a perfect fizz that tingles your taste buds",
        price: "₹30",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80",
        features: ["Natural flavors", "No artificial colors", "Perfectly carbonated"],
      },
      {
        name: "Paneer Soda",
        description: "A unique twist on traditional soda with aromatic rose essence and a creamy finish",
        price: "₹35",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
        features: ["Traditional recipe", "Cooling effect", "Festival favorite"],
      },
      {
        name: "Lime Soda",
        description: "Classic refreshment with tangy lime, perfect balance of sweet and sour",
        price: "₹25",
        image: "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9d?auto=format&fit=crop&w=800&q=80",
        features: ["Fresh lime", "Energizing", "Summer special"],
      },
      {
        name: "Ginger Soda",
        description: "Invigorating ginger kick with a smooth, spicy finish that soothes and refreshes",
        price: "₹35",
        image: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80",
        features: ["Real ginger", "Digestive aid", "Bold & spicy"],
      },
    ],
  },

  about: {
    title: "Our Story",
    subtitle: "Bringing joy, one sip at a time",
    story: "Simla Drinks was born from a simple idea: to bring the authentic taste of Indian sodas to every home in Mannargudi. What started as a small venture has grown into a beloved local brand, thanks to our commitment to quality ingredients and traditional recipes passed down through generations.",
    mission: "We believe that a great drink can brighten anyone's day. That's why we carefully craft each bottle with natural flavors and the perfect amount of fizz. From intimate family gatherings to grand wedding celebrations, Simla Drinks has been part of countless special moments.",
    values: [
      "Quality ingredients, no compromises",
      "Traditional recipes with modern hygiene",
      "Community-first approach",
      "Sustainable packaging",
    ],
    image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=1200&q=80",
  },

  services: {
    title: "What We Offer",
    items: [
      {
        title: "Home Delivery",
        description: "Get your favorite Simla Drinks delivered fresh to your doorstep anywhere in Mannargudi",
        icon: "🚚",
      },
      {
        title: "Bulk Orders",
        description: "Planning an event? We handle bulk orders for weddings, parties, and corporate functions",
        icon: "📦",
      },
      {
        title: "Custom Flavors",
        description: "Have a unique idea? We create custom flavors tailored to your preferences",
        icon: "✨",
      },
    ],
  },

  gallery: {
    title: "Moments Worth Celebrating",
    images: [
      {
        src: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80",
        alt: "Refreshing drinks display",
      },
      {
        src: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80",
        alt: "Colorful beverage collection",
      },
      {
        src: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
        alt: "Premium soda selection",
      },
      {
        src: "https://images.unsplash.com/photo-1574224344837-f0c803b2b2b6?auto=format&fit=crop&w=800&q=80",
        alt: "Fresh ingredients",
      },
    ],
  },

  contact: {
    title: "Get In Touch",
    subtitle: "We'd love to hear from you!",
    description: "Whether it's a bulk order for your special event or a custom flavor request, reach out to us and we'll make it happen.",
    form: {
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      phonePlaceholder: "Phone Number",
      messagePlaceholder: "Tell us about your order or inquiry...",
      submitText: "Send Message",
    },
  },

  footer: {
    tagline: "Refreshingly Different, Authentically Indian",
    copyright: "© 2024 Simla Drinks. All rights reserved.",
    social: {
      facebook: "#",
      instagram: "#",
      twitter: "#",
    },
  },
} as const;

export type SiteContent = typeof siteContent;
